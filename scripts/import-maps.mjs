import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const scrapeDir = path.join(root, 'tmp-scrape', 'maps')
const outFile = path.join(root, 'src', 'data', 'maps.generated.ts')
const LEVEL_BASE = 'https://torappu.prts.wiki/gamedata/latest/levels/activities/act3autochess'

/** 终极模拟与规程等级 20 会出现的战场。m01 / m07 / m08 只在更低难度出现。 */
const MAP_IDS = ['m02', 'm03', 'm04', 'm05', 'm06', 'm09', 'm10', 'm11', 'm12']
/** 三个场地只换环境外观，干员侧可部署格相同，导入场地 1 即可。 */
const FIELD_ID = '01'

const MAP_META = {
  m01: { name: '#01', tags: ['阻隔工事'] },
  m02: { name: '#02', tags: [] },
  m03: { name: '#03', tags: ['阻隔工事', '射击台'] },
  m04: { name: '#04', tags: ['活性源石', '阻隔工事'] },
  m05: { name: '#05', tags: ['源石流发生装置'] },
  m06: { name: '#06', tags: ['沼泽地段', '阻隔工事', '沼泽控制'] },
  m07: { name: '#07', tags: ['烟雾'] },
  m08: { name: '#08', tags: ['深水区', '涨潮控制'] },
  m09: { name: '#09', tags: ['隐匿模块', '阻隔工事'] },
  m10: { name: '#10', tags: ['盐坨子炮'] },
  m11: { name: '#11', tags: [] },
  m12: { name: '#12', tags: ['优化模块'] },
}

const TILE_KIND = {
  tile_road: 'ground',
  tile_fence_bound: 'ground',
  tile_infection: 'ground',
  tile_mire: 'ground',
  tile_smog: 'ground',
  tile_deepsea: 'ground',
  tile_speedup: 'ground',
  tile_duel_grassland: 'ground',
  tile_floor: 'floor',
  tile_forbidden: 'blocked',
  tile_hole: 'blocked',
  tile_start: 'start',
  tile_end: 'end',
  tile_flystart: 'start',
  tile_telin: 'teleport',
  tile_telout: 'teleport',
  tile_achand: 'bench',
  tile_acbag: 'equip',
}

const TERRAIN_BY_TILE = {
  tile_infection: 'originium',
  tile_mire: 'mire',
  tile_smog: 'smog',
  tile_deepsea: 'deepsea',
  tile_speedup: 'optimize',
  tile_duel_grassland: 'stealth',
}

const DEVICE_NAMES = {
  trap_1105_accrate: '阻隔工事',
  trap_1112_acblzd: '盟约寒风',
  trap_1106_achplat: '射击台',
  trap_013_blower: '源石流发生装置',
  trap_1113_acwind: '源石流发生装置',
  trap_098_mire: '沼泽控制',
  trap_042_tidectrl: '涨潮控制',
  trap_196_cnnon: '盐坨子炮',
}

const OCCUPYING_DEVICES = new Set(['trap_1105_accrate'])
const PLATFORM_DEVICES = new Set(['trap_1106_achplat'])

async function fetchJson(url) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`${response.status} ${url}`)
  }
  return response.json()
}

function matrixRows(map) {
  if (Array.isArray(map)) return map
  return Object.keys(map)
    .sort((a, b) => Number(a) - Number(b))
    .map((key) => map[key])
}

function classifyTile(tile) {
  if (tile.tileKey === 'tile_wall' && tile.buildableType === 'RANGED') return 'highland'
  const known = TILE_KIND[tile.tileKey]
  if (known) return known
  if (tile.buildableType && tile.buildableType !== 'NONE') {
    return tile.heightType === 'HIGHLAND' ? 'highland' : 'ground'
  }
  return 'blocked'
}

function parseField(mapId, data) {
  const tiles = data.mapData.tiles
  const matrix = matrixRows(data.mapData.map)
  const rows = matrix.length
  const cols = matrix[0]?.length ?? 0
  const cells = []

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const tile = tiles[matrix[row][col]]
      const cell = {
        row,
        col,
        kind: classifyTile(tile),
        tileKey: tile.tileKey,
        height: tile.heightType === 'HIGHLAND' ? 'high' : 'low',
        buildable: tile.buildableType && tile.buildableType !== 'NONE' ? tile.buildableType : 'NONE',
      }
      const terrain = TERRAIN_BY_TILE[tile.tileKey]
      if (terrain) cell.terrain = terrain
      cells.push(cell)
    }
  }

  const cellAt = (row, col) => cells[row * cols + col]
  const devices = []

  for (const token of data.predefines?.tokenInsts ?? []) {
    if (token.hidden) continue
    const key = token.inst?.characterKey
    // 格子矩阵从画面上方第 0 行开始，预置装置坐标从画面下方第 0 行开始。
    const row = rows - 1 - token.position.row
    const col = token.position.col
    devices.push({
      key,
      name: DEVICE_NAMES[key] ?? key,
      row,
      col,
      direction: token.direction,
    })

    const cell = cellAt(row, col)
    if (!cell || cell.kind === 'bench' || cell.kind === 'equip') continue
    if (PLATFORM_DEVICES.has(key)) {
      cell.kind = 'highland'
      cell.height = 'high'
      cell.buildable = 'RANGED'
      cell.device = '射击台'
    } else if (OCCUPYING_DEVICES.has(key) && (cell.kind === 'ground' || cell.kind === 'highland' || cell.kind === 'floor')) {
      cell.kind = 'device'
      cell.buildable = 'NONE'
      cell.device = DEVICE_NAMES[key] ?? key
    } else if (DEVICE_NAMES[key]) {
      cell.device = DEVICE_NAMES[key] ?? key
    }
  }

  const benchTiles = cells.filter((cell) => cell.kind === 'bench')
  const meta = MAP_META[mapId]
  const cropped = cropOperatorSide({
    rows,
    cols,
    cells,
    devices,
  })

  return {
    id: mapId,
    stageId: mapId,
    name: meta.name,
    tags: meta.tags,
    rows: cropped.rows,
    cols: cropped.cols,
    benchSize: Math.min(benchTiles.length || 10, 10),
    deployLimit: data.options?.characterLimit ?? 8,
    cells: cropped.cells,
    devices: cropped.devices,
  }
}

const OPERATOR_KINDS = new Set(['ground', 'highland', 'device'])

function benchGroups(cells) {
  const benchCells = cells.filter((cell) => cell.kind === 'bench')
  const benchRow = Math.max(...benchCells.map((cell) => cell.row))
  const cols = benchCells
    .filter((cell) => cell.row === benchRow)
    .map((cell) => cell.col)
    .sort((a, b) => a - b)
  const groups = []
  let current = [cols[0]]
  for (let index = 1; index < cols.length; index += 1) {
    if (cols[index] === current[current.length - 1] + 1) {
      current.push(cols[index])
    } else {
      groups.push(current)
      current = [cols[index]]
    }
  }
  groups.push(current)
  return { benchRow, groups }
}

function playerRowRange(map, benchRow, minSideCol, maxSideCol) {
  const rowHasOperator = (row) =>
    map.cells.some(
      (cell) =>
        cell.row === row &&
        cell.col >= minSideCol &&
        cell.col <= maxSideCol &&
        OPERATOR_KINDS.has(cell.kind),
    )

  let maxRow = benchRow - 1
  while (maxRow >= 0 && !rowHasOperator(maxRow)) maxRow -= 1
  let minRow = maxRow
  while (minRow > 0 && rowHasOperator(minRow - 1)) minRow -= 1
  return { minRow, maxRow }
}

function cropOperatorSide(map) {
  const { benchRow, groups } = benchGroups(map.cells)
  const sideCols = groups[0]
  const minSideCol = sideCols[0]
  const maxSideCol = sideCols[sideCols.length - 1]
  const { minRow: minPlayerRow, maxRow: maxPlayerRow } = playerRowRange(
    map,
    benchRow,
    minSideCol,
    maxSideCol,
  )
  const operatorCells = map.cells.filter(
    (cell) =>
      OPERATOR_KINDS.has(cell.kind) &&
      cell.row >= minPlayerRow &&
      cell.row <= maxPlayerRow &&
      cell.col >= minSideCol &&
      cell.col <= maxSideCol,
  )
  if (!operatorCells.length) {
    throw new Error('未找到干员部署区')
  }

  const minRow = Math.min(...operatorCells.map((cell) => cell.row))
  const maxRow = Math.max(...operatorCells.map((cell) => cell.row))
  const minCol = Math.min(...operatorCells.map((cell) => cell.col))
  const maxCol = Math.max(...operatorCells.map((cell) => cell.col))
  const rows = maxRow - minRow + 1
  const cols = maxCol - minCol + 1
  const cellAt = (row, col) => map.cells[row * map.cols + col]
  const cells = []

  for (let row = minRow; row <= maxRow; row += 1) {
    for (let col = minCol; col <= maxCol; col += 1) {
      const source = cellAt(row, col)
      const cell = {
        ...source,
        row: row - minRow,
        col: col - minCol,
      }
      if (!OPERATOR_KINDS.has(cell.kind) && cell.kind !== 'blocked') {
        cell.kind = 'blocked'
        cell.buildable = 'NONE'
        delete cell.terrain
      }
      cells.push(cell)
    }
  }

  const devices = map.devices
    .filter(
      (device) =>
        device.row >= minRow &&
        device.row <= maxRow &&
        device.col >= minCol &&
        device.col <= maxCol,
    )
    .map((device) => ({
      ...device,
      row: device.row - minRow,
      col: device.col - minCol,
    }))

  return { rows, cols, cells, devices }
}

async function downloadField(mapId, fieldId) {
  const file = path.join(scrapeDir, `${mapId}_sub_${fieldId}.json`)
  if (fs.existsSync(file)) {
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  }
  const url = `${LEVEL_BASE}/level_act3autochess_${mapId}/level_act3autochess_${mapId}_sub_${fieldId}.json`
  const data = await fetchJson(url)
  fs.writeFileSync(file, JSON.stringify(data))
  return data
}

function emitCell(cell) {
  const extras = []
  if (cell.terrain) extras.push(`terrain: '${cell.terrain}'`)
  if (cell.device) extras.push(`device: '${cell.device}'`)
  const extra = extras.length ? `, ${extras.join(', ')}` : ''
  return `      { row: ${cell.row}, col: ${cell.col}, kind: '${cell.kind}', tileKey: '${cell.tileKey}', height: '${cell.height}', buildable: '${cell.buildable}'${extra} }`
}

function emit(maps) {
  const body = maps
    .map((map) => {
      const cells = map.cells.map(emitCell).join(',\n')
      const devices = map.devices
        .map(
          (device) =>
            `      { key: '${device.key}', name: '${device.name}', row: ${device.row}, col: ${device.col}, direction: '${device.direction}' }`,
        )
        .join(',\n')
      return `  {
    id: '${map.id}',
    stageId: '${map.stageId}',
    name: '${map.name}',
    tags: ${JSON.stringify(map.tags)},
    rows: ${map.rows},
    cols: ${map.cols},
    benchSize: ${map.benchSize},
    deployLimit: ${map.deployLimit},
    cells: [
${cells}
    ],
    devices: [
${devices}
    ],
  }`
    })
    .join(',\n')

  return `/* eslint-disable */
// 由 scripts/import-maps.mjs 生成，不要手改。
import type { BattleMap } from '@/types/domain'

export const GENERATED_MAPS: BattleMap[] = [
${body}
]
`
}

async function main() {
  fs.mkdirSync(scrapeDir, { recursive: true })
  const maps = []

  for (const mapId of MAP_IDS) {
    const data = await downloadField(mapId, FIELD_ID)
    const parsed = parseField(mapId, data)
    maps.push(parsed)
    const deployable = parsed.cells.filter((cell) => cell.kind === 'ground' || cell.kind === 'highland')
    console.log(
      `${parsed.id} ${parsed.rows}x${parsed.cols} deploy=${deployable.length} highland=${deployable.filter((cell) => cell.kind === 'highland').length} bench=${parsed.benchSize}`,
    )
  }

  fs.writeFileSync(outFile, emit(maps))
  console.log(`Wrote ${maps.length} maps to ${outFile}`)
}

await main()
