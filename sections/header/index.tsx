import { CartButton } from '@useyampi/store-components/cart'
import { SearchBox } from '@useyampi/store-components/search'
import { Icon } from '../../src/icons'
import { route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART = { open_one: 'Abrir sacola, {count} item', open_other: 'Abrir sacola, {count} itens' }

export default function Header({ settings, store, model }: Props) {
  const links = (settings.links as Settings[]).filter((link) => link.label)
  const theme = model.settings as Settings
  const style = theme.header_style ?? 'classic'
  const [first] = model.sections
  const transparent = theme.header_transparent && model.page === 'home' && first?.type === 'hero' && first.settings.layout !== 'banner'
  const search = (
    <SearchBox
      endpoint={model.searchUrl}
      storeId={store.id}
      complete={settings.search_complete !== false}
      popular={settings.search_popular !== false}
      terms={settings.search_terms?.split('\n')}
      panel={style === 'minimal' ? 'busca' : undefined}
      labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
    />
  )

  return (
    <header
      className="header"
      data-style={style}
      data-sticky={theme.header_sticky || undefined}
      data-transparent={transparent || undefined}
      data-mobile-menu={theme.header_mobile_menu}
    >
      <div className="bar">
        <button className="icon-button menu-open" popoverTarget="menu" aria-label="Abrir menu">
          <Icon name="menu" />
        </button>

        <Link href="/" className="logo">
          {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="280px" loading="eager" /> : store.name}
        </Link>

        <nav id="menu" popover="auto" className="menu" aria-label="Menu">
          <div className="menu-head">
            <span className="menu-title">{store.name}</span>
            <button className="icon-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
              <Icon name="close" />
            </button>
          </div>
          <ul className="menu-list">
            {store.categories.map((category) => {
              const children = category.children?.data ?? []

              return (
                <li key={category.id}>
                  <Link href={`/${category.slug}`}>
                    {category.name}
                    {children.length > 0 && <Icon name="chevron" />}
                  </Link>
                  {children.length > 0 && (
                    <div className="mega">
                      <ul>
                        {children.map((child) => (
                          <li key={child.id}>
                            <Link href={`/${category.slug}/${child.slug}`}>{child.name}</Link>
                          </li>
                        ))}
                        <li>
                          <Link href={`/${category.slug}`} className="mega-all">
                            Ver tudo em {category.name}
                            <Icon name="arrow" />
                          </Link>
                        </li>
                      </ul>
                    </div>
                  )}
                </li>
              )
            })}
            {settings.promotions &&
              store.promotions.map((promotion) => (
                <li key={promotion.slug}>
                  <Link href={`/promocoes/${promotion.slug}`} className="menu-sale">
                    {promotion.name}
                  </Link>
                </li>
              ))}
            {links.map((link, index) => (
              <li key={index}>
                <Link href={route(link.link, store.base_url)}>{link.label}</Link>
              </li>
            ))}
          </ul>
          {store.pages.length > 0 && (
            <ul className="menu-pages">
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
                </li>
              ))}
            </ul>
          )}
        </nav>

        {style !== 'minimal' && search}

        <div className="tools">
          {style === 'minimal' && (
            <button className="icon-button" popoverTarget="busca" aria-label="Abrir a busca">
              <Icon name="search" />
            </button>
          )}
          <CartButton labels={CART} />
        </div>
      </div>

      {style === 'minimal' && (
        <div id="busca" popover="auto" className="search-panel">
          {search}
          <button className="icon-button" popoverTarget="busca" popoverTargetAction="hide" aria-label="Fechar a busca">
            <Icon name="close" />
          </button>
        </div>
      )}
    </header>
  )
}
