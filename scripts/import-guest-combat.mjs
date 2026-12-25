import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const scrapeDir = path.join(root, 'tmp-scrape')
const avatarDir = path.join(root, 'public', 'avatars')
const CHARACTER_URL = 'https://torappu.prts.wiki/gamedata/latest/excel/character_table.json'
const SKILL_URL = 'https://torappu.prts.wiki/gamedata/latest/excel/skill_table.json'
const EQUIP_URL = 'https://torappu.prts.wiki/gamedata/latest/excel/battle_equip_table.json'
const UNIEQUIP_URL = 'https://torappu.prts.wiki/gamedata/latest/excel/uniequip_table.json'
const AVATAR_URL = 'https://torappu.prts.wiki/assets/char_avatar'
const HEADERS = { 'User-Agent': 'Arknights-Importer/1.0' }

const GUESTS = [
  { charId: 'char_4152_morphs', operatorId: '4152_morphs', defaultSkillIndex: 2 },
  { charId: 'char_1050_chen3', operatorId: '1050_chen3', defaultSkillIndex: 2 },
  { charId: 'char_1035_wisdel', operatorId: '1035_wisdel', defaultSkillIndex: 2 },
]

const PHASE_INDEX = { PHASE_0: 0, PHASE_1: 1, PHASE_2: 2 }
const NORMAL_STATUS = { evolvePhase: 'PHASE_2', charLevel: 1, skillLevel: 4 }
const ELITE_STATUS = { evolvePhase: 'PHASE_2', charLevel: 60, skillLevel: 7 }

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
  const response = await fetch(url, { headers: HEADERS })
  if (!response.ok) throw new Error(`下载失败 ${url}: ${response.status}`)
  fs.writeFileSync(dest, Buffer.from(await response.arrayBuffer()))
  return dest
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
  else if (typeof bb['attack@atk_scale_3'] === 'number') atkScale = bb['attack@atk_scale_3']
  else if (typeof bb.base_atk_scale === 'number') atkScale = bb.base_atk_scale
  else if (/攻击力提高至/.test(rawDesc) && typeof bb.atk_scale === 'number') atkScale = bb.atk_scale
  else if (/相当于攻击力/.test(rawDesc) && typeof bb.atk_scale === 'number' && bb.atk_scale > 0 && bb.atk_scale !== 1) {
    atkScale = bb.atk_scale
  } else if (typeof bb.atk_scale === 'number' && bb.atk_scale > 0 && bb.atk_scale !== 1) {
    atkScale = bb.atk_scale
  }

  const raiseTo = desc.match(/攻击力(?:提高|提升)至\s*(\d+(?:\.\d+)?)%/)
  if (raiseTo) atkScale = Number(raiseTo[1]) / 100
  const dealt = desc.match(/造成攻击力\s*(\d+(?:\.\d+)?)%/)
  if (dealt && atkScale === 1 && !/惊醒|周围/.test(desc)) atkScale = Number(dealt[1]) / 100

  let hitCount = Number(bb.times ?? bb['attack@times'] ?? 1) || 1
  const multi = desc.match(/连续(?:攻击|造成).*?(\d+)\s*次/)
  if (multi) hitCount = Number(multi[1])
  if (/二连击/.test(desc)) hitCount = Math.max(hitCount, 2)
  const combo = desc.match(/(\d+)\s*连(?:击|发)/)
  if (combo && !/过载/.test(desc)) hitCount = Math.max(hitCount, Number(combo[1]))
  const slash = desc.match(/发动\s*(\d+)\s*次斩击/)
  if (slash) hitCount = Math.max(hitCount, Number(slash[1]))
  const perAttack = desc.match(/每次攻击对最多.*?造成\s*(\d+)\s*次/)
  if (perAttack) hitCount = Math.max(hitCount, Number(perAttack[1]))

  let damageType
  if (/伤害类型变为\s*真实/.test(desc) || /造成相当于攻击力.*?真实伤害/.test(desc)) damageType = 'true'
  if (/伤害类型变为\s*法术/.test(desc) || /造成相当于攻击力.*?法术伤害/.test(desc) || /法术伤害/.test(desc)) {
    damageType = 'arts'
  }
  if (/伤害类型变为\s*物理/.test(desc) || /造成相当于攻击力.*?物理伤害/.test(desc)) damageType = 'phys'

  const ammo =
    level.durationType === 'AMMO'
      ? Number(bb['attack@trigger_time'] ?? bb.trigger_time ?? bb.duration ?? 0) || null
      : slash
        ? Number(slash[1])
        : null

  let duration = Number(level.duration ?? 0)
  if (duration < 0 && typeof bb.duration === 'number' && bb.duration > 0) duration = bb.duration
  const infinite = duration < 0 && /持续时间无限/.test(rawDesc)
  if (duration < 0 && !infinite) duration = 0
  if (slash) duration = 0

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
    hitCount: slash ? 1 : hitCount,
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

async function downloadAvatar(charId, operatorId) {
  fs.mkdirSync(avatarDir, { recursive: true })
  const dest = path.join(avatarDir, `${operatorId}.png`)
  if (fs.existsSync(dest) && fs.statSync(dest).size > 100) return
  const response = await fetch(`${AVATAR_URL}/${charId}.png`, { headers: HEADERS })
  if (!response.ok) throw new Error(`头像下载失败 ${charId}: ${response.status}`)
  fs.writeFileSync(dest, Buffer.from(await response.arrayBuffer()))
}

async function main() {
  const characters = JSON.parse(fs.readFileSync(await ensureJson('character_table.json', CHARACTER_URL), 'utf8'))
  const skills = JSON.parse(fs.readFileSync(await ensureJson('skill_table.json', SKILL_URL), 'utf8'))
  const equips = JSON.parse(fs.readFileSync(await ensureJson('battle_equip_table.json', EQUIP_URL), 'utf8'))
  const uniequip = JSON.parse(fs.readFileSync(await ensureJson('uniequip_table.json', UNIEQUIP_URL), 'utf8'))

  const operators = []
  for (const guest of GUESTS) {
    const character = characters[guest.charId]
    if (!character) throw new Error(`缺少角色 ${guest.charId}`)
    const moduleIds = (uniequip.charEquip[guest.charId] ?? []).filter((id) => uniequip.equipDict[id]?.type !== 'INITIAL')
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
      operatorId: guest.operatorId,
      profession: character.profession,
      subProfessionId: character.subProfessionId,
      position: character.position,
      damageType: damageTypeOf(character),
      defaultSkillIndex: guest.defaultSkillIndex,
      rank: 6,
      moduleLevel: 3,
      defaultModuleId: modules[0]?.id ?? null,
      modules,
      stats: {
        normal: statsOf(character, NORMAL_STATUS),
        elite: statsOf(character, ELITE_STATUS),
      },
      skills: {
        normal: buildSkills(NORMAL_STATUS),
        elite: buildSkills(ELITE_STATUS),
      },
    })
    await downloadAvatar(guest.charId, guest.operatorId)
    console.log(`导入自选干员 ${character.name}`)
  }

  const body = `/* eslint-disable */
/** 由 scripts/import-guest-combat.mjs 从游戏数据生成。自选干员按精英2、普通技能 4 / 精锐技能 7。不要手改。 */
import type { CombatOperator } from '@/types/domain'

export const GUEST_COMBAT_OPERATORS: CombatOperator[] = ${JSON.stringify(operators, null, 2)}
`
  fs.writeFileSync(path.join(root, 'src/data/guest-combat.generated.ts'), body)
  console.log(`写入 ${operators.length} 名自选干员的战斗数据`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
