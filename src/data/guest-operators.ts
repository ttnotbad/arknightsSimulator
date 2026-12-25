import type { OperatorDef } from '@/types/domain'
import { OPERATORS } from './operators'

/** 伤害模拟用的自选干员。只有盟约，没有卫戍协议特质。 */
export const GUEST_OPERATORS: OperatorDef[] = [
  {
    id: '4152_morphs',
    charId: 'char_4152_morphs',
    name: '莫菲丝',
    rank: 6,
    covenants: ['victoria'],
    traitKind: 'special',
    traitText: {
      normal: '自选干员没有卫戍协议特质',
      elite: '自选干员没有卫戍协议特质',
    },
    sellPrice: { normal: 1, elite: 1 },
    avatar: '/avatars/4152_morphs.png',
    effects: { normal: [], elite: [] },
  },
  {
    id: '1050_chen3',
    charId: 'char_1050_chen3',
    name: '赤刃明霄陈',
    rank: 6,
    covenants: ['yan'],
    traitKind: 'special',
    traitText: {
      normal: '自选干员没有卫戍协议特质',
      elite: '自选干员没有卫戍协议特质',
    },
    sellPrice: { normal: 1, elite: 1 },
    avatar: '/avatars/1050_chen3.png',
    effects: { normal: [], elite: [] },
  },
  {
    id: '1035_wisdel',
    charId: 'char_1035_wisdel',
    name: '维什戴尔',
    rank: 6,
    covenants: ['assist'],
    traitKind: 'special',
    traitText: {
      normal: '自选干员没有卫戍协议特质',
      elite: '自选干员没有卫戍协议特质',
    },
    sellPrice: { normal: 1, elite: 1 },
    avatar: '/avatars/1035_wisdel.png',
    effects: { normal: [], elite: [] },
  },
]

export const GUEST_OPERATOR_MAP = Object.fromEntries(
  GUEST_OPERATORS.map((item) => [item.id, item]),
) as Record<string, OperatorDef>

export const DAMAGE_OPERATORS: OperatorDef[] = [...OPERATORS, ...GUEST_OPERATORS]

export const DAMAGE_OPERATOR_MAP = Object.fromEntries(
  DAMAGE_OPERATORS.map((item) => [item.id, item]),
) as Record<string, OperatorDef>
