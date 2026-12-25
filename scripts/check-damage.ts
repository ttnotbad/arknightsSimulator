import { COMBAT_OPERATOR_MAP } from '../src/data/combat.ts'
import { simulateSkillDamage } from '../src/engine/damage.ts'

const refracting = COMBAT_OPERATOR_MAP.refracting
if (!refracting) throw new Error('缺少折光战斗数据')

const base = simulateSkillDamage({
  operatorId: 'refracting',
  elite: 'normal',
  skillId: 'skchr_kaitou_1',
  covenants: {},
  enemyDef: 0,
  enemyRes: 0,
})

const expectedAtk = refracting.stats.normal.atk * 1.6
if (Math.abs(base.finalAtk - expectedAtk) > 0.2) {
  throw new Error(`折光一技能最终攻击应为 ${expectedAtk}，实际 ${base.finalAtk}`)
}
if (base.hits.length < 10) {
  throw new Error(`折光一技能持续 20 秒应打出多次攻击，实际 ${base.hits.length}`)
}
if (base.hits[0]?.damageType !== 'arts') {
  throw new Error('折光应为法术伤害')
}

const yan = simulateSkillDamage({
  operatorId: 'refracting',
  elite: 'normal',
  skillId: 'skchr_kaitou_1',
  covenants: {
    leithanien: { activated: true, upgraded: false, stacks: 10 },
    precision: { activated: true, upgraded: false, stacks: 0 },
  },
  enemyDef: 0,
  enemyRes: 0,
})
const yanAtk = refracting.stats.normal.atk * (1 + 0.6 + 0.4 + 0.1)
if (Math.abs(yan.finalAtk - yanAtk) > 0.3) {
  throw new Error(`莱塔尼亚 10 层加精准后最终攻击应为 ${yanAtk}，实际 ${yan.finalAtk}`)
}

const amiya = simulateSkillDamage({
  operatorId: '002_amiya',
  elite: 'elite',
  skillId: 'skchr_amiya_3',
  covenants: {},
  enemyDef: 999,
  enemyRes: 90,
})
if (amiya.hits[0]?.damageType !== 'true') {
  throw new Error('阿米娅三技能应为真实伤害')
}
if ((amiya.hits[0]?.dealt ?? 0) <= 0) {
  throw new Error('阿米娅三技能真实伤害应大于 0')
}

const sbell = simulateSkillDamage({
  operatorId: '1046_sbell2',
  elite: 'normal',
  skillId: 'skchr_sbell2_1',
  covenants: {},
  enemyDef: 0,
  enemyRes: 0,
})
if (sbell.hits.length !== 1) {
  throw new Error(`圣聆初雪一技能应为瞬发 1 次，实际 ${sbell.hits.length}`)
}
if (sbell.hits[0]?.damageType !== 'arts') {
  throw new Error('圣聆初雪一技能应为法术伤害')
}

const thorns = COMBAT_OPERATOR_MAP.thorns
if (!thorns) throw new Error('缺少棘刺战斗数据')
const thornsBare = simulateSkillDamage({
  operatorId: 'thorns',
  elite: 'elite',
  skillId: 'skchr_thorns_3',
  moduleId: null,
  covenants: {},
  enemyDef: 0,
  enemyRes: 0,
})
const thornsMod = simulateSkillDamage({
  operatorId: 'thorns',
  elite: 'elite',
  skillId: 'skchr_thorns_3',
  moduleId: 'uniequip_002_thorns',
  covenants: {},
  enemyDef: 0,
  enemyRes: 0,
})
if (thornsBare.baseAtk !== thorns.stats.elite.atk) {
  throw new Error(`棘刺无模组基础攻击应为 ${thorns.stats.elite.atk}，实际 ${thornsBare.baseAtk}`)
}
if (thornsMod.baseAtk !== thorns.stats.elite.atk + 39) {
  throw new Error(`棘刺 X 模组 1 级基础攻击应为 ${thorns.stats.elite.atk + 39}，实际 ${thornsMod.baseAtk}`)
}
if (!thornsMod.hits[0]?.extras?.some((item) => item.label === '附加法术')) {
  throw new Error('棘刺 X 模组应附加法术伤害')
}

const thorns2 = COMBAT_OPERATOR_MAP.thorns2
if (!thorns2) throw new Error('缺少引星棘刺战斗数据')
if (thorns2.moduleLevel !== 3) {
  throw new Error(`6 阶精锐应按 3 级模组计算，实际 ${thorns2.moduleLevel}`)
}
const thorns2Mod = simulateSkillDamage({
  operatorId: 'thorns2',
  elite: 'elite',
  skillId: 'skchr_thorn2_2',
  moduleId: 'uniequip_002_thorn2',
  covenants: {},
  enemyDef: 0,
  enemyRes: 0,
})
const thorns2Expected = (thorns2.stats.elite.atk + 50) * 1.15
if (Math.abs(thorns2Mod.finalAtk - thorns2Expected) > 0.4) {
  throw new Error(`引星棘刺 3 级模组最终攻击应接近 ${thorns2Expected}，实际 ${thorns2Mod.finalAtk}`)
}

const hammer = simulateSkillDamage({
  operatorId: 'thorns',
  elite: 'elite',
  skillId: 'skchr_thorns_3',
  moduleId: null,
  equipmentIds: ['chess_item_1_01_e_a'],
  covenants: {
    victoria: { activated: true, upgraded: false, stacks: 0 },
  },
  enemyDef: 0,
  enemyRes: 0,
})
const hammerAtk = thorns.stats.elite.atk * (1 + 0.4 + 0.15)
if (Math.abs(hammer.finalAtk - hammerAtk) > 0.3) {
  throw new Error(`携带维式重锤后最终攻击应为 ${hammerAtk}，实际 ${hammer.finalAtk}`)
}

const fused = simulateSkillDamage({
  operatorId: 'thorns',
  elite: 'normal',
  skillId: 'skchr_thorns_3',
  equipmentIds: ['chess_item_1_01_e_a', 'chess_item_1_01_e_a'],
  covenants: {},
  enemyDef: 0,
  enemyRes: 0,
})
const fusedAtk = thorns.stats.normal.atk * (1 + 0.33 + 0.25)
if (Math.abs(fused.finalAtk - fusedAtk) > 0.3) {
  throw new Error(`两件维式重锤应合并为进阶 +25%，最终攻击应为 ${fusedAtk}，实际 ${fused.finalAtk}`)
}

const bossHit = simulateSkillDamage({
  operatorId: 'thorns',
  elite: 'normal',
  skillId: 'skchr_thorns_3',
  covenants: {},
  enemyDef: 1000,
  enemyRes: 25,
  bossId: 'boss_1',
})
if ((bossHit.hits[0]?.dealt ?? 0) >= (fused.hits[0]?.dealt ?? 0)) {
  throw new Error('对假想敌胄结算后的伤害应低于无防御目标')
}

const acrbot = COMBAT_OPERATOR_MAP['618_acrbot']
if (!acrbot) throw new Error('缺少暴躁铁皮战斗数据')
const acrbotTwo = simulateSkillDamage({
  operatorId: '618_acrbot',
  elite: 'elite',
  skillId: 'skchr_acrbot_1',
  moduleId: null,
  equipmentIds: ['chess_item_1_01_e_a', 'chess_item_1_01_e_a'],
  covenants: {},
  enemyDef: 0,
  enemyRes: 0,
})
const acrbotSix = simulateSkillDamage({
  operatorId: '618_acrbot',
  elite: 'elite',
  skillId: 'skchr_acrbot_1',
  moduleId: null,
  equipmentIds: [
    'chess_item_1_01_e_a',
    'chess_item_1_01_e_a',
    'chess_item_1_01_e_a',
    'chess_item_1_01_e_a',
    'chess_item_1_01_e_a',
    'chess_item_1_01_e_a',
  ],
  covenants: {},
  enemyDef: 0,
  enemyRes: 0,
})
const acrbotSixAtk = acrbot.stats.elite.atk * (1 + 1.9 + 0.25 * 3)
if (Math.abs(acrbotSix.finalAtk - acrbotSixAtk) > 0.4) {
  throw new Error(`暴躁铁皮 6 件维式重锤应合并为 3 件进阶，最终攻击应为 ${acrbotSixAtk}，实际 ${acrbotSix.finalAtk}`)
}
if (acrbotSix.finalAtk <= acrbotTwo.finalAtk) {
  throw new Error('暴躁铁皮携带 6 件装备后的最终攻击应高于 2 件')
}

const iberiaBare = simulateSkillDamage({
  operatorId: 'thorns',
  elite: 'elite',
  skillId: 'skchr_thorns_3',
  moduleId: null,
  covenants: {},
  enemyDef: 0,
  enemyRes: 0,
})
const iberiaDot = simulateSkillDamage({
  operatorId: 'thorns',
  elite: 'elite',
  skillId: 'skchr_thorns_3',
  moduleId: null,
  covenants: {
    iberia: { activated: true, upgraded: false, stacks: 999 },
  },
  enemyDef: 0,
  enemyRes: 50,
})
if (!(iberiaDot.dotTotal > 0)) {
  throw new Error('激活伊比利亚后应计入持续伤害')
}
if (iberiaDot.total <= iberiaBare.total) {
  throw new Error('伊比利亚持续伤害应提高合计')
}
if (iberiaDot.notes.some((note) => note.includes('未计入本次'))) {
  throw new Error('伊比利亚持续伤害不应再标记为未计入')
}
if (!iberiaDot.hits.some((hit) => (hit.dot ?? 0) > 0)) {
  throw new Error('逐次伤害表应列出伊比利亚持续伤害')
}

const morphs = COMBAT_OPERATOR_MAP['4152_morphs']
const chen3 = COMBAT_OPERATOR_MAP['1050_chen3']
const wisdel = COMBAT_OPERATOR_MAP['1035_wisdel']
if (!morphs || !chen3 || !wisdel) throw new Error('缺少自选干员战斗数据')
const morphsHit = simulateSkillDamage({
  operatorId: '4152_morphs',
  elite: 'elite',
  skillId: 'skchr_morphs_3',
  covenants: { victoria: { activated: true, upgraded: false, stacks: 0 } },
  enemyDef: 0,
  enemyRes: 0,
  guestRank: 6,
})
if (morphsHit.hits.length < 2) {
  throw new Error('莫菲丝三技能应打出多次攻击')
}
const chen3Hit = simulateSkillDamage({
  operatorId: '1050_chen3',
  elite: 'elite',
  skillId: 'skchr_chen3_3',
  covenants: {},
  enemyDef: 0,
  enemyRes: 0,
  guestRank: 6,
})
if (chen3Hit.hits[0]?.note !== '开场剑气按最低攻击力倍率结算') {
  throw new Error('赤刃明霄陈三技能应计入开场剑气')
}
const wisdelHit = simulateSkillDamage({
  operatorId: '1035_wisdel',
  elite: 'elite',
  skillId: 'skchr_wisdel_3',
  covenants: {},
  enemyDef: 0,
  enemyRes: 0,
  guestRank: 5,
})
if (wisdelHit.hits.filter((hit) => hit.kind !== 'dot').length !== 6) {
  throw new Error(`维什戴尔三技能应按 6 发弹药结算，实际 ${wisdelHit.hits.length}`)
}

console.log(
  JSON.stringify(
    {
      refracting: { atk: base.finalAtk, hits: base.hits.length, first: base.hits[0]?.dealt, total: base.total },
      yan: { atk: yan.finalAtk, total: yan.total },
      amiya: { type: amiya.hits[0]?.damageType, first: amiya.hits[0]?.dealt },
      sbell: { hits: sbell.hits.length, first: sbell.hits[0]?.dealt },
      thorns: { bare: thornsBare.baseAtk, module: thornsMod.baseAtk, extra: thornsMod.hits[0]?.extras },
      thorns2: { atk: thorns2Mod.finalAtk },
      hammer: { atk: hammer.finalAtk, fused: fused.finalAtk },
      boss: { first: bossHit.hits[0]?.dealt },
      iberia: { dot: iberiaDot.dotTotal, total: iberiaDot.total },
      guests: { morphs: morphsHit.total, chen3: chen3Hit.total, wisdel: wisdelHit.total },
      acrbot: { two: acrbotTwo.finalAtk, six: acrbotSix.finalAtk },
    },
    null,
    2,
  ),
)
