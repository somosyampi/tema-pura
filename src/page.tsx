import { CartProvider } from '@useyampi/store-components/cart'
import { CookieNotice } from '@useyampi/store-components/cookie-notice'
import type { Model, SectionModel } from '@useyampi/storefront-core/model'
import { sections as registry } from '@useyampi/storefront-core/sections'
import type { GroupKind } from '@useyampi/storefront-core/theme'
import type { ReactNode } from 'react'
import { ThemeSettings } from './card'
import type { Settings } from './shared'

const CART_LABELS = { title: 'Sua sacola', close: 'Fechar sacola', empty: 'Sua sacola está vazia.', failed: 'Não foi possível atualizar a sacola. Tente novamente.' }

const cartOptions = (settings: Settings) => ({
  variant: settings.cart_layout as string,
  savings: { items: settings.cart_item_savings === true, total: settings.cart_savings === true },
  empty: {
    text: settings.cart_empty_text,
    action: settings.cart_empty_button ? { label: settings.cart_empty_button as string, href: (settings.cart_empty_link as string | null) || '/' } : undefined,
  },
})

function Sections({ model, sections = model.sections, group }: { model: Model; sections?: SectionModel[]; group?: GroupKind }) {
  return sections.map((section) => {
    const Own = registry[section.type]

    return (
      // @ts-expect-error
      <yampi-section key={section.id} data-id={section.id} data-type={section.type} data-group={group}>
        {Own && <Own id={section.id} settings={section.settings} store={model.store} model={model} preview={model.preview === true} />}
      </yampi-section>
    )
  })
}

function Site({ model, children }: { model: Model; children: ReactNode }) {
  const settings = model.settings as Settings

  return (
    <ThemeSettings value={settings}>
      <CartProvider checkout={model.store.checkout} labels={CART_LABELS} {...cartOptions(settings)}>
        <div className="site" data-cards={settings.card_style} data-hover={settings.card_hover}>
          {children}
        </div>
      </CartProvider>
    </ThemeSettings>
  )
}

export function PageSections({ model }: { model: Model }) {
  return (
    <Site model={model}>
      <Sections model={model} />
    </Site>
  )
}

function NotFound() {
  return (
    <div className="page not-found">
      <span className="orb" aria-hidden="true" />
      <p className="eyebrow">Erro 404</p>
      <h1>
        Esta página <em>evaporou</em>
      </h1>
      <p>O endereço pode ter mudado ou o produto saiu de linha.</p>
      <a href="/" className="button">
        Voltar para a loja
      </a>
    </div>
  )
}

export function Page({ model }: { model: Model }) {
  const { store } = model

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Site model={model}>
        <Sections model={model} sections={model.groups?.header ?? []} group="header" />
        <main id="conteudo" data-width={model.settings.page_layout === 'full' ? 'full' : undefined} className={model.page === 'home' ? 'home' : undefined}>
          {model.page === 'home' && <h1 className="sr-only">{store.name}</h1>}
          {model.page === 'not-found' ? <NotFound /> : <Sections model={model} />}
        </main>
        <Sections model={model} sections={model.groups?.footer ?? []} group="footer" />
      </Site>
      {store.cookies && <CookieNotice href={`/atendimento/${store.cookies.slug}`} />}
      <script type="module" src={__CLIENT_SCRIPT__} />
    </>
  )
}

declare const __CLIENT_SCRIPT__: string
