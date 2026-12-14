import type { ImageValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { CompareRange } from '../../src/compare'
import { Block, Emphasis, EXAMPLE_IMAGE, Hint, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

const SIZES = '(min-width: 900px) 46vw, 92vw'

export default function BeforeAfter({ settings, preview }: Props) {
  const before = settings.before as ImageValue | null
  const after = settings.after as ImageValue | null
  if ((!before || !after) && !preview) return null
  const start = settings.start ?? 50
  const stats = (settings.stats as Settings[]).filter((stat) => stat.value)
  const photo = (image: ImageValue | null, className: string, fallback: string) =>
    image ? <Image className={className} src={image.url} alt={image.alt || fallback} fill sizes={SIZES} /> : <img className={className} src={EXAMPLE_IMAGE} alt="" />

  return (
    <Block settings={settings} className="before-after">
      <div className="split" data-flip={settings.flip || undefined} data-media="">
        <div className="split-media">
          <div className="compare" data-ratio={settings.ratio} style={{ '--pos': `${start}%` } as CSSProperties}>
            {photo(before, 'compare-before', settings.before_label || 'Antes')}
            {photo(after, 'compare-after', settings.after_label || 'Depois')}
            <span className="compare-line" aria-hidden="true" />
            {settings.before_label && <span className="compare-label compare-label-before">{settings.before_label}</span>}
            {settings.after_label && <span className="compare-label compare-label-after">{settings.after_label}</span>}
            <CompareRange start={start} label={`Comparar ${settings.before_label || 'antes'} e ${settings.after_label || 'depois'}`} />
          </div>
          {(!before || !after) && <Hint>Escolha as fotos do antes e do depois.</Hint>}
        </div>
        <div className="split-text">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Emphasis text={settings.title} />
            </h2>
          )}
          {settings.text && <p className="lede">{settings.text}</p>}
          {stats.length > 0 && (
            <dl className="stats">
              {stats.map((stat, index) => (
                <div key={index}>
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>
          )}
          {settings.note && <p className="note">{settings.note}</p>}
        </div>
      </div>
    </Block>
  )
}
