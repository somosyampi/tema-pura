import type { CSSProperties } from 'react'
import { Icon } from '../../src/icons'
import { Block, route, SectionHead, toneOf, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Ingredients({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.name)
  if (!items.length) return null

  return (
    <Block settings={settings} className="ingredients">
      <SectionHead eyebrow={settings.eyebrow} title={settings.title} text={settings.text} />
      <ul className={settings.layout === 'carousel' ? 'glossary rail' : 'glossary'} style={{ '--cols': settings.columns } as CSSProperties}>
        {items.map((item, index) => {
          const skin = (item.skin ?? '').split(',').map((part: string) => part.trim()).filter(Boolean)
          const [first, second] = (item.name as string).trim().split(/\s+/)

          return (
            <li key={index} className="ingredient" data-tone={toneOf(item.tone, index)}>
              <span className="ingredient-mark" aria-hidden="true">
                {second ? first[0] + second[0].toLowerCase() : first.slice(0, 2)}
              </span>
              <h3>{item.name}</h3>
              {item.benefit && <p className="ingredient-benefit">{item.benefit}</p>}
              {item.text && <p>{item.text}</p>}
              {skin.length > 0 && (
                <p className="ingredient-skin">
                  <span className="sr-only">Indicado para: </span>
                  {skin.map((part: string) => (
                    <span key={part}>{part}</span>
                  ))}
                </p>
              )}
              {item.link && (
                <Link href={route(item.link, store.base_url)} className="more">
                  Ver produtos
                  <Icon name="arrow" />
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </Block>
  )
}
