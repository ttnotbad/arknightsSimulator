import type { StrategyDef, StrategyId } from '@/types/domain'

export const STRATEGIES: StrategyDef[] = [
  {
    id: 'warfarin',
    name: '重点监护',
    leader: '华法琳',
    kind: 'stack',
    mode: 'passive',
    summary: '战斗开始时，场上每个不同等阶各选 1 名干员，使其已激活的所属盟约叠层。调度中心 3 级、5 级时额外增加。',
  },
  {
    id: 'jianlei',
    name: '正直教官',
    leader: '坚雷',
    kind: 'stack',
    mode: 'active',
    summary: '选择一名我方干员，使其下场战斗的卫戍能力叠层上限提升，数量等同于当前回合数。',
  },
  {
    id: 'clementia',
    name: '崇高牺牲',
    leader: '克莱门莎',
    kind: 'stack',
    mode: 'passive',
    summary: '阿戈尔干员被击倒时，已激活的阿戈尔盟约叠加等同于该干员等阶的层数。',
  },
  {
    id: 'sussurro',
    name: '强制休整',
    leader: '苏苏洛',
    kind: 'stack',
    mode: 'active',
    summary: '选择一名我方干员，使其休整期结束时特质本回合额外触发一次。',
  },
]

export const STRATEGY_MAP = Object.fromEntries(
  STRATEGIES.map((item) => [item.id, item]),
) as Record<StrategyId, StrategyDef>
