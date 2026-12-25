import type { CovenantDef } from '@/types/domain'

export const covenant: CovenantDef = {
  id: 'support',
  name: '助力',
  kind: 'extra',
  activateCount: 2,
  upgradeCount: 3,
  summary: '休整期结束时为已激活盟约叠层',
}
