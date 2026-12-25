export type Rank = 1 | 2 | 3 | 4 | 5 | 6
export type EliteState = 'normal' | 'elite'
export type Zone = 'board' | 'bench'
export type Facing = 'left' | 'right' | 'up' | 'down'
export type CovenantKind = 'core' | 'extra'
export type TraitKind = 'stack_once' | 'stack_repeat' | 'combat' | 'prep' | 'special'

export type CovenantId =
  | 'yan'
  | 'sargon'
  | 'victoria'
  | 'kjerag'
  | 'aegir'
  | 'siracusa'
  | 'kazimierz'
  | 'ursus'
  | 'iberia'
  | 'leithanien'
  | 'precision'
  | 'swift'
  | 'agile'
  | 'hold'
  | 'support'
  | 'foresight'
  | 'miracle'
  | 'investor'
  | 'assault'
  | 'unyielding'
  | 'harmony'
  | 'assist'
  | 'solo'
  | 'skill'
  | 'aggregate'
  | 'arts'

export type Trigger =
  | 'rest_enter'
  | 'rest_end'
  | 'battle_start'
  | 'combat'
  | 'acquire'

export type StackTarget =
  | { type: 'covenants'; ids: CovenantId[]; requireActive: boolean }
  | { type: 'own'; requireActive: boolean }
  | { type: 'own_active' }
  | { type: 'own_and_front_active' }
  | { type: 'own_and_back_active' }
  | { type: 'front_active' }
  | { type: 'highest_active' }
  | { type: 'active_core' }
  | { type: 'active_extra' }

export type StackAction =
  | 'grant_front_skill_stack'
  | 'trigger_front_acquire'
  | 'amplify_front_combat_stack'
  | 'raise_shared_covenant_cap'
  | 'raise_self_and_front_cap_factor'
  | 'raise_surround_cap_factor'

export interface StackEffect {
  trigger: Trigger
  target: StackTarget
  amount: Record<EliteState, number>
  /** 按条件放大层数，例如整备区人数、售出价格 */
  scale?: 'bench_count' | 'board_sell_sum' | 'unique_rank_victoria' | 'max_sell_price' | 'max_equipped'
  cap?: Record<EliteState, number>
  /** 战斗期重复触发时按上限估算 */
  useCap?: boolean
  worksOnBench?: boolean
  action?: StackAction
  range?: number
  /** 同名赋予特质的识别键，同阶只生效一次 */
  grantKey?: string
  /** 叠层上限乘算修正，例如 0.75 表示 +75% */
  capFactor?: number
  /** 上限修正限定的盟约，满足其一即可 */
  capCovenants?: CovenantId[]
  note?: string
}

export type TileKind =
  | 'ground'
  | 'highland'
  | 'blocked'
  | 'floor'
  | 'start'
  | 'end'
  | 'teleport'
  | 'bench'
  | 'equip'
  | 'device'

export type TerrainKind = 'originium' | 'mire' | 'stealth' | 'optimize' | 'smog' | 'deepsea'

export type BuildableType = 'ALL' | 'MELEE' | 'RANGED' | 'NONE'

export interface MapCell {
  row: number
  col: number
  kind: TileKind
  tileKey: string
  height: 'high' | 'low'
  buildable: BuildableType
  terrain?: TerrainKind
  device?: string
}

export interface MapDevice {
  key: string
  name: string
  row: number
  col: number
  direction: string
}

export interface BattleMap {
  id: string
  name: string
  rows: number
  cols: number
  benchSize: number
  deployLimit?: number
  stageId?: string
  field?: number
  tags?: string[]
  cells?: MapCell[]
  devices?: MapDevice[]
}

export interface CovenantDef {
  id: CovenantId
  name: string
  kind: CovenantKind
  activateCount: number
  upgradeCount?: number
  benchCounts?: boolean
  uniqueNames?: boolean
  summary: string
  icon?: string
}

export interface OperatorDef {
  id: string
  charId: string
  name: string
  rank: Rank
  covenants: CovenantId[]
  traitKind: TraitKind
  traitText: Record<EliteState, string>
  sellPrice: Record<EliteState, number>
  avatar: string
  hidden?: boolean
  effects: Record<EliteState, StackEffect[]>
}

export interface UnitInstance {
  uid: string
  operatorId: string
  elite: EliteState
  zone: Zone
  row?: number
  col?: number
  facing?: Facing
  extraCovenant?: CovenantId
}

export interface CovenantSnapshot {
  id: CovenantId
  name: string
  kind: CovenantKind
  uniqueCount: number
  activateCount: number
  activated: boolean
  upgraded: boolean
  stacks: number
}

export type StrategyId = 'warfarin' | 'jianlei' | 'clementia' | 'sussurro'

export interface StrategyDef {
  id: StrategyId
  name: string
  leader: string
  kind: 'stack'
  mode: 'passive' | 'active'
  summary: string
}

export interface StackDelta {
  covenantId: CovenantId
  amount: number
  source: string
  phase: Trigger | 'covenant' | 'strategy'
}

export interface NextTurnReport {
  snapshots: CovenantSnapshot[]
  deltas: StackDelta[]
  gained: Partial<Record<CovenantId, number>>
  nextStacks: Partial<Record<CovenantId, number>>
  notes: string[]
}

export type DamageType = 'phys' | 'arts' | 'true' | 'heal'

export interface CombatStats {
  atk: number
  def: number
  res: number
  attackSpeed: number
  baseAttackTime: number
  maxHp: number
}

export interface CombatSkill {
  id: string
  name: string
  description: string
  skillType: string
  durationType: string
  duration: number
  infinite: boolean
  spCost: number
  initSp: number
  atkPct: number
  atkScale: number
  attackSpeed: number
  baseAttackTime: number
  hitCount: number
  ammo: number | null
  damageType?: DamageType
}

export interface CombatBonus {
  flatAtk: number
  atkPct: number
  attackSpeed: number
  def: number
  res: number
  maxHp: number
  extraArtsScale: number
  extraArtsHits: number
  extraTrueScale: number
  penetrate: number
  defPenetrateFixed: number
  magicPenetrateFixed: number
  damageScale: number
  damageType?: DamageType
  weakness: boolean
  ignoreLordPenalty: boolean
  skillCastAtkPct?: number
  skillCastAtkCap?: number
  perActivatedCovenantAtkPct?: number
  perActivatedCovenantCap?: number
  firstSecondsDamageScale?: number
  firstSeconds?: number
  farHitDamageScale?: number
  descriptions: string[]
  notes: string[]
}

export interface CombatModuleLevel extends CombatBonus {}

export interface CombatModule {
  id: string
  name: string
  typeIcon: string
  levels: Partial<Record<1 | 3, CombatModuleLevel>>
}

export interface CombatOperator {
  operatorId: string
  profession: string
  subProfessionId: string
  position: string
  damageType: DamageType
  defaultSkillIndex: number
  rank: Rank
  moduleLevel: 0 | 1 | 3
  defaultModuleId: string | null
  modules: CombatModule[]
  stats: Record<EliteState, CombatStats>
  skills: Record<EliteState, CombatSkill[]>
}

export interface EquipmentCombat extends CombatBonus {
  skillCastAtkPct: number
  skillCastAtkCap: number
  perActivatedCovenantAtkPct: number
  perActivatedCovenantCap: number
  firstSecondsDamageScale: number
  firstSeconds: number
  farHitDamageScale: number
}

export interface EquipmentDef {
  id: string
  name: string
  golden: boolean
  consume: boolean
  giveBondId: string | null
  giveCovenant: CovenantId | null
  description: string
  fuseWith: string | null
  fuseResultId: string | null
  goldenId: string | null
  icon: string
  combat: EquipmentCombat
}

export type SimDifficulty = 'abyss' | 'single20'

export interface BossReducedState {
  label: string
  physTaken: number
  artsTaken: number
  def?: number
  res?: number
}

export interface BossDef {
  id: string
  name: string
  hidden: boolean
  enemyId: string
  icon: string
  atk: number
  def: number
  res: number
  hp: Record<SimDifficulty, number>
  damageCap: number
  reduced?: BossReducedState
  blockedReduced?: BossReducedState
  abilities: string[]
}

export interface CovenantCombatInput {
  activated: boolean
  upgraded: boolean
  stacks: number
}

export interface DamageSimInput {
  operatorId: string
  elite: EliteState
  skillId: string
  extraCovenant?: CovenantId | null
  covenants: Partial<Record<CovenantId, CovenantCombatInput>>
  enemyDef: number
  enemyRes: number
  durationOverride?: number
  moduleId?: string | null
  equipmentIds?: Array<string | null>
  enemyCold?: boolean
  kazimierzDeploys?: number
  harmony?: boolean
  bossId?: string | null
  bossReduced?: boolean
  bossBlocked?: boolean
  farHit?: boolean
  guestRank?: 5 | 6
}

export interface DamageHitExtra {
  label: string
  dealt: number
  damageType: DamageType
}

export interface DamageHit {
  index: number
  time: number
  atk: number
  scale: number
  damageType: DamageType
  raw: number
  dealt: number
  extra?: DamageHitExtra
  extras?: DamageHitExtra[]
  dot?: number
  kind?: 'attack' | 'dot'
  note?: string
}

export interface DamageReport {
  operatorName: string
  skillName: string
  damageType: DamageType
  baseAtk: number
  finalAtk: number
  attackSpeed: number
  interval: number
  duration: number
  hits: DamageHit[]
  total: number
  dotTotal: number
  notes: string[]
}
