import type { CombatOperator } from '@/types/domain'
import { COMBAT_OPERATORS as SEASON_COMBAT_OPERATORS } from './combat.generated'
import { GUEST_COMBAT_OPERATORS } from './guest-combat.generated'

export const COMBAT_OPERATORS: CombatOperator[] = [...SEASON_COMBAT_OPERATORS, ...GUEST_COMBAT_OPERATORS]

export const COMBAT_OPERATOR_MAP = Object.fromEntries(
  COMBAT_OPERATORS.map((item) => [item.operatorId, item]),
) as Record<string, CombatOperator>
