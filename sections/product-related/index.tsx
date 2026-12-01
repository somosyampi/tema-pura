import { Products } from '../../src/card'
import { Hint, SectionHead, type Props } from '../../src/shared'

export default function ProductRelated({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const { similars } = model.product
  if (!similars.length) return preview && <Hint>Este produto não tem produtos relacionados. A seção aparece nos que têm.</Hint>

  return (
    <section className="page related">
      <SectionHead title={settings.title} />
      <Products products={similars} columns={settings.columns} layout={settings.layout} label={settings.title ?? undefined} />
    </section>
  )
}
