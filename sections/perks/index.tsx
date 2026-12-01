import type { CSSProperties } from 'react'
import { Icon, isIcon } from '../../src/icons'
import { Block, type Props, type Settings } from '../../src/shared'

export default function Perks({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null

  return (
    <Block settings={settings} className="perks" style={{ '--perk-icon': settings.icon_color ?? undefined } as CSSProperties}>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {isIcon(item.icon) && (
              <span className="perk-icon">
                <Icon name={item.icon} />
              </span>
            )}
            <span>
              {item.title && <strong>{item.title}</strong>}
              {item.text && <span>{item.text}</span>}
            </span>
          </li>
        ))}
      </ul>
    </Block>
  )
}
