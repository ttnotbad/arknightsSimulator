import type { CovenantDef } from '@/types/domain'

export const covenant: CovenantDef = {
  id: 'skill',
  name: '绝技',
  kind: 'extra',
  activateCount: 2,
  uniqueNames: false,
  summary: '按精锐干员人数激活',
}
