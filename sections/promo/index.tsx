import type { Banner } from '@useyampi/store-components/lib/home'
import { Actions, Art, Block, Emphasis, type Props } from '../../src/shared'

export default function Promo({ settings, store }: Props) {
  const [banner] = settings.banners as Banner[]

  return (
    <Block settings={settings} className="promo">
      <div className="promo-card" data-flip={settings.flip || undefined} data-align={settings.align} data-image={banner ? '' : undefined}>
        <div className="promo-text">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Emphasis text={settings.title} />
            </h2>
          )}
          {settings.text && <p className="lede">{settings.text}</p>}
          {settings.code && (
            <p className="coupon">
              <span>Cupom</span>
              <strong>{settings.code}</strong>
            </p>
          )}
          <Actions settings={settings} storeUrl={store.base_url} />
        </div>
        {banner ? (
          <div className="promo-media">
            <Art banner={banner} storeUrl={store.base_url} sizes="(min-width: 900px) 40vw, 92vw" portrait />
          </div>
        ) : (
          <span className="aura aura-small" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
      </div>
    </Block>
  )
}
