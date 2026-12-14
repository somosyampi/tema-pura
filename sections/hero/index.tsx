import type { Banner } from '@useyampi/store-components/lib/home'
import { useId, type CSSProperties } from 'react'
import { Icon } from '../../src/icons'
import { Actions, Art, Emphasis, exampleBanner, lines, type Props } from '../../src/shared'

function Carousel({ banners, storeUrl }: { banners: Banner[]; storeUrl: string }) {
  const id = useId()
  const slides = banners.map((banner, index) => <Art key={banner.id} banner={banner} storeUrl={storeUrl} sizes="100vw" priority={index === 0} className="hero-banner" />)
  if (slides.length < 2) return <div className="hero-art">{slides}</div>

  return (
    // ponytail: sem troca automática, que pede JavaScript; cada marcador é um link para a arte dele.
    <div className="hero-carousel" style={{ '--slides': banners.length } as CSSProperties}>
      <div className="hero-slides" role="region" aria-label="Destaques" tabIndex={0}>
        {banners.map((banner, index) => (
          <div key={banner.id} id={`${id}-${index}`}>
            {slides[index]}
          </div>
        ))}
      </div>
      <nav className="hero-dots" aria-label="Destaques">
        {banners.map((banner, index) => (
          <a key={banner.id} href={`#${id}-${index}`} aria-label={`Ir para o banner ${index + 1} de ${banners.length}`} />
        ))}
      </nav>
    </div>
  )
}

export default function Hero({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners
  const layout = settings.layout ?? 'split'
  if (layout === 'banner') {
    const shown = banners.length || !preview ? banners : [exampleBanner(-1)]
    return shown.length > 0 && <Carousel banners={shown} storeUrl={store.base_url} />
  }

  const [banner] = banners
  const seals = lines(settings.seals)
  const colors = { '--block-bg': settings.background ?? undefined, '--block-text': settings.text_color ?? undefined } as CSSProperties

  return (
    <section className="hero" data-layout={layout} data-height={settings.height} data-align={settings.align} data-image={banner ? '' : undefined} style={colors}>
      <div className="hero-text">
        {settings.eyebrow && (
          <p className="eyebrow pill">
            <Icon name="leaf" />
            {settings.eyebrow}
          </p>
        )}
        <h2>
          {lines(settings.title).map((line) => (
            <span key={line}>
              <Emphasis text={line} />
            </span>
          ))}
        </h2>
        {settings.text && <p className="lede">{settings.text}</p>}
        <Actions settings={settings} storeUrl={store.base_url} />
        {seals.length > 0 && (
          <ul className="hero-seals">
            {seals.map((seal) => (
              <li key={seal}>
                <Icon name="check" />
                {seal}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="hero-media" data-shape={settings.shape}>
        {banner ? (
          <Art banner={banner} storeUrl={store.base_url} sizes={layout === 'split' ? '(min-width: 900px) 42vw, 92vw' : '100vw'} priority portrait={layout === 'split'} />
        ) : (
          <span className="aura" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
      </div>
    </section>
  )
}
