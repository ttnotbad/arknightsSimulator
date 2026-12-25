import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const scrapeDir = path.join(root, 'tmp-scrape')
const avatarDir = path.join(root, 'public', 'avatars')
const ACTIVITY_URL = 'https://torappu.prts.wiki/gamedata/latest/excel/activity_table.json'
const CHARACTER_URL = 'https://torappu.prts.wiki/gamedata/latest/excel/character_table.json'
const AVATAR_URL = 'https://torappu.prts.wiki/assets/char_avatar'

const BOND_MAP = {
  yanShip: 'yan',
  sargonShip: 'sargon',
  victoriaShip: 'victoria',
  kjeragShip: 'kjerag',
  lateranoShip: 'laterano',
  egirShip: 'aegir',
  siracusaShip: 'siracusa',
  kazimierzShip: 'kazimierz',
  ursusShip: 'ursus',
  iberiaShip: 'iberia',
  lethaniaShip: 'leithanien',
  preciShip: 'precision',
  swiftShip: 'swift',
  skillfulShip: 'agile',
  steadShip: 'hold',
  deputShip: 'support',
  visiShip: 'foresight',
  miraShip: 'miracle',
  investShip: 'investor',
  raidShip: 'assault',
  indomShip: 'unyielding',
  maniShip: 'harmony',
  emptyShip: 'assist',
  soloShip: 'solo',
  suntShip: 'skill',
  docShip: 'aggregate',
  arcaneShip: 'arts',
}

const CORE_SHIPS = [
  'yanShip',
  'sargonShip',
  'victoriaShip',
  'kjeragShip',
  'egirShip',
  'siracusaShip',
  'kazimierzShip',
  'ursusShip',
  'iberiaShip',
  'lethaniaShip',
]

const EXTRA_SHIPS = [
  'preciShip',
  'swiftShip',
  'skillfulShip',
  'steadShip',
  'deputShip',
  'visiShip',
  'miraShip',
  'investShip',
  'raidShip',
  'indomShip',
  'maniShip',
  'emptyShip',
  'soloShip',
  'suntShip',
  'docShip',
  'arcaneShip',
]

const KNOWN_COVENANTS = new Set(Object.values(BOND_MAP).filter((id) => id !== 'laterano'))

const LEGACY_IDS = {
  慕斯: 'mousse',
  深靛: 'indigo',
  卡达: 'cada',
  蛇屠箱: 'cuora',
  'Miss.Christine': 'christine',
  夏栎: 'chestnut',
  星源: 'astesia',
  镜匠: 'mirror',
  W: 'w',
  迷迭香: 'rosmontis',
  引星棘刺: 'thorns2',
  魔王: 'civilight',
  帕拉斯: 'pallas',
  隐德来希: 'Ebenholz',
  空弦: 'coldshot',
  青枳: 'aurora_guard',
  寒檀: 'mulberry',
  折光: 'refracting',
  '维娜·维多利亚': 'vina',
  焰尾: 'flametail',
  棘刺: 'thorns',
  拉普兰德: 'lappland',
  砾: 'gravel',
}

function stripRichText(text = '') {
  return text
    .replace(/<[@$][^>]*>|<\/>/g, '')
    .replace(/\\n/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function blackboard(gar) {
  const map = {}
  for (const item of gar?.blackboard ?? []) {
    map[item.key] = item.valueStr ?? item.value
  }
  return map
}

function splitShips(value) {
  return String(value ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

function mapBonds(ships) {
  return ships.map((ship) => BOND_MAP[ship]).filter((id) => id && KNOWN_COVENANTS.has(id))
}

function sameSet(a, b) {
  return a.length === b.length && a.every((item) => b.includes(item))
}

function triggerOf(eventType) {
  if (eventType === 'SERVER_PREP_FIN') return 'rest_end'
  if (eventType === 'SERVER_PREP_START') return 'rest_enter'
  if (eventType === 'SERVER_GAIN') return 'acquire'
  if (eventType === 'IN_BATTLE') return 'combat'
  return null
}

function traitKindOf(desc) {
  if (desc === '单次叠加') return 'stack_once'
  if (desc === '持续叠加') return 'stack_repeat'
  if (desc === '作战能力') return 'combat'
  if (desc === '整备能力') return 'prep'
  return 'special'
}

function targetFromBonds(ships, requireActive, operatorCovenants) {
  if (sameSet(ships, CORE_SHIPS) || (ships.length >= 10 && ships.every((ship) => CORE_SHIPS.includes(ship)))) {
    return { type: 'active_core' }
  }
  if (ships.length >= 10 && ships.every((ship) => EXTRA_SHIPS.includes(ship))) {
    return { type: 'active_extra' }
  }
  if (ships.includes('SELF')) return { type: 'own_active' }
  const ids = mapBonds(ships)
  if (ids.length === 0) return { type: 'own_active' }
  if (sameSet(ids, operatorCovenants) && requireActive) return { type: 'own_active' }
  return { type: 'covenants', ids, requireActive }
}

function parseGarrison(gar, operatorCovenants, traitText) {
  if (!gar) return null
  const trigger = triggerOf(gar.eventType)
  if (!trigger) return null

  const board = blackboard(gar)
  const ships = splitShips(board.bond ?? board.bond_id)
  const requireActive =
    trigger === 'acquire'
      ? traitText.includes('已激活') && !traitText.includes('无需激活')
      : board.conditionkey === 'character_target_inboard' ||
      traitText.includes('已激活') ||
      !traitText.includes('无需激活')
  const worksOnBench = /整备区也生效/.test(traitText)
  const amount = Number(board.count ?? board.bond_add_count ?? board.multi ?? board.layer ?? 0)
  const capValue = board.max ?? board.max_add_count_per_battle ?? board.max_count
  const effect = {
    trigger,
    amount,
    worksOnBench: worksOnBench || undefined,
  }

  if (gar.effectType === 'SERVER_ADD_BOND' || gar.effectType === 'ADD_BOND' || gar.effectType === 'SERVER_ADD_BOND_UPGRADE_LAYER') {
    if (trigger === 'acquire' && traitText.includes('自身所属盟约')) {
      effect.target = requireActive ? { type: 'own_active' } : { type: 'own', requireActive: false }
    } else if (board.bond_type === 'bond_self' || board.bond_type === 'bond_allinrange') {
      effect.target = { type: 'own_active' }
    } else {
      effect.target = targetFromBonds(ships, requireActive, operatorCovenants)
    }
    if (gar.effectType === 'SERVER_ADD_BOND_UPGRADE_LAYER') {
      effect.note = '获得时叠层会随触发次数提升，当前按初始层数估算'
    }
  } else if (gar.effectType === 'SERVER_ADD_BOND_CHESS_ALL') {
    effect.target = requireActive ? { type: 'own_active' } : { type: 'own', requireActive: false }
  } else if (gar.effectType === 'SERVER_ADD_BOND_POSITION') {
    effect.target = {
      type: board.dir === 'behind' ? 'own_and_back_active' : 'own_and_front_active',
    }
  } else if (gar.effectType === 'SERVER_ADD_BOND_ACTIVATED_MOST_LAYER') {
    effect.target = { type: 'highest_active' }
  } else if (gar.effectType === 'SERVER_ADD_BOND_BOARD_SELL_PRICE') {
    effect.target = targetFromBonds(ships, true, operatorCovenants)
    effect.scale = 'board_sell_sum'
    effect.amount = Number(board.multi ?? 1)
  } else if (gar.effectType === 'SERVER_ADD_BOND_METHOD') {
    effect.target = targetFromBonds(ships, requireActive, operatorCovenants)
    effect.amount = Number(board.multi ?? amount)
    if (board.add_method === 'hand_count') effect.scale = 'bench_count'
    else if (board.add_method === 'same_bond_diff_lv') effect.scale = 'unique_rank_victoria'
    else if (board.add_method === 'round_gain_char') {
      // 获得人数未知，休整期结束叠层按上限估算
    } else {
      effect.note = `未完全建模的叠层方式：${board.add_method}`
    }
  } else {
    return null
  }

  if (!effect.amount && !effect.action) return null
  if (capValue) effect.cap = Number(capValue)
  if (trigger === 'combat' && effect.cap && !traitText.includes('部署时')) {
    effect.useCap = true
    effect.note = '战斗期重复叠层按上限估算'
  } else if (trigger === 'combat' && !effect.note) {
    effect.note = '战斗期部署叠层按单次部署估算'
  } else if (trigger === 'rest_end' && effect.cap) {
    effect.useCap = true
    effect.note = '休整期结束叠层按上限估算'
  }
  return effect
}

function toStackEffect(effect) {
  return {
    trigger: effect.trigger,
    target: effect.target,
    amount: { normal: effect.amount, elite: effect.amount },
    ...(effect.scale ? { scale: effect.scale } : {}),
    ...(effect.cap ? { cap: { normal: effect.cap, elite: effect.cap } } : {}),
    ...(effect.useCap ? { useCap: true } : {}),
    ...(effect.worksOnBench ? { worksOnBench: true } : {}),
    ...(effect.action ? { action: effect.action } : {}),
    ...(effect.range ? { range: effect.range } : {}),
    ...(effect.grantKey ? { grantKey: effect.grantKey } : {}),
    ...(effect.capFactor ? { capFactor: effect.capFactor } : {}),
    ...(effect.capCovenants ? { capCovenants: effect.capCovenants } : {}),
    ...(effect.note ? { note: effect.note } : {}),
  }
}

function specialEffects(name, elite) {
  if (name === '华法琳') {
    return [
      {
        trigger: 'combat',
        target: { type: 'own_active' },
        amount: elite ? 2 : 1,
        cap: elite ? 14 : 7,
        useCap: true,
        action: 'grant_front_skill_stack',
        grantKey: 'warfarin',
        note: '赋予身前干员的开启技能叠层按上限估算',
      },
    ]
  }
  if (name === '阿米娅') {
    return [
      {
        trigger: 'combat',
        target: { type: 'own_active' },
        amount: elite ? 2 : 1,
        action: 'amplify_front_combat_stack',
        note: '身前干员每次战斗叠层额外增加，不受上限影响',
      },
    ]
  }
  if (name === '薇薇安娜') {
    return [
      {
        trigger: 'combat',
        target: { type: 'own_active' },
        amount: elite ? 14 : 7,
        action: 'raise_shared_covenant_cap',
        note: '提高同盟约其他干员的战斗叠层上限',
      },
    ]
  }
  if (name === '凛御银灰') {
    return [
      {
        trigger: 'combat',
        target: { type: 'own_active' },
        amount: 0,
        capFactor: elite ? 1.5 : 0.75,
        capCovenants: ['kjerag', 'agile'],
        action: 'raise_self_and_front_cap_factor',
        note: '提高自身及身前谢拉格或灵巧干员的战斗叠层上限',
      },
    ]
  }
  if (name === 'Mon3tr') {
    return [
      {
        trigger: 'combat',
        target: { type: 'own_active' },
        amount: 0,
        capFactor: elite ? 0.6 : 0.3,
        action: 'raise_surround_cap_factor',
        note: '提高周围八格干员的战斗叠层上限',
      },
    ]
  }
  if (name === '铃兰') {
    return [
      {
        trigger: 'rest_enter',
        target: { type: 'own_active' },
        amount: 0,
        action: 'trigger_front_acquire',
        range: elite ? 2 : 1,
      },
    ]
  }
  if (name === '旅骨') {
    return [
      {
        trigger: 'rest_end',
        target: { type: 'own_active' },
        amount: elite ? 2 : 1,
        scale: 'max_sell_price',
        note: '按单干员最高售价 8 估算',
      },
      {
        trigger: 'rest_end',
        target: { type: 'front_active' },
        amount: elite ? 2 : 1,
        scale: 'max_sell_price',
        note: '按单干员最高售价 8 估算',
      },
    ]
  }
  if (name === '涤火杰西卡') {
    return [
      {
        trigger: 'rest_end',
        target: { type: 'own_active' },
        amount: elite ? 4 : 2,
        scale: 'max_equipped',
        note: '按最多 8 名携带装备的干员估算',
      },
    ]
  }
  return null
}

function sellPriceOf(rank, garrisons) {
  const price = { normal: rank, elite: rank }
  for (const [index, gar] of garrisons.entries()) {
    if (gar?.effectType !== 'SERVER_SELF_SELL_PRICE_FIXED') continue
    const value = Number(blackboard(gar).price)
    if (!value) continue
    if (index === 0) price.normal = value
    else price.elite = value
  }
  return price
}

async function ensureJson(fileName, url) {
  const dest = path.join(scrapeDir, fileName)
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) return dest
  fs.mkdirSync(scrapeDir, { recursive: true })
  const response = await fetch(url, { headers: { 'User-Agent': 'Arknights-Importer/1.0' } })
  if (!response.ok) throw new Error(`下载失败 ${url}: ${response.status}`)
  fs.writeFileSync(dest, Buffer.from(await response.arrayBuffer()))
  return dest
}

async function downloadAvatar(charId, dest) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 100) return true
  const response = await fetch(`${AVATAR_URL}/${charId}.png`, {
    headers: { 'User-Agent': 'Arknights-Importer/1.0' },
  })
  if (!response.ok) return false
  const buffer = Buffer.from(await response.arrayBuffer())
  if (buffer.length < 100) return false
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

function latestSeason(activity) {
  const seasons = activity.activity.AUTOCHESS.act3autochess
  const keys = Object.keys(seasons).filter((key) => /^V\d/.test(key))
  keys.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  const key = keys.at(-1)
  if (!key) throw new Error('未找到卫戍协议赛季数据')
  return { key, season: seasons[key] }
}

async function main() {
  const activityPath = await ensureJson('activity_table.json', ACTIVITY_URL)
  const characterPath = await ensureJson('character_table.json', CHARACTER_URL)
  const activity = JSON.parse(fs.readFileSync(activityPath, 'utf8'))
  const characters = JSON.parse(fs.readFileSync(characterPath, 'utf8'))
  const { key: seasonKey, season } = latestSeason(activity)
  const chess = season.charChessDataDict
  const shop = season.charShopChessDatas
  const garrison = season.garrisonDataDict

  const operators = []
  const unknownBonds = new Set()

  for (const [chessId, entry] of Object.entries(chess)) {
    if (chessId.includes('diy') || !entry.upgradeChessId) continue
    const shopEntry = shop[chessId]
    if (!shopEntry) continue

    const charId = shopEntry.charId
    const name = characters[charId]?.name ?? charId
    const id = LEGACY_IDS[name] ?? charId.replace(/^char_/, '')
    const covenants = []
    for (const bondId of entry.bondIds ?? []) {
      const mapped = BOND_MAP[bondId]
      if (!mapped || !KNOWN_COVENANTS.has(mapped)) {
        unknownBonds.add(bondId)
        continue
      }
      covenants.push(mapped)
    }

    const eliteChess = chess[entry.upgradeChessId]
    const normalText = stripRichText(entry.desc)
    const eliteText = stripRichText(eliteChess?.desc ?? entry.desc)
    const normalGars = (entry.garrisonIds ?? []).map((garId) => garrison[garId]).filter(Boolean)
    const eliteGars = (eliteChess?.garrisonIds ?? []).map((garId) => garrison[garId]).filter(Boolean)
    const firstGar = normalGars[0] ?? eliteGars[0]

    const specialNormal = specialEffects(name, false)
    const specialElite = specialEffects(name, true)
    const normalEffects = specialNormal
      ? specialNormal.map(toStackEffect)
      : normalGars
        .map((gar) => parseGarrison(gar, covenants, normalText))
        .filter(Boolean)
        .map(toStackEffect)
    const eliteEffects = specialElite
      ? specialElite.map(toStackEffect)
      : (eliteGars.length ? eliteGars : normalGars)
        .map((gar) => parseGarrison(gar, covenants, eliteText))
        .filter(Boolean)
        .map(toStackEffect)

    operators.push({
      id,
      charId,
      name,
      rank: shopEntry.chessLevel,
      covenants,
      traitKind: traitKindOf(firstGar?.eventTypeDesc ?? ''),
      traitText: { normal: normalText, elite: eliteText },
      sellPrice: sellPriceOf(shopEntry.chessLevel, [normalGars[0], eliteGars[0]]),
      avatar: `/avatars/${id}.png`,
      hidden: Boolean(shopEntry.isHidden) || undefined,
      effects: {
        normal: normalEffects,
        elite: eliteEffects,
      },
    })
  }

  operators.sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name, 'zh-CN'))

  const seen = new Set()
  const unique = []
  for (const operator of operators) {
    if (seen.has(operator.id)) {
      console.warn(`跳过重复 id: ${operator.id} ${operator.name}`)
      continue
    }
    seen.add(operator.id)
    unique.push(operator)
  }

  fs.mkdirSync(avatarDir, { recursive: true })
  const avatarResults = await mapPool(unique, 8, async (operator) => {
    const ok = await downloadAvatar(operator.charId, path.join(avatarDir, `${operator.id}.png`))
    return { id: operator.id, name: operator.name, charId: operator.charId, ok }
  })
  const missing = avatarResults.filter((item) => !item.ok)

  const file = `import type { OperatorDef } from '@/types/domain'

/** 由 scripts/import-operators.mjs 从 PRTS / 游戏数据生成。每名干员只保留一条。当前赛季 ${seasonKey}。 */
export const OPERATORS: OperatorDef[] = ${JSON.stringify(unique, null, 2)}

export const OPERATOR_MAP = Object.fromEntries(
  OPERATORS.map((item) => [item.id, item]),
) as Record<string, OperatorDef>
`

  fs.writeFileSync(path.join(root, 'src', 'data', 'operators.ts'), file)
  console.log(`season: ${seasonKey}`)
  console.log(`operators: ${unique.length}`)
  console.log(`hidden: ${unique.filter((item) => item.hidden).map((item) => item.name).join(', ') || 'none'}`)
  console.log(`avatars: ${avatarResults.length - missing.length}/${avatarResults.length}`)
  if (unknownBonds.size) console.log('unknown bonds:', [...unknownBonds].join(', '))
  if (missing.length) {
    console.log(
      'missing avatars:',
      missing.map((item) => `${item.name}(${item.charId})`).join(', '),
    )
  }

  const modeled = unique.filter((item) => item.effects.normal.length || item.effects.elite.length).length
  console.log(`operators with parsed effects: ${modeled}/${unique.length}`)
}

await main()
