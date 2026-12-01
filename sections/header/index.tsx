import { CartButton } from '@yampi/store-components/cart'
import { SearchBox } from '@yampi/store-components/search'
import { Icon } from '../../src/icons'
import { route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART = { open_one: 'Abrir sacola, {count} item', open_other: 'Abrir sacola, {count} itens' }

export default function Header({ settings, store, model }: Props) {
  const links = (settings.links as Settings[]).filter((link) => link.label)
  const { header_logo, header_menu, header_sticky } = model.settings

  return (
    <header className="header" data-logo={header_logo} data-menu={header_menu} data-sticky={header_sticky || undefined}>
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

        <SearchBox
          endpoint={model.searchUrl}
          storeId={store.id}
          complete={settings.search_complete !== false}
          popular={settings.search_popular !== false}
          labels={settings.search_placeholder ? { placeholder: settings.search_placeholder } : undefined}
        />

        <CartButton labels={CART} />
      </div>
    </header>
  )
}
