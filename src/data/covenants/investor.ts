import type { CovenantDef } from '@/types/domain'

export const covenant: CovenantDef = {
  id: 'investor',
  name: '投资人',
  kind: 'extra',
  activateCount: 3,
  benchCounts: true,
  summary: '获得时特质额外触发，整备区可参与激活',
}
