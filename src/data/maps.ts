import type { BattleMap, MapCell } from '@/types/domain'
import { GENERATED_MAPS } from './maps.generated'

function standardCells(): MapCell[] {
  const cells: MapCell[] = []
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 5; col += 1) {
      cells.push({
        row,
        col,
        kind: 'ground',
        tileKey: 'tile_road',
        height: 'low',
        buildable: 'ALL',
      })
    }
  }
  return cells
}

const STANDARD_MAP: BattleMap = {
  id: 'standard-3x5',
  name: '标准 3×5',
  rows: 3,
  cols: 5,
  benchSize: 8,
  cells: standardCells(),
}

/** 简化棋盘 + 终极模拟 / 规程等级 20 战场干员侧。三个场地只换环境，每张战场只保留一张。真实地图由 `pnpm import:maps` 生成。 */
export const MAPS: BattleMap[] = [STANDARD_MAP, ...GENERATED_MAPS]

export const DEFAULT_MAP_ID = MAPS[0].id

export const MAP_MAP = Object.fromEntries(MAPS.map((item) => [item.id, item])) as Record<
  string,
  BattleMap
>

export function getBattleMap(mapId: string): BattleMap {
  return MAP_MAP[mapId] ?? MAPS[0]
}

export function getMapCell(map: BattleMap, row: number, col: number): MapCell | undefined {
  if (row < 0 || col < 0 || row >= map.rows || col >= map.cols) return undefined
  if (!map.cells) {
    return {
      row,
      col,
      kind: 'ground',
      tileKey: 'tile_road',
      height: 'low',
      buildable: 'ALL',
    }
  }
  return map.cells[row * map.cols + col]
}
