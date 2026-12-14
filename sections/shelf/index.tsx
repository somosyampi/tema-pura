import type { CollectionValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Products } from '../../src/card'
import { Block, EXAMPLE_IMAGE, Hint, SectionHead, type Props } from '../../src/shared'

function Example({ settings }: Pick<Props, 'settings'>) {
  return (
    <Block settings={settings} className="shelf">
      <SectionHead eyebrow={settings.eyebrow} title={settings.title || 'Vitrine de coleção'} text={settings.text} />
      <ul className="grid" style={{ '--cols': settings.columns } as CSSProperties}>
        {[1, 2, 3, 4].map((id) => (
          <li key={id} className="card">
            <span className="card-media">
              <img className="example" src={EXAMPLE_IMAGE} alt="" />
            </span>
            <span className="card-name">Produto da coleção</span>
          </li>
        ))}
      </ul>
      <Hint>Escolha uma coleção para mostrar os produtos dela.</Hint>
    </Block>
  )
}

export default function Shelf({ settings, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  if (!collection?.products.length) return preview && <Example settings={settings} />
  const link = settings.link_label ? { label: settings.link_label, href: `/${collection.slug}/l` } : null

  return (
    <Block settings={settings} className="shelf">
      <SectionHead eyebrow={settings.eyebrow} title={settings.title || collection.name} text={settings.text} link={link} />
      <Products products={collection.products.slice(0, settings.limit ?? 8)} columns={settings.columns} mobile={settings.columns_mobile} layout={settings.layout} label={collection.name} />
    </Block>
  )
}
