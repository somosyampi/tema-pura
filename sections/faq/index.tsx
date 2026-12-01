import { Block, Emphasis, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Faq({ id, settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.question)
  if (!items.length) return null

  return (
    <Block settings={settings} className="faq">
      <div className="faq-inner" data-layout={settings.layout}>
        <header className="faq-head">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Emphasis text={settings.title} />
            </h2>
          )}
          {settings.text && <p className="lede">{settings.text}</p>}
          {settings.cta_label && (
            <Link href={route(settings.cta_link, store.base_url)} className="button button-alt">
              {settings.cta_label}
            </Link>
          )}
        </header>
        <div className="faq-list">
          {items.map((item, index) => (
            // `name` deixa uma pergunta aberta por vez, sem JavaScript.
            <details key={index} name={`faq-${id}`} open={index === 0 && settings.first_open}>
              <summary>
                {item.question}
                <span className="toggle" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Block>
  )
}
