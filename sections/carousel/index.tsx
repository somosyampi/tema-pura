import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Art, Block, exampleBanner, SectionHead, type Props } from '../../src/shared'

export default function Carousel({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [1, 2, 3, 4].map((id) => exampleBanner(-id))
  if (!banners.length) return null
  const perView = settings.per_view ?? 3

  return (
    <Block settings={settings} className="gallery-rail">
      <SectionHead title={settings.title} text={settings.text} />
      <ul className="rail" data-ratio={settings.ratio} style={{ '--per-view': perView } as CSSProperties} aria-label={settings.title || 'Imagens'}>
        {banners.map((banner) => (
          <li key={banner.id}>
            <figure>
              <span className="rail-media">
                <Art banner={banner} storeUrl={store.base_url} sizes={`(min-width: 1100px) ${Math.round(100 / perView)}vw, (min-width: 700px) 40vw, 76vw`} />
              </span>
              {settings.captions && banner.name && <figcaption>{banner.name}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
    </Block>
  )
}
