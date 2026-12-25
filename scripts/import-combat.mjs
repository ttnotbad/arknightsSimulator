import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const scrapeDir = path.join(root, 'tmp-scrape')
const ACTIVITY_URL = 'https://torappu.prts.wiki/gamedata/latest/excel/activity_table.json'
const CHARACTER_URL = 'https://torappu.prts.wiki/gamedata/latest/excel/character_table.json'
const SKILL_URL = 'https://torappu.prts.wiki/gamedata/latest/excel/skill_table.json'
const EQUIP_URL = 'https://torappu.prts.wiki/gamedata/latest/excel/battle_equip_table.json'
const UNIEQUIP_URL = 'https://torappu.prts.wiki/gamedata/latest/excel/uniequip_table.json'
const HANDBOOK_URL = 'https://torappu.prts.wiki/gamedata/latest/excel/enemy_handbook_table.json'
const ENEMY_DB_URL = 'https://torappu.prts.wiki/gamedata/latest/levels/enemydata/enemy_database.json'
const LEVEL_BASE = 'https://torappu.prts.wiki/gamedata/latest/levels/activities/act3autochess'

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

const PHASE_INDEX = { PHASE_0: 0, PHASE_1: 1, PHASE_2: 2 }

const BOND_TO_COVENANT = {
  yanShip: 'yan',
  victoriaShip: 'victoria',
  egirShip: 'aegir',
  steadShip: 'hold',
  arcaneShip: 'arts',
  sargonShip: 'sargon',
  swiftShip: 'swift',
  indomShip: 'unyielding',
  kjeragShip: 'kjerag',
  preciShip: 'precision',
  raidShip: 'assault',
  kazimierzShip: 'kazimierz',
  siracusaShip: 'siracusa',
  docShip: 'support',
  skillfulShip: 'agile',
  ursusShip: 'ursus',
  iberiaShip: 'iberia',
  lethaniaShip: 'leithanien',
}

const FUSE_PAIRS = [
  ['天马之枪', '天马之盔', '天马之耀'],
  ['驱逐者警棍', '驱逐者瓦斯', '驱逐者防暴装备'],
  ['不退者之盾', '不退者力场', '不退者卫护系统'],
  ['动能单手弩', '动能加速器', '动能轰击弩'],
  ['汲取者之喙', '汲取者之心', '汲取者之镰'],
]

function stripRichText(text = '') {
  return text
    .replace(/<[@$][^>]*>|<\/>/g, '')
    .replace(/\\n/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function formatDescription(text, bb) {
  return stripRichText(text).replace(/\{([^}:]+)(?::([^}]+))?\}/g, (_, key, format) => {
    const value = bb[key]
    if (value == null || value === '') return ''
    if (format?.includes('%')) {
      const pct = Number(value) * 100
      return `${Number(pct.toFixed(1))}%`
    }
    return String(value)
  })
}

function blackboard(list) {
  const map = {}
  for (const item of list ?? []) {
    map[item.key] = item.valueStr ?? item.value
  }
  return map
}

function emptyBonus() {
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
    skillCastAtkPct: 0,
    skillCastAtkCap: 0,
    perActivatedCovenantAtkPct: 0,
    perActivatedCovenantCap: 0,
    firstSecondsDamageScale: 1,
    firstSeconds: 0,
    farHitDamageScale: 1,
    descriptions: [],
    notes: [],
  }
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

function latestSeason(activity) {
  const seasons = activity.activity.AUTOCHESS.act3autochess
  const keys = Object.keys(seasons).filter((key) => /^V\d/.test(key))
  keys.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  const key = keys.at(-1)
  if (!key) throw new Error('未找到卫戍协议赛季数据')
  return { key, season: seasons[key] }
}

function lerp(a, b, t) {
  return a + (b - a) * t
}

function interpolate(frames, level) {
  const sorted = [...frames].sort((a, b) => a.level - b.level)
  if (level <= sorted[0].level) return sorted[0].data
  if (level >= sorted.at(-1).level) return sorted.at(-1).data
  for (let i = 1; i < sorted.length; i += 1) {
    const prev = sorted[i - 1]
    const next = sorted[i]
    if (level > next.level) continue
    const t = (level - prev.level) / (next.level - prev.level)
    return {
      atk: lerp(prev.data.atk, next.data.atk, t),
      def: lerp(prev.data.def, next.data.def, t),
      magicResistance: lerp(prev.data.magicResistance, next.data.magicResistance, t),
      attackSpeed: lerp(prev.data.attackSpeed, next.data.attackSpeed, t),
      baseAttackTime: lerp(prev.data.baseAttackTime, next.data.baseAttackTime, t),
      maxHp: lerp(prev.data.maxHp, next.data.maxHp, t),
    }
  }
  return sorted.at(-1).data
}

function statsOf(character, status) {
  const phase = character.phases[PHASE_INDEX[status.evolvePhase] ?? 0]
  const data = interpolate(phase.attributesKeyFrames, status.charLevel)
  return {
    atk: Math.round(data.atk),
    def: Math.round(data.def),
    res: Math.round(data.magicResistance),
    attackSpeed: Math.round(data.attackSpeed),
    baseAttackTime: Number(data.baseAttackTime.toFixed(3)),
    maxHp: Math.round(data.maxHp),
  }
}

function damageTypeOf(character) {
  if (character.profession === 'MEDIC') return 'heal'
  if (character.profession === 'CASTER' || character.profession === 'SUPPORT') return 'arts'
  if (['artsfghter', 'artsprotector', 'alchemist', 'ritualist'].includes(character.subProfessionId)) {
    return 'arts'
  }
  return 'phys'
}

function skillUnlocked(skill, status) {
  const need = PHASE_INDEX[skill.unlockCond?.phase ?? 'PHASE_0'] ?? 0
  const have = PHASE_INDEX[status.evolvePhase] ?? 0
  if (have > need) return true
  if (have < need) return false
  return status.charLevel >= (skill.unlockCond?.level ?? 1)
}

function parseSkill(skillId, skillTable, skillLevel) {
  const skill = skillTable[skillId]
  if (!skill?.levels?.length) return null
  const level = skill.levels[Math.min(skill.levels.length, Math.max(1, skillLevel)) - 1]
  const bb = blackboard(level.blackboard)
  const rawDesc = String(level.description ?? '')
  const desc = formatDescription(rawDesc, bb)

  let atkScale = 1
  if (typeof bb['attack@atk_scale'] === 'number') atkScale = bb['attack@atk_scale']
  else if (/攻击力提高至/.test(rawDesc) && typeof bb.atk_scale === 'number') atkScale = bb.atk_scale
  else if (/相当于攻击力/.test(rawDesc) && typeof bb.atk_scale === 'number' && bb.atk_scale > 0 && bb.atk_scale !== 1) {
    atkScale = bb.atk_scale
  }

  const raiseTo = desc.match(/攻击力提高至\s*(\d+(?:\.\d+)?)%/)
  if (raiseTo) atkScale = Number(raiseTo[1]) / 100

  let hitCount = Number(bb.times ?? bb['attack@times'] ?? 1) || 1
  const multi = desc.match(/连续(?:攻击|造成).*?(\d+)\s*次/)
  if (multi) hitCount = Number(multi[1])

  let damageType
  if (/伤害类型变为\s*真实/.test(desc) || /造成相当于攻击力.*?真实伤害/.test(desc)) damageType = 'true'
  if (/伤害类型变为\s*法术/.test(desc) || /造成相当于攻击力.*?法术伤害/.test(desc)) damageType = 'arts'
  if (/伤害类型变为\s*物理/.test(desc) || /造成相当于攻击力.*?物理伤害/.test(desc)) damageType = 'phys'

  const ammo =
    level.durationType === 'AMMO'
      ? Number(bb['attack@trigger_time'] ?? bb.trigger_time ?? bb.duration ?? 0) || null
      : null

  let duration = Number(level.duration ?? 0)
  if (duration < 0 && typeof bb.duration === 'number' && bb.duration > 0) duration = bb.duration
  const infinite = duration < 0 && /持续时间无限/.test(rawDesc)
  if (duration < 0 && !infinite) duration = 0

  return {
    id: skillId,
    name: level.name,
    description: desc,
    skillType: level.skillType,
    durationType: level.durationType,
    duration: infinite ? -1 : duration,
    infinite,
    spCost: level.spData?.spCost ?? 0,
    initSp: level.spData?.initSp ?? 0,
    atkPct: typeof bb.atk === 'number' ? bb.atk : 0,
    atkScale,
    attackSpeed: typeof bb.attack_speed === 'number' ? bb.attack_speed : 0,
    baseAttackTime: typeof bb.base_attack_time === 'number' ? bb.base_attack_time : 0,
    hitCount,
    ammo,
    damageType,
  }
}

function pickCandidate(candidates) {
  if (!candidates?.length) return null
  return candidates.find((item) => (item.requiredPotentialRank ?? 0) === 0) ?? candidates[0]
}

function applyTextBonus(bonus, text) {
  if (!text) return
  const atkPct = text.match(/攻击力\+(\d+(?:\.\d+)?)%/)
  if (atkPct && bonus.atkPct === 0) bonus.atkPct += Number(atkPct[1]) / 100
  const aspd = text.match(/攻击速度([+-]\d+(?:\.\d+)?)/)
  if (aspd && bonus.attackSpeed === 0) bonus.attackSpeed += Number(aspd[1])
  const extraArts = text.match(/额外造成\s*(\d+)\s*次相当于自身攻击力\s*(\d+(?:\.\d+)?)%的法术伤害/)
  if (extraArts) {
    bonus.extraArtsHits = Math.max(bonus.extraArtsHits, Number(extraArts[1]))
    bonus.extraArtsScale = Math.max(bonus.extraArtsScale, Number(extraArts[2]) / 100)
  }
  const extraArtsOnce = text.match(/额外造成(?:相当于)?(?:自身)?攻击力\s*(\d+(?:\.\d+)?)%的?法术伤害/)
  if (extraArtsOnce && bonus.extraArtsScale === 0) {
    bonus.extraArtsScale = Number(extraArtsOnce[1]) / 100
    bonus.extraArtsHits = Math.max(bonus.extraArtsHits, 1)
  }
  const attachedArts = text.match(/攻击附带\s*(\d+(?:\.\d+)?)%攻击力的法术伤害/)
  if (attachedArts && bonus.extraArtsScale === 0) {
    bonus.extraArtsScale = Number(attachedArts[1]) / 100
    bonus.extraArtsHits = Math.max(bonus.extraArtsHits, 1)
  }
  const extraTrue = text.match(/额外造成(?:自身)?攻击力\s*(\d+(?:\.\d+)?)%真实伤害/)
  if (extraTrue) bonus.extraTrueScale = Math.max(bonus.extraTrueScale, Number(extraTrue[1]) / 100)
  const dmgUp = text.match(/伤害提高\s*(\d+(?:\.\d+)?)%/)
  if (dmgUp) bonus.damageScale *= 1 + Number(dmgUp[1]) / 100
  const dmgTo = text.match(/伤害提升至\s*(\d+(?:\.\d+)?)%/)
  if (dmgTo) bonus.damageScale *= Number(dmgTo[1]) / 100
  const penetrate = text.match(/无视(?:其|目标)?\s*(\d+(?:\.\d+)?)%防御/)
  if (penetrate) bonus.penetrate = Math.max(bonus.penetrate, Number(penetrate[1]) / 100)
  if (/弱点伤害/.test(text)) bonus.weakness = true
  if (/远程攻击不再降低攻击力/.test(text)) bonus.ignoreLordPenalty = true
  if (/伤害类型变为\s*真实|造成真实伤害/.test(text) && /攻击/.test(text)) bonus.damageType = 'true'
  if (/攻击造成法术伤害|伤害类型变为\s*法术/.test(text)) bonus.damageType = 'arts'
}

function applyBlackboardBonus(bonus, bb, text) {
  if (typeof bb.atk === 'number' && bb.atk > 0 && bb.atk <= 2) bonus.atkPct += bb.atk
  if (typeof bb.attack_speed === 'number') bonus.attackSpeed += bb.attack_speed
  if (typeof bb.atk_scale_m === 'number' && /法术伤害/.test(text)) {
    bonus.extraArtsScale = Math.max(bonus.extraArtsScale, bb.atk_scale_m)
    bonus.extraArtsHits = Math.max(bonus.extraArtsHits, 1)
  }
  if (typeof bb.def_penetrate === 'number') bonus.penetrate = Math.max(bonus.penetrate, bb.def_penetrate)
  if (typeof bb.def_penetrate_fixed === 'number') {
    bonus.defPenetrateFixed = Math.max(bonus.defPenetrateFixed, bb.def_penetrate_fixed)
  }
  if (typeof bb.magic_resist_penetrate_fixed === 'number') {
    bonus.magicPenetrateFixed = Math.max(bonus.magicPenetrateFixed, bb.magic_resist_penetrate_fixed)
  }
  if (typeof bb.magic_resistance_penetrate_fixed === 'number') {
    bonus.magicPenetrateFixed = Math.max(bonus.magicPenetrateFixed, bb.magic_resistance_penetrate_fixed)
  }
}

function parseModuleLevel(equipTable, equipId, level) {
  const phase = equipTable[equipId]?.phases?.find((item) => item.equipLevel === level)
  if (!phase) return null
  const bonus = emptyBonus()
  const attr = blackboard(phase.attributeBlackboard)
  bonus.flatAtk = Number(attr.atk ?? 0)
  bonus.def = Number(attr.def ?? 0)
  bonus.res = Number(attr.magic_resistance ?? 0)
  bonus.attackSpeed = Number(attr.attack_speed ?? 0)
  bonus.maxHp = Number(attr.max_hp ?? 0)
  if (bonus.flatAtk || bonus.attackSpeed || bonus.def || bonus.res || bonus.maxHp) {
    const parts = []
    if (bonus.maxHp) parts.push(`生命上限 +${bonus.maxHp}`)
    if (bonus.flatAtk) parts.push(`攻击力 +${bonus.flatAtk}`)
    if (bonus.def) parts.push(`防御力 +${bonus.def}`)
    if (bonus.res) parts.push(`法术抗性 +${bonus.res}`)
    if (bonus.attackSpeed) parts.push(`攻击速度 +${bonus.attackSpeed}`)
    bonus.descriptions.push(parts.join('，'))
  }

  for (const part of phase.parts ?? []) {
    const trait = pickCandidate(part.overrideTraitDataBundle?.candidates)
    if (trait) {
      const bb = blackboard(trait.blackboard)
      const text = formatDescription(trait.additionalDescription || trait.overrideDescripton || '', bb)
      if (text) bonus.descriptions.push(text)
      applyBlackboardBonus(bonus, bb, text)
      applyTextBonus(bonus, text)
      if (text && /损伤|闪避|停顿|治疗|召唤|元素/.test(text) && bonus.extraArtsScale === 0) {
        bonus.notes.push(`模组特性未完整模拟：${text}`)
      }
    }
    const talent = pickCandidate(part.addOrOverrideTalentDataBundle?.candidates)
    if (talent) {
      const bb = blackboard(talent.blackboard)
      const text = formatDescription(talent.upgradeDescription || talent.description || '', bb)
      if (text) bonus.descriptions.push(talent.name ? `${talent.name}：${text}` : text)
      applyBlackboardBonus(bonus, bb, text)
      applyTextBonus(bonus, text)
      if (text && bonus.atkPct === 0 && bonus.extraArtsScale === 0 && bonus.extraTrueScale === 0) {
        bonus.notes.push(`模组天赋未完整模拟：${text}`)
      }
    }
  }

  bonus.descriptions = [...new Set(bonus.descriptions.filter(Boolean))]
  bonus.notes = [...new Set(bonus.notes.filter(Boolean))]
  return bonus
}

function parseEquipmentCombat(description) {
  const bonus = emptyBonus()
  const text = stripRichText(description)
  bonus.descriptions = text ? [text] : []
  applyTextBonus(bonus, text)

  const skillCast = text.match(/每开启一次技能，获得\s*(\d+(?:\.\d+)?)%的攻击力加成（最多叠加\s*(\d+)\s*次）/)
  if (skillCast) {
    bonus.skillCastAtkPct = Number(skillCast[1]) / 100
    bonus.skillCastAtkCap = Number(skillCast[2])
  }
  const perBond = text.match(/每有一种激活的盟约，使携带者攻击力\+(\d+(?:\.\d+)?)%.*最多叠加\s*(\d+)\s*次/)
  if (perBond) {
    bonus.perActivatedCovenantAtkPct = Number(perBond[1]) / 100
    bonus.perActivatedCovenantCap = Number(perBond[2])
  }
  const firstSeconds = text.match(/部署后\s*(\d+)\s*秒内造成的伤害提升至\s*(\d+(?:\.\d+)?)%/)
  if (firstSeconds) {
    bonus.firstSeconds = Number(firstSeconds[1])
    bonus.firstSecondsDamageScale = Number(firstSeconds[2]) / 100
  }
  const farHit = text.match(/攻击距离自身3格及以上的目标时，伤害提高\s*(\d+(?:\.\d+)?)%/)
  if (farHit) bonus.farHitDamageScale = 1 + Number(farHit[1]) / 100

  const simulated =
    bonus.atkPct ||
    bonus.attackSpeed ||
    bonus.extraArtsScale ||
    bonus.extraTrueScale ||
    bonus.damageScale !== 1 ||
    bonus.penetrate ||
    bonus.weakness ||
    bonus.skillCastAtkPct ||
    bonus.perActivatedCovenantAtkPct ||
    bonus.firstSecondsDamageScale ||
    bonus.farHitDamageScale
  if (text && !simulated && !/装备时销毁|装备后下个回合开始时销毁|装备时目标干员和本装备销毁/.test(text)) {
    bonus.notes.push(`装备效果未完整模拟：${text}`)
  } else if (text && /概率|每秒|部署后每秒|再部署|技能期间|麻痹|晕眩|寒冷|元素爆发/.test(text)) {
    bonus.notes.push(`装备的条件或概率效果按可确定部分计入：${text}`)
  }

  return bonus
}

function attrValue(attr, key) {
  const item = attr?.[key]
  if (!item || item.m_defined === false) return undefined
  return item.m_value
}

function talentMap(list) {
  const map = {}
  for (const item of list ?? []) map[item.key] = item.value
  return map
}

async function downloadBossLevel(levelId) {
  const fileName = `${levelId.split('/').pop().toLowerCase()}.json`
  const destDir = path.join(scrapeDir, 'boss-levels')
  const dest = path.join(destDir, fileName)
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
    return JSON.parse(fs.readFileSync(dest, 'utf8'))
  }
  fs.mkdirSync(destDir, { recursive: true })
  const url = `${LEVEL_BASE}/${fileName}`
  const response = await fetch(url, { headers: { 'User-Agent': 'Arknights-Importer/1.0' } })
  if (!response.ok) throw new Error(`下载失败 ${url}: ${response.status}`)
  const data = await response.json()
  fs.writeFileSync(dest, JSON.stringify(data))
  return data
}

function reducedStateOf(bossId, talents, baseDef, baseRes) {
  if (bossId === 'boss_1' || bossId === 'boss_8') {
    return { label: '生命值低于 20%，物理与法术伤害减半', physTaken: 0.5, artsTaken: 0.5 }
  }
  if (bossId === 'boss_9') {
    return { label: '隐秘核心减伤，物理与法术伤害降至 20%', physTaken: 0.2, artsTaken: 0.2 }
  }
  if (bossId === 'boss_6') {
    return {
      label: '生命值降至一半，防御力翻倍且法术抗性提升',
      physTaken: 1,
      artsTaken: 1,
      def: Math.round(baseDef * (1 + (talents['advance.def'] ?? 1))),
      res: baseRes + (talents['advance.magic_resistance'] ?? 45),
    }
  }
  if (bossId === 'boss_7') {
    const resist = talents['Madness.damage_resistance'] ?? 0.3
    return {
      label: `生命值低于一半，物理与法术伤害降低 ${Math.round(resist * 100)}%`,
      physTaken: 1 - resist,
      artsTaken: 1 - resist,
    }
  }
  if (bossId === 'boss_17') {
    const high = talents['Huge.enemy_dyjsfg_high_damage_resistance.damage_resistance'] ?? 0.5
    return {
      label: `未被阻挡，物理与法术伤害降低 ${Math.round(high * 100)}%`,
      physTaken: 1 - high,
      artsTaken: 1 - high,
    }
  }
  return undefined
}

function blockedReducedOf(bossId, talents) {
  if (bossId !== 'boss_17') return undefined
  const low = talents['Huge.enemy_dyjsfg_low_damage_resistance.damage_resistance'] ?? 0.2
  return {
    label: `已被阻挡，物理与法术伤害降低 ${Math.round(low * 100)}%`,
    physTaken: 1 - low,
    artsTaken: 1 - low,
  }
}

async function main() {
  const activity = JSON.parse(fs.readFileSync(await ensureJson('activity_table.json', ACTIVITY_URL), 'utf8'))
  const characters = JSON.parse(fs.readFileSync(await ensureJson('character_table.json', CHARACTER_URL), 'utf8'))
  const skills = JSON.parse(fs.readFileSync(await ensureJson('skill_table.json', SKILL_URL), 'utf8'))
  const equips = JSON.parse(fs.readFileSync(await ensureJson('battle_equip_table.json', EQUIP_URL), 'utf8'))
  const uniequip = JSON.parse(fs.readFileSync(await ensureJson('uniequip_table.json', UNIEQUIP_URL), 'utf8'))
  const handbook = JSON.parse(fs.readFileSync(await ensureJson('enemy_handbook_table.json', HANDBOOK_URL), 'utf8'))
  const enemyDb = JSON.parse(fs.readFileSync(await ensureJson('enemy_database.json', ENEMY_DB_URL), 'utf8'))
  const { key: seasonKey, season } = latestSeason(activity)
  const chess = season.charChessDataDict
  const shop = season.charShopChessDatas
  const enemyMap = Object.fromEntries(enemyDb.enemies.map((item) => [item.Key, item.Value[0].enemyData]))

  const operators = []
  for (const [chessId, entry] of Object.entries(chess)) {
    if (chessId.includes('diy') || !entry.upgradeChessId) continue
    const shopEntry = shop[chessId]
    if (!shopEntry) continue
    const character = characters[shopEntry.charId]
    if (!character) continue

    const eliteChess = chess[entry.upgradeChessId]
    const operatorId = LEGACY_IDS[character.name] ?? shopEntry.charId.replace(/^char_/, '')
    const moduleCharId = uniequip.charEquip[shopEntry.tmplId] ? shopEntry.tmplId : shopEntry.charId
    const moduleIds = (uniequip.charEquip[moduleCharId] ?? []).filter((id) => uniequip.equipDict[id]?.type !== 'INITIAL')
    const rank = shopEntry.chessLevel
    const moduleLevel = rank === 6 ? 3 : 1
    const modules = moduleIds
      .map((id) => {
        const meta = uniequip.equipDict[id]
        const levels = {}
        const lv1 = parseModuleLevel(equips, id, 1)
        const lv3 = parseModuleLevel(equips, id, 3)
        if (lv1) levels[1] = lv1
        if (lv3) levels[3] = lv3
        if (!lv1 && !lv3) return null
        return {
          id,
          name: meta?.uniEquipName ?? id,
          typeIcon: meta?.typeIcon ?? '',
          levels,
        }
      })
      .filter(Boolean)

    const buildSkills = (status) =>
      (character.skills ?? [])
        .filter((skill) => skill.skillId && skillUnlocked(skill, status))
        .map((skill) => parseSkill(skill.skillId, skills, status.skillLevel))
        .filter(Boolean)

    operators.push({
      operatorId,
      profession: character.profession,
      subProfessionId: character.subProfessionId,
      position: character.position,
      damageType: damageTypeOf(character),
      defaultSkillIndex: shopEntry.defaultSkillIndex ?? 0,
      rank,
      moduleLevel,
      defaultModuleId: modules.some((item) => item.id === shopEntry.defaultUniEquipId)
        ? shopEntry.defaultUniEquipId
        : (modules[0]?.id ?? null),
      modules,
      stats: {
        normal: statsOf(character, entry.status),
        elite: statsOf(character, eliteChess.status),
      },
      skills: {
        normal: buildSkills(entry.status),
        elite: buildSkills(eliteChess.status),
      },
    })
  }

  operators.sort((a, b) => a.operatorId.localeCompare(b.operatorId))

  const equipment = []
  const byName = {}
  for (const chessItem of Object.values(season.trapChessDataDict)) {
    const effect = season.effectInfoDataDict[chessItem.effectId]
    const name = effect?.effectName ?? characters[chessItem.charId]?.name ?? chessItem.chessId
    const description = stripRichText(effect?.effectDesc ?? '')
    const golden = Boolean(chessItem.isGolden)
    const consume = /装备时销毁|装备后下个回合开始时销毁|装备时目标干员和本装备销毁/.test(description)
    if (consume) continue
    const item = {
      id: chessItem.chessId,
      name,
      golden,
      consume: false,
      giveBondId: chessItem.giveBondId ?? null,
      giveCovenant: BOND_TO_COVENANT[chessItem.giveBondId] ?? null,
      description,
      fuseWith: null,
      fuseResultId: null,
      goldenId: golden ? chessItem.chessId : chessItem.chessId.replace(/_e_a$/, '_e_b'),
      icon: `/icons/equip/${chessItem.charId}.webp`,
      combat: parseEquipmentCombat(description),
    }
    if (!golden && !season.trapChessDataDict[item.goldenId]) item.goldenId = null
    equipment.push(item)
    byName[`${golden ? 'G' : 'N'}:${name}`] = item
  }

  for (const [leftName, rightName, resultName] of FUSE_PAIRS) {
    const left = byName[`N:${leftName}`] ?? byName[`G:${leftName}`]
    const right = byName[`N:${rightName}`] ?? byName[`G:${rightName}`]
    const result = byName[`G:${resultName}`] ?? byName[`N:${resultName}`]
    if (left && right && result) {
      left.fuseWith = right.id
      left.fuseResultId = result.id
      right.fuseWith = left.id
      right.fuseResultId = result.id
    }
  }

  equipment.sort((a, b) => Number(a.golden) - Number(b.golden) || a.name.localeCompare(b.name, 'zh'))

  const bosses = []
  const rounds = [
    ...(season.battleDataDict.mode_multi_abyss['14'] ?? []),
    ...(season.battleDataDict.mode_multi_abyss['15'] ?? []),
  ]
  for (const round of rounds) {
    const seasonBoss = season.bossInfoDict[round.bossId]
    const shared = activity.autoChessData.bossInfoDict[round.bossId]
    const enemyId = shared.enemyId
    const enemy = enemyMap[enemyId]
    const handbookEntry = handbook.enemyData[shared.handbookEnemyId] ?? handbook.enemyData[enemyId]
    const level = await downloadBossLevel(round.levelId)
    const ref = (level.enemyDbRefs ?? []).find((item) => item.id === enemyId)
    const over = ref?.overwrittenData?.attributes
    const talents = {
      ...talentMap(enemy?.talentBlackboard),
      ...talentMap(ref?.overwrittenData?.talentBlackboard),
    }
    const def = attrValue(over, 'def') ?? attrValue(enemy?.attributes, 'def') ?? 0
    const res = attrValue(over, 'magicResistance') ?? attrValue(enemy?.attributes, 'magicResistance') ?? 0
    const atk = attrValue(over, 'atk') ?? attrValue(enemy?.attributes, 'atk') ?? 0
    const hidden = Boolean(seasonBoss.isHidingBoss)
    const baseName = handbookEntry?.name ?? enemy?.name?.m_value ?? round.bossId
    bosses.push({
      id: round.bossId,
      name: hidden ? `${baseName}（隐秘核心）` : baseName,
      hidden,
      enemyId,
      icon: `/icons/boss/${enemyId}.png`,
      atk,
      def,
      res,
      hp: {
        abyss: seasonBoss.bloodDataDict.mode_multi_abyss,
        single20: seasonBoss.bloodDataDict.mode_single_20,
      },
      damageCap: 300000,
      reduced: reducedStateOf(round.bossId, talents, def, res),
      blockedReduced: blockedReducedOf(round.bossId, talents),
      abilities: (handbookEntry?.abilityList ?? [])
        .filter((item) => item.textFormat !== 'TITLE')
        .map((item) => stripRichText(item.text)),
    })
  }

  const combatBody = `/* eslint-disable */
/** 由 scripts/import-combat.mjs 从游戏数据生成。当前赛季 ${seasonKey}。不要手改。 */
import type { CombatOperator } from '@/types/domain'

export const COMBAT_OPERATORS: CombatOperator[] = ${JSON.stringify(operators, null, 2)}

export const COMBAT_OPERATOR_MAP = Object.fromEntries(
  COMBAT_OPERATORS.map((item) => [item.operatorId, item]),
) as Record<string, CombatOperator>
`

  const equipmentBody = `/* eslint-disable */
/** 由 scripts/import-combat.mjs 从游戏数据生成。当前赛季 ${seasonKey}。不要手改。 */
import type { EquipmentDef } from '@/types/domain'

export const EQUIPMENTS: EquipmentDef[] = ${JSON.stringify(equipment, null, 2)}

export const EQUIPMENT_MAP = Object.fromEntries(
  EQUIPMENTS.map((item) => [item.id, item]),
) as Record<string, EquipmentDef>
`

  const bossBody = `/* eslint-disable */
/** 由 scripts/import-combat.mjs 从游戏数据生成。当前赛季 ${seasonKey}。不要手改。 */
import type { BossDef } from '@/types/domain'

export const BOSSES: BossDef[] = ${JSON.stringify(bosses, null, 2)}

export const BOSS_MAP = Object.fromEntries(
  BOSSES.map((item) => [item.id, item]),
) as Record<string, BossDef>
`

  fs.writeFileSync(path.join(root, 'src/data/combat.generated.ts'), combatBody)
  fs.writeFileSync(path.join(root, 'src/data/equipment.generated.ts'), equipmentBody)
  fs.writeFileSync(path.join(root, 'src/data/bosses.generated.ts'), bossBody)
  console.log(`写入 ${operators.length} 名干员的战斗数据`)
  console.log(`写入 ${equipment.length} 件装备`)
  console.log(`写入 ${bosses.length} 名首领`)
  const { spawnSync } = await import('node:child_process')
  const icons = spawnSync(process.execPath, [path.join(root, 'scripts/import-icons.mjs')], {
    cwd: root,
    stdio: 'inherit',
  })
  if (icons.status) process.exit(icons.status ?? 1)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
