import type { Banner } from '@yampi/store-components/lib/home'
import { toRoute } from '@yampi/store-components/lib/routes'
import type { CSSProperties } from 'react'
import { Block, exampleBanner, SectionHead, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Carousel({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [1, 2, 3, 4].map((id) => exampleBanner(-id))
  if (!banners.length) return null
  const perView = settings.per_view ?? 3

  return (
    <Block settings={settings} className="gallery-rail">
      <SectionHead title={settings.title} text={settings.text} />
      <ul className="rail" data-ratio={settings.ratio} style={{ '--per-view': perView } as CSSProperties} aria-label={settings.title || 'Imagens'}>
        {banners.map((banner) => {
          const figure = (
            <figure>
              <span className="rail-media">
                <Image src={banner.mobile_image_url ?? banner.image_url} alt={banner.name} fill sizes={`(min-width: 900px) ${Math.round(100 / perView)}vw, 78vw`} />
              </span>
              {settings.captions && banner.name && <figcaption>{banner.name}</figcaption>}
            </figure>
          )

          return <li key={banner.id}>{banner.link ? <Link href={toRoute(banner.link, store.base_url)}>{figure}</Link> : figure}</li>
        })}
      </ul>
    </Block>
  )
}
