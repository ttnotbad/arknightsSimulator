import { OPERATOR_MAP, getBattleMap, getMapCell } from '@/data'
import type { BattleMap, CovenantId, Facing, OperatorDef, UnitInstance } from '@/types/domain'

const FACING_DELTA: Record<Facing, { row: number; col: number }> = {
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 },
  up: { row: -1, col: 0 },
  down: { row: 1, col: 0 },
}

const OPPOSITE_FACING: Record<Facing, Facing> = {
  left: 'right',
  right: 'left',
  up: 'down',
  down: 'up',
}

export function getOperator(unit: UnitInstance): OperatorDef {
  const operator = OPERATOR_MAP[unit.operatorId]
  if (!operator) {
    throw new Error(`未知干员: ${unit.operatorId}`)
  }
  return operator
}

export function getUnitCovenants(unit: UnitInstance): CovenantId[] {
  const covenants = [...getOperator(unit).covenants]
  if (unit.extraCovenant && !covenants.includes(unit.extraCovenant)) {
    covenants.push(unit.extraCovenant)
  }
  return covenants
}

export function unitFacing(unit: UnitInstance): Facing {
  return unit.facing ?? 'left'
}

export function boardUnits(units: UnitInstance[]): UnitInstance[] {
  return units.filter((unit) => unit.zone === 'board')
}

export function benchUnits(units: UnitInstance[]): UnitInstance[] {
  return units.filter((unit) => unit.zone === 'bench')
}

export function unitAt(
  units: UnitInstance[],
  row: number,
  col: number,
): UnitInstance | undefined {
  return units.find((unit) => unit.zone === 'board' && unit.row === row && unit.col === col)
}

export function isInsideMap(map: BattleMap, row: number, col: number): boolean {
  return row >= 0 && col >= 0 && row < map.rows && col < map.cols
}

export function isDeployable(map: BattleMap, row: number, col: number): boolean {
  const cell = getMapCell(map, row, col)
  return cell?.kind === 'ground' || cell?.kind === 'highland'
}

export function deployLimitOf(map: BattleMap): number {
  return map.deployLimit ?? map.rows * map.cols
}

function neighborAt(
  units: UnitInstance[],
  unit: UnitInstance,
  facing: Facing,
  steps: number,
): UnitInstance | undefined {
  if (unit.zone !== 'board' || unit.row === undefined || unit.col === undefined) {
    return undefined
  }
  const delta = FACING_DELTA[facing]
  return unitAt(units, unit.row + delta.row * steps, unit.col + delta.col * steps)
}

/** 身前：朝向方向上的相邻格 */
export function frontUnit(units: UnitInstance[], unit: UnitInstance): UnitInstance | undefined {
  return neighborAt(units, unit, unitFacing(unit), 1)
}

export function frontUnits(
  units: UnitInstance[],
  unit: UnitInstance,
  range: number,
): UnitInstance[] {
  const found: UnitInstance[] = []
  for (let step = 1; step <= range; step += 1) {
    const neighbor = neighborAt(units, unit, unitFacing(unit), step)
    if (neighbor) found.push(neighbor)
  }
  return found
}

/** 身后：朝向反方向上的相邻格 */
export function backUnit(units: UnitInstance[], unit: UnitInstance): UnitInstance | undefined {
  return neighborAt(units, unit, OPPOSITE_FACING[unitFacing(unit)], 1)
}

export function surroundingUnits(units: UnitInstance[], unit: UnitInstance): UnitInstance[] {
  if (unit.zone !== 'board' || unit.row === undefined || unit.col === undefined) {
    return []
  }

  const found: UnitInstance[] = []
  for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
    for (let colOffset = -1; colOffset <= 1; colOffset += 1) {
      if (rowOffset === 0 && colOffset === 0) continue
      const neighbor = unitAt(units, unit.row + rowOffset, unit.col + colOffset)
      if (neighbor) found.push(neighbor)
    }
  }
  return found
}

export function resolveMap(mapId: string): BattleMap {
  return getBattleMap(mapId)
}
