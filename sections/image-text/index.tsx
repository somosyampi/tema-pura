import type { Banner } from '@useyampi/store-components/lib/home'
import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import { Icon } from '../../src/icons'
import { Actions, bannerSize, Block, Emphasis, exampleBanner, lines, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function ImageText({ settings, store, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1)]
  const points = lines(settings.points)
  const pair = banners.length > 1

  return (
    <Block settings={settings} className="image-text">
      <div className="split" data-flip={settings.flip || undefined} data-media={banners.length ? '' : undefined}>
        {banners.length > 0 && (
          <div className="split-media" data-shape={settings.shape} data-pair={pair || undefined}>
            {banners.map((banner) => (
              <span key={banner.id} className="frame">
                <Image src={banner.image_url} alt={banner.name} {...bannerSize(banner)} sizes={pair ? '(min-width: 900px) 24vw, 46vw' : '(min-width: 900px) 46vw, 92vw'} />
              </span>
            ))}
          </div>
        )}
        <div className="split-text">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Emphasis text={settings.title} />
            </h2>
          )}
          {typeof settings.text === 'string' ? <Prose html={settings.text} /> : <RichText value={settings.text} />}
          {points.length > 0 && (
            <ul className="checks">
              {points.map((point) => (
                <li key={point}>
                  <Icon name="check" />
                  {point}
                </li>
              ))}
            </ul>
          )}
          <Actions settings={settings} storeUrl={store.base_url} />
        </div>
      </div>
    </Block>
  )
}
