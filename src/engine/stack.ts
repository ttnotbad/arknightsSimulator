import { CORE_COVENANT_IDS, EXTRA_COVENANT_IDS, STRATEGY_MAP } from '@/data'
import type {
  CovenantId,
  NextTurnReport,
  StackDelta,
  StackEffect,
  StrategyId,
  Trigger,
  UnitInstance,
} from '@/types/domain'
import { activatedIds, snapshotCovenants } from './activation'
import {
  backUnit,
  benchUnits,
  boardUnits,
  frontUnit,
  frontUnits,
  getOperator,
  getUnitCovenants,
  surroundingUnits,
} from './board'

const MAX_SELL_PRICE = 8
const MAX_EQUIPPED = 8

export interface SimulateOptions {
  includeCombatCaps?: boolean
  strategyId?: StrategyId | null
  shopLevel?: number
  round?: number
  strategyTargetUid?: string | null
  downedUids?: string[]
}

interface CapModifier {
  add: number
  factor: number
}

interface CombatContext {
  amplifiers: Map<string, { amount: number; sources: string[] }>
  capMods: Map<string, CapModifier>
  granted: Map<string, Set<string>>
}

function addDelta(
  deltas: StackDelta[],
  stacks: Partial<Record<CovenantId, number>>,
  covenantId: CovenantId,
  amount: number,
  source: string,
  phase: StackDelta['phase'],
) {
  if (amount === 0) return
  stacks[covenantId] = (stacks[covenantId] ?? 0) + amount
  deltas.push({ covenantId, amount, source, phase })
}

function scaleAmount(
  effect: StackEffect,
  elite: UnitInstance['elite'],
  units: UnitInstance[],
): number {
  const base = effect.amount[elite]
  if (!effect.scale) return base

  if (effect.scale === 'bench_count') {
    return base * benchUnits(units).length
  }

  if (effect.scale === 'board_sell_sum') {
    const sum = boardUnits(units).reduce((total, unit) => {
      const operator = getOperator(unit)
      return total + operator.sellPrice[unit.elite]
    }, 0)
    return base * sum
  }

  if (effect.scale === 'max_sell_price') {
    return base * MAX_SELL_PRICE
  }

  if (effect.scale === 'max_equipped') {
    return base * MAX_EQUIPPED
  }

  const ranks = new Set(
    boardUnits(units)
      .filter((unit) => getUnitCovenants(unit).includes('victoria'))
      .map((unit) => getOperator(unit).rank),
  )
  return base * ranks.size
}

function capModifierOf(context: CombatContext | undefined, unit: UnitInstance): CapModifier {
  return context?.capMods.get(unit.uid) ?? { add: 0, factor: 0 }
}

function modifiedCap(
  effect: StackEffect,
  elite: UnitInstance['elite'],
  stacker: UnitInstance,
  context?: CombatContext,
): number | undefined {
  if (!effect.cap) return undefined
  const base = effect.cap[elite]
  if (!context || effect.trigger !== 'combat') return base
  const modifier = capModifierOf(context, stacker)
  return Math.floor(base * (1 + modifier.factor)) + modifier.add
}

function effectAmount(
  effect: StackEffect,
  elite: UnitInstance['elite'],
  units: UnitInstance[],
  stacker: UnitInstance,
  context?: CombatContext,
): number {
  const cap = modifiedCap(effect, elite, stacker, context)
  if (effect.useCap && cap !== undefined) {
    return cap
  }

  let amount = scaleAmount(effect, elite, units)
  if (cap !== undefined) {
    amount = Math.min(amount, cap)
  }
  return amount
}

function stackEvents(effect: StackEffect, elite: UnitInstance['elite'], amount: number): number {
  if (amount <= 0) return 0
  const per = effect.amount[elite]
  if (effect.useCap && per > 0) {
    return Math.floor(amount / per)
  }
  return 1
}

function resolveTargets(
  effect: StackEffect,
  unit: UnitInstance,
  units: UnitInstance[],
  active: Set<CovenantId>,
  stacks: Partial<Record<CovenantId, number>>,
): CovenantId[] {
  const covenants = getUnitCovenants(unit)
  const target = effect.target

  if (target.type === 'covenants') {
    return target.ids.filter((id) => !target.requireActive || active.has(id))
  }

  if (target.type === 'own_active' || (target.type === 'own' && target.requireActive)) {
    return covenants.filter((id) => active.has(id))
  }

  if (target.type === 'own') {
    return covenants
  }

  if (target.type === 'front_active') {
    const front = frontUnit(units, unit)
    if (!front) return []
    return getUnitCovenants(front).filter((id) => active.has(id))
  }

  if (target.type === 'own_and_front_active' || target.type === 'own_and_back_active') {
    const ids = new Set(covenants.filter((id) => active.has(id)))
    const neighbor =
      target.type === 'own_and_front_active' ? frontUnit(units, unit) : backUnit(units, unit)
    if (neighbor) {
      for (const id of getUnitCovenants(neighbor)) {
        if (active.has(id)) ids.add(id)
      }
    }
    return [...ids]
  }

  if (target.type === 'highest_active') {
    const ranked = [...active].sort((a, b) => (stacks[b] ?? 0) - (stacks[a] ?? 0))
    return ranked[0] ? [ranked[0]] : []
  }

  if (target.type === 'active_core') {
    return CORE_COVENANT_IDS.filter((id) => active.has(id))
  }

  return EXTRA_COVENANT_IDS.filter((id) => active.has(id))
}

function applyAmiyaBonus(
  stacker: UnitInstance,
  covenantIds: CovenantId[],
  events: number,
  stacks: Partial<Record<CovenantId, number>>,
  deltas: StackDelta[],
  context: CombatContext | undefined,
  phase: StackDelta['phase'],
) {
  if (!context || phase !== 'combat' || events <= 0 || covenantIds.length === 0) return
  const amplifier = context.amplifiers.get(stacker.uid)
  if (!amplifier || amplifier.amount <= 0) return

  const extra = amplifier.amount * events
  const source = `${amplifier.sources.join('、')} → ${getOperator(stacker).name}`
  for (const covenantId of covenantIds) {
    addDelta(deltas, stacks, covenantId, extra, source, phase)
  }
}

function applyResolvedEffect(
  effect: StackEffect,
  unit: UnitInstance,
  units: UnitInstance[],
  stacks: Partial<Record<CovenantId, number>>,
  deltas: StackDelta[],
  notes: string[],
  source: string,
  phase: StackDelta['phase'],
  elite: UnitInstance['elite'] = unit.elite,
  context?: CombatContext,
) {
  const snapshots = snapshotCovenants(units, stacks)
  const active = activatedIds(snapshots)
  const amount = effectAmount(effect, elite, units, unit, context)
  if (effect.note) notes.push(`${source}：${effect.note}`)

  const targets = resolveTargets(effect, unit, units, active, stacks)
  for (const covenantId of targets) {
    addDelta(deltas, stacks, covenantId, amount, source, phase)
  }

  applyAmiyaBonus(
    unit,
    targets,
    stackEvents(effect, elite, amount),
    stacks,
    deltas,
    context,
    phase,
  )
}

function applyAcquireEffects(
  unit: UnitInstance,
  units: UnitInstance[],
  stacks: Partial<Record<CovenantId, number>>,
  deltas: StackDelta[],
  notes: string[],
  sourcePrefix: string,
) {
  const operator = getOperator(unit)
  const effects = operator.effects[unit.elite].filter((effect) => effect.trigger === 'acquire')
  for (const effect of effects) {
    applyResolvedEffect(
      effect,
      unit,
      units,
      stacks,
      deltas,
      notes,
      `${sourcePrefix}${operator.name}`,
      'acquire',
    )
  }
}

function addCapModifier(
  capMods: Map<string, CapModifier>,
  unit: UnitInstance,
  patch: Partial<CapModifier>,
) {
  const current = capMods.get(unit.uid) ?? { add: 0, factor: 0 }
  capMods.set(unit.uid, {
    add: current.add + (patch.add ?? 0),
    factor: current.factor + (patch.factor ?? 0),
  })
}

function matchesCapCovenants(unit: UnitInstance, covenantIds?: CovenantId[]): boolean {
  if (!covenantIds?.length) return true
  const owned = getUnitCovenants(unit)
  return covenantIds.some((id) => owned.includes(id))
}

function sharesCovenant(left: UnitInstance, right: UnitInstance): boolean {
  const owned = new Set(getUnitCovenants(left))
  return getUnitCovenants(right).some((id) => owned.has(id))
}

function findUnit(units: UnitInstance[], uid: string | null | undefined): UnitInstance | undefined {
  if (!uid) return undefined
  return units.find((unit) => unit.uid === uid)
}

function buildCombatContext(
  units: UnitInstance[],
  notes: string[],
  options: SimulateOptions,
): CombatContext {
  const amplifiers = new Map<string, { amount: number; sources: string[] }>()
  const capMods = new Map<string, CapModifier>()
  const granted = new Map<string, Set<string>>()

  for (const unit of boardUnits(units)) {
    const operator = getOperator(unit)
    const effects = operator.effects[unit.elite].filter((effect) => effect.trigger === 'combat')

    for (const effect of effects) {
      if (effect.action === 'amplify_front_combat_stack') {
        const front = frontUnit(units, unit)
        if (!front) continue
        const current = amplifiers.get(front.uid) ?? { amount: 0, sources: [] }
        current.amount += effect.amount[unit.elite]
        current.sources.push(operator.name)
        amplifiers.set(front.uid, current)
        notes.push(`${operator.name}：身前干员每次战斗叠层额外 +${effect.amount[unit.elite]}，不受上限影响`)
        continue
      }

      if (effect.action === 'raise_shared_covenant_cap') {
        for (const other of boardUnits(units)) {
          if (other.uid === unit.uid) continue
          if (!sharesCovenant(unit, other)) continue
          addCapModifier(capMods, other, { add: effect.amount[unit.elite] })
        }
        notes.push(`${operator.name}：同盟约其他干员战斗叠层上限 +${effect.amount[unit.elite]}`)
        continue
      }

      if (effect.action === 'raise_self_and_front_cap_factor') {
        const targets = [unit, frontUnit(units, unit)].filter(
          (item): item is UnitInstance => Boolean(item),
        )
        for (const target of targets) {
          if (!matchesCapCovenants(target, effect.capCovenants)) continue
          addCapModifier(capMods, target, { factor: effect.capFactor ?? 0 })
        }
        notes.push(`${operator.name}：自身及身前符合条件的干员战斗叠层上限 +${Math.round((effect.capFactor ?? 0) * 100)}%`)
        continue
      }

      if (effect.action === 'raise_surround_cap_factor') {
        for (const other of surroundingUnits(units, unit)) {
          addCapModifier(capMods, other, { factor: effect.capFactor ?? 0 })
        }
        notes.push(`${operator.name}：周围八格干员战斗叠层上限 +${Math.round((effect.capFactor ?? 0) * 100)}%`)
      }
    }
  }

  if (options.strategyId === 'jianlei') {
    const target = findUnit(units, options.strategyTargetUid)
    const round = Math.max(1, options.round ?? 1)
    if (target) {
      addCapModifier(capMods, target, { add: round })
      notes.push(`坚雷【正直教官】：${getOperator(target).name} 战斗叠层上限 +${round}`)
    } else {
      notes.push('坚雷【正直教官】：请选择一名干员')
    }
  }

  return { amplifiers, capMods, granted }
}

function applyUnitPhase(
  trigger: Trigger,
  unit: UnitInstance,
  units: UnitInstance[],
  stacks: Partial<Record<CovenantId, number>>,
  deltas: StackDelta[],
  notes: string[],
  context?: CombatContext,
  sourcePrefix = '',
) {
  const operator = getOperator(unit)
  const effects = operator.effects[unit.elite].filter((effect) => effect.trigger === trigger)

  for (const effect of effects) {
    if (unit.zone === 'bench' && !effect.worksOnBench) continue
    if (unit.zone !== 'board' && !effect.worksOnBench) continue

    if (
      effect.action === 'amplify_front_combat_stack' ||
      effect.action === 'raise_shared_covenant_cap' ||
      effect.action === 'raise_self_and_front_cap_factor' ||
      effect.action === 'raise_surround_cap_factor'
    ) {
      continue
    }

    if (effect.action === 'trigger_front_acquire') {
      const range = effect.range ?? 1
      for (const front of frontUnits(units, unit, range)) {
        applyAcquireEffects(front, units, stacks, deltas, notes, `${sourcePrefix}${operator.name} → `)
      }
      continue
    }

    if (effect.action === 'grant_front_skill_stack') {
      const front = frontUnit(units, unit)
      if (!front) continue
      const grantKey = `${effect.grantKey ?? 'warfarin'}:${unit.elite}`
      const granted = context?.granted.get(front.uid) ?? new Set<string>()
      if (granted.has(grantKey)) {
        notes.push(`${operator.name} → ${getOperator(front).name}：同阶华法琳特质只生效一次`)
        continue
      }
      granted.add(grantKey)
      context?.granted.set(front.uid, granted)

      applyResolvedEffect(
        {
          ...effect,
          trigger: 'combat',
          target: { type: 'own_active' },
          useCap: true,
        },
        front,
        units,
        stacks,
        deltas,
        notes,
        `${sourcePrefix}${operator.name} → ${getOperator(front).name}`,
        'combat',
        unit.elite,
        context,
      )
      continue
    }

    applyResolvedEffect(
      effect,
      unit,
      units,
      stacks,
      deltas,
      notes,
      `${sourcePrefix}${operator.name}`,
      trigger,
      unit.elite,
      context,
    )
  }
}

function applyPhase(
  trigger: Trigger,
  units: UnitInstance[],
  stacks: Partial<Record<CovenantId, number>>,
  deltas: StackDelta[],
  notes: string[],
  context?: CombatContext,
) {
  for (const unit of units) {
    applyUnitPhase(trigger, unit, units, stacks, deltas, notes, context)
  }
}

function applySupportCovenant(
  units: UnitInstance[],
  stacks: Partial<Record<CovenantId, number>>,
  deltas: StackDelta[],
) {
  const snapshots = snapshotCovenants(units, stacks)
  const support = snapshots.find((item) => item.id === 'support')
  if (!support?.activated) return

  const amount = support.upgraded ? 4 : 2
  for (const snapshot of snapshots) {
    if (snapshot.activated) {
      addDelta(deltas, stacks, snapshot.id, amount, '助力盟约', 'covenant')
    }
  }
}

function warfarinAmount(shopLevel: number): number {
  return 1 + (shopLevel >= 3 ? 1 : 0) + (shopLevel >= 5 ? 1 : 0)
}

function applyWarfarinStrategy(
  units: UnitInstance[],
  stacks: Partial<Record<CovenantId, number>>,
  deltas: StackDelta[],
  notes: string[],
  shopLevel: number,
) {
  const amount = warfarinAmount(shopLevel)
  const snapshots = snapshotCovenants(units, stacks)
  const active = activatedIds(snapshots)
  const byRank = new Map<number, UnitInstance[]>()

  for (const unit of boardUnits(units)) {
    const rank = getOperator(unit).rank
    const group = byRank.get(rank) ?? []
    group.push(unit)
    byRank.set(rank, group)
  }

  notes.push(`华法琳【重点监护】：按每个等阶收益最高的干员估算，当前每名 +${amount}`)

  for (const [rank, group] of [...byRank.entries()].sort((a, b) => a[0] - b[0])) {
    const ranked = group
      .map((unit) => ({
        unit,
        covenants: getUnitCovenants(unit).filter((id) => active.has(id)),
      }))
      .filter((item) => item.covenants.length > 0)
      .sort((left, right) => right.covenants.length - left.covenants.length)

    const pick = ranked[0]
    if (!pick) continue

    const source = `华法琳【重点监护】 → ${getOperator(pick.unit).name}（${rank}阶）`
    for (const covenantId of pick.covenants) {
      addDelta(deltas, stacks, covenantId, amount, source, 'battle_start')
    }
  }
}

function applySussurroStrategy(
  units: UnitInstance[],
  stacks: Partial<Record<CovenantId, number>>,
  deltas: StackDelta[],
  notes: string[],
  targetUid: string | null | undefined,
) {
  const target = findUnit(units, targetUid)
  if (!target) {
    notes.push('苏苏洛【强制休整】：请选择一名干员')
    return
  }

  notes.push(`苏苏洛【强制休整】：${getOperator(target).name} 的休整期结束特质额外触发一次`)
  applyUnitPhase('rest_end', target, units, stacks, deltas, notes, undefined, '苏苏洛【强制休整】 → ')
}

function applyClementiaStrategy(
  units: UnitInstance[],
  stacks: Partial<Record<CovenantId, number>>,
  deltas: StackDelta[],
  notes: string[],
  downedUids: string[],
) {
  const snapshots = snapshotCovenants(units, stacks)
  const aegir = snapshots.find((item) => item.id === 'aegir')
  if (!aegir?.activated) {
    notes.push('克莱门莎【崇高牺牲】：阿戈尔盟约未激活')
    return
  }

  if (downedUids.length === 0) {
    notes.push('克莱门莎【崇高牺牲】：请勾选本场会倒下的阿戈尔干员')
    return
  }

  for (const uid of downedUids) {
    const unit = findUnit(units, uid)
    if (!unit || unit.zone !== 'board') continue
    if (!getUnitCovenants(unit).includes('aegir')) continue
    const operator = getOperator(unit)
    addDelta(
      deltas,
      stacks,
      'aegir',
      operator.rank,
      `克莱门莎【崇高牺牲】 → ${operator.name}`,
      'strategy',
    )
  }
}

export function simulateNextTurn(
  units: UnitInstance[],
  currentStacks: Partial<Record<CovenantId, number>>,
  options: SimulateOptions = {},
): NextTurnReport {
  const stacks: Partial<Record<CovenantId, number>> = { ...currentStacks }
  const deltas: StackDelta[] = []
  const notes: string[] = [
    '当前结果覆盖进入休整期、休整期结束、助力盟约，以及战斗期可达到的叠层上限。获得时特质默认不计入，除非被铃兰等效果再次触发。',
    '身前指朝向方向的格子，身后指朝向反方向的格子。转职会让干员获得额外盟约，并计入所属盟约与激活人数。',
    '阿米娅会让身前干员每次战斗叠层额外增加，且不受上限影响。同阶华法琳赋予同一人时只生效一次，普通与精锐可以叠加。',
    '维多利亚、炎、伊比利亚的休整期结束叠层按最大层数估算：有上限的取上限，旅骨按售价 8，涤火杰西卡按 8 名携带装备的干员。',
  ]

  const strategy = options.strategyId ? STRATEGY_MAP[options.strategyId] : undefined
  if (strategy) {
    notes.push(`当前策略：${strategy.leader}【${strategy.name}】`)
  }

  applyPhase('rest_enter', units, stacks, deltas, notes)
  applyPhase('rest_end', units, stacks, deltas, notes)
  if (options.strategyId === 'sussurro') {
    applySussurroStrategy(units, stacks, deltas, notes, options.strategyTargetUid)
  }
  applySupportCovenant(units, stacks, deltas)
  applyPhase('battle_start', units, stacks, deltas, notes)
  if (options.strategyId === 'warfarin') {
    applyWarfarinStrategy(units, stacks, deltas, notes, options.shopLevel ?? 1)
  }
  const combatContext = buildCombatContext(units, notes, options)
  applyPhase('combat', units, stacks, deltas, notes, combatContext)
  if (options.strategyId === 'clementia') {
    applyClementiaStrategy(units, stacks, deltas, notes, options.downedUids ?? [])
  }

  const gained: Partial<Record<CovenantId, number>> = {}
  for (const delta of deltas) {
    gained[delta.covenantId] = (gained[delta.covenantId] ?? 0) + delta.amount
  }

  return {
    snapshots: snapshotCovenants(units, currentStacks),
    deltas,
    gained,
    nextStacks: stacks,
    notes: [...new Set(notes)],
  }
}
