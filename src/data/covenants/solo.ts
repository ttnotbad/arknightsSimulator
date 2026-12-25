import type { CovenantDef } from '@/types/domain'

export const covenant: CovenantDef = {
  id: 'solo',
  name: '独行',
  kind: 'extra',
  activateCount: 1,
  uniqueNames: true,
  summary: '仅 1 名不同名独行时生效',
}
