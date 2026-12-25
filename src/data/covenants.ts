import type { CovenantDef, CovenantId } from '@/types/domain'
import { covenant as aegir } from './covenants/aegir'
import { covenant as agile } from './covenants/agile'
import { covenant as aggregate } from './covenants/aggregate'
import { covenant as arts } from './covenants/arts'
import { covenant as assault } from './covenants/assault'
import { covenant as assist } from './covenants/assist'
import { covenant as foresight } from './covenants/foresight'
import { covenant as harmony } from './covenants/harmony'
import { covenant as hold } from './covenants/hold'
import { covenant as iberia } from './covenants/iberia'
import { covenant as investor } from './covenants/investor'
import { covenant as kazimierz } from './covenants/kazimierz'
import { covenant as kjerag } from './covenants/kjerag'
import { covenant as leithanien } from './covenants/leithanien'
import { covenant as miracle } from './covenants/miracle'
import { covenant as precision } from './covenants/precision'
import { covenant as sargon } from './covenants/sargon'
import { covenant as siracusa } from './covenants/siracusa'
import { covenant as skill } from './covenants/skill'
import { covenant as solo } from './covenants/solo'
import { covenant as support } from './covenants/support'
import { covenant as swift } from './covenants/swift'
import { covenant as unyielding } from './covenants/unyielding'
import { covenant as ursus } from './covenants/ursus'
import { covenant as victoria } from './covenants/victoria'
import { covenant as yan } from './covenants/yan'

export const COVENANTS: CovenantDef[] = [
  yan,
  sargon,
  victoria,
  kjerag,
  aegir,
  siracusa,
  kazimierz,
  ursus,
  iberia,
  leithanien,
  precision,
  swift,
  agile,
  hold,
  support,
  foresight,
  miracle,
  investor,
  assault,
  unyielding,
  harmony,
  assist,
  solo,
  skill,
  aggregate,
  arts,
].map((item) => ({ ...item, icon: `/icons/covenant/${item.id}.png` }))

export const COVENANT_MAP = Object.fromEntries(
  COVENANTS.map((item) => [item.id, item]),
) as Record<CovenantId, CovenantDef>

export const CORE_COVENANT_IDS = COVENANTS.filter((item) => item.kind === 'core').map(
  (item) => item.id,
)

export const EXTRA_COVENANT_IDS = COVENANTS.filter((item) => item.kind === 'extra').map(
  (item) => item.id,
)
