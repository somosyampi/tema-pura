import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import { Actions, Block, Emphasis, type Props } from '../../src/shared'

export default function Text({ settings, store }: Props) {
  return (
    <Block settings={settings} className="text-block">
      <div className="text-inner" data-align={settings.align} data-narrow={settings.narrow || undefined}>
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        {settings.title && (
          <h2>
            <Emphasis text={settings.title} />
          </h2>
        )}
        {typeof settings.text === 'string' ? <Prose html={settings.text} /> : <RichText value={settings.text} />}
        <Actions settings={settings} storeUrl={store.base_url} />
      </div>
    </Block>
  )
}
