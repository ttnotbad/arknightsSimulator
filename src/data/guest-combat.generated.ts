/* eslint-disable */
/** 由 scripts/import-guest-combat.mjs 从游戏数据生成。自选干员按精英2、普通技能 4 / 精锐技能 7。不要手改。 */
import type { CombatOperator } from '@/types/domain'

export const GUEST_COMBAT_OPERATORS: CombatOperator[] = [
  {
    "operatorId": "4152_morphs",
    "profession": "CASTER",
    "subProfessionId": "soulcaster",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_morphs",
    "modules": [
      {
        "id": "uniequip_002_morphs",
        "name": "低语时光",
        "typeIcon": "soc-x",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 100,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1,
            "weakness": false,
            "ignoreLordPenalty": false,
            "skillCastAtkPct": 0,
            "skillCastAtkCap": 0,
            "perActivatedCovenantAtkPct": 0,
            "perActivatedCovenantCap": 0,
            "firstSecondsDamageScale": 1,
            "firstSeconds": 0,
            "farHitDamageScale": 1,
            "descriptions": [
              "生命上限 +100，攻击力 +40",
              "攻击造成法术伤害，可以通过击倒敌人生成召唤物，可攻击到自身召唤物阻挡的敌人且攻击力提升至115%"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，可以通过击倒敌人生成召唤物，可攻击到自身召唤物阻挡的敌人且攻击力提升至115%"
            ],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 180,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1,
            "weakness": false,
            "ignoreLordPenalty": false,
            "skillCastAtkPct": 0,
            "skillCastAtkCap": 0,
            "perActivatedCovenantAtkPct": 0,
            "perActivatedCovenantCap": 0,
            "firstSecondsDamageScale": 1,
            "firstSeconds": 0,
            "farHitDamageScale": 1,
            "descriptions": [
              "生命上限 +180，攻击力 +60",
              "攻击造成法术伤害，可以通过击倒敌人生成召唤物，可攻击到自身召唤物阻挡的敌人且攻击力提升至115%",
              "碰碰撞圆舞曲：卡尔顿被击倒时撞向周围的随机敌人，使其每0.1秒受到莫菲丝攻击力15%的法术伤害（持续0.5秒，不可叠加）；卡尔顿对敌人造成伤害时，使莫菲丝无视其1法术抗性（最多叠加15层）"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，可以通过击倒敌人生成召唤物，可攻击到自身召唤物阻挡的敌人且攻击力提升至115%",
              "模组天赋未完整模拟：卡尔顿被击倒时撞向周围的随机敌人，使其每0.1秒受到莫菲丝攻击力15%的法术伤害（持续0.5秒，不可叠加）；卡尔顿对敌人造成伤害时，使莫菲丝无视其1法术抗性（最多叠加15层）"
            ],
            "damageType": "arts"
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 567,
        "def": 114,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1299
      },
      "elite": {
        "atk": 639,
        "def": 130,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1586
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_morphs_1",
          "name": "群星高高挂",
          "description": "对攻击范围内的敌方单位和卡尔顿造成攻击力400%的法术伤害，卡尔顿被击倒时使下次该技能的伤害提升15%（最多叠加5次） 可充能2次，可以攻击沉睡的敌人",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 12,
          "initSp": 3,
          "atkPct": 0,
          "atkScale": 4,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_morphs_2",
          "name": "闹钟静悄悄",
          "description": "攻击力+153%，攻击速度+57且同时攻击4个敌人，莫菲丝和卡尔顿的伤害有20%概率使目标沉睡3秒；卡尔顿召唤上限+3；技能期间，敌人的沉睡会变为噩梦，莫菲丝优先攻击噩梦中的敌人；敌人从噩梦惊醒时，莫菲丝对其周围造成攻击力300%的法术伤害 当敌人进入噩梦时，优先于其所在位置额外召唤一只卡尔顿",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 33,
          "infinite": false,
          "spCost": 34,
          "initSp": 18,
          "atkPct": 1.53,
          "atkScale": 1,
          "attackSpeed": 57,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_morphs_3",
          "name": "美梦无尽时",
          "description": "攻击范围扩大，攻击力+115%，同时攻击2个目标造成攻击力190%的法术伤害，并对目标周围其他敌人和卡尔顿造成攻击力105%的法术伤害；立即召唤4只卡尔顿且卡尔顿召唤上限+2，被击倒时有25%概率在其他位置额外生成1只卡尔顿 技能期间，莫菲丝受到物理和法术伤害的90%直接转移给生命值最低的卡尔顿承担，可以攻击沉睡的敌人 干员部署在卡尔顿所在位置时会将其击倒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 31,
          "infinite": false,
          "spCost": 37,
          "initSp": 30,
          "atkPct": 1.15,
          "atkScale": 1.9,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        }
      ],
      "elite": [
        {
          "id": "skchr_morphs_1",
          "name": "群星高高挂",
          "description": "对攻击范围内的敌方单位和卡尔顿造成攻击力500%的法术伤害，卡尔顿被击倒时使下次该技能的伤害提升15%（最多叠加5次） 可充能2次，可以攻击沉睡的敌人",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 11,
          "initSp": 4,
          "atkPct": 0,
          "atkScale": 5,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_morphs_2",
          "name": "闹钟静悄悄",
          "description": "攻击力+177%，攻击速度+66且同时攻击4个敌人，莫菲丝和卡尔顿的伤害有20%概率使目标沉睡3.5秒；卡尔顿召唤上限+3；技能期间，敌人的沉睡会变为噩梦，莫菲丝优先攻击噩梦中的敌人；敌人从噩梦惊醒时，莫菲丝对其周围造成攻击力300%的法术伤害 当敌人进入噩梦时，优先于其所在位置额外召唤一只卡尔顿",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 36,
          "infinite": false,
          "spCost": 33,
          "initSp": 18,
          "atkPct": 1.77,
          "atkScale": 1,
          "attackSpeed": 66,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_morphs_3",
          "name": "美梦无尽时",
          "description": "攻击范围扩大，攻击力+130%，同时攻击2个目标造成攻击力200%的法术伤害，并对目标周围其他敌人和卡尔顿造成攻击力105%的法术伤害；立即召唤4只卡尔顿且卡尔顿召唤上限+2，被击倒时有25%概率在其他位置额外生成1只卡尔顿 技能期间，莫菲丝受到物理和法术伤害的90%直接转移给生命值最低的卡尔顿承担，可以攻击沉睡的敌人 干员部署在卡尔顿所在位置时会将其击倒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 32,
          "infinite": false,
          "spCost": 37,
          "initSp": 30,
          "atkPct": 1.3,
          "atkScale": 2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        }
      ]
    }
  },
  {
    "operatorId": "1050_chen3",
    "profession": "WARRIOR",
    "subProfessionId": "artsfghter",
    "position": "MELEE",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_chen3",
    "modules": [
      {
        "id": "uniequip_002_chen3",
        "name": "记忆残页",
        "typeIcon": "aft-x",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 8,
            "def": 0,
            "res": 0,
            "maxHp": 240,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1,
            "weakness": false,
            "ignoreLordPenalty": false,
            "skillCastAtkPct": 0,
            "skillCastAtkCap": 0,
            "perActivatedCovenantAtkPct": 0,
            "perActivatedCovenantCap": 0,
            "firstSecondsDamageScale": 1,
            "firstSeconds": 0,
            "farHitDamageScale": 1,
            "descriptions": [
              "生命上限 +240，攻击力 +30",
              "未阻挡敌人时攻击速度+8"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 8,
            "def": 0,
            "res": 0,
            "maxHp": 420,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1,
            "weakness": false,
            "ignoreLordPenalty": false,
            "skillCastAtkPct": 0,
            "skillCastAtkCap": 0,
            "perActivatedCovenantAtkPct": 0,
            "perActivatedCovenantCap": 0,
            "firstSecondsDamageScale": 1,
            "firstSeconds": 0,
            "farHitDamageScale": 1,
            "descriptions": [
              "生命上限 +420，攻击力 +60",
              "未阻挡敌人时攻击速度+8",
              "寒暑觉知：未受到伤害时，每6秒随机治疗自身一定（攻击力的50%~200%）生命值，并闪避下次物理与法术攻击"
            ],
            "notes": [
              "模组天赋未完整模拟：未受到伤害时，每6秒随机治疗自身一定（攻击力的50%~200%）生命值，并闪避下次物理与法术攻击"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 542,
        "def": 352,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 2211
      },
      "elite": {
        "atk": 627,
        "def": 400,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 2674
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_chen3_1",
          "name": "赤霄·奔夜",
          "description": "攻击力+65%，攻击变为二连击，攻击使目标敌人特殊能力失效持续至技能结束",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 27,
          "initSp": 6,
          "atkPct": 0.65,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 2,
          "ammo": null
        },
        {
          "id": "skchr_chen3_2",
          "name": "赤霄·绝影-驰",
          "description": "对周围最近的1名敌人发动10次斩击，每次造成攻击力390%的法术伤害，敌人被击倒时转移至目标周围最近的其他敌人并使剩余攻击次数+1；斩击结束时，若目标未被击倒且其位置可部署则移动至该位置，否则返回原位置。接下来攻击力+230%，获得40%物理和法术闪避",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 24,
          "initSp": 11,
          "atkPct": 0,
          "atkScale": 3.9,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 10,
          "damageType": "arts"
        },
        {
          "id": "skchr_chen3_3",
          "name": "赤霄·天喟",
          "description": "技能开启时向前释放一道可转向的剑气，对穿过的敌人造成相当于其当前生命值6%的法术伤害（至少造成自身攻击力530%的法术伤害）；攻击范围扩大，每次攻击对最多3名地面敌人造成3次攻击力165%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 29,
          "initSp": 12,
          "atkPct": 0,
          "atkScale": 1.65,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 3,
          "ammo": null,
          "damageType": "arts"
        }
      ],
      "elite": [
        {
          "id": "skchr_chen3_1",
          "name": "赤霄·奔夜",
          "description": "攻击力+80%，攻击变为二连击，攻击使目标敌人特殊能力失效持续至技能结束",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 24,
          "initSp": 7,
          "atkPct": 0.8,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 2,
          "ammo": null
        },
        {
          "id": "skchr_chen3_2",
          "name": "赤霄·绝影-驰",
          "description": "对周围最近的1名敌人发动10次斩击，每次造成攻击力430%的法术伤害，敌人被击倒时转移至目标周围最近的其他敌人并使剩余攻击次数+1；斩击结束时，若目标未被击倒且其位置可部署则移动至该位置，否则返回原位置。接下来攻击力+260%，获得50%物理和法术闪避",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 23,
          "initSp": 12,
          "atkPct": 0,
          "atkScale": 4.3,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 10,
          "damageType": "arts"
        },
        {
          "id": "skchr_chen3_3",
          "name": "赤霄·天喟",
          "description": "技能开启时向前释放一道可转向的剑气，对穿过的敌人造成相当于其当前生命值6%的法术伤害（至少造成自身攻击力550%的法术伤害）；攻击范围扩大，每次攻击对最多3名地面敌人造成3次攻击力180%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 28,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1.8,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 3,
          "ammo": null,
          "damageType": "arts"
        }
      ]
    }
  },
  {
    "operatorId": "1035_wisdel",
    "profession": "SNIPER",
    "subProfessionId": "bombarder",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_wisdel",
    "modules": [
      {
        "id": "uniequip_002_wisdel",
        "name": "“祖宗发射器”",
        "typeIcon": "bom-x",
        "levels": {
          "1": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 5,
            "def": 0,
            "res": 0,
            "maxHp": 0,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1,
            "weakness": false,
            "ignoreLordPenalty": false,
            "skillCastAtkPct": 0,
            "skillCastAtkCap": 0,
            "perActivatedCovenantAtkPct": 0,
            "perActivatedCovenantCap": 0,
            "firstSecondsDamageScale": 1,
            "firstSeconds": 0,
            "farHitDamageScale": 1,
            "descriptions": [
              "攻击力 +45，攻击速度 +5",
              "攻击对小范围的地面敌人造成三次物理伤害（后两次为余震，伤害降低至攻击力的50％）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0,
            "attackSpeed": 7,
            "def": 0,
            "res": 0,
            "maxHp": 0,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1,
            "weakness": false,
            "ignoreLordPenalty": false,
            "skillCastAtkPct": 0,
            "skillCastAtkCap": 0,
            "perActivatedCovenantAtkPct": 0,
            "perActivatedCovenantCap": 0,
            "firstSecondsDamageScale": 1,
            "firstSeconds": 0,
            "farHitDamageScale": 1,
            "descriptions": [
              "攻击力 +65，攻击速度 +7",
              "攻击对小范围的地面敌人造成三次物理伤害（后两次为余震，伤害降低至攻击力的50％）",
              "好礼：攻击时对主目标的攻击力提升至125%并为其附着残影，残影受到维什戴尔的余震影响时有15%概率爆炸，对周围所有敌人造成175%攻击力的物理伤害并使其晕眩1秒"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击时对主目标的攻击力提升至125%并为其附着残影，残影受到维什戴尔的余震影响时有15%概率爆炸，对周围所有敌人造成175%攻击力的物理伤害并使其晕眩1秒"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 583,
        "def": 209,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 2.1,
        "maxHp": 1434
      },
      "elite": {
        "atk": 652,
        "def": 240,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 2.1,
        "maxHp": 1735
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_wisdel_1",
          "name": "定点清算",
          "description": "下次攻击额外造成2次余震并使所有目标晕眩0.5秒，此次攻击的溅射范围略微扩大且余震伤害变为攻击力的75%",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_wisdel_2",
          "name": "饱和复仇",
          "description": "攻击力+16%，攻击间隔略微缩短，可同时攻击3名敌人 过载：攻击改为攻击力65%的4连发，随机攻击范围内的目标 该技能可随时主动关闭",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 32,
          "initSp": 15,
          "atkPct": 0.16,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.5,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_wisdel_3",
          "name": "爆裂黎明",
          "description": "立刻在攻击范围内召唤1个魂灵之影（最多存在3个，技能结束后保留），攻击力+120%，攻击间隔大幅增大，攻击时攻击力提升至175%，溅射范围大幅扩大且第一天赋的发动概率提高至100% 攻击装有6发弹药，打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 64,
          "initSp": 30,
          "atkPct": 1.2,
          "atkScale": 1.75,
          "attackSpeed": 0,
          "baseAttackTime": 2.9,
          "hitCount": 1,
          "ammo": 6
        }
      ],
      "elite": [
        {
          "id": "skchr_wisdel_1",
          "name": "定点清算",
          "description": "下次攻击额外造成2次余震并使所有目标晕眩1秒，此次攻击的溅射范围略微扩大且余震伤害变为攻击力的90%",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_wisdel_2",
          "name": "饱和复仇",
          "description": "攻击力+25%，攻击间隔缩短，可同时攻击3名敌人 过载：攻击改为攻击力70%的4连发，随机攻击范围内的目标 该技能可随时主动关闭",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 29,
          "initSp": 15,
          "atkPct": 0.25,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.7,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_wisdel_3",
          "name": "爆裂黎明",
          "description": "立刻在攻击范围内召唤2个魂灵之影（最多存在3个，技能结束后保留），攻击力+150%，攻击间隔大幅增大，攻击时攻击力提升至190%，溅射范围大幅扩大且第一天赋的发动概率提高至100% 攻击装有6发弹药，打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 58,
          "initSp": 35,
          "atkPct": 1.5,
          "atkScale": 1.9,
          "attackSpeed": 0,
          "baseAttackTime": 2.9,
          "hitCount": 1,
          "ammo": 6
        }
      ]
    }
  }
]
