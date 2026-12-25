import { simulateNextTurn } from '../src/engine/stack.ts'
import type { UnitInstance } from '../src/types/domain.ts'

function unit(
  uid: string,
  operatorId: string,
  row: number,
  col: number,
  extra?: Partial<UnitInstance>,
): UnitInstance {
  return { uid, operatorId, elite: 'normal', zone: 'board', row, col, facing: 'left', ...extra }
}

const demoUnits: UnitInstance[] = [
  unit('1', 'mousse', 0, 0),
  unit('2', 'christine', 0, 1),
  { uid: '3', operatorId: 'vina', elite: 'elite', zone: 'board', row: 0, col: 2, facing: 'left' },
  unit('4', 'indigo', 1, 0),
  unit('5', 'thorns', 1, 1),
  unit('6', 'thorns2', 1, 2),
  unit('7', 'pallas', 2, 1),
  unit('8', 'civilight', 2, 2),
  { uid: '9', operatorId: 'chestnut', elite: 'normal', zone: 'bench', facing: 'left' },
  { uid: '10', operatorId: 'w', elite: 'normal', zone: 'bench', facing: 'left' },
]

const demo = simulateNextTurn(demoUnits, { victoria: 12, iberia: 8, swift: 4 })
const victoria = demo.snapshots.find((item) => item.id === 'victoria')
const iberia = demo.snapshots.find((item) => item.id === 'iberia')

if (!victoria?.activated) throw new Error('维多利亚应激活')
if (!iberia?.activated) throw new Error('伊比利亚应激活')
if ((demo.gained.victoria ?? 0) <= 0) throw new Error('维多利亚应叠层')
if ((demo.gained.iberia ?? 0) <= 0) throw new Error('伊比利亚应叠层')

const combatUnits: UnitInstance[] = [
  unit('c1', '171_bldsk', 1, 1, { facing: 'right' }),
  unit('c2', '4116_blkkgt', 1, 2),
  unit('c3', 'gravel', 0, 0),
  unit('c4', '496_wildmn', 0, 1),
  unit('c5', '199_yak', 0, 2),
  unit('c6', '4211_snhunt', 0, 3),
  unit('c7', '183_skgoat', 2, 0),
  unit('c8', 'refracting', 2, 1),
]

const combat = simulateNextTurn(combatUnits, {})
if ((combat.gained.kazimierz ?? 0) < 15) {
  throw new Error(`锏+华法琳后卡西米尔应至少 +15，实际 ${combat.gained.kazimierz ?? 0}`)
}
if ((combat.gained.kjerag ?? 0) < 15) {
  throw new Error(`锏+华法琳后谢拉格应至少 +15，实际 ${combat.gained.kjerag ?? 0}`)
}
if ((combat.gained.leithanien ?? 0) < 15) {
  throw new Error(`锏+华法琳后莱塔尼亚应至少 +15，实际 ${combat.gained.leithanien ?? 0}`)
}

const suzuUnits: UnitInstance[] = [
  unit('s1', '358_lisa', 1, 2, { facing: 'left' }),
  unit('s2', '4026_vulpis', 1, 1, { extraCovenant: 'kjerag' }),
]

const suzu = simulateNextTurn(suzuUnits, {})
if ((suzu.gained.siracusa ?? 0) !== 6) {
  throw new Error(`铃兰触发转职忍冬后叙拉古应 +6，实际 ${suzu.gained.siracusa ?? 0}`)
}
if ((suzu.gained.swift ?? 0) !== 6) {
  throw new Error(`铃兰触发转职忍冬后迅捷应 +6，实际 ${suzu.gained.swift ?? 0}`)
}
if ((suzu.gained.kjerag ?? 0) !== 6) {
  throw new Error(`铃兰触发转职忍冬后谢拉格应 +6，实际 ${suzu.gained.kjerag ?? 0}`)
}

const amiyaUnits: UnitInstance[] = [
  ...combatUnits,
  unit('c9', '002_amiya', 1, 3, { facing: 'left' }),
]
const amiya = simulateNextTurn(amiyaUnits, {})
if ((amiya.gained.kjerag ?? 0) !== 23) {
  throw new Error(`锏+华法琳+阿米娅后谢拉格应 +23，实际 ${amiya.gained.kjerag ?? 0}`)
}

const doubleWhiteUnits: UnitInstance[] = [
  ...combatUnits,
  unit('c9', '171_bldsk', 1, 3, { facing: 'left' }),
]
const doubleWhite = simulateNextTurn(doubleWhiteUnits, {})
if ((doubleWhite.gained.kjerag ?? 0) !== 15) {
  throw new Error(`两个普通华法琳对着锏后谢拉格应仍为 +15，实际 ${doubleWhite.gained.kjerag ?? 0}`)
}

const mixedWarfarinUnits: UnitInstance[] = [
  ...combatUnits,
  unit('c9', '171_bldsk', 1, 3, { facing: 'left', elite: 'elite' }),
]
const mixedWarfarin = simulateNextTurn(mixedWarfarinUnits, {})
if ((mixedWarfarin.gained.kjerag ?? 0) !== 29) {
  throw new Error(`一金一白华法琳对着锏后谢拉格应 +29，实际 ${mixedWarfarin.gained.kjerag ?? 0}`)
}

const maxUnits: UnitInstance[] = [
  ...combatUnits,
  unit('c9', '171_bldsk', 2, 2, { facing: 'up', elite: 'elite' }),
  unit('c10', '002_amiya', 1, 3, { facing: 'left', elite: 'elite' }),
  unit('c11', '4098_vvana', 2, 3, { elite: 'elite' }),
]
const maxSetup = simulateNextTurn(maxUnits, {})
if ((maxSetup.gained.kjerag ?? 0) !== 129) {
  throw new Error(`金阿米娅+一金一白华法琳+金薇薇安娜后谢拉格应 +129，实际 ${maxSetup.gained.kjerag ?? 0}`)
}

const yanUnits: UnitInstance[] = [
  unit('y1', '325_bison', 0, 0),
  unit('y2', '4078_bdhkgt', 0, 1),
  unit('y3', '4222_taraxa', 0, 2),
]
const yan = simulateNextTurn(yanUnits, {})
if ((yan.gained.yan ?? 0) !== 16) {
  throw new Error(`风絮休整期结束应按上限 +16，实际 ${yan.gained.yan ?? 0}`)
}

const duskUnits: UnitInstance[] = [
  unit('d1', '325_bison', 0, 0),
  unit('d2', '4078_bdhkgt', 0, 1),
  unit('d3', '2015_dusk', 0, 2),
  unit('d4', 'christine', 1, 0),
]
const dusk = simulateNextTurn(duskUnits, {})
if ((dusk.gained.yan ?? 0) !== 24) {
  throw new Error(`夕休整期结束应按上限 +24，实际 ${dusk.gained.yan ?? 0}`)
}

const jessicaUnits: UnitInstance[] = [
  unit('j1', 'mousse', 0, 0),
  unit('j2', 'christine', 0, 1),
  unit('j3', '1034_jesca2', 0, 2),
  unit('j4', '325_bison', 1, 0),
]
const jessica = simulateNextTurn(jessicaUnits, {})
if ((jessica.gained.victoria ?? 0) !== 22) {
  throw new Error(`涤火杰西卡应按 8 人装备估算，维多利亚应 +22，实际 ${jessica.gained.victoria ?? 0}`)
}

const houndUnits: UnitInstance[] = [
  unit('h1', '4232_hbound', 1, 1, { facing: 'left' }),
  unit('h2', 'indigo', 1, 0),
  unit('h3', 'thorns', 1, 2),
]
const hound = simulateNextTurn(houndUnits, {})
if ((hound.gained.iberia ?? 0) !== 35) {
  throw new Error(`旅骨+深靛+棘刺后伊比利亚应 +35，实际 ${hound.gained.iberia ?? 0}`)
}

const sussurro = simulateNextTurn(demoUnits, { victoria: 12, iberia: 8, swift: 4 }, {
  strategyId: 'sussurro',
  strategyTargetUid: '1',
})
if ((sussurro.gained.victoria ?? 0) !== (demo.gained.victoria ?? 0) + 3) {
  throw new Error(
    `苏苏洛再触发慕斯后维多利亚应比示例多 +3，实际 ${sussurro.gained.victoria ?? 0} / ${demo.gained.victoria ?? 0}`,
  )
}

const warfarin = simulateNextTurn(demoUnits, { victoria: 12, iberia: 8, swift: 4 }, {
  strategyId: 'warfarin',
  shopLevel: 5,
})
if ((warfarin.gained.victoria ?? 0) !== (demo.gained.victoria ?? 0) + 6) {
  throw new Error(
    `调度中心 5 级重点监护后维多利亚应比示例多 +6，实际 ${warfarin.gained.victoria ?? 0} / ${demo.gained.victoria ?? 0}`,
  )
}

const jianleiUnits: UnitInstance[] = [
  unit('n1', '127_estell', 0, 0),
  unit('n2', '4054_malist', 0, 1),
  unit('n3', '4055_bgsnow', 0, 2),
]
const jianleiBase = simulateNextTurn(jianleiUnits, {})
const jianlei = simulateNextTurn(jianleiUnits, {}, {
  strategyId: 'jianlei',
  round: 4,
  strategyTargetUid: 'n3',
})
if ((jianleiBase.gained.sargon ?? 0) !== 19) {
  throw new Error(`艾丝黛尔+鸿雪后萨尔贡应 +19，实际 ${jianleiBase.gained.sargon ?? 0}`)
}
if ((jianlei.gained.sargon ?? 0) !== 23) {
  throw new Error(`坚雷第 4 回合后萨尔贡应 +23，实际 ${jianlei.gained.sargon ?? 0}`)
}

const aegirUnits: UnitInstance[] = [
  unit('a1', '143_ghost', 0, 0),
  unit('a2', '474_glady', 0, 1),
  unit('a3', '4231_clemnt', 0, 2),
]
const clementia = simulateNextTurn(aegirUnits, {}, {
  strategyId: 'clementia',
  downedUids: ['a3'],
})
if ((clementia.gained.aegir ?? 0) !== 7) {
  throw new Error(`幽灵鲨部署 +1 且克莱门莎倒下后阿戈尔应 +7，实际 ${clementia.gained.aegir ?? 0}`)
}

console.log(
  JSON.stringify(
    {
      demo: demo.gained,
      combat: {
        kazimierz: combat.gained.kazimierz,
        kjerag: combat.gained.kjerag,
        leithanien: combat.gained.leithanien,
      },
      suzuran: suzu.gained,
      amiya: amiya.gained.kjerag,
      doubleWhite: doubleWhite.gained.kjerag,
      mixedWarfarin: mixedWarfarin.gained.kjerag,
      maxSetup: maxSetup.gained.kjerag,
      yan: yan.gained.yan,
      dusk: dusk.gained.yan,
      jessica: jessica.gained.victoria,
      hound: hound.gained.iberia,
      sussurro: sussurro.gained.victoria,
      warfarin: warfarin.gained.victoria,
      jianlei: jianlei.gained.sargon,
      clementia: clementia.gained.aegir,
    },
    null,
    2,
  ),
)
