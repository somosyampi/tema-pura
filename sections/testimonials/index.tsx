import { Rating } from '@useyampi/store-components/rating'
import type { ReviewValue } from '@useyampi/storefront-core/model'
import { Block, SectionHead, toneOf, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

type Quote = { quote: string; name: string; detail: string | null; rating: number; product?: { name: string; slug: string } | null }

const fromReview = (review: ReviewValue): Quote => ({ quote: review.message, name: review.name, detail: null, rating: review.rating, product: review.product })

export default function Testimonials({ settings }: Props) {
  const reviews = settings.reviews as ReviewValue[]
  const quotes: Quote[] = reviews.length ? reviews.map(fromReview) : (settings.items as Settings[]).filter((item) => item.quote).map((item) => ({ quote: item.quote, name: item.name ?? '', detail: item.detail, rating: item.rating ?? 5 }))
  if (!quotes.length) return null

  return (
    <Block settings={settings} className="testimonials">
      <SectionHead eyebrow={settings.eyebrow} title={settings.title} />
      <ul className={settings.layout === 'carousel' ? 'quotes rail' : 'quotes'}>
        {quotes.map((quote, index) => (
          <li key={index} className="quote" data-tone={toneOf(null, index)}>
            <Rating value={quote.rating} />
            <blockquote>{quote.quote}</blockquote>
            <p className="byline">
              <strong>{quote.name}</strong>
              {quote.detail && <span>{quote.detail}</span>}
              {quote.product && <Link href={`/produto/${quote.product.slug}`}>{quote.product.name}</Link>}
            </p>
          </li>
        ))}
      </ul>
    </Block>
  )
}
