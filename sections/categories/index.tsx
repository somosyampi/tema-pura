import { https } from '@useyampi/store-components/lib/home'
import type { CategoryValue, Store } from '@useyampi/storefront-core/model'
import { Block, EXAMPLE_IMAGE, SectionHead, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const EXAMPLES = ['Limpeza', 'Tratamento', 'Hidratação', 'Proteção solar'].map((name, index) => ({ id: -index - 1, name, href: '/', cover: EXAMPLE_IMAGE }))

function tiles(store: Store, items: { category: CategoryValue | null; image: { url: string } | null }[]) {
  const covers = new Map(store.categories.flatMap((category) => [category, ...(category.children?.data ?? [])]).map((category) => [category.id, category.category_cover]))
  return items.flatMap(({ category, image }) => {
    if (!category) return []
    const cover = image?.url ?? covers.get(category.id)
    return [{ id: category.id, name: category.name, href: `/${category.slug}`, cover: cover ? https(cover) : null }]
  })
}

export default function Categories({ settings, store, preview }: Props) {
  const found = tiles(store, settings.items)
  const categories = found.length || !preview ? found : EXAMPLES
  if (!categories.length) return null
  const style = settings.style ?? 'circle'

  return (
    <Block settings={settings} className="categories">
      <SectionHead title={settings.title} text={settings.text} align={settings.align} />
      <ul className="category-list" data-style={style} data-align={settings.align}>
        {categories.map((category) => (
          <li key={category.id}>
            <Link href={category.href}>
              {style !== 'chip' && (
                <span className="category-cover">
                  {category.cover ? <Image src={category.cover} alt="" fill sizes="(min-width: 900px) 220px, 40vw" /> : <span className="category-initial">{category.name.slice(0, 1)}</span>}
                </span>
              )}
              <span className="category-name">{category.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Block>
  )
}
