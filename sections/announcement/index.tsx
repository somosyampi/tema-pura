import type { Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { lines, route, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

function payment({ payment_methods }: Store) {
  const pix = payment_methods.find((method) => method.type === 'pix')?.discount_percent
  const installments = payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free
  return [pix ? `${pix}% off no Pix` : null, installments && installments > 1 ? `Até ${installments}x sem juros` : null].filter((text): text is string => !!text)
}

export default function Announcement({ settings, store }: Props) {
  const messages = settings.text ? lines(settings.text) : payment(store)
  if (!messages.length) return null
  const colors = { '--notice-background': settings.background ?? undefined, '--notice-color': settings.color ?? undefined } as CSSProperties
  const list = (hidden?: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {messages.map((message, index) => (
        <li key={index}>{message}</li>
      ))}
    </ul>
  )
  const marquee = settings.marquee && messages.length > 0

  const body = (
    <div className="notice-track">
      {list()}
      {marquee && list(true)}
    </div>
  )

  return (
    <div className="notice" style={colors} data-only-home={settings.only_home || undefined} data-marquee={marquee || undefined}>
      {settings.link ? <Link href={route(settings.link, store.base_url)}>{body}</Link> : body}
    </div>
  )
}
