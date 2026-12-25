import { create } from 'zustand'
import { DEFAULT_MAP_ID, getBattleMap } from '@/data'
import { benchUnits, boardUnits, deployLimitOf, isDeployable, unitAt } from '@/engine/board'
import type { CovenantId, EliteState, Facing, StrategyId, UnitInstance } from '@/types/domain'

interface LineupState {
  mapId: string
  units: UnitInstance[]
  stacks: Partial<Record<CovenantId, number>>
  selectedUid: string | null
  strategyId: StrategyId | null
  shopLevel: number
  round: number
  strategyTargetUid: string | null
  downedUids: string[]
  addOperator: (operatorId: string) => void
  placeFromPool: (operatorId: string, row: number, col: number) => void
  moveUnit: (uid: string, row: number, col: number) => void
  undeploy: (uid: string) => void
  remove: (uid: string) => void
  toggleElite: (uid: string) => void
  setFacing: (uid: string, facing: Facing) => void
  setExtraCovenant: (uid: string, covenantId: CovenantId | null) => void
  select: (uid: string | null) => void
  setMapId: (mapId: string) => void
  setStack: (id: CovenantId, value: number) => void
  setStrategyId: (strategyId: StrategyId | null) => void
  setShopLevel: (shopLevel: number) => void
  setRound: (round: number) => void
  setStrategyTargetUid: (uid: string | null) => void
  setDownedUids: (uids: string[]) => void
  loadDemo: () => void
  reset: () => void
}

const DEFAULT_STRATEGY = {
  strategyId: null as StrategyId | null,
  shopLevel: 1,
  round: 1,
  strategyTargetUid: null as string | null,
  downedUids: [] as string[],
}

function pruneStrategyTargets(
  units: UnitInstance[],
  strategyTargetUid: string | null,
  downedUids: string[],
) {
  const ids = new Set(units.map((unit) => unit.uid))
  return {
    strategyTargetUid: strategyTargetUid && ids.has(strategyTargetUid) ? strategyTargetUid : null,
    downedUids: downedUids.filter((uid) => ids.has(uid)),
  }
}

function uid(): string {
  return crypto.randomUUID()
}

function makeUnit(operatorId: string, elite: EliteState = 'normal'): UnitInstance {
  return { uid: uid(), operatorId, elite, zone: 'bench', facing: 'left' }
}

const DEMO_BOARD: Array<{ operatorId: string; row: number; col: number; elite?: EliteState }> = [
  { operatorId: 'mousse', row: 0, col: 0 },
  { operatorId: 'christine', row: 0, col: 1 },
  { operatorId: 'vina', row: 0, col: 2, elite: 'elite' },
  { operatorId: 'indigo', row: 1, col: 0 },
  { operatorId: 'thorns', row: 1, col: 1 },
  { operatorId: 'thorns2', row: 1, col: 2 },
  { operatorId: 'pallas', row: 2, col: 1 },
  { operatorId: 'civilight', row: 2, col: 2 },
]

export const useLineupStore = create<LineupState>((set, get) => ({
  mapId: DEFAULT_MAP_ID,
  units: [],
  stacks: {},
  selectedUid: null,
  ...DEFAULT_STRATEGY,

  addOperator: (operatorId) => {
    const { units, mapId } = get()
    const map = getBattleMap(mapId)
    if (benchUnits(units).length >= map.benchSize) return
    const unit = makeUnit(operatorId)
    set({ units: [...units, unit], selectedUid: unit.uid })
  },

  placeFromPool: (operatorId, row, col) => {
    const { units, mapId } = get()
    const map = getBattleMap(mapId)
    if (!isDeployable(map, row, col) || unitAt(units, row, col)) return
    if (boardUnits(units).length >= deployLimitOf(map)) return
    const unit = { ...makeUnit(operatorId), zone: 'board' as const, row, col }
    set({ units: [...units, unit], selectedUid: unit.uid })
  },

  moveUnit: (targetUid, row, col) => {
    const { units, mapId } = get()
    const map = getBattleMap(mapId)
    if (!isDeployable(map, row, col)) return

    const moving = units.find((unit) => unit.uid === targetUid)
    if (!moving) return
    if (moving.zone === 'board' && moving.row === row && moving.col === col) return

    const occupant = unitAt(units, row, col)
    if (!occupant) {
      if (moving.zone !== 'board' && boardUnits(units).length >= deployLimitOf(map)) return
      set({
        units: units.map((unit) =>
          unit.uid === targetUid ? { ...unit, zone: 'board', row, col } : unit,
        ),
        selectedUid: targetUid,
      })
      return
    }

    set({
      units: units.map((unit) => {
        if (unit.uid === targetUid) {
          return { ...unit, zone: 'board', row, col }
        }
        if (unit.uid === occupant.uid) {
          if (moving.zone === 'board') {
            return { ...unit, zone: 'board', row: moving.row, col: moving.col }
          }
          return { ...unit, zone: 'bench', row: undefined, col: undefined }
        }
        return unit
      }),
      selectedUid: targetUid,
    })
  },

  undeploy: (targetUid) => {
    const { units, mapId } = get()
    const map = getBattleMap(mapId)
    const moving = units.find((unit) => unit.uid === targetUid)
    if (!moving || moving.zone === 'bench') return
    if (benchUnits(units).length >= map.benchSize) return
    set({
      units: units.map((unit) =>
        unit.uid === targetUid
          ? { ...unit, zone: 'bench', row: undefined, col: undefined }
          : unit,
      ),
      downedUids: get().downedUids.filter((uid) => uid !== targetUid),
    })
  },

  remove: (targetUid) => {
    const units = get().units.filter((unit) => unit.uid !== targetUid)
    set({
      units,
      selectedUid: get().selectedUid === targetUid ? null : get().selectedUid,
      ...pruneStrategyTargets(units, get().strategyTargetUid, get().downedUids),
    })
  },

  toggleElite: (targetUid) => {
    set({
      units: get().units.map((unit) =>
        unit.uid === targetUid
          ? { ...unit, elite: unit.elite === 'elite' ? 'normal' : 'elite' }
          : unit,
      ),
    })
  },

  setFacing: (targetUid, facing) => {
    set({
      units: get().units.map((unit) => (unit.uid === targetUid ? { ...unit, facing } : unit)),
    })
  },

  setExtraCovenant: (targetUid, covenantId) => {
    set({
      units: get().units.map((unit) =>
        unit.uid === targetUid ? { ...unit, extraCovenant: covenantId ?? undefined } : unit,
      ),
    })
  },

  select: (selectedUid) => set({ selectedUid }),

  setMapId: (mapId) => {
    const map = getBattleMap(mapId)
    set({
      mapId: map.id,
      units: get().units.flatMap((unit) => {
        if (unit.zone !== 'board') return [unit]
        if (unit.row !== undefined && unit.col !== undefined && isDeployable(map, unit.row, unit.col)) {
          return [unit]
        }
        return [{ ...unit, zone: 'bench' as const, row: undefined, col: undefined }]
      }),
    })
  },

  setStack: (id, value) => {
    set({ stacks: { ...get().stacks, [id]: Math.max(0, value) } })
  },

  setStrategyId: (strategyId) => set({ strategyId }),

  setShopLevel: (shopLevel) => set({ shopLevel: Math.min(6, Math.max(1, shopLevel)) }),

  setRound: (round) => set({ round: Math.min(20, Math.max(1, round)) }),

  setStrategyTargetUid: (strategyTargetUid) => set({ strategyTargetUid }),

  setDownedUids: (downedUids) => set({ downedUids }),

  loadDemo: () => {
    const boardUnits: UnitInstance[] = DEMO_BOARD.map((item) => ({
      uid: uid(),
      operatorId: item.operatorId,
      elite: item.elite ?? 'normal',
      zone: 'board',
      row: item.row,
      col: item.col,
      facing: 'left',
    }))
    const bench: UnitInstance[] = [makeUnit('chestnut'), makeUnit('w')]
    set({
      mapId: DEFAULT_MAP_ID,
      units: [...boardUnits, ...bench],
      stacks: { victoria: 12, iberia: 8, swift: 4 },
      selectedUid: null,
      ...DEFAULT_STRATEGY,
    })
  },

  reset: () =>
    set({
      units: [],
      stacks: {},
      selectedUid: null,
      ...DEFAULT_STRATEGY,
    }),
}))
