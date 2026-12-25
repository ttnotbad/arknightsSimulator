import { COMBAT_OPERATOR_MAP, COVENANT_MAP, COVENANTS, DAMAGE_OPERATOR_MAP } from '@/data'
import {
  bossReducedState,
  equipmentCovenants,
  resolveEquipment,
  selectedBoss,
  selectedModule,
} from '@/engine/loadout'
import type {
  CovenantCombatInput,
  CovenantId,
  DamageHit,
  DamageHitExtra,
  DamageReport,
  DamageSimInput,
  DamageType,
} from '@/types/domain'

const NAME_TO_COVENANT = Object.fromEntries(COVENANTS.map((item) => [item.name, item.id])) as Record<
  string,
  CovenantId
>

const DAMAGE_COVENANTS: CovenantId[] = [
  'yan',
  'sargon',
  'victoria',
  'kjerag',
  'siracusa',
  'kazimierz',
  'ursus',
  'iberia',
  'leithanien',
  'precision',
  'swift',
  'agile',
  'assault',
  'solo',
  'skill',
  'assist',
  'arts',
  'harmony',
]

function covenantState(input: DamageSimInput, id: CovenantId): CovenantCombatInput {
  return input.covenants[id] ?? { activated: false, upgraded: false, stacks: 0 }
}

function operatorCovenants(input: DamageSimInput): CovenantId[] {
  const operator = DAMAGE_OPERATOR_MAP[input.operatorId]
  const ids = [...(operator?.covenants ?? [])]
  if (input.extraCovenant && !ids.includes(input.extraCovenant)) ids.push(input.extraCovenant)
  for (const id of equipmentCovenants(resolveEquipment(input.equipmentIds))) {
    if (!ids.includes(id)) ids.push(id)
  }
  return ids
}

function enjoys(input: DamageSimInput, id: CovenantId): boolean {
  const owned = operatorCovenants(input)
  if (owned.includes(id)) return true
  if (input.harmony && COVENANT_MAP[id].kind === 'core') return true
  if (id === 'precision' && covenantState(input, 'precision').upgraded && COMBAT_OPERATOR_MAP[input.operatorId]?.position !== 'MELEE') {
    return true
  }
  if (id === 'agile' || id === 'assault' || id === 'skill' || id === 'assist') return true
  return false
}

function parseTraitBonus(text: string, stacksOf: (id: CovenantId) => number) {
  const combatText = text.includes('<战斗中>') ? text.slice(text.indexOf('<战斗中>')) : text
  const names = [...combatText.matchAll(/【([^】]+)】/g)]
    .map((match) => NAME_TO_COVENANT[match[1]])
    .filter(Boolean)
  const per = Number(combatText.match(/每叠加(\d+)层/)?.[1] ?? 0)
  const stackSum = names.reduce((total, id) => total + stacksOf(id), 0)
  const steps = per > 0 ? Math.floor(stackSum / per) : 0

  return {
    atkPct: steps * (Number(combatText.match(/攻击力\+(\d+(?:\.\d+)?)%/)?.[1] ?? 0) / 100),
    attackSpeed: steps * Number(combatText.match(/攻击速度\+(\d+(?:\.\d+)?)/)?.[1] ?? 0),
    flatAtk: steps * Number(combatText.match(/基础攻击力\+(\d+)/)?.[1] ?? 0),
  }
}

function applyDefense(
  raw: number,
  type: DamageType,
  def: number,
  res: number,
  penetrate: number,
  defFixed: number,
  resFixed: number,
  weakness: boolean,
) {
  if (type === 'true' || type === 'heal' || weakness) return raw
  if (type === 'arts') {
    const effective = Math.max(0, (res - resFixed) * (1 - penetrate))
    return Math.max(raw * 0.05, raw * (1 - effective / 100))
  }
  const effective = Math.max(0, (def - defFixed) * (1 - penetrate))
  return Math.max(raw * 0.05, raw - effective)
}

function round1(value: number) {
  return Math.round(value * 10) / 10
}

function capDamage(value: number, cap?: number) {
  if (!cap) return value
  return Math.min(value, cap)
}

export function simulateSkillDamage(input: DamageSimInput): DamageReport {
  const operator = DAMAGE_OPERATOR_MAP[input.operatorId]
  const combat = COMBAT_OPERATOR_MAP[input.operatorId]
  if (!operator || !combat) {
    throw new Error(`未知干员: ${input.operatorId}`)
  }

  const stats = combat.stats[input.elite]
  const skill =
    combat.skills[input.elite].find((item) => item.id === input.skillId) ?? combat.skills[input.elite][0]
  if (!skill) {
    throw new Error(`${operator.name} 没有可用技能`)
  }

  const notes: string[] = [
    '最终攻击力按（基础攻击力 + 直接加算）×（1 + 百分比乘算之和）计算。',
    '技能持续期间从开启时刻起算，按当前攻击间隔列出每一次攻击。弹药技能按弹药数结算。',
    '默认计入技能倍率、模组、装备和已激活盟约的攻击力、攻速与最终伤害修正；站位、敌人数和随机触发未计入。',
  ]

  const stacksOf = (id: CovenantId) => covenantState(input, id).stacks
  const trait = parseTraitBonus(operator.traitText[input.elite], stacksOf)
  const modulePick = selectedModule(input)
  const equips = resolveEquipment(input.equipmentIds)
  const boss = selectedBoss(input)
  const reduced = bossReducedState(input, boss)

  let atkPct = skill.atkPct + trait.atkPct
  let attackSpeed = stats.attackSpeed + skill.attackSpeed + trait.attackSpeed
  let flatAtk = trait.flatAtk + (modulePick?.level.flatAtk ?? 0)
  let finalScale = 1
  let penetrate = 0
  let defPenetrateFixed = 0
  let magicPenetrateFixed = 0
  let weakness = false
  let extraArtsScale = 0
  let extraTrueScale = 0
  let ignoreLordPenalty = false
  let enemyDef = input.enemyDef
  let enemyRes = input.enemyRes

  if (modulePick) {
    atkPct += modulePick.level.atkPct
    attackSpeed += modulePick.level.attackSpeed
    extraArtsScale += modulePick.level.extraArtsScale * Math.max(1, modulePick.level.extraArtsHits)
    extraTrueScale += modulePick.level.extraTrueScale
    penetrate = Math.max(penetrate, modulePick.level.penetrate)
    defPenetrateFixed += modulePick.level.defPenetrateFixed
    magicPenetrateFixed += modulePick.level.magicPenetrateFixed
    weakness = weakness || modulePick.level.weakness
    ignoreLordPenalty = ignoreLordPenalty || modulePick.level.ignoreLordPenalty
    finalScale *= modulePick.level.damageScale
    notes.push(
      `模组 ${modulePick.module.name} ${combat.moduleLevel} 级：攻击力 +${modulePick.level.flatAtk}，攻击力百分比 +${round1(modulePick.level.atkPct * 100)}%，攻击速度 +${modulePick.level.attackSpeed}`,
    )
    notes.push(...modulePick.level.notes)
  } else if (input.elite === 'elite' && combat.modules.length) {
    notes.push('精锐未携带模组，按无模组面板计算')
  }

  const activatedCovenantCount = DAMAGE_COVENANTS.filter((id) => covenantState(input, id).activated).length
  for (const item of equips) {
    atkPct += item.combat.atkPct
    attackSpeed += item.combat.attackSpeed
    extraArtsScale += item.combat.extraArtsScale * Math.max(1, item.combat.extraArtsHits)
    extraTrueScale += item.combat.extraTrueScale
    penetrate = Math.max(penetrate, item.combat.penetrate)
    weakness = weakness || item.combat.weakness
    finalScale *= item.combat.damageScale
    if (item.combat.skillCastAtkPct) {
      atkPct += item.combat.skillCastAtkPct
      notes.push(`${item.name}：按开启 1 次技能计算，攻击力 +${round1(item.combat.skillCastAtkPct * 100)}%`)
    }
    if (item.combat.perActivatedCovenantAtkPct) {
      const stacks = Math.min(item.combat.perActivatedCovenantCap ?? 8, activatedCovenantCount)
      atkPct += item.combat.perActivatedCovenantAtkPct * stacks
      notes.push(`${item.name}：按 ${stacks} 种已激活盟约计算，攻击力 +${round1(item.combat.perActivatedCovenantAtkPct * stacks * 100)}%`)
    }
    if ((item.combat.farHitDamageScale ?? 1) > 1) {
      if (input.farHit) {
        finalScale *= item.combat.farHitDamageScale ?? 1
        notes.push(`${item.name}：攻击 3 格及以上目标，伤害提高`)
      } else {
        notes.push(`${item.name}：未按 3 格外攻击计算`)
      }
    }
    notes.push(`装备 ${item.golden ? '进阶' : '普通'}·${item.name}：${item.description}`)
    notes.push(...item.combat.notes)
  }
  const pickedEquipCount = (input.equipmentIds ?? []).filter(Boolean).length
  if (equips.length < pickedEquipCount) {
    notes.push(`相同或可合成的装备已合并，当前按 ${equips.length} 件结算`)
  }

  const yan = covenantState(input, 'yan')
  if (yan.activated && enjoys(input, 'yan')) {
    atkPct += 0.23 + 0.009 * yan.stacks
    notes.push(`炎：攻击力 +${round1((0.23 + 0.009 * yan.stacks) * 100)}%`)
  }

  const ursus = covenantState(input, 'ursus')
  if (ursus.activated && enjoys(input, 'ursus')) {
    atkPct += 0.35 + 0.0075 * ursus.stacks
    notes.push(`乌萨斯：攻击力 +${round1((0.35 + 0.0075 * ursus.stacks) * 100)}%`)
  }

  const leithanien = covenantState(input, 'leithanien')
  if (leithanien.activated && enjoys(input, 'leithanien')) {
    atkPct += 0.3 + 0.01 * leithanien.stacks
    notes.push(`莱塔尼亚：攻击力 +${round1((0.3 + 0.01 * leithanien.stacks) * 100)}%`)
  }

  const precision = covenantState(input, 'precision')
  if (precision.activated && enjoys(input, 'precision')) {
    atkPct += 0.1 + 0.012 * precision.stacks
    notes.push(`精准：攻击力 +${round1((0.1 + 0.012 * precision.stacks) * 100)}%`)
    if (precision.upgraded) {
      penetrate = Math.max(penetrate, 0.3)
      notes.push('精准进阶：攻击无视 30% 防御力和法术抗性')
    }
  }

  const kazimierz = covenantState(input, 'kazimierz')
  if (kazimierz.activated && enjoys(input, 'kazimierz')) {
    const deploys = Math.max(0, input.kazimierzDeploys ?? 1)
    const cap = 0.5 + 0.01 * kazimierz.stacks
    const bonus = Math.min(cap, 0.2 * deploys)
    atkPct += bonus
    notes.push(`卡西米尔：按 ${deploys} 次部署计算，攻击力 +${round1(bonus * 100)}%（上限 ${round1(cap * 100)}%）`)
  }

  const skillBond = covenantState(input, 'skill')
  if (skillBond.activated && input.elite === 'elite') {
    atkPct += 0.3
    notes.push('绝技：精锐干员攻击力 +30%')
  }

  const solo = covenantState(input, 'solo')
  if (solo.activated && operatorCovenants(input).includes('solo')) {
    atkPct += 0.6
    notes.push('独行：攻击力 +60%')
  }

  const assault = covenantState(input, 'assault')
  if (assault.activated && operatorCovenants(input).includes('assault')) {
    atkPct += 0.25 + 0.01 * assault.stacks
    notes.push(`突袭：攻击力 +${round1((0.25 + 0.01 * assault.stacks) * 100)}%`)
  }
  if (assault.activated && assault.stacks >= 50) {
    attackSpeed += 50
    notes.push('突袭达到 50 层：攻击速度 +50')
  }

  const agile = covenantState(input, 'agile')
  if (agile.activated) {
    attackSpeed += 10 + agile.stacks
    notes.push(`灵巧：攻击速度 +${10 + agile.stacks}`)
  }

  const siracusa = covenantState(input, 'siracusa')
  if (siracusa.activated && enjoys(input, 'siracusa')) {
    attackSpeed += 25 + 0.8 * siracusa.stacks
    notes.push(`叙拉古：攻击速度 +${round1(25 + 0.8 * siracusa.stacks)}`)
  }

  const sargon = covenantState(input, 'sargon')
  if (sargon.activated && enjoys(input, 'sargon')) {
    attackSpeed += 12
    notes.push('萨尔贡：开启技能时攻击速度 +12')
  }

  if (trait.atkPct || trait.attackSpeed || trait.flatAtk) {
    notes.push(
      `干员特质：攻击力 +${round1(trait.atkPct * 100)}%，攻击速度 +${trait.attackSpeed}，基础攻击力 +${trait.flatAtk}`,
    )
  }

  const carryingEquip = equips.length > 0
  const victoria = covenantState(input, 'victoria')
  if (victoria.activated && enjoys(input, 'victoria') && carryingEquip) {
    finalScale *= 1.25 + 0.008 * victoria.stacks
    notes.push(`维多利亚：携带装备时伤害提升至 ${round1((1.25 + 0.008 * victoria.stacks) * 100)}%`)
    if (victoria.upgraded) {
      const bonus = equips.reduce((sum, item) => sum + (item.golden ? 0.8 : 0.4), 0)
      atkPct += bonus
      notes.push(`维多利亚进阶：按当前装备计算，攻击力 +${round1(bonus * 100)}%`)
    }
  }

  const kjerag = covenantState(input, 'kjerag')
  if (kjerag.activated && enjoys(input, 'kjerag')) {
    const scale = input.enemyCold ? 1.35 + 0.01 * kjerag.stacks : 1.25
    finalScale *= scale
    notes.push(`谢拉格：伤害提升至 ${round1(scale * 100)}%`)
  }

  const assist = covenantState(input, 'assist')
  if (assist.activated && operatorCovenants(input).includes('assist')) {
    const scale = input.elite === 'elite' ? 1.4 : 1.2
    finalScale *= scale
    notes.push(`协防干员：伤害提升至 ${round1(scale * 100)}%`)
  }

  const iberia = covenantState(input, 'iberia')
  const iberiaDot = iberia.activated && enjoys(input, 'iberia')
  if (iberia.activated && !iberiaDot) {
    notes.push('该干员未享受已激活的伊比利亚，持续伤害未计入')
  }

  if (boss) {
    notes.push(
      `${boss.name}：防御 ${boss.def}，法抗 ${boss.res}，终极模拟生命 ${boss.hp.abyss.toLocaleString('zh-CN')}，规程 20 生命 ${boss.hp.single20.toLocaleString('zh-CN')}`,
    )
    notes.push(`领袖单次伤害上限 ${boss.damageCap.toLocaleString('zh-CN')}`)
    if (reduced) {
      if (reduced.def != null) enemyDef = reduced.def
      if (reduced.res != null) enemyRes = reduced.res
      notes.push(reduced.label)
    }
  }

  const arts = covenantState(input, 'arts')
  const finalAtk = (stats.atk + flatAtk) * (1 + atkPct)
  const interval = Math.max(0.1, ((stats.baseAttackTime + skill.baseAttackTime) * 100) / Math.min(600, Math.max(20, attackSpeed)))
  const damageType = weakness ? 'true' : (skill.damageType ?? modulePick?.level.damageType ?? combat.damageType)

  let duration = skill.duration
  if (skill.infinite || skill.skillType === 'PASSIVE') {
    duration = input.durationOverride ?? 30
    notes.push(`持续时间无限或被动技能，按 ${duration} 秒模拟`)
  } else if (input.durationOverride && input.durationOverride > 0) {
    duration = input.durationOverride
  }

  if (skill.ammo) notes.push(`弹药技能，按 ${skill.ammo} 发弹药结算`)
  if (skill.hitCount > 1) notes.push(`每次攻击 ${skill.hitCount} 段`)
  if (skill.description.includes('停止攻击')) {
    notes.push('该技能会停止普通攻击，当前仍按攻击间隔估算，反击、周期伤害和治疗未单独模拟')
  }
  if (skill.id === 'skchr_morphs_1') notes.push('群星高高挂按释放 1 次结算，充能和卡尔顿未计入')
  if (skill.id === 'skchr_morphs_2') notes.push('闹钟静悄悄按自身攻击结算，同时攻击、沉睡惊醒和卡尔顿未计入')
  if (skill.id === 'skchr_morphs_3') notes.push('美梦无尽时按主目标攻击结算，溅射和卡尔顿未计入')
  if (skill.id === 'skchr_chen3_2') notes.push('赤霄·绝影-驰按 10 次斩击结算，转移斩击和结束后的攻击力提升未计入')
  if (skill.id === 'skchr_wisdel_2') notes.push('饱和复仇按非过载攻击结算')
  if (skill.id === 'skchr_wisdel_3') notes.push('爆裂黎明按本人 6 发弹药结算，魂灵之影和余震未计入')
  const lordScale =
    combat.subProfessionId === 'lord' &&
    !ignoreLordPenalty &&
    !skill.description.includes('远程攻击不再降低攻击力')
      ? 0.8
      : 1
  if (lordScale < 1) notes.push('领主按远程攻击计算，攻击力降至 80%')
  if (weakness) notes.push('弱点伤害无视防御力和法术抗性')
  if (extraArtsScale) notes.push(`每次攻击附加 ${round1(extraArtsScale * 100)}% 攻击力的法术伤害`)
  if (extraTrueScale) notes.push(`每次攻击附加 ${round1(extraTrueScale * 100)}% 攻击力的真实伤害`)

  const times: number[] = []
  if (skill.ammo) {
    for (let i = 0; i < skill.ammo; i += 1) times.push(i * interval)
  } else if (duration <= 0) {
    times.push(0)
  } else {
    for (let time = 0; time < duration - 1e-6; time += interval) times.push(time)
  }

  const settle = (raw: number, type: DamageType, time: number) => {
    let dealt =
      applyDefense(raw, type, enemyDef, enemyRes, penetrate, defPenetrateFixed, magicPenetrateFixed, weakness && type !== 'heal') *
      finalScale
    for (const item of equips) {
      if (item.combat.firstSeconds && time < item.combat.firstSeconds) {
        dealt *= item.combat.firstSecondsDamageScale ?? 1
      }
    }
    if (reduced && (type === 'phys' || type === 'arts')) {
      dealt *= type === 'phys' ? reduced.physTaken : reduced.artsTaken
    }
    return capDamage(dealt, boss?.damageCap)
  }

  const hits: DamageHit[] = times.map((time, index) => {
    const scale = skill.atkScale * lordScale
    const raw = finalAtk * scale * skill.hitCount
    const extras: DamageHitExtra[] = []
    if (extraArtsScale && damageType !== 'heal') {
      extras.push({
        label: '附加法术',
        damageType: 'arts',
        dealt: settle(finalAtk * extraArtsScale, 'arts', time),
      })
    }
    if (extraTrueScale && damageType !== 'heal') {
      extras.push({
        label: '附加真实',
        damageType: 'true',
        dealt: settle(finalAtk * extraTrueScale, 'true', time),
      })
    }
    if (arts.activated && enjoys(input, 'arts') && damageType !== 'heal') {
      extras.push({
        label: '奥术附加',
        damageType: 'arts',
        dealt: settle(finalAtk * (0.2 + 0.004 * arts.stacks), 'arts', time),
      })
    }
    const dealt = settle(raw, damageType, time)
    const extraDealt = extras.reduce((sum, item) => sum + item.dealt, 0)
    return {
      index: index + 1,
      time: round1(time),
      atk: round1(finalAtk),
      scale,
      damageType,
      raw: round1(raw),
      dealt: round1(dealt + extraDealt),
      extra: extras[0] ? { ...extras[0], dealt: round1(extras[0].dealt) } : undefined,
      extras: extras.map((item) => ({ ...item, dealt: round1(item.dealt) })),
      kind: 'attack',
    }
  })

  if (skill.id === 'skchr_chen3_3') {
    const minScale = Number(skill.description.match(/至少造成自身攻击力(\d+(?:\.\d+)?)%/)?.[1] ?? 0) / 100
    if (minScale > 0) {
      const raw = finalAtk * minScale
      hits.unshift({
        index: 0,
        time: 0,
        atk: round1(finalAtk),
        scale: minScale,
        damageType: 'arts',
        raw: round1(raw),
        dealt: round1(settle(raw, 'arts', 0)),
        extras: [],
        kind: 'attack',
        note: '开场剑气按最低攻击力倍率结算',
      })
      hits.forEach((hit, index) => {
        hit.index = index + 1
      })
      notes.push(`开场剑气按至少攻击力 ${round1(minScale * 100)}% 结算，当前生命值伤害未计入`)
    }
  }

  let dotTotal = 0
  if (iberiaDot && damageType !== 'heal' && hits.length) {
    const perStack = (0.11 + 0.0006 * iberia.stacks) * (iberia.upgraded ? 2 : 1)
    notes.push(
      `伊比利亚：每次攻击叠加 1 层持续伤害，每秒 ${round1(perStack * 100)}% 攻击力 × 层数，最多 10 层，持续 10 秒`,
    )
    if (iberia.upgraded) notes.push('伊比利亚进阶：持续伤害提升至 2 倍')
    notes.push('伊比利亚持续伤害在干员在场时按法术流失结算，无视法术抗性')
    notes.push('同一来源对同一目标 0.2 秒内最多叠加 1 层；附加伤害不额外叠层')

    const settleDot = (raw: number, time: number) => {
      let dealt = raw * finalScale
      for (const item of equips) {
        if (item.combat.firstSeconds && time < item.combat.firstSeconds) {
          dealt *= item.combat.firstSecondsDamageScale ?? 1
        }
      }
      return capDamage(dealt, boss?.damageCap)
    }

    const attackTimes = hits.map((hit) => hit.time)
    const ticks: Array<{ time: number; stacks: number; raw: number; dealt: number }> = []
    let dotStacks = 0
    let lastApply = Number.NEGATIVE_INFINITY
    let expire = Number.NEGATIVE_INFINITY
    const applyDot = (time: number) => {
      if (time - lastApply < 0.2 - 1e-9) return
      dotStacks = Math.min(10, dotStacks + 1)
      lastApply = time
      expire = time + 10
    }

    applyDot(attackTimes[0] ?? 0)
    let attackIndex = 1
    let tickTime = (attackTimes[0] ?? 0) + 1
    while (attackIndex < attackTimes.length || (dotStacks > 0 && tickTime < expire - 1e-9)) {
      const nextAttack = attackTimes[attackIndex]
      if (nextAttack != null && nextAttack <= tickTime + 1e-9) {
        applyDot(nextAttack)
        attackIndex += 1
        continue
      }
      if (dotStacks > 0 && tickTime < expire - 1e-9) {
        const raw = finalAtk * perStack * dotStacks
        ticks.push({
          time: tickTime,
          stacks: dotStacks,
          raw,
          dealt: settleDot(raw, tickTime),
        })
      }
      tickTime += 1
      if (tickTime > (attackTimes.at(-1) ?? 0) + 11) break
    }

    let tickIndex = 0
    for (let i = 0; i < hits.length; i += 1) {
      const nextTime = hits[i + 1]?.time ?? hits[i].time + 1e-6
      let dot = 0
      while (tickIndex < ticks.length && ticks[tickIndex].time < nextTime - 1e-9) {
        if (ticks[tickIndex].time + 1e-9 >= hits[i].time) dot += ticks[tickIndex].dealt
        tickIndex += 1
      }
      hits[i].dot = round1(dot)
    }

    const lastAttackTime = hits.at(-1)?.time ?? 0
    for (const tick of ticks) {
      if (tick.time + 1e-9 < lastAttackTime) continue
      if (hits.some((hit) => Math.abs(hit.time - tick.time) < 1e-9 && hit.kind !== 'dot')) continue
      hits.push({
        index: hits.length + 1,
        time: round1(tick.time),
        atk: round1(finalAtk),
        scale: perStack * tick.stacks,
        damageType: 'arts',
        raw: round1(tick.raw),
        dealt: 0,
        extras: [],
        dot: round1(tick.dealt),
        kind: 'dot',
        note: `伊比利亚持续伤害 ${tick.stacks} 层`,
      })
    }

    dotTotal = ticks.reduce((sum, tick) => sum + tick.dealt, 0)
  }

  return {
    operatorName: operator.name,
    skillName: skill.name,
    damageType,
    baseAtk: stats.atk + (modulePick?.level.flatAtk ?? 0),
    finalAtk: round1(finalAtk),
    attackSpeed: round1(attackSpeed),
    interval: round1(interval),
    duration: skill.ammo ? round1((skill.ammo - 1) * interval) : duration,
    hits,
    total: round1(hits.reduce((sum, hit) => sum + hit.dealt, 0) + dotTotal),
    dotTotal: round1(dotTotal),
    notes: [...new Set(notes)],
  }
}

export const DAMAGE_COVENANT_IDS = DAMAGE_COVENANTS
