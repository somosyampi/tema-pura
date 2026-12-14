import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import type { CSSProperties } from 'react'
import { Actions, Block, SectionHead, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Routine({ settings, store }: Props) {
  const steps = (settings.steps as Settings[]).filter((step) => step.title || step.text)
  if (!steps.length) return null

  return (
    <Block settings={settings} className="routine">
      <SectionHead eyebrow={settings.eyebrow} title={settings.title} text={settings.text} align="center" />
      <ol className="steps" data-layout={settings.layout} style={{ '--steps': steps.length } as CSSProperties}>
        {steps.map((step, index) => (
          <li key={index} className="step">
            <span className="step-number" aria-hidden="true">
              {index + 1}
            </span>
            <div className="step-body">
              {step.label && <p className="eyebrow">{step.label}</p>}
              {step.title && <h3>{step.title}</h3>}
              {step.text && <p>{step.text}</p>}
              {(step.products as CardProduct[]).length > 0 && (
                <ul className="step-products">
                  {(step.products as CardProduct[]).map((product) => (
                    <li key={product.id}>
                      <Link href={`/produto/${product.slug}`}>
                        <span className="step-media">{product.images.data[0] && <Image src={product.images.data[0].url} alt="" fill sizes="64px" />}</span>
                        <div className="step-info">
                          <span className="step-name">{product.name}</span>
                          <Price prices={product.prices.data} />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
      <Actions settings={settings} storeUrl={store.base_url} />
    </Block>
  )
}
