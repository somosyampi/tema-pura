import { Payments } from '@useyampi/store-components/payments'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import type { CSSProperties } from 'react'
import { Icon, type IconName } from '../../src/icons'
import type { Props, Settings } from '../../src/shared'
import Link from '../../src/shims/link'

const NETWORKS: [IconName, string][] = [
  ['instagram', 'Instagram'],
  ['facebook', 'Facebook'],
  ['tiktok', 'TikTok'],
  ['youtube', 'YouTube'],
  ['pinterest', 'Pinterest'],
  ['twitter', 'X'],
]

const cnpj = (digits: string) => digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')

export default function Footer({ settings, store, model }: Props) {
  const style = (model.settings as Settings).footer_style ?? 'columns'
  const { company } = store
  const profiles = NETWORKS.flatMap(([network, label]) => (settings[network] && company.social[`${network}_url`] ? [{ network, label, url: company.social[`${network}_url`] as string }] : []))
  const whatsapp = settings.whatsapp ? company.whatsapp : null
  const phone = settings.phone ? company.phone : null
  const email = settings.email ? company.email : null
  const legal = [company.razao_social, company.cnpj && `CNPJ ${cnpj(company.cnpj)}`, company.address.full_address].filter(Boolean)
  const about = settings.text || store.description
  const intro = about && about !== store.name && <p className="footer-about">{about}</p>

  const social = profiles.length > 0 && (
    <ul className="social" aria-label="Redes sociais">
      {profiles.map((profile) => (
        <li key={profile.network}>
          <a href={profile.url} target="_blank" rel="noopener" aria-label={profile.label}>
            <Icon name={profile.network} />
          </a>
        </li>
      ))}
    </ul>
  )

  const contact = (whatsapp || phone || email) && (
    <ul className="contact">
      {whatsapp && (
        <li>
          <a href={whatsappUrl(whatsapp)} target="_blank" rel="noopener nofollow">
            <Icon name="whatsapp" />
            {whatsapp.formated_number}
          </a>
        </li>
      )}
      {phone && (
        <li>
          <a href={`tel:+55${phone.number.replace(/\D/g, '')}`}>
            <Icon name="phone" />
            {phone.formated_number}
          </a>
        </li>
      )}
      {email && (
        <li>
          <a href={`mailto:${email}`}>
            <Icon name="mail" />
            {email}
          </a>
        </li>
      )}
    </ul>
  )

  const bottom = (
    <div className="footer-bottom">
      <p className="footer-legal">
        © {store.name}
        {legal.length > 0 && ` · ${legal.join(' · ')}`}
      </p>
      {settings.payments && store.payments.length > 0 && <Payments payments={store.payments} />}
    </div>
  )

  if (style === 'minimal')
    return (
      <footer className="footer" data-style="minimal">
        <p className="footer-name">{store.name}</p>
        {intro}
        <nav aria-label="Links do rodapé">
          <ul className="footer-links">
            {store.categories.map((category) => (
              <li key={category.id}>
                <Link href={`/${category.slug}`}>{category.name}</Link>
              </li>
            ))}
            {store.pages.map((page) => (
              <li key={page.slug}>
                <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {contact}
        {social}
        {bottom}
      </footer>
    )

  return (
    <footer className="footer" data-style={style}>
      <div className="footer-grid">
        <div className="footer-brand">
          {style === 'columns' && <p className="footer-name">{store.name}</p>}
          {intro}
          {social}
        </div>

        {store.categories.length > 0 && (
          <nav aria-label="Categorias no rodapé">
            <h2>Categorias</h2>
            <ul>
              {store.categories.map((category) => (
                <li key={category.id}>
                  <Link href={`/${category.slug}`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {store.pages.length > 0 && (
          <nav aria-label="Atendimento">
            <h2>Atendimento</h2>
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {contact && (
          <div>
            <h2>Fale com a gente</h2>
            {contact}
          </div>
        )}
      </div>

      {style === 'brand' && (
        <p className="footer-wordmark" aria-hidden="true" style={{ '--chars': store.name.length } as CSSProperties}>
          {store.name}
        </p>
      )}
      {bottom}
    </footer>
  )
}
