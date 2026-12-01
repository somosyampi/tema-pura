import { useId } from 'react'
import { Icon, isIcon } from '../../src/icons'
import { Block, SectionHead, type Props, type Settings } from '../../src/shared'

const ring = (label: string) => {
  const unit = `${label.toUpperCase()} • `
  return unit.repeat(Math.max(1, Math.round(44 / unit.length)))
}

function Seal({ item, id }: { item: Settings; id: string }) {
  return (
    <svg className="seal-ring" viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <path id={id} d="M80 80m-62.7 0a62.7 62.7 0 1 1 125.4 0a62.7 62.7 0 1 1-125.4 0" />
      </defs>
      <text>
        <textPath href={`#${id}`} textLength="390" lengthAdjust="spacing">
          {ring(item.label)}
        </textPath>
      </text>
    </svg>
  )
}

export default function Badges({ settings }: Props) {
  const id = useId()
  const items = (settings.items as Settings[]).filter((item) => item.label)
  if (!items.length) return null
  const seal = settings.style !== 'simple'

  return (
    <Block settings={settings} className="badges">
      <SectionHead title={settings.title} text={settings.text} align="center" />
      <ul className="badge-list" data-style={settings.style} data-spin={settings.spin || undefined}>
        {items.map((item, index) => (
          <li key={index}>
            <span className="badge-mark">
              {seal && <Seal item={item} id={`${id}-${index}`} />}
              {isIcon(item.icon) && <Icon name={item.icon} />}
            </span>
            <strong>{item.label}</strong>
            {item.text && <span>{item.text}</span>}
          </li>
        ))}
      </ul>
    </Block>
  )
}
