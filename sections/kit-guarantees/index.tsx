import { LandingGuarantees } from '@useyampi/store-components/landing-guarantees'
import { Icon, isIcon } from '../../src/icons'
import type { Props } from '../../src/shared'

const ICON_NAMES: Record<string, string> = { return: 'recycle' }

function GuaranteeIcon({ name }: { name: string }) {
  const icon = ICON_NAMES[name] ?? name
  return isIcon(icon) && <Icon name={icon} />
}

export default function KitGuarantees({ settings, model }: Props) {
  return model.page === 'landing' && <LandingGuarantees settings={settings} icon={(name) => <GuaranteeIcon name={name} />} />
}
