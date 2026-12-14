import type { CategoryValue } from '@useyampi/storefront-core/model'
import { Icon, isIcon } from '../../src/icons'
import { Block, Emphasis, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function SkinTypes({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.label)
  if (!items.length) return null
  const href = (item: Settings) => {
    const category = item.category as CategoryValue | null
    return category ? `/${category.slug}` : route(item.link, store.base_url)
  }

  return (
    <Block settings={settings} className="skin-types">
      <div className="skin-inner" data-style={settings.style} data-align={settings.align}>
        <header className="skin-head">
          {settings.title && (
            <h2>
              <Emphasis text={settings.title} />
            </h2>
          )}
          {settings.text && <p className="lede">{settings.text}</p>}
        </header>
        <ul className="skin-list">
          {items.map((item, index) => (
            <li key={index}>
              <Link href={href(item)}>
                {isIcon(item.icon) && (
                  <span className="skin-icon">
                    <Icon name={item.icon} />
                  </span>
                )}
                <span className="skin-label">
                  <strong>{item.label}</strong>
                  {item.text && <span>{item.text}</span>}
                </span>
                <Icon name="arrow" className="icon skin-arrow" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}
