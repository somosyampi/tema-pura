import { Video } from '@useyampi/store-components/video'
import { Block, EXAMPLE_IMAGE, Hint, SectionHead, type Props } from '../../src/shared'

export default function VideoSection({ settings, preview }: Props) {
  if (!settings.url && !preview) return null

  return (
    <Block settings={settings} className="video-block">
      <div className="video-inner" data-wide={settings.wide || undefined}>
        <SectionHead eyebrow={settings.eyebrow} title={settings.title} text={settings.text} align="center" />
        {settings.url ? (
          <Video url={settings.url} title={settings.title ?? ''} sizes="(min-width: 1100px) 1040px, 100vw" />
        ) : (
          <>
            <div className="video-example">
              <img src={EXAMPLE_IMAGE} alt="" />
            </div>
            <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>
          </>
        )}
      </div>
    </Block>
  )
}
