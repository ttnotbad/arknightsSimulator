import { COVENANTS, COVENANT_MAP } from '@/data'
import type { CovenantId, CovenantSnapshot, UnitInstance } from '@/types/domain'
import { benchUnits, boardUnits, getOperator, getUnitCovenants } from './board'

function getOperatorName(unit: UnitInstance): string {
  return getOperator(unit).name
}

function uniqueNames(units: UnitInstance[], covenantId: CovenantId): number {
  const names = new Set<string>()
  for (const unit of units) {
    if (getUnitCovenants(unit).includes(covenantId)) {
      names.add(getOperatorName(unit))
    }
  }
  return names.size
}

function eliteCount(units: UnitInstance[]): number {
  return units.filter((unit) => unit.elite === 'elite').length
}

export function snapshotCovenants(
  units: UnitInstance[],
  stacks: Partial<Record<CovenantId, number>>,
): CovenantSnapshot[] {
  const board = boardUnits(units)
  const bench = benchUnits(units)
  const harmonyActive = uniqueNames(board, 'harmony') >= COVENANT_MAP.harmony.activateCount
  const harmonyBonus = harmonyActive ? 1 : 0

  return COVENANTS.map((covenant) => {
    let uniqueCount = 0

    if (covenant.id === 'skill') {
      uniqueCount = eliteCount(board)
    } else if (covenant.id === 'solo') {
      uniqueCount = uniqueNames(board, 'solo')
    } else {
      const pool = covenant.benchCounts ? [...board, ...bench] : board
      uniqueCount = covenant.uniqueNames === false ? pool.length : uniqueNames(pool, covenant.id)
    }

    const effectiveCount =
      covenant.kind === 'core' ? uniqueCount + harmonyBonus : uniqueCount

    let activated = effectiveCount >= covenant.activateCount
    if (covenant.id === 'solo') {
      activated = uniqueCount === 1
    }

    return {
      id: covenant.id,
      name: covenant.name,
      kind: covenant.kind,
      uniqueCount,
      activateCount: covenant.activateCount,
      activated,
      upgraded: Boolean(covenant.upgradeCount && uniqueCount >= covenant.upgradeCount),
      stacks: stacks[covenant.id] ?? 0,
    }
  })
}

export function activatedIds(snapshots: CovenantSnapshot[]): Set<CovenantId> {
  return new Set(snapshots.filter((item) => item.activated).map((item) => item.id))
}
