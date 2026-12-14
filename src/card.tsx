import { quickBuySku } from '@useyampi/store-components/lib/cart'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Flags } from '@useyampi/store-components/flags'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import { createContext, use, type CSSProperties } from 'react'
import type { Settings } from './shared'
import Image from './shims/image'
import Link from './shims/link'

export const CARD_LABELS = { add: 'Adicionar {name} à sacola' }

export const ThemeSettings = createContext<Settings>({})

type Card = CardProduct & { brand?: { data?: { name?: string } } }

const sizesFor = (columns: number, mobile: number, rail: boolean) =>
  rail ? `(min-width: 1100px) ${Math.round(1320 / columns)}px, (min-width: 700px) 38vw, 56vw` : `(min-width: 1100px) ${Math.round(1320 / columns)}px, (min-width: 700px) ${Math.round(96 / Math.min(columns, 4))}vw, ${Math.round(92 / mobile)}vw`

export function ProductCard({ product, sizes, eager = false }: { product: Card; sizes: string; eager?: boolean }) {
  const settings = use(ThemeSettings)
  const prices = product.prices.data
  const [first, second] = product.images.data
  const quick = settings.quick_buy !== false ? quickBuySku(product) : null
  const installments = prices.installments?.data?.text
  const brand = product.brand?.data?.name
  const swap = settings.card_hover === 'swap' && second

  return (
    <li className="card">
      <Link href={`/produto/${product.slug}`} className="card-link">
        <span className="card-media">
          {first && <Image src={first.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />}
          {swap && <Image className="card-alt" src={second.url} alt="" fill sizes={sizes} loading="lazy" />}
          {prices.has_promotion && prices.percent_discount >= 1 && <span className="card-tag">−{Math.round(prices.percent_discount)}%</span>}
          <Flags flags={product.flags?.data} />
        </span>
        {brand && <span className="card-brand">{brand}</span>}
        <span className="card-name">{product.name}</span>
        {product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} /> : null}
      </Link>
      <Price prices={prices} />
      {installments && <p className="card-installments">ou {installments}</p>}
      {quick && <QuickBuy skuId={quick} name={product.name} labels={CARD_LABELS} />}
    </li>
  )
}

type ProductsProps = { products: CardProduct[]; columns?: number; mobile?: number; layout?: string; eager?: number; label?: string }

export function Products({ products, columns = 4, mobile = 2, layout = 'grid', eager = 0, label }: ProductsProps) {
  const sizes = sizesFor(columns, mobile, layout === 'carousel')

  return (
    <ul className={layout === 'carousel' ? 'grid rail' : 'grid'} aria-label={label} style={{ '--cols': columns, '--cols-tablet': Math.min(columns, 4), '--cols-mobile': mobile } as CSSProperties}>
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} sizes={sizes} eager={index < eager} />
      ))}
    </ul>
  )
}
