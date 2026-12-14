import type { Banner } from '@useyampi/store-components/lib/home'
import { toRoute } from '@useyampi/store-components/lib/routes'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { Icon } from './icons'
import { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

export const lines = (text: string | null) => (text ?? '').split('\n').map((line) => line.trim()).filter(Boolean)

export function Emphasis({ text }: { text: string | null }) {
  return (text ?? '').split(/\*([^*]+)\*/).map((part, index) => (index % 2 ? <em key={index}>{part}</em> : <Fragment key={index}>{part}</Fragment>))
}

export const route = (link: string | null, storeUrl: string) => toRoute(link || '/', storeUrl)

export function Block({ settings, className, children, style }: { settings: Settings; className: string; children: ReactNode; style?: CSSProperties }) {
  const colors = { '--block-bg': settings.background ?? undefined, '--block-text': settings.text_color ?? undefined, ...style } as CSSProperties

  return (
    <section className={`block ${className}`} data-space={settings.spacing ?? undefined} data-panel={settings.background || settings.panel ? '' : undefined} style={colors}>
      {children}
    </section>
  )
}

type Head = { eyebrow?: string | null; title?: string | null; text?: string | null; link?: { label: string; href: string } | null; align?: string }

export function SectionHead({ eyebrow, title, text, link, align = 'left' }: Head) {
  if (!eyebrow && !title && !text && !link) return null

  return (
    <header className="head" data-align={align}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && (
          <h2>
            <Emphasis text={title} />
          </h2>
        )}
        {text && <p className="lede">{text}</p>}
      </div>
      {link && (
        <Link href={link.href} className="more">
          {link.label}
          <Icon name="arrow" />
        </Link>
      )}
    </header>
  )
}

export function Actions({ settings, storeUrl }: { settings: Settings; storeUrl: string }) {
  const primary = settings.cta_label && { label: settings.cta_label as string, href: route(settings.cta_link, storeUrl) }
  const secondary = settings.cta2_label && { label: settings.cta2_label as string, href: route(settings.cta2_link, storeUrl) }
  if (!primary && !secondary) return null

  return (
    <p className="actions">
      {primary && (
        <Link href={primary.href} className="button">
          {primary.label}
        </Link>
      )}
      {secondary && (
        <Link href={secondary.href} className="button button-alt">
          {secondary.label}
        </Link>
      )}
    </p>
  )
}

const WIDE = { width: 1440, height: 640 }
const PORTRAIT = { width: 800, height: 1000 }

export const bannerSize = (banner: Banner, art: 'desktop' | 'mobile' = 'desktop', fallback = PORTRAIT) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; storeUrl: string; sizes: string; priority?: boolean; className?: string; portrait?: boolean }

export function Art({ banner, storeUrl, sizes, priority = false, className, portrait = false }: ArtProps) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...bannerSize(banner, 'desktop', portrait ? PORTRAIT : WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...bannerSize(banner, 'mobile') }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return banner.link ? (
    <Link href={toRoute(banner.link, storeUrl)} className="art-link">
      {picture}
    </Link>
  ) : (
    picture
  )
}

export const TONES = ['mint', 'peach', 'lilac', 'sand']
export const toneOf = (value: string | null | undefined, index: number) => (value && value !== 'auto' ? value : TONES[index % TONES.length])
