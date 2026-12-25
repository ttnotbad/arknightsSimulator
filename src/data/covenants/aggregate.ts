import type { CovenantDef } from '@/types/domain'

export const covenant: CovenantDef = {
  id: 'aggregate',
  name: '聚合',
  kind: 'extra',
  activateCount: 2,
  upgradeCount: 3,
  summary: '聚合范围内回复生命与元素损伤',
}
