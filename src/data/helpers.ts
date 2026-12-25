import type { CovenantId, EliteState, OperatorDef, Rank, StackEffect } from '@/types/domain'

export function prices(rank: Rank): Record<EliteState, number> {
  return { normal: rank, elite: rank }
}

export function both(
  effect: Omit<StackEffect, 'amount'> & { normal: number; elite: number },
): Record<EliteState, StackEffect[]> {
  const { normal, elite, ...rest } = effect
  return {
    normal: [{ ...rest, amount: { normal, elite } }],
    elite: [{ ...rest, amount: { normal: elite, elite } }],
  }
}

export function op(
  partial: Omit<OperatorDef, 'sellPrice' | 'effects' | 'avatar' | 'charId'> & {
    charId?: string
    avatar?: string
    effects: Record<EliteState, StackEffect[]>
  },
): OperatorDef {
  return {
    ...partial,
    charId: partial.charId ?? partial.id,
    avatar: partial.avatar ?? `/avatars/${partial.id}.png`,
    sellPrice: prices(partial.rank),
  }
}

export const restEndCovenants = (
  ids: CovenantId[],
  normal: number,
  elite: number,
  extra?: Partial<StackEffect>,
): Record<EliteState, StackEffect[]> =>
  both({
    trigger: 'rest_end',
    target: { type: 'covenants', ids, requireActive: true },
    normal,
    elite,
    ...extra,
  })
