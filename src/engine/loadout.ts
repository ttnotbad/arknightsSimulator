import { BOSS_MAP, COMBAT_OPERATOR_MAP, EQUIPMENT_MAP } from '@/data'
import type {
  BossDef,
  BossReducedState,
  CombatBonus,
  CombatModule,
  CombatModuleLevel,
  DamageSimInput,
  EliteState,
  EquipmentDef,
} from '@/types/domain'

export function emptyBonus(): CombatBonus {
  return {
    flatAtk: 0,
    atkPct: 0,
    attackSpeed: 0,
    def: 0,
    res: 0,
    maxHp: 0,
    extraArtsScale: 0,
    extraArtsHits: 0,
    extraTrueScale: 0,
    penetrate: 0,
    defPenetrateFixed: 0,
    magicPenetrateFixed: 0,
    damageScale: 1,
    weakness: false,
    ignoreLordPenalty: false,
    descriptions: [],
    notes: [],
  }
}

export function selectedModule(input: DamageSimInput): { module: CombatModule; level: CombatModuleLevel } | null {
  if (input.elite !== 'elite') return null
  const combat = COMBAT_OPERATOR_MAP[input.operatorId]
  if (!combat?.modules.length) return null
  const moduleId = input.moduleId === undefined ? combat.defaultModuleId : input.moduleId
  if (!moduleId) return null
  const module = combat.modules.find((item) => item.id === moduleId)
  if (!module) return null
  const moduleLevel = input.guestRank === 5 ? 1 : combat.moduleLevel
  const levelKey = moduleLevel === 3 ? 3 : 1
  const level = module.levels[levelKey] ?? module.levels[1] ?? module.levels[3]
  if (!level) return null
  return { module, level }
}

export function equipSlotCount(operatorId: string, elite: EliteState) {
  if (operatorId === '618_acrbot') return elite === 'elite' ? 6 : 4
  return 2
}

export function resolveEquipment(ids: Array<string | null | undefined> = []): EquipmentDef[] {
  const remaining = ids
    .map((id) => (id ? EQUIPMENT_MAP[id] : undefined))
    .filter((item): item is EquipmentDef => Boolean(item))

  let merged = true
  while (merged) {
    merged = false
    for (let i = 0; i < remaining.length; i += 1) {
      for (let j = i + 1; j < remaining.length; j += 1) {
        const left = remaining[i]
        const right = remaining[j]
        if (left.id === right.id && !left.golden && left.goldenId && EQUIPMENT_MAP[left.goldenId]) {
          remaining[i] = EQUIPMENT_MAP[left.goldenId]
          remaining.splice(j, 1)
          merged = true
          break
        }
        if (left.fuseResultId && left.fuseWith === right.id && EQUIPMENT_MAP[left.fuseResultId]) {
          remaining[i] = EQUIPMENT_MAP[left.fuseResultId]
          remaining.splice(j, 1)
          merged = true
          break
        }
      }
      if (merged) break
    }
  }

  return remaining
}

export function equipmentCovenants(items: EquipmentDef[]) {
  const ids = items.map((item) => item.giveCovenant).filter((id): id is NonNullable<typeof id> => Boolean(id))
  const isomer = items.find((item) => item.name === '变形同构体')
  if (isomer) {
    for (const item of items) {
      if (item.name !== '变形同构体' && item.giveCovenant) ids.push(item.giveCovenant)
    }
  }
  return ids
}

export function selectedBoss(input: DamageSimInput): BossDef | null {
  return input.bossId ? (BOSS_MAP[input.bossId] ?? null) : null
}

export function bossReducedState(input: DamageSimInput, boss: BossDef | null): BossReducedState | null {
  if (!boss || !input.bossReduced) return null
  if (boss.blockedReduced && input.bossBlocked) return boss.blockedReduced
  return boss.reduced ?? null
}

export function mergeBonus(base: CombatBonus, extra: CombatBonus): CombatBonus {
  return {
    flatAtk: base.flatAtk + extra.flatAtk,
    atkPct: base.atkPct + extra.atkPct,
    attackSpeed: base.attackSpeed + extra.attackSpeed,
    def: base.def + extra.def,
    res: base.res + extra.res,
    maxHp: base.maxHp + extra.maxHp,
    extraArtsScale: base.extraArtsScale + extra.extraArtsScale * Math.max(1, extra.extraArtsHits),
    extraArtsHits: extra.extraArtsScale || extra.extraArtsHits ? 1 : base.extraArtsHits,
    extraTrueScale: base.extraTrueScale + extra.extraTrueScale,
    penetrate: Math.max(base.penetrate, extra.penetrate),
    defPenetrateFixed: base.defPenetrateFixed + extra.defPenetrateFixed,
    magicPenetrateFixed: base.magicPenetrateFixed + extra.magicPenetrateFixed,
    damageScale: base.damageScale * extra.damageScale,
    damageType: extra.damageType ?? base.damageType,
    weakness: base.weakness || extra.weakness,
    ignoreLordPenalty: base.ignoreLordPenalty || extra.ignoreLordPenalty,
    descriptions: [...base.descriptions, ...extra.descriptions],
    notes: [...base.notes, ...extra.notes],
  }
}
