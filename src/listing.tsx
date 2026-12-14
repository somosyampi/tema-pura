import { Crumbs } from '@useyampi/store-components/crumbs'
import { FILTERS_ID, Filters } from '@useyampi/store-components/filters'
import { prose } from '@useyampi/store-components/lib/format'
import { plural } from '@useyampi/store-components/lib/labels'
import { SORTS, listingHref, type ListingState, type Sort } from '@useyampi/store-components/lib/routes'
import type { Category } from '@useyampi/store-components/lib/types'
import type { ListingPage, Store } from '@useyampi/storefront-core/model'
import { use, type ReactNode } from 'react'
import { Products, ThemeSettings } from './card'
import { Icon } from './icons'
import { pageWindow } from './pagination'
import type { Settings } from './shared'
import Link from './shims/link'

const SORT_KEYS: Sort[] = ['best_sellers', 'newest', 'rating', 'lowest_price', 'highest_price']
const LABELS = { count_one: '{count} produto', count_other: '{count} produtos', results_one: 'Ver {count} produto', results_other: 'Ver {count} produtos' }

function findCategory(categories: Category[], slug: string) {
  for (const category of categories) {
    if (category.slug === slug) return { category, parent: null }
    const child = category.children?.data.find((child) => `${category.slug}/${child.slug}` === slug)
    if (child) return { category: child, parent: category }
  }
  return null
}

type Props = { store: Store; listing: ListingPage; settings: Settings; empty?: string; after?: ReactNode }

export function ListingView({ store, listing, settings, empty, after }: Props) {
  const theme = use(ThemeSettings)
  const filters = theme.listing_filters ?? 'sidebar'
  const { state, base, extra, facets, products, total, pages } = listing
  const href = (next: ListingState) => listingHref(base, next, extra)
  const found = listing.context === 'category' ? findCategory(store.categories, listing.slug) : null
  const parent = found?.parent ?? found?.category
  const siblings = settings.show_subcategories ? (parent?.children?.data ?? []) : []
  const sorts: [Sort | undefined, string][] = [[undefined, 'Destaques'], ...SORT_KEYS.filter((sort) => settings[`sort_${sort}`] !== false).map((sort): [Sort, string] => [sort, SORTS[sort]])]
  const current = (state.sort_by && SORTS[state.sort_by]) || 'Destaques'
  const shown =
    filters === 'hidden' ? [] : facets.filter(({ param }) => (settings.filter_brands || !param.startsWith('brand')) && (settings.filter_categories || !param.startsWith('categor')))
  const filtering = Object.values(state.filters ?? {}).flat().length
  const sidebar = shown.length > 0 && filters === 'sidebar'

  return (
    <div data-yampi-listing="" className="page listing" data-filters={filters} data-align={settings.title_align}>
      <header className="listing-head">
        {settings.show_breadcrumbs !== false && <Crumbs trail={found?.parent ? [{ name: found.parent.name, href: `/${found.parent.slug}` }] : []} current={listing.title} siteUrl={listing.siteUrl} />}
        <h1>{listing.title}</h1>
        {settings.show_count !== false && <p className="note">{plural(LABELS.count_one, LABELS.count_other, total)}</p>}
        {parent && siblings.length > 0 && (
          <nav aria-label="Subcategorias" className="chips">
            <Link href={`/${parent.slug}`} aria-current={found?.parent ? undefined : 'page'}>
              Tudo
            </Link>
            {siblings.map((child) => (
              <Link key={child.id} href={`/${parent.slug}/${child.slug}`} aria-current={child.id === found?.category.id ? 'page' : undefined}>
                {child.name}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <div className="toolbar">
        {shown.length > 0 && (
          <button className="filters-open" popoverTarget={FILTERS_ID}>
            <svg className="icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="10" cy="17" r="2" />
            </svg>
            Filtrar{filtering > 0 && ` (${filtering})`}
          </button>
        )}
        <details className="sort">
          <summary>
            <span className="note">Ordenar por</span> {current}
            <Icon name="chevron" />
          </summary>
          <ul>
            {sorts.map(([sort, label]) => (
              <li key={label}>
                <Link href={href({ ...state, sort_by: sort, page: 1 })} aria-current={sort === state.sort_by ? 'true' : undefined} rel="nofollow">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </div>

      <div className="listing-body">
        <Filters
          facets={shown}
          state={state}
          base={base}
          extra={extra}
          total={total}
          open={filters === 'top' || settings.filters_open === 'all' ? undefined : Number(settings.filters_open)}
          exclusive={filters !== 'top' && settings.filters_exclusive}
          labels={LABELS}
        />

        <div className="listing-main">
          {products.length > 0 ? (
            <Products products={products} columns={sidebar ? Math.min(theme.listing_columns, 3) : theme.listing_columns} mobile={theme.listing_columns_mobile} eager={2} />
          ) : (
            <p className="empty">{empty || 'Nenhum produto encontrado.'}</p>
          )}

          {pages > 1 && (
            <nav aria-label="Paginação" className="pagination">
              {state.page > 1 && (
                <Link href={href({ ...state, page: state.page - 1 })} rel="prev" aria-label="Página anterior">
                  <Icon name="back" />
                </Link>
              )}
              {pageWindow(state.page, pages).map((n, index) =>
                n === 0 ? (
                  <span key={`gap-${index}`} aria-hidden="true">
                    …
                  </span>
                ) : (
                  <Link key={n} href={href({ ...state, page: n })} aria-current={n === state.page ? 'page' : undefined} aria-label={`Página ${n}`}>
                    {n}
                  </Link>
                ),
              )}
              {state.page < pages && (
                <Link href={href({ ...state, page: state.page + 1 })} rel="next" aria-label="Próxima página">
                  <Icon name="arrow" />
                </Link>
              )}
            </nav>
          )}
        </div>
      </div>

      {settings.show_description !== false && listing.description && state.page === 1 && (
        <section className="prose listing-about" dangerouslySetInnerHTML={{ __html: prose(listing.description, 2) }} />
      )}
      {after}
    </div>
  )
}
