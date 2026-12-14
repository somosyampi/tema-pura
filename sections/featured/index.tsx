import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Products } from '../../src/card'
import { Actions, Block, Emphasis, Hint, type Props } from '../../src/shared'

export default function Featured({ settings, store, preview }: Props) {
  const products = settings.products as CardProduct[]
  if (!products.length && !preview) return null

  return (
    <Block settings={settings} className="featured">
      <div className="featured-inner" data-flip={settings.flip || undefined}>
        <div className="featured-text">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && (
            <h2>
              <Emphasis text={settings.title} />
            </h2>
          )}
          {settings.text && <p className="lede">{settings.text}</p>}
          <Actions settings={settings} storeUrl={store.base_url} />
        </div>
        {products.length > 0 ? <Products products={products} columns={3} mobile={2} layout="carousel" label={settings.title ?? undefined} /> : <Hint>Escolha os produtos em destaque.</Hint>}
      </div>
    </Block>
  )
}
