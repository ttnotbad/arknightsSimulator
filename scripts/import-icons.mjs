import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const scrapeDir = path.join(root, 'tmp-scrape')
const ACTIVITY_URL = 'https://torappu.prts.wiki/gamedata/latest/excel/activity_table.json'
const EQUIP_ICON_URL = 'https://prts.luzi66.de/img/equip'
const PRTS_API = 'https://prts.wiki/api.php'
const ENEMY_ICON_URL = 'https://torappu.prts.wiki/assets/enemy_icon'
const MODULE_ICON_URL = 'https://torappu.prts.wiki/assets/uniequip_type'
const HEADERS = { 'User-Agent': 'Arknights-Importer/1.0' }

const COVENANT_NAMES = {
  yan: '炎',
  sargon: '萨尔贡',
  victoria: '维多利亚',
  kjerag: '谢拉格',
  aegir: '阿戈尔',
  siracusa: '叙拉古',
  kazimierz: '卡西米尔',
  ursus: '乌萨斯',
  iberia: '伊比利亚',
  leithanien: '莱塔尼亚',
  precision: '精准',
  swift: '迅捷',
  agile: '灵巧',
  hold: '坚守',
  support: '协防干员',
  foresight: '远见',
  miracle: '奇迹',
  investor: '投资人',
  assault: '突袭',
  unyielding: '不屈',
  harmony: '调和',
  assist: '助力',
  solo: '独行',
  skill: '绝技',
  aggregate: '聚合',
  arts: '奥术',
}

async function ensureJson(fileName, url) {
  const dest = path.join(scrapeDir, fileName)
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) return dest
  fs.mkdirSync(scrapeDir, { recursive: true })
  const response = await fetch(url, { headers: HEADERS })
  if (!response.ok) throw new Error(`下载失败 ${url}: ${response.status}`)
  fs.writeFileSync(dest, Buffer.from(await response.arrayBuffer()))
  return dest
}

function latestSeason(activity) {
  const seasons = activity.activity.AUTOCHESS.act3autochess
  const keys = Object.keys(seasons).filter((key) => /^V\d/.test(key))
  keys.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  const key = keys.at(-1)
  if (!key) throw new Error('未找到卫戍协议赛季数据')
  return { key, season: seasons[key] }
}

function readGeneratedArray(filePath, exportName) {
  const text = fs.readFileSync(filePath, 'utf8')
  const marker = `export const ${exportName}`
  const start = text.indexOf(marker)
  if (start < 0) throw new Error(`未找到 ${exportName}`)
  const assign = text.indexOf('= [', start)
  if (assign < 0) throw new Error(`无法解析 ${exportName}`)
  const jsonStart = assign + 2
  const jsonEnd = text.indexOf('\n]\n', jsonStart)
  if (jsonEnd < 0) throw new Error(`无法解析 ${exportName}`)
  return JSON.parse(text.slice(jsonStart, jsonEnd + 2))
}

function writeGenerated(filePath, typeName, exportName, mapName, items) {
  const seasonMatch = fs.readFileSync(filePath, 'utf8').match(/当前赛季 ([^\s。]+)/)
  const seasonKey = seasonMatch?.[1] ?? 'unknown'
  const body = `/* eslint-disable */
/** 由 scripts/import-combat.mjs 从游戏数据生成。当前赛季 ${seasonKey}。不要手改。 */
import type { ${typeName} } from '@/types/domain'

export const ${exportName}: ${typeName}[] = ${JSON.stringify(items, null, 2)}

export const ${mapName} = Object.fromEntries(
  ${exportName}.map((item) => [item.id, item]),
) as Record<string, ${typeName}>
`
  fs.writeFileSync(filePath, body)
}

async function resolvePrtsFileUrl(fileTitle) {
  const api = `${PRTS_API}?action=query&titles=${encodeURIComponent(fileTitle)}&prop=imageinfo&iiprop=url|size&format=json`
  const response = await fetch(api, { headers: HEADERS })
  if (!response.ok) throw new Error(`查询失败 ${fileTitle}: ${response.status}`)
  const json = await response.json()
  const page = Object.values(json.query.pages)[0]
  const url = page.imageinfo?.[0]?.url
  if (!url) throw new Error(`未找到图标 ${fileTitle}`)
  return url
}

async function download(url, dest) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 100) return true
  const response = await fetch(url, { headers: HEADERS })
  if (!response.ok) return false
  const buffer = Buffer.from(await response.arrayBuffer())
  if (buffer.length < 100) return false
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  fs.writeFileSync(dest, buffer)
  return true
}

async function mapPool(items, limit, worker) {
  const pending = new Set()
  const results = []
  for (const item of items) {
    const task = Promise.resolve()
      .then(() => worker(item))
      .finally(() => pending.delete(task))
    pending.add(task)
    results.push(task)
    if (pending.size >= limit) await Promise.race(pending)
  }
  return Promise.all(results)
}

function isConsume(item) {
  return Boolean(item.consume) || /装备时销毁|装备后下个回合开始时销毁|装备时目标干员和本装备销毁/.test(item.description ?? '')
}

async function main() {
  const activityPath = await ensureJson('activity_table.json', ACTIVITY_URL)
  const activity = JSON.parse(fs.readFileSync(activityPath, 'utf8'))
  const { season } = latestSeason(activity)

  const equipmentPath = path.join(root, 'src/data/equipment.generated.ts')
  const bossPath = path.join(root, 'src/data/bosses.generated.ts')
  const combatPath = path.join(root, 'src/data/combat.generated.ts')

  const equipment = readGeneratedArray(equipmentPath, 'EQUIPMENTS')
    .filter((item) => !isConsume(item))
    .map((item) => {
      const chess = season.trapChessDataDict[item.id]
      const charId = chess?.charId
      if (!charId) throw new Error(`缺少装备图标 ${item.id} ${item.name}`)
      return {
        ...item,
        consume: false,
        icon: `/icons/equip/${charId}.webp`,
      }
    })

  const bosses = readGeneratedArray(bossPath, 'BOSSES').map((item) => ({
    ...item,
    icon: `/icons/boss/${item.enemyId}.png`,
  }))

  writeGenerated(equipmentPath, 'EquipmentDef', 'EQUIPMENTS', 'EQUIPMENT_MAP', equipment)
  writeGenerated(bossPath, 'BossDef', 'BOSSES', 'BOSS_MAP', bosses)

  const moduleIcons = [...new Set([...fs.readFileSync(combatPath, 'utf8').matchAll(/"typeIcon": "([^"]+)"/g)].map((match) => match[1]))]
  const covenantJobs = []
  for (const [covenantId, name] of Object.entries(COVENANT_NAMES)) {
    covenantJobs.push({
      url: await resolvePrtsFileUrl(`文件:卫戍协议 盟约 ${name}.png`),
      dest: path.join(root, 'public/icons/covenant', `${covenantId}.png`),
      label: `盟约 ${covenantId}`,
    })
  }

  const jobs = [
    ...covenantJobs,
    ...[...new Set(equipment.map((item) => item.icon))].map((icon) => {
      const charId = path.basename(icon, '.webp')
      return {
        url: `${EQUIP_ICON_URL}/equip_${charId}.webp`,
        dest: path.join(root, 'public', icon.replace(/^\//, '')),
        label: `装备 ${charId}`,
      }
    }),
    ...bosses.map((item) => ({
      url: `${ENEMY_ICON_URL}/${item.enemyId}.png`,
      dest: path.join(root, 'public/icons/boss', `${item.enemyId}.png`),
      label: `首领 ${item.name}`,
    })),
    ...moduleIcons.map((typeIcon) => {
      const fileName = typeIcon.toLowerCase()
      return {
        url: `${MODULE_ICON_URL}/${fileName}.png`,
        dest: path.join(root, 'public/icons/module', `${fileName}.png`),
        label: `模组 ${typeIcon}`,
      }
    }),
  ]

  const failed = []
  await mapPool(jobs, 8, async (job) => {
    const ok = await download(job.url, job.dest)
    if (!ok) failed.push(job.label)
  })

  console.log(`写入 ${equipment.length} 件战斗装备`)
  console.log(`写入 ${bosses.length} 名首领图标字段`)
  console.log(`下载图标 ${jobs.length - failed.length}/${jobs.length}`)
  if (failed.length) {
    console.log(`未下载：${failed.join('，')}`)
    process.exitCode = 1
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
