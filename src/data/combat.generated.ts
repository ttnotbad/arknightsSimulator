/* eslint-disable */
/** 由 scripts/import-combat.mjs 从游戏数据生成。当前赛季 V3_1_1。不要手改。 */
import type { CombatOperator } from '@/types/domain'

export const COMBAT_OPERATORS: CombatOperator[] = [
  {
    "operatorId": "002_amiya",
    "profession": "CASTER",
    "subProfessionId": "corecaster",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_amiya3",
    "modules": [
      {
        "id": "uniequip_002_amiya3",
        "name": "带有灼痕的裙子",
        "typeIcon": "inc-x",
        "levels": {
          "1": {
            "flatAtk": 25,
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
              "生命上限 +100，攻击力 +25",
              "攻击造成法术伤害，攻击敌人时为攻击范围内一名友方干员治疗相当于60%伤害的生命值"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，攻击敌人时为攻击范围内一名友方干员治疗相当于60%伤害的生命值"
            ],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +40",
              "攻击造成法术伤害，攻击敌人时为攻击范围内一名友方干员治疗相当于60%伤害的生命值",
              "诚挚期许：在场时所有友方单位最大生命+10%，技能期间所有友方单位每秒恢复3.5%最大生命"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，攻击敌人时为攻击范围内一名友方干员治疗相当于60%伤害的生命值",
              "模组天赋未完整模拟：在场时所有友方单位最大生命+10%，技能期间所有友方单位每秒恢复3.5%最大生命"
            ],
            "damageType": "arts"
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 514,
        "def": 110,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1198
      },
      "elite": {
        "atk": 587,
        "def": 118,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1409
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_magic_rage[3]",
          "name": "战术咏唱·γ型",
          "description": "攻击速度+45",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 35,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 45,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_amiya_2",
          "name": "精神爆发",
          "description": "每次攻击变为攻击力39%的7连发，随机攻击范围内的目标 技能自动开启，持续时间结束后阿米娅晕眩10秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 100,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 0.39,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 7,
          "ammo": null
        },
        {
          "id": "skchr_amiya_3",
          "name": "奇美拉",
          "description": "攻击力+130%，生命上限+50%，攻击范围扩大，伤害类型变为真实 技能结束后阿米娅强制退出战场",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 120,
          "initSp": 0,
          "atkPct": 1.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "true"
        }
      ],
      "elite": [
        {
          "id": "skcom_magic_rage[3]",
          "name": "战术咏唱·γ型",
          "description": "攻击速度+60",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 32,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 60,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_amiya_2",
          "name": "精神爆发",
          "description": "每次攻击变为攻击力45%的7连发，随机攻击范围内的目标 技能自动开启，持续时间结束后阿米娅晕眩10秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 100,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 0.45,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 7,
          "ammo": null
        },
        {
          "id": "skchr_amiya_3",
          "name": "奇美拉",
          "description": "攻击力+160%，生命上限+75%，攻击范围扩大，伤害类型变为真实 技能结束后阿米娅强制退出战场",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 120,
          "initSp": 0,
          "atkPct": 1.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "true"
        }
      ]
    }
  },
  {
    "operatorId": "1012_skadi2",
    "profession": "SUPPORT",
    "subProfessionId": "bard",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_skadi2",
    "modules": [
      {
        "id": "uniequip_002_skadi2",
        "name": "蜕化的残迹",
        "typeIcon": "bar-x",
        "levels": {
          "1": {
            "flatAtk": 26,
            "atkPct": 0.16,
            "attackSpeed": 0,
            "def": 12,
            "res": 0,
            "maxHp": 84,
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
              "生命上限 +84，攻击力 +26，防御力 +12",
              "攻击范围内存在2名及以上其他干员时，攻击力+8%（不受技能影响）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 35,
            "atkPct": 0.16,
            "attackSpeed": 0,
            "def": 17,
            "res": 0,
            "maxHp": 130,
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
              "生命上限 +130，攻击力 +35，防御力 +17",
              "攻击范围内存在2名及以上其他干员时，攻击力+8%（不受技能影响）",
              "远古血亲：可以使用一个持续30秒的海嗣，海嗣的攻击范围视为自身攻击范围的延伸，海嗣的再部署时间-5秒",
              "远古血亲：部署后持续30秒"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_skadi2",
        "name": "新生代",
        "typeIcon": "bar-y",
        "levels": {
          "1": {
            "flatAtk": 22,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 22,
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
              "攻击力 +22，防御力 +22",
              "自身技能期间，攻击范围内的友军获得30点物理与法术伤害减免"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 30,
            "atkPct": 0.09,
            "attackSpeed": 0,
            "def": 33,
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
              "攻击力 +30，防御力 +33",
              "自身技能期间，攻击范围内的友军获得30点物理与法术伤害减免",
              "捕食习性：自身或海嗣攻击范围内存在我方干员时，自身攻击力+9%，防御力+8%；存在【深海猎人】干员时攻击力改为+20%，防御力+8%；我方干员部署于自身或海嗣范围内后，自身立刻获得3点技力"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 305,
        "def": 186,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1202
      },
      "elite": {
        "atk": 347,
        "def": 217,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1468
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_skadi2_1",
          "name": "同归殊途之吟",
          "description": "立即回复自身所有生命值且生命上限+110%，特性效果提高至50%，攻击范围内我方所有单位受到伤害的50%直接转移给浊心斯卡蒂承担（同类效果取最高）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 57,
          "initSp": 30,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_skadi2_2",
          "name": "同葬无光之愿",
          "description": "攻击范围内所有其他友方单位获得相当于浊心斯卡蒂30%攻击力与防御力的鼓舞效果，自身特性效果提高至16% 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 66,
          "initSp": 0,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_skadi2_3",
          "name": "\"潮涌，潮枯\"",
          "description": "特性变为自身每秒流失5%生命，使范围内所有敌人每秒受到40%攻击力的真实伤害（自身与海嗣造成的伤害可叠加），范围内所有友方单位获得相当于浊心斯卡蒂65%攻击力的鼓舞效果",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 39,
          "initSp": 15,
          "atkPct": 0.65,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_skadi2_1",
          "name": "同归殊途之吟",
          "description": "立即回复自身所有生命值且生命上限+140%，特性效果提高至60%，攻击范围内我方所有单位受到伤害的50%直接转移给浊心斯卡蒂承担（同类效果取最高）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 54,
          "initSp": 30,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_skadi2_2",
          "name": "同葬无光之愿",
          "description": "攻击范围内所有其他友方单位获得相当于浊心斯卡蒂45%攻击力与防御力的鼓舞效果，自身特性效果提高至17% 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 64,
          "initSp": 0,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_skadi2_3",
          "name": "\"潮涌，潮枯\"",
          "description": "特性变为自身每秒流失5%生命，使范围内所有敌人每秒受到55%攻击力的真实伤害（自身与海嗣造成的伤害可叠加），范围内所有友方单位获得相当于浊心斯卡蒂80%攻击力的鼓舞效果",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 38,
          "initSp": 15,
          "atkPct": 0.8,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "1014_nearl2",
    "profession": "WARRIOR",
    "subProfessionId": "fearless",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_nearl2",
    "modules": [
      {
        "id": "uniequip_002_nearl2",
        "name": "耀阳锋刃",
        "typeIcon": "dre-x",
        "levels": {
          "1": {
            "flatAtk": 70,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 230,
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
              "生命上限 +230，攻击力 +70",
              "攻击被阻挡的敌人时攻击力提升至115%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 105,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 330,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0.28,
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
              "生命上限 +330，攻击力 +105",
              "攻击被阻挡的敌人时攻击力提升至115%",
              "破晓：攻击无视敌人28%的防御力"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击无视敌人28%的防御力"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_nearl2",
        "name": "“骑士家族”",
        "typeIcon": "dre-y",
        "levels": {
          "1": {
            "flatAtk": 65,
            "atkPct": 0,
            "attackSpeed": 30,
            "def": 30,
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
              "攻击力 +65，防御力 +30",
              "被击倒时不撤退且回复所有生命但生命上限-60%，攻击速度+30（单次部署只触发1次）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 90,
            "atkPct": 0,
            "attackSpeed": 30,
            "def": 45,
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
              "攻击力 +90，防御力 +45",
              "被击倒时不撤退且回复所有生命但生命上限-60%，攻击速度+30（单次部署只触发1次）",
              "不畏苦暗：部署时及首次被击倒时对周围四格敌人造成100%攻击力的真实伤害并晕眩4秒，上一名部署干员势力为【卡西米尔】时额外造成一次伤害"
            ],
            "notes": [
              "模组天赋未完整模拟：部署时及首次被击倒时对周围四格敌人造成100%攻击力的真实伤害并晕眩4秒，上一名部署干员势力为【卡西米尔】时额外造成一次伤害"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 883,
        "def": 247,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 2698
      },
      "elite": {
        "atk": 1003,
        "def": 279,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 3263
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_nearl2_1",
          "name": "灿焰长刃",
          "description": "攻击范围扩大，攻击力+40%，攻击速度+26 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 65,
          "initSp": 0,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 26,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_nearl2_2",
          "name": "逐夜烁光",
          "description": "被动效果：部署不消耗部署位。 部署后攻击力+90%，获得3层护盾。技能结束后自动撤退，本次再部署时间延长25%，上一名部署干员势力为【卡西米尔】时本次再部署时间不再延长",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 22,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0.9,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 3,
          "ammo": null
        },
        {
          "id": "skchr_nearl2_3",
          "name": "耀阳颔首",
          "description": "在周围四格可部署地面召唤一把\"耀阳\"对周围敌人造成90%耀骑士临光攻击力的真实伤害并晕眩3秒，自身攻击范围扩大，攻击力+70%、防御力+40%，攻击自身与\"耀阳\"阻挡的单位时伤害类型变为真实",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 55,
          "initSp": 15,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "true"
        }
      ],
      "elite": [
        {
          "id": "skchr_nearl2_1",
          "name": "灿焰长刃",
          "description": "攻击范围扩大，攻击力+55%，攻击速度+38 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 60,
          "initSp": 0,
          "atkPct": 0.55,
          "atkScale": 1,
          "attackSpeed": 38,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_nearl2_2",
          "name": "逐夜烁光",
          "description": "被动效果：部署不消耗部署位。 部署后攻击力+120%，获得3层护盾。技能结束后自动撤退，本次再部署时间延长25%，上一名部署干员势力为【卡西米尔】时本次再部署时间不再延长",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 1.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 3,
          "ammo": null
        },
        {
          "id": "skchr_nearl2_3",
          "name": "耀阳颔首",
          "description": "在周围四格可部署地面召唤一把\"耀阳\"对周围敌人造成100%耀骑士临光攻击力的真实伤害并晕眩3秒，自身攻击范围扩大，攻击力+100%、防御力+70%，攻击自身与\"耀阳\"阻挡的单位时伤害类型变为真实",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 50,
          "initSp": 20,
          "atkPct": 1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "true"
        }
      ]
    }
  },
  {
    "operatorId": "1016_agoat2",
    "profession": "MEDIC",
    "subProfessionId": "wandermedic",
    "position": "RANGED",
    "damageType": "heal",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_agoat2",
    "modules": [
      {
        "id": "uniequip_002_agoat2",
        "name": "想要留住的声音",
        "typeIcon": "wdm-x",
        "levels": {
          "1": {
            "flatAtk": 25,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 110,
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
              "生命上限 +110，攻击力 +25",
              "恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）"
            ],
            "notes": [
              "模组特性未完整模拟：恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）"
            ]
          },
          "3": {
            "flatAtk": 44,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 140,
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
              "生命上限 +140，攻击力 +44",
              "恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）",
              "火山灰疗愈：攻击范围内的友方单位生命上限+8%，且受到的元素损伤降低14%"
            ],
            "notes": [
              "模组特性未完整模拟：恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）",
              "模组天赋未完整模拟：攻击范围内的友方单位生命上限+8%，且受到的元素损伤降低14%"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_agoat2",
        "name": "想要留下的生命",
        "typeIcon": "wdm-y",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 8,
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
              "攻击力 +35",
              "攻击范围内存在受到元素损伤的友方单位时，攻击速度+8"
            ],
            "notes": [
              "模组特性未完整模拟：攻击范围内存在受到元素损伤的友方单位时，攻击速度+8"
            ]
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 8,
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
              "攻击力 +60",
              "攻击范围内存在受到元素损伤的友方单位时，攻击速度+8",
              "氤氲：普通治疗使目标每秒额外受到一次治疗量和元素损伤回复量为13%的增益治疗，持续8秒（最多叠加3层）"
            ],
            "notes": [
              "模组特性未完整模拟：攻击范围内存在受到元素损伤的友方单位时，攻击速度+8",
              "模组天赋未完整模拟：普通治疗使目标每秒额外受到一次治疗量和元素损伤回复量为13%的增益治疗，持续8秒（最多叠加3层）"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 339,
        "def": 87,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1237
      },
      "elite": {
        "atk": 395,
        "def": 102,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1371
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_agoat2_1",
          "name": "无声润物",
          "description": "攻击力+20%，每次可额外治疗一名单位，攻击范围内所有友方单位每秒回复纯烬艾雅法拉攻击力4%的元素损伤 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 74,
          "initSp": 0,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_agoat2_2",
          "name": "云霭荫佑",
          "description": "立即对攻击范围内所有友方单位进行一次治疗，并生成一个持续12秒的范围损伤屏障，为范围内的友方单位吸收相当于攻击力500%的元素损伤",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 12,
          "infinite": false,
          "spCost": 27,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_agoat2_3",
          "name": "火山回响",
          "description": "攻击范围扩大至整个战场，治疗变为35%治疗量和元素损伤回复量的5连发，优先治疗不同的目标，第二天赋的效果提升至2.9倍",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 50,
          "infinite": false,
          "spCost": 75,
          "initSp": 30,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_agoat2_1",
          "name": "无声润物",
          "description": "攻击力+30%，每次可额外治疗一名单位，攻击范围内所有友方单位每秒回复纯烬艾雅法拉攻击力6%的元素损伤 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 68,
          "initSp": 0,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_agoat2_2",
          "name": "云霭荫佑",
          "description": "立即对攻击范围内所有友方单位进行一次治疗，并生成一个持续14秒的范围损伤屏障，为范围内的友方单位吸收相当于攻击力650%的元素损伤",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 14,
          "infinite": false,
          "spCost": 24,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_agoat2_3",
          "name": "火山回响",
          "description": "攻击范围扩大至整个战场，治疗变为45%治疗量和元素损伤回复量的5连发，优先治疗不同的目标，第二天赋的效果提升至3.8倍",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 50,
          "infinite": false,
          "spCost": 70,
          "initSp": 40,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "1023_ghost2",
    "profession": "SPECIAL",
    "subProfessionId": "dollkeeper",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_ghost2",
    "modules": [
      {
        "id": "uniequip_002_ghost2",
        "name": "“唱片”收藏箱",
        "typeIcon": "pum-x",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0.15,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +50",
              "受到致命伤时不撤退，切换成<替身>作战（替身阻挡数为0但攻击力提升），持续20秒后自身再次替换<替身>"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 83,
            "atkPct": 0.15,
            "attackSpeed": 0,
            "def": 30,
            "res": 0,
            "maxHp": 250,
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
              "生命上限 +250，攻击力 +83，防御力 +30",
              "受到致命伤时不撤退，切换成<替身>作战（替身阻挡数为0但攻击力提升），持续20秒后自身再次替换<替身>",
              "拥抱自我：<替身>使周围敌人移动速度-60%且每秒造成相当于80%攻击力的法术伤害，替换时自身额外获得15点技力"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_ghost2",
        "name": "未竟之美",
        "typeIcon": "pum-y",
        "levels": {
          "1": {
            "flatAtk": 25,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 40,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +25，防御力 +40",
              "受到致命伤时不撤退，切换成<替身>作战（替身阻挡数为0但生命值提升），持续20秒后自身再次替换<替身>"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 55,
            "res": 0,
            "maxHp": 250,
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
              "生命上限 +250，攻击力 +40，防御力 +55",
              "受到致命伤时不撤退，切换成<替身>作战（替身阻挡数为0但生命值提升），持续20秒后自身再次替换<替身>",
              "阿戈尔的深邃：编入队伍时，所有【深海猎人】干员的生命值+30%，且技力回复+0.5/秒"
            ],
            "notes": [
              "模组天赋未完整模拟：编入队伍时，所有【深海猎人】干员的生命值+30%，且技力回复+0.5/秒"
            ]
          }
        }
      },
      {
        "id": "uniequip_004_ghost2",
        "name": "归溟幽灵鲨特限证章",
        "typeIcon": "isw-a",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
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
              "生命上限 +240，攻击力 +40",
              "在集成战略中，自身和<替身>造成的物理和法术伤害提升40%，受到的物理和法术伤害减少40%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 70,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 300,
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
              "生命上限 +300，攻击力 +70",
              "在集成战略中，自身和<替身>造成的物理和法术伤害提升40%，受到的物理和法术伤害减少40%",
              "拥抱自我：<替身>使周围敌人移动速度-40%且每秒造成相当于40%攻击力的法术伤害； 在集成战略中，<替身>每秒额外造成一次160%攻击力的法术伤害；周围8格地面上的其他干员被击倒时，若归溟幽灵鲨未处于<替身>状态则仅一次使该干员在8秒内生命值不会低于1，期间其周围敌人也受到与<替身>周围相同的效果，随后归溟幽灵鲨切换成<替身>作战，并在自身再次替换<替身>后刷新以上效果"
            ],
            "notes": [
              "模组天赋未完整模拟：<替身>使周围敌人移动速度-40%且每秒造成相当于40%攻击力的法术伤害； 在集成战略中，<替身>每秒额外造成一次160%攻击力的法术伤害；周围8格地面上的其他干员被击倒时，若归溟幽灵鲨未处于<替身>状态则仅一次使该干员在8秒内生命值不会低于1，期间其周围敌人也受到与<替身>周围相同的效果，随后归溟幽灵鲨切换成<替身>作战，并在自身再次替换<替身>后刷新以上效果"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 604,
        "def": 267,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2214
      },
      "elite": {
        "atk": 692,
        "def": 303,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2604
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_ghost2_1",
          "name": "生存的技巧",
          "description": "开启时立即与范围内生命上限比例最低的其他我方干员交换生命上限比例，自身攻击力+90%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 40,
          "initSp": 10,
          "atkPct": 0.9,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ghost2_2",
          "name": "生存的渴望",
          "description": "攻击力+70%，攻击速度+22，技能持续期间内干员的生命值不会低于1 技能结束后视为被击倒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 40,
          "initSp": 20,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 22,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ghost2_3",
          "name": "生存的重压",
          "description": "攻击间隔延长，攻击所有阻挡的敌人，攻击力+170%，生命上限+130%，攻击生命比例高于或等于自身的敌人时额外造成一次攻击力50%的物理伤害，否则自身流失3%生命",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 45,
          "initSp": 20,
          "atkPct": 1.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 1,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_ghost2_1",
          "name": "生存的技巧",
          "description": "开启时立即与范围内生命上限比例最低的其他我方干员交换生命上限比例，自身攻击力+120%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 40,
          "initSp": 15,
          "atkPct": 1.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ghost2_2",
          "name": "生存的渴望",
          "description": "攻击力+100%，攻击速度+34，技能持续期间内干员的生命值不会低于1 技能结束后视为被击倒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 17,
          "infinite": false,
          "spCost": 35,
          "initSp": 25,
          "atkPct": 1,
          "atkScale": 1,
          "attackSpeed": 34,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ghost2_3",
          "name": "生存的重压",
          "description": "攻击间隔延长，攻击所有阻挡的敌人，攻击力+200%，生命上限+160%，攻击生命比例高于或等于自身的敌人时额外造成一次攻击力60%的物理伤害，否则自身流失3%生命",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 40,
          "initSp": 20,
          "atkPct": 2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 1,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "1027_greyy2",
    "profession": "SNIPER",
    "subProfessionId": "bombarder",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_greyy2",
    "modules": [
      {
        "id": "uniequip_002_greyy2",
        "name": "新型电控设备技术原型",
        "typeIcon": "bom-x",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 10,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击力 +20，防御力 +10",
              "攻击对小范围的地面敌人造成三次物理伤害（后两次为余震，伤害降低至攻击力的50％）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 15,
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
              "生命上限 +240，攻击力 +40，防御力 +15",
              "攻击对小范围的地面敌人造成三次物理伤害（后两次为余震，伤害降低至攻击力的50％）",
              "窃光链缚：攻击时有40%的几率对攻击目标造成2秒的停顿，对处于停顿中的敌人造成的伤害提升15％"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击时有40%的几率对攻击目标造成2秒的停顿，对处于停顿中的敌人造成的伤害提升15％"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 517,
        "def": 190,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 2.1,
        "maxHp": 1274
      },
      "elite": {
        "atk": 598,
        "def": 226,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 2.1,
        "maxHp": 1598
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+27%，攻击速度+25",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 42,
          "initSp": 5,
          "atkPct": 0.27,
          "atkScale": 1,
          "attackSpeed": 25,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_greyy2_2",
          "name": "晨曦信标",
          "description": "朝目标所在的位置发射一个雷电球，雷电球每1.5秒对周围所有敌人造成一次相当于攻击力95%的法术伤害并有40%的概率造成1.4秒的停顿，持续8秒 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 30,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 0.95,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+34%，攻击速度+35",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 39,
          "initSp": 10,
          "atkPct": 0.34,
          "atkScale": 1,
          "attackSpeed": 35,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_greyy2_2",
          "name": "晨曦信标",
          "description": "朝目标所在的位置发射一个雷电球，雷电球每1.5秒对周围所有敌人造成一次相当于攻击力110%的法术伤害并有40%的概率造成1.4秒的停顿，持续10秒 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 29,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "1031_slent2",
    "profession": "SUPPORT",
    "subProfessionId": "blessing",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_slent2",
    "modules": [
      {
        "id": "uniequip_002_slent2",
        "name": "难得清醒",
        "typeIcon": "bls-x",
        "levels": {
          "1": {
            "flatAtk": 45,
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
              "生命上限 +100，攻击力 +45",
              "攻击造成法术伤害，技能开启后改为治疗友方单位（治疗量相当于100%攻击力）"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，技能开启后改为治疗友方单位（治疗量相当于100%攻击力）"
            ],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 70,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +70",
              "攻击造成法术伤害，技能开启后改为治疗友方单位（治疗量相当于100%攻击力）",
              "丰润羽翼：攻击范围内友军的最大生命值+10%且生命低于50%时每秒恢复相当于淬羽赫默攻击力7%的生命，【莱茵生命】干员的效果翻倍"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，技能开启后改为治疗友方单位（治疗量相当于100%攻击力）",
              "模组天赋未完整模拟：攻击范围内友军的最大生命值+10%且生命低于50%时每秒恢复相当于淬羽赫默攻击力7%的生命，【莱茵生命】干员的效果翻倍"
            ],
            "damageType": "arts"
          }
        }
      },
      {
        "id": "uniequip_003_slent2",
        "name": "可控动量",
        "typeIcon": "bls-y",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +40",
              "攻击对2个目标造成法术伤害，技能开启后改为治疗2个友方单位（治疗量相当于75%攻击力）"
            ],
            "notes": [
              "模组特性未完整模拟：攻击对2个目标造成法术伤害，技能开启后改为治疗2个友方单位（治疗量相当于75%攻击力）"
            ]
          },
          "3": {
            "flatAtk": 62,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +62",
              "攻击对2个目标造成法术伤害，技能开启后改为治疗2个友方单位（治疗量相当于75%攻击力）",
              "丰润羽翼：攻击范围内生命低于50%的友军每秒恢复相当于淬羽赫默攻击力5%的生命，且其中每个干员低于50%生命时仅一次立刻获得淬羽赫默生命上限50%的屏障，【莱茵生命】干员的效果翻倍"
            ],
            "notes": [
              "模组特性未完整模拟：攻击对2个目标造成法术伤害，技能开启后改为治疗2个友方单位（治疗量相当于75%攻击力）",
              "模组天赋未完整模拟：攻击范围内生命低于50%的友军每秒恢复相当于淬羽赫默攻击力5%的生命，且其中每个干员低于50%生命时仅一次立刻获得淬羽赫默生命上限50%的屏障，【莱茵生命】干员的效果翻倍"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 387,
        "def": 147,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1445
      },
      "elite": {
        "atk": 440,
        "def": 172,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1765
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_slent2_1",
          "name": "进取之心",
          "description": "攻击力+35%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 35,
          "initSp": 10,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_slent2_2",
          "name": "俯瞰视界",
          "description": "攻击速度+20，技能期间可以使用一个辅助无人机 无人机投入战场后使周围友军享受2.1倍的第一天赋效果，技能结束或淬羽赫默离场时销毁",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 12,
          "infinite": false,
          "spCost": 33,
          "initSp": 4,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 20,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_slent2_3",
          "name": "无畏者协议",
          "description": "攻击力+20%，第一天赋效果提升至1.5倍；技能期间仅一次，攻击范围内的一名干员受到致命伤时，使其生命值在6秒内不低于1 同一次作战中最多使用2次，可主动关闭（期间可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 60,
          "infinite": false,
          "spCost": 46,
          "initSp": 20,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_slent2_1",
          "name": "进取之心",
          "description": "攻击力+50%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 30,
          "initSp": 10,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_slent2_2",
          "name": "俯瞰视界",
          "description": "攻击速度+30，技能期间可以使用一个辅助无人机 无人机投入战场后使周围友军享受2.4倍的第一天赋效果，技能结束或淬羽赫默离场时销毁",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 12,
          "infinite": false,
          "spCost": 30,
          "initSp": 8,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 30,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_slent2_3",
          "name": "无畏者协议",
          "description": "攻击力+30%，第一天赋效果提升至1.8倍；技能期间仅一次，攻击范围内的一名干员受到致命伤时，使其生命值在7秒内不低于1 同一次作战中最多使用2次，可主动关闭（期间可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 60,
          "infinite": false,
          "spCost": 42,
          "initSp": 20,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "1034_jesca2",
    "profession": "TANK",
    "subProfessionId": "shotprotector",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_jesca2",
    "modules": [
      {
        "id": "uniequip_002_jesca2",
        "name": "“私家英雄”",
        "typeIcon": "spt-x",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 25,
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
              "生命上限 +180，攻击力 +50，防御力 +25",
              "攻击范围内敌人的隐匿效果失效"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 37,
            "res": 0,
            "maxHp": 250,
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
              "生命上限 +250，攻击力 +65，防御力 +37",
              "攻击范围内敌人的隐匿效果失效",
              "灵活应变：可以使用一个持续60秒属性进一步增强的机动盾牌，机动盾牌只能放置于涤火杰西卡四周，机动盾牌部署后，涤火杰西卡立刻转向盾牌且自身与身后的单位防御力+15%"
            ],
            "notes": [
              "模组天赋未完整模拟：可以使用一个持续60秒属性进一步增强的机动盾牌，机动盾牌只能放置于涤火杰西卡四周，机动盾牌部署后，涤火杰西卡立刻转向盾牌且自身与身后的单位防御力+15%"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_jesca2",
        "name": "未曾风化",
        "typeIcon": "spt-y",
        "levels": {
          "1": {
            "flatAtk": 52,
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
              "生命上限 +180，攻击力 +52",
              "攻击距离+1（不受技能攻击范围变化影响）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 83,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 325,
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
              "生命上限 +325，攻击力 +83",
              "攻击距离+1（不受技能攻击范围变化影响）",
              "蓄能释放：机动盾牌受到伤害时，有60%的概率使涤火杰西卡获得1点技力并使机动盾牌自身再部署时间-1s（最多至-14s）"
            ],
            "notes": [
              "模组天赋未完整模拟：机动盾牌受到伤害时，有60%的概率使涤火杰西卡获得1点技力并使机动盾牌自身再部署时间-1s（最多至-14s）"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 433,
        "def": 522,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2589
      },
      "elite": {
        "atk": 492,
        "def": 651,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 3265
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_jesca2_1",
          "name": "坚守阵线",
          "description": "攻击力+40%，自身与机动盾牌防御力+40%，机动盾牌持续时间+20秒 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 100,
          "initSp": 0,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_jesca2_2",
          "name": "掩蔽护卫",
          "description": "攻击范围扩大，攻击力+45%，攻击间隔大幅缩小，获得75%的物理和法术闪避",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 35,
          "initSp": 15,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.9,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_jesca2_3",
          "name": "饱和迸射",
          "description": "攻击距离+1，攻击间隔增大，攻击力+240%，防御力+50%，机动盾牌防御力+100% 机动盾牌存在时，立刻向前发射一枚炮弹，命中或到达终点时对范围内所有敌人造成相当于攻击力250%的物理伤害，并使其晕眩5秒 攻击装有20发弹药，打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 50,
          "initSp": 20,
          "atkPct": 2.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.6,
          "hitCount": 1,
          "ammo": 20,
          "damageType": "phys"
        }
      ],
      "elite": [
        {
          "id": "skchr_jesca2_1",
          "name": "坚守阵线",
          "description": "攻击力+55%，自身与机动盾牌防御力+55%，机动盾牌持续时间+20秒 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 90,
          "initSp": 0,
          "atkPct": 0.55,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_jesca2_2",
          "name": "掩蔽护卫",
          "description": "攻击范围扩大，攻击力+60%，攻击间隔大幅缩小，获得75%的物理和法术闪避",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 35,
          "initSp": 20,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.9,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_jesca2_3",
          "name": "饱和迸射",
          "description": "攻击距离+1，攻击间隔增大，攻击力+270%，防御力+65%，机动盾牌防御力+135% 机动盾牌存在时，立刻向前发射一枚炮弹，命中或到达终点时对范围内所有敌人造成相当于攻击力250%的物理伤害，并使其晕眩5秒 攻击装有20发弹药，打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 45,
          "initSp": 25,
          "atkPct": 2.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.6,
          "hitCount": 1,
          "ammo": 20,
          "damageType": "phys"
        }
      ]
    }
  },
  {
    "operatorId": "1036_fang2",
    "profession": "PIONEER",
    "subProfessionId": "charger",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_fang2",
    "modules": [
      {
        "id": "uniequip_002_fang2",
        "name": "一往无前",
        "typeIcon": "chg-x",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 3,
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
              "攻击力 +40，攻击速度 +3",
              "击杀敌人后获得2点部署费用，撤退时返还该次部署费用"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 65,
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
              "攻击力 +65，攻击速度 +5",
              "击杀敌人后获得2点部署费用，撤退时返还该次部署费用",
              "轻装上阵：自身初次部署费用-4；撤退后使下一名干员部署费用-2"
            ],
            "notes": [
              "模组天赋未完整模拟：自身初次部署费用-4；撤退后使下一名干员部署费用-2"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 478,
        "def": 295,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1558
      },
      "elite": {
        "atk": 547,
        "def": 344,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 2057
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_fang2_1",
          "name": "贯敌刺枪",
          "description": "下一次攻击变为攻击力135%的二连击，且击败敌人后部署费用回复+1 可充能1次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_fang2_2",
          "name": "执守阵线",
          "description": "攻击力+85%，防御力+25%，阻挡数+1，同时攻击阻挡的所有敌人",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 14,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0.85,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_fang2_1",
          "name": "贯敌刺枪",
          "description": "下一次攻击变为攻击力150%的二连击，且击败敌人后部署费用回复+1 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_fang2_2",
          "name": "执守阵线",
          "description": "攻击力+95%，防御力+30%，阻挡数+1，同时攻击阻挡的所有敌人",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0.95,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "1038_whitw2",
    "profession": "CASTER",
    "subProfessionId": "funnel",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_whitw2",
    "modules": [
      {
        "id": "uniequip_002_whitw2",
        "name": "狼时",
        "typeIcon": "fun-x",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 95,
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
              "生命上限 +95，攻击力 +20",
              "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（单元初始伤害提高，最高造成干员110%攻击力的伤害）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 33,
            "atkPct": 0,
            "attackSpeed": 10,
            "def": 0,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击力 +33",
              "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（单元初始伤害提高，最高造成干员110%攻击力的伤害）",
              "叙拉古的荣幸：编入队伍时所有【叙拉古】干员的初始技力+5，且首次触发技能后攻击速度+10"
            ],
            "notes": [
              "模组天赋未完整模拟：编入队伍时所有【叙拉古】干员的初始技力+5，且首次触发技能后攻击速度+10"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 287,
        "def": 98,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1142
      },
      "elite": {
        "atk": 323,
        "def": 111,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1381
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_whitw2_1",
          "name": "慵怠者悲鸣",
          "description": "被动效果：浮游单元+1 主动触发可以在下列状态和初始状态间切换： 攻击力+14%，释放浮游单元随机锁定整个战场内的非移动敌人进行攻击，目标移动或倒下后重新索敌",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 16,
          "initSp": 0,
          "atkPct": 0.14,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_whitw2_2",
          "name": "逐猎狂飙",
          "description": "浮游单元+3，攻击范围扩大，攻击力+60%，释放浮游单元随机锁定敌人攻击，浮游单元攻击时有10%几率使目标恐惧1秒 浮游单元在锁定目标倒下后重新索敌，直至技能结束后返回干员身边",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 28,
          "initSp": 6,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_whitw2_3",
          "name": "终幕·浩劫",
          "description": "浮游单元+2，攻击力+45%，释放特殊形态的浮游单元散开后在整个战场范围各自追逐较近的敌人，追上时使目标恐惧2秒并锁定其攻击，浮游单元周围的敌人移动速度-30%且每秒受到相当于攻击力100%的法术伤害（不叠加）；浮游单元在锁定目标倒下后重新索敌，直至技能结束后返回干员身边",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 69,
          "initSp": 38,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1.3,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_whitw2_1",
          "name": "慵怠者悲鸣",
          "description": "被动效果：浮游单元+1 主动触发可以在下列状态和初始状态间切换： 攻击力+23%，释放浮游单元随机锁定整个战场内的非移动敌人进行攻击，目标移动或倒下后重新索敌",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 12,
          "initSp": 0,
          "atkPct": 0.23,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_whitw2_2",
          "name": "逐猎狂飙",
          "description": "浮游单元+3，攻击范围扩大，攻击力+80%，释放浮游单元随机锁定敌人攻击，浮游单元攻击时有10%几率使目标恐惧1秒 浮游单元在锁定目标倒下后重新索敌，直至技能结束后返回干员身边",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 28,
          "initSp": 12,
          "atkPct": 0.8,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_whitw2_3",
          "name": "终幕·浩劫",
          "description": "浮游单元+2，攻击力+60%，释放特殊形态的浮游单元散开后在整个战场范围各自追逐较近的敌人，追上时使目标恐惧2秒并锁定其攻击，浮游单元周围的敌人移动速度-40%且每秒受到相当于攻击力100%的法术伤害（不叠加）；浮游单元在锁定目标倒下后重新索敌，直至技能结束后返回干员身边",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 63,
          "initSp": 38,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1.3,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "1040_blaze2",
    "profession": "CASTER",
    "subProfessionId": "primcaster",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_blaze2",
    "modules": [
      {
        "id": "uniequip_002_blaze2",
        "name": "热切的期盼",
        "typeIcon": "pri-x",
        "levels": {
          "1": {
            "flatAtk": 52,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 10,
            "res": 0,
            "maxHp": 0,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.1,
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
              "攻击力 +52，防御力 +10",
              "对处于元素爆发期间的敌人造成的伤害提升至110%"
            ],
            "notes": [
              "模组特性未完整模拟：对处于元素爆发期间的敌人造成的伤害提升至110%"
            ]
          },
          "3": {
            "flatAtk": 82,
            "atkPct": 0.2,
            "attackSpeed": 0,
            "def": 25,
            "res": 0,
            "maxHp": 0,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.1,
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
              "攻击力 +82，防御力 +25",
              "对处于元素爆发期间的敌人造成的伤害提升至110%",
              "熔点引爆：全场有敌人灼燃损伤爆发开始时，立即对其造成相当于攻击力420%的元素伤害并回复15%最大生命，且在10秒内攻击力+10%"
            ],
            "notes": [
              "模组特性未完整模拟：对处于元素爆发期间的敌人造成的伤害提升至110%"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_blaze2",
        "name": "沟通小助手",
        "typeIcon": "pri-y",
        "levels": {
          "1": {
            "flatAtk": 58,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击力 +58",
              "攻击范围内存在元素损伤爆发的敌人时，技力自然恢复速度+0.2/秒"
            ],
            "notes": [
              "模组特性未完整模拟：攻击范围内存在元素损伤爆发的敌人时，技力自然恢复速度+0.2/秒"
            ]
          },
          "3": {
            "flatAtk": 87,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +87",
              "攻击范围内存在元素损伤爆发的敌人时，技力自然恢复速度+0.2/秒",
              "绝处重燃：被击倒时倒地并获得6000点屏障，倒地期间不能攻击，无法被治疗，每秒回复4%生命，每次受到攻击时对目标造成烛煌攻击力120%的法术伤害和相当于法术伤害30%的灼燃损伤；生命回满后复活并使附近的敌人晕眩5秒，且自身回复8点技力"
            ],
            "notes": [
              "模组特性未完整模拟：攻击范围内存在元素损伤爆发的敌人时，技力自然恢复速度+0.2/秒",
              "模组天赋未完整模拟：被击倒时倒地并获得6000点屏障，倒地期间不能攻击，无法被治疗，每秒回复4%生命，每次受到攻击时对目标造成烛煌攻击力120%的法术伤害和相当于法术伤害30%的灼燃损伤；生命回满后复活并使附近的敌人晕眩5秒，且自身回复8点技力"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 556,
        "def": 108,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1206
      },
      "elite": {
        "atk": 626,
        "def": 123,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1472
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_blaze2_1",
          "name": "炙手之援",
          "description": "立即选择攻击范围内生命上限最高的一名干员，每秒对其周围所有敌人造成相当于攻击力46%的法术伤害和相当于法术伤害30%的灼燃损伤，持续20秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 22,
          "initSp": 2,
          "atkPct": 0,
          "atkScale": 0.46,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_blaze2_2",
          "name": "沸血燎原",
          "description": "攻击范围改变，攻击间隔增大，攻击力+90%，同时攻击3名敌人；攻击时流失5%的生命并在目标所在位置留下灼烧地段：经过的敌人移动速度-50%，每秒受到烛煌攻击力35%的法术伤害和相当于法术伤害30%的灼燃损伤",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 42,
          "initSp": 15,
          "atkPct": 0.9,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.9,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_blaze2_3",
          "name": "众恶的焚场",
          "description": "攻击范围改变，攻击力+70%，攻击间隔大幅缩短，攻击变为群体攻击；若目标处于灼燃损伤爆发期间则额外造成攻击力60%的元素伤害 自身每秒流失最大生命的3%，攻击装有18发弹药，全场有敌人进入灼燃损伤爆发时获得2颗额外弹药，弹药打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 37,
          "initSp": 13,
          "atkPct": 0.7,
          "atkScale": 0.6,
          "attackSpeed": 0,
          "baseAttackTime": -1.3,
          "hitCount": 1,
          "ammo": 18
        }
      ],
      "elite": [
        {
          "id": "skchr_blaze2_1",
          "name": "炙手之援",
          "description": "立即选择攻击范围内生命上限最高的一名干员，每秒对其周围所有敌人造成相当于攻击力55%的法术伤害和相当于法术伤害30%的灼燃损伤，持续20秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 19,
          "initSp": 6,
          "atkPct": 0,
          "atkScale": 0.55,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_blaze2_2",
          "name": "沸血燎原",
          "description": "攻击范围改变，攻击间隔增大，攻击力+120%，同时攻击3名敌人；攻击时流失5%的生命并在目标所在位置留下灼烧地段：经过的敌人移动速度-50%，每秒受到烛煌攻击力35%的法术伤害和相当于法术伤害30%的灼燃损伤",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 39,
          "initSp": 20,
          "atkPct": 1.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.9,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_blaze2_3",
          "name": "众恶的焚场",
          "description": "攻击范围改变，攻击力+85%，攻击间隔大幅缩短，攻击变为群体攻击；若目标处于灼燃损伤爆发期间则额外造成攻击力70%的元素伤害 自身每秒流失最大生命的3%，攻击装有21发弹药，全场有敌人进入灼燃损伤爆发时获得2颗额外弹药，弹药打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 34,
          "initSp": 16,
          "atkPct": 0.85,
          "atkScale": 0.7,
          "attackSpeed": 0,
          "baseAttackTime": -1.3,
          "hitCount": 1,
          "ammo": 21
        }
      ]
    }
  },
  {
    "operatorId": "1042_phatm2",
    "profession": "SUPPORT",
    "subProfessionId": "ritualist",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_phatm2",
    "modules": [
      {
        "id": "uniequip_002_phatm2",
        "name": "酒神之心",
        "typeIcon": "rit-x",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 125,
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
              "生命上限 +125，攻击力 +30",
              "对精英和领袖敌人造成的元素损伤提升18%"
            ],
            "notes": [
              "模组特性未完整模拟：对精英和领袖敌人造成的元素损伤提升18%"
            ]
          },
          "3": {
            "flatAtk": 42,
            "atkPct": 0,
            "attackSpeed": -20,
            "def": 0,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +42",
              "对精英和领袖敌人造成的元素损伤提升18%",
              "堕梦：在场时，全场处于神经损伤爆发期间的敌人攻击速度-20；攻击范围内的敌人普通攻击时受到90点神经损伤"
            ],
            "notes": [
              "模组特性未完整模拟：对精英和领袖敌人造成的元素损伤提升18%",
              "模组天赋未完整模拟：在场时，全场处于神经损伤爆发期间的敌人攻击速度-20；攻击范围内的敌人普通攻击时受到90点神经损伤"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 411,
        "def": 89,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 936
      },
      "elite": {
        "atk": 463,
        "def": 99,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1111
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_phatm2_1",
          "name": "暗夜回声",
          "description": "下次攻击造成两次相当于攻击力105%的法术伤害并使目标束缚2秒，该次束缚期间目标受到的神经损伤提升至1.3倍，优先攻击未处于爆发期间的敌人",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.05,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 2,
          "ammo": null
        },
        {
          "id": "skchr_phatm2_2",
          "name": "群体性谵妄",
          "description": "攻击速度+20，第一天赋溅射范围扩大；期间可以使用一个本能的召唤，部署后诱导至多4名进入范围的可达敌人（优先精英或领袖）10秒，首个目标到达后撤退并使周围所有敌人在6秒内停顿、每0.5秒受到酒神攻击力100%的法术伤害和攻击力15%的神经损伤 持续时间无限，本能的召唤有独立再部署时间",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 33,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 20,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_phatm2_3",
          "name": "空剧场",
          "description": "攻击范围扩大，攻击力+75%，优先攻击未处于损伤爆发期间的敌人，技能期间酒神造成过神经损伤的敌人每秒受到攻击力10%的神经损伤直至爆发；范围内敌人神经损伤冷却恢复速度+50%，神经损伤爆发时在其地面位置生成/刷新一个迷狂牢笼",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 40,
          "initSp": 9,
          "atkPct": 0.75,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_phatm2_1",
          "name": "暗夜回声",
          "description": "下次攻击造成两次相当于攻击力120%的法术伤害并使目标束缚3秒，该次束缚期间目标受到的神经损伤提升至1.5倍，优先攻击未处于爆发期间的敌人",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 2,
          "ammo": null
        },
        {
          "id": "skchr_phatm2_2",
          "name": "群体性谵妄",
          "description": "攻击速度+25，第一天赋溅射范围扩大；期间可以使用一个本能的召唤，部署后诱导至多4名进入范围的可达敌人（优先精英或领袖）10秒，首个目标到达后撤退并使周围所有敌人在6秒内停顿、每0.5秒受到酒神攻击力120%的法术伤害和攻击力20%的神经损伤 持续时间无限，本能的召唤有独立再部署时间",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 30,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 25,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_phatm2_3",
          "name": "空剧场",
          "description": "攻击范围扩大，攻击力+95%，优先攻击未处于损伤爆发期间的敌人，技能期间酒神造成过神经损伤的敌人每秒受到攻击力10%的神经损伤直至爆发；范围内敌人神经损伤冷却恢复速度+50%，神经损伤爆发时在其地面位置生成/刷新一个迷狂牢笼",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 40,
          "initSp": 18,
          "atkPct": 0.95,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "1045_svash2",
    "profession": "PIONEER",
    "subProfessionId": "counsellor",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_svash2",
    "modules": [
      {
        "id": "uniequip_002_svash2",
        "name": "邀约",
        "typeIcon": "csr-x",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 190,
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
              "生命上限 +190，攻击力 +40",
              "首次部署时，待部署区最左侧的干员部署费用-4"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0.1,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 230,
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
              "生命上限 +230，攻击力 +65",
              "首次部署时，待部署区最左侧的干员部署费用-4",
              "开放性开局：在场时向待部署区中加入“风雪之眼”，且使待部署区按照部署费用排列；位于“风雪之眼”左侧的干员与自身初始技力+4，攻击力+10%，下次再部署时间-25%，且撤退后部署费用的增加上限减少25%"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 507,
        "def": 317,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 1552
      },
      "elite": {
        "atk": 581,
        "def": 370,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 1994
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_svash2_1",
          "name": "周旋的谋略",
          "description": "立刻获得10点部署费用。待部署区中距离“风雪之眼”最近的1名干员费用-5（优先选择右侧近卫/术师/狙击干员），且部署后获得相当于凛御银灰最大生命值50%的屏障",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 35,
          "initSp": 14,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_svash2_2",
          "name": "御敌的锋锐",
          "description": "对前方6名敌人造成攻击力260%的物理伤害，使其4秒内寒冷且隐匿失效；待部署区中距离“风雪之眼”最近的1名干员费用-11（优先选择右侧近卫/术师/狙击干员）；使“风雪之眼”左侧所有干员部署时以自身攻击力施放一次本技能的范围效果（最多叠加2次） 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 17,
          "initSp": 7,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_svash2_3",
          "name": "变革已至",
          "description": "攻击范围扩大并使敌人隐匿失效，攻击对直线范围造成攻击力140%的物理伤害和20%的脆弱；立即获得5点后持续获得24点部署费用 首次开启时交换待部署区中费用最高（优先选择近卫/术师/狙击干员）与最低干员的基础部署费用 技能期间“风雪之眼”变为可部署",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 48,
          "infinite": false,
          "spCost": 55,
          "initSp": 39,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_svash2_1",
          "name": "周旋的谋略",
          "description": "立刻获得10点部署费用。待部署区中距离“风雪之眼”最近的1名干员费用-5（优先选择右侧近卫/术师/狙击干员），且部署后获得相当于凛御银灰最大生命值50%的屏障",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 32,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_svash2_2",
          "name": "御敌的锋锐",
          "description": "对前方6名敌人造成攻击力320%的物理伤害，使其5秒内寒冷且隐匿失效；待部署区中距离“风雪之眼”最近的1名干员费用-11（优先选择右侧近卫/术师/狙击干员）；使“风雪之眼”左侧所有干员部署时以自身攻击力施放一次本技能的范围效果（最多叠加2次） 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 17,
          "initSp": 8,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_svash2_3",
          "name": "变革已至",
          "description": "攻击范围扩大并使敌人隐匿失效，攻击对直线范围造成攻击力170%的物理伤害和25%的脆弱；立即获得6点后持续获得24点部署费用 首次开启时交换待部署区中费用最高（优先选择近卫/术师/狙击干员）与最低干员的基础部署费用 技能期间“风雪之眼”变为可部署",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 48,
          "infinite": false,
          "spCost": 55,
          "initSp": 42,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "1046_sbell2",
    "profession": "CASTER",
    "subProfessionId": "phalanx",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_sbell2",
    "modules": [
      {
        "id": "uniequip_002_sbell2",
        "name": "千分之一的心",
        "typeIcon": "plx-y",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 20,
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
              "攻击力 +50，防御力 +20",
              "范围内敌人越多造成的伤害越高（最高提升15%）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 75,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 38,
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
              "攻击力 +75，防御力 +38",
              "范围内敌人越多造成的伤害越高（最高提升15%）",
              "无垠的雪景：攻击范围内的地面每隔5秒产生一层积雪，地面敌人经过时立即受到相当于攻击力100%的法术伤害，每层积雪使经过的所有敌人移动速度下降12%，最多叠加5层（首个敌人离开该地块时积雪消失），部署后立刻使攻击范围内的地面产生一层积雪"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击范围内的地面每隔5秒产生一层积雪，地面敌人经过时立即受到相当于攻击力100%的法术伤害，每层积雪使经过的所有敌人移动速度下降12%，最多叠加5层（首个敌人离开该地块时积雪消失），部署后立刻使攻击范围内的地面产生一层积雪"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 718,
        "def": 233,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 2,
        "maxHp": 1687
      },
      "elite": {
        "atk": 796,
        "def": 254,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 2,
        "maxHp": 1933
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_sbell2_1",
          "name": "铃音吹雪",
          "description": "立即对范围内所有敌人造成相当于攻击力390%的法术伤害及3.5秒寒冷并将其中等力度地朝部署方向推动，之后积雪向前方地面扩散（最多向前扩散5格） 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 15,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 3.9,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_sbell2_2",
          "name": "霜涛覆岭",
          "description": "每次攻击造成相当于攻击力310%的法术伤害，积雪超过5层时会向周围扩散一层（最多向外扩散20格），处于积雪上的地面敌人每秒受到攻击力20%的法术伤害，敌人离开积雪时获得5秒寒冷，积雪在目标点积累至5层时，使目标点变为冻结状态 持续时间无限，可主动关闭技能（期间可随时停止技能）",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 60,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_sbell2_3",
          "name": "群山俯首",
          "description": "攻击范围扩大，立即诱导攻击范围内的所有敌人至自身周围的可达地面，持续10秒，积雪生成速度加快，攻击力+35%，攻击速度+30，攻击无视目标10点法术抗性，每次攻击造成相当于攻击力180%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 56,
          "initSp": 30,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 30,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        }
      ],
      "elite": [
        {
          "id": "skchr_sbell2_1",
          "name": "铃音吹雪",
          "description": "立即对范围内所有敌人造成相当于攻击力480%的法术伤害及3.5秒寒冷并将其中等力度地朝部署方向推动，之后积雪向前方地面扩散（最多向前扩散5格） 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 12,
          "initSp": 7,
          "atkPct": 0,
          "atkScale": 4.8,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_sbell2_2",
          "name": "霜涛覆岭",
          "description": "每次攻击造成相当于攻击力350%的法术伤害，积雪超过5层时会向周围扩散一层（最多向外扩散20格），处于积雪上的地面敌人每秒受到攻击力20%的法术伤害，敌人离开积雪时获得5秒寒冷，积雪在目标点积累至5层时，使目标点变为冻结状态 持续时间无限，可主动关闭技能（期间可随时停止技能）",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 52,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_sbell2_3",
          "name": "群山俯首",
          "description": "攻击范围扩大，立即诱导攻击范围内的所有敌人至自身周围的可达地面，持续10秒，积雪生成速度加快，攻击力+70%，攻击速度+30，攻击无视目标10点法术抗性，每次攻击造成相当于攻击力210%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 53,
          "initSp": 35,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 30,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        }
      ]
    }
  },
  {
    "operatorId": "1047_halo2",
    "profession": "SUPPORT",
    "subProfessionId": "slower",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_halo2",
    "modules": [
      {
        "id": "uniequip_002_halo2",
        "name": "探索者的收藏",
        "typeIcon": "dec-y",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 85,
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
              "生命上限 +85，攻击力 +35",
              "攻击造成法术伤害，并对敌人造成较长的停顿"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，并对敌人造成较长的停顿"
            ],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 50,
            "atkPct": 0.24,
            "attackSpeed": 1,
            "def": 0,
            "res": 0,
            "maxHp": 115,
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
              "生命上限 +115，攻击力 +50",
              "攻击造成法术伤害，并对敌人造成较长的停顿",
              "数据建模：对敌人造成停顿效果时，使自身的攻击速度+1，最多叠加25次；叠满后使自身攻击力+12%"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，并对敌人造成较长的停顿"
            ],
            "damageType": "arts"
          }
        }
      },
      {
        "id": "uniequip_003_halo2",
        "name": "远方问候",
        "typeIcon": "dec-x",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 5,
            "def": 15,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，防御力 +15，攻击速度 +5",
              "攻击范围内存在敌人时技力自然恢复速度+0.2/秒"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 7,
            "def": 25,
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
              "生命上限 +180，防御力 +25，攻击速度 +7",
              "攻击范围内存在敌人时技力自然恢复速度+0.2/秒",
              "能源解析：溯光星源与周围4格的干员获得12%术法充盈，攻击范围内的敌人受到10%的脆弱效果，敌人在溯光星源的攻击范围内停留超过5秒后，脆弱效果提升至19%"
            ],
            "notes": [
              "模组天赋未完整模拟：溯光星源与周围4格的干员获得12%术法充盈，攻击范围内的敌人受到10%的脆弱效果，敌人在溯光星源的攻击范围内停留超过5秒后，脆弱效果提升至19%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 442,
        "def": 105,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.9,
        "maxHp": 1136
      },
      "elite": {
        "atk": 502,
        "def": 118,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.9,
        "maxHp": 1324
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_halo2_1",
          "name": "星图闪烁",
          "description": "攻击力+45%，攻击可在敌人间重复跳跃，最多跳跃3次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 40,
          "initSp": 13,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_halo2_2",
          "name": "星束引力",
          "description": "下次攻击选择攻击范围内距离目标点最远的1个敌人为目标，造成相当于攻击力115%的法术伤害，攻击造成的停顿时间延长至3秒，并分别链接目标附近的最多2个敌人小力地拉向目标所在位置同时造成相同的法术伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.15,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_halo2_3",
          "name": "并流连锁",
          "description": "攻击范围扩大，攻击力+35%，攻击间隔缩短，持续锁定2个敌人进行攻击，被锁定的敌人会互相链接；每个被链接的敌人会把即将受到法术伤害的15%额外传导给其他链接目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 45,
          "initSp": 18,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.7,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_halo2_1",
          "name": "星图闪烁",
          "description": "攻击力+60%，攻击可在敌人间重复跳跃，最多跳跃3次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 36,
          "initSp": 15,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_halo2_2",
          "name": "星束引力",
          "description": "下次攻击选择攻击范围内距离目标点最远的1个敌人为目标，造成相当于攻击力130%的法术伤害，攻击造成的停顿时间延长至3秒，并分别链接目标附近的最多2个敌人中等力度地拉向目标所在位置同时造成相同的法术伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.3,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_halo2_3",
          "name": "并流连锁",
          "description": "攻击范围扩大，攻击力+50%，攻击间隔缩短，持续锁定2个敌人进行攻击，被锁定的敌人会互相链接；每个被链接的敌人会把即将受到法术伤害的20%额外传导给其他链接目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 40,
          "initSp": 21,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.7,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "1051_headb2",
    "profession": "WARRIOR",
    "subProfessionId": "hammer",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_headb2",
    "modules": [
      {
        "id": "uniequip_002_headb2",
        "name": "迟到的勋章",
        "typeIcon": "ham-x",
        "levels": {
          "1": {
            "flatAtk": 63,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 21,
            "res": 0,
            "maxHp": 250,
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
              "生命上限 +250，攻击力 +63，防御力 +21",
              "溅射范围内有大于或等于3个敌人时，使当次攻击力提升至115%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 83,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 30,
            "res": 0,
            "maxHp": 380,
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
              "生命上限 +380，攻击力 +83，防御力 +30",
              "溅射范围内有大于或等于3个敌人时，使当次攻击力提升至115%",
              "汹涌怒火：特性溅射造成的物理伤害提升40%，且溅射到的每个高台对周围四格所有地面敌人造成相当于攻击力24%的物理伤害和0.5秒停顿"
            ],
            "notes": [
              "模组天赋未完整模拟：特性溅射造成的物理伤害提升40%，且溅射到的每个高台对周围四格所有地面敌人造成相当于攻击力24%的物理伤害和0.5秒停顿"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 1060,
        "def": 346,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.8,
        "maxHp": 2301
      },
      "elite": {
        "atk": 1194,
        "def": 387,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.8,
        "maxHp": 2731
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_headb2_1",
          "name": "誓不低头",
          "description": "攻击力+32%，攻击速度+35",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 37,
          "initSp": 5,
          "atkPct": 0.32,
          "atkScale": 1,
          "attackSpeed": 35,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_headb2_2",
          "name": "绝不罢休",
          "description": "被动效果：每次有高台触发第一天赋的效果时，获得1点技力 自动开启：攻击范围扩大，攻击力+60%，防御力+40% 第二次及以后使用时能力加成变为最初的两倍，且持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 57,
          "initSp": 20,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_headb2_3",
          "name": "无可抵挡",
          "description": "攻击力+65%，对前方一格持续进行五次溅射范围更大的锤击，每次造成相当于攻击力190%的物理伤害并使攻击力额外+30%；技能期间触发第一天赋的高台会向四周高台扩散该效果（扩散次数随攻击次数递增），并使伤害效果提升至3.5倍，控制效果变为1秒束缚",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 34,
          "initSp": 12,
          "atkPct": 0,
          "atkScale": 1.9,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ],
      "elite": [
        {
          "id": "skchr_headb2_1",
          "name": "誓不低头",
          "description": "攻击力+39%，攻击速度+40",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 34,
          "initSp": 10,
          "atkPct": 0.39,
          "atkScale": 1,
          "attackSpeed": 40,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_headb2_2",
          "name": "绝不罢休",
          "description": "被动效果：每次有高台触发第一天赋的效果时，获得1点技力 自动开启：攻击范围扩大，攻击力+75%，防御力+50% 第二次及以后使用时能力加成变为最初的两倍，且持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 53,
          "initSp": 24,
          "atkPct": 0.75,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_headb2_3",
          "name": "无可抵挡",
          "description": "攻击力+80%，对前方一格持续进行五次溅射范围更大的锤击，每次造成相当于攻击力210%的物理伤害并使攻击力额外+30%；技能期间触发第一天赋的高台会向四周高台扩散该效果（扩散次数随攻击次数递增），并使伤害效果提升至3.5倍，控制效果变为1.5秒束缚",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 32,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 2.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ]
    }
  },
  {
    "operatorId": "127_estell",
    "profession": "WARRIOR",
    "subProfessionId": "centurion",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_estell",
    "modules": [
      {
        "id": "uniequip_002_estell",
        "name": "荒野地的饯别礼",
        "typeIcon": "cen-y",
        "levels": {
          "1": {
            "flatAtk": 32,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 70,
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
              "生命上限 +70，攻击力 +32",
              "生命值高于50%时受到的物理伤害降低20%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 52,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +52",
              "生命值高于50%时受到的物理伤害降低20%",
              "自愈能力：周围8格内有敌人倒下时，恢复自身最大生命值16%的生命"
            ],
            "notes": [
              "模组天赋未完整模拟：周围8格内有敌人倒下时，恢复自身最大生命值16%的生命"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 512,
        "def": 252,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 1840
      },
      "elite": {
        "atk": 642,
        "def": 298,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2319
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_atk_up[2]",
          "name": "攻击力强化·β型",
          "description": "攻击力+35%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 37,
          "initSp": 0,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_estell_2",
          "name": "舍身突击",
          "description": "攻击力+100%，不再成为其他角色的治疗目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 24,
          "initSp": 10,
          "atkPct": 1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_atk_up[2]",
          "name": "攻击力强化·β型",
          "description": "攻击力+50%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 37,
          "initSp": 5,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_estell_2",
          "name": "舍身突击",
          "description": "攻击力+115%，不再成为其他角色的治疗目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 23,
          "initSp": 10,
          "atkPct": 1.15,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "129_bluep",
    "profession": "SNIPER",
    "subProfessionId": "fastshot",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_bluep",
    "modules": [
      {
        "id": "uniequip_002_bluep",
        "name": "标准比色卡",
        "typeIcon": "mar-y",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 10,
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
              "攻击力 +20，攻击速度 +2",
              "范围内存在地面敌人时攻击速度+8"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 12,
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
              "攻击力 +30，攻击速度 +4",
              "范围内存在地面敌人时攻击速度+8",
              "神经毒素：攻击使目标中毒，在3秒内每秒受到95点法术伤害"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击使目标中毒，在3秒内每秒受到95点法术伤害"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 418,
        "def": 104,
        "res": 5,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 953
      },
      "elite": {
        "atk": 504,
        "def": 123,
        "res": 5,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1152
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_bluep_1",
          "name": "二重射击·自动",
          "description": "下次攻击额外攻击一个目标，造成相当于攻击力140%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.4,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_bluep_2",
          "name": "毒液散射",
          "description": "攻击力+20%，每次攻击额外攻击2个目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 23,
          "infinite": false,
          "spCost": 50,
          "initSp": 15,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_bluep_1",
          "name": "二重射击·自动",
          "description": "下次攻击额外攻击一个目标，造成相当于攻击力155%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.55,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_bluep_2",
          "name": "毒液散射",
          "description": "攻击力+30%，每次攻击额外攻击2个目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 26,
          "infinite": false,
          "spCost": 50,
          "initSp": 20,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "143_ghost",
    "profession": "WARRIOR",
    "subProfessionId": "centurion",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_ghost",
    "modules": [
      {
        "id": "uniequip_002_ghost",
        "name": "幽明烛光",
        "typeIcon": "cen-x",
        "levels": {
          "1": {
            "flatAtk": 34,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 30,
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
              "攻击力 +34，防御力 +30",
              "同时攻击阻挡的所有敌人，攻击被阻挡的敌人攻击力提升至110%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 48,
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
              "攻击力 +60，防御力 +48",
              "同时攻击阻挡的所有敌人，攻击被阻挡的敌人攻击力提升至110%",
              "溶于血的经验：在场时，所有【深海猎人】干员造成的伤害提升5%"
            ],
            "notes": [
              "模组天赋未完整模拟：在场时，所有【深海猎人】干员造成的伤害提升5%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 520,
        "def": 274,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 1878
      },
      "elite": {
        "atk": 659,
        "def": 331,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2380
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_atk_up[3]",
          "name": "攻击力强化·γ型",
          "description": "攻击力+45%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 37,
          "initSp": 5,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ghost_2",
          "name": "肉斩骨断",
          "description": "技能持续期间内干员的生命值始终不会低于1，攻击力+70% 技能结束后干员晕眩10秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 11,
          "infinite": false,
          "spCost": 45,
          "initSp": 25,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_atk_up[3]",
          "name": "攻击力强化·γ型",
          "description": "攻击力+60%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 35,
          "initSp": 10,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ghost_2",
          "name": "肉斩骨断",
          "description": "技能持续期间内干员的生命值始终不会低于1，攻击力+100% 技能结束后干员晕眩10秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 12,
          "infinite": false,
          "spCost": 43,
          "initSp": 30,
          "atkPct": 1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "171_bldsk",
    "profession": "MEDIC",
    "subProfessionId": "physician",
    "position": "RANGED",
    "damageType": "heal",
    "defaultSkillIndex": 0,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_bldsk",
    "modules": [
      {
        "id": "uniequip_002_bldsk",
        "name": "应急储备",
        "typeIcon": "phy-x",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 40,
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
              "生命上限 +40，攻击力 +30",
              "治疗生命值低于50%的友方单位时治疗量提升15%"
            ],
            "notes": [
              "模组特性未完整模拟：治疗生命值低于50%的友方单位时治疗量提升15%"
            ]
          },
          "3": {
            "flatAtk": 47,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击力 +47",
              "治疗生命值低于50%的友方单位时治疗量提升15%",
              "血液样本回收：攻击范围内有敌人倒下时，为自身和范围内随机一名友方单位回复2点技力，敌人为精英或领袖时技力额外回复2点"
            ],
            "notes": [
              "模组特性未完整模拟：治疗生命值低于50%的友方单位时治疗量提升15%",
              "模组天赋未完整模拟：攻击范围内有敌人倒下时，为自身和范围内随机一名友方单位回复2点技力，敌人为精英或领袖时技力额外回复2点"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 404,
        "def": 100,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1368
      },
      "elite": {
        "atk": 479,
        "def": 119,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1482
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_bldsk_1",
          "name": "紧急包扎",
          "description": "下次治疗额外回复目标最大生命值的15% 只当目标生命值不满一半时才会触发，可充能2次",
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
          "id": "skchr_bldsk_2",
          "name": "不稳定血浆",
          "description": "自身和攻击范围内随机一名我方单位获得以下状态： 攻击力+45%，每秒流失3%最大生命值，持续15秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 60,
          "initSp": 40,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_bldsk_1",
          "name": "紧急包扎",
          "description": "下次治疗额外回复目标最大生命值的19% 只当目标生命值不满一半时才会触发，可充能3次",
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
          "id": "skchr_bldsk_2",
          "name": "不稳定血浆",
          "description": "自身和攻击范围内随机一名我方单位获得以下状态： 攻击力+60%，每秒流失3%最大生命值，持续15秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 60,
          "initSp": 45,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "174_slbell",
    "profession": "SUPPORT",
    "subProfessionId": "underminer",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_slbell",
    "modules": [
      {
        "id": "uniequip_002_slbell",
        "name": "“续针”",
        "typeIcon": "umd-x",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 4,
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
              "生命上限 +100，攻击速度 +4",
              "并对目标造成10％虚弱效果，持续2秒"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 8,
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
              "生命上限 +180，攻击速度 +8",
              "并对目标造成10％虚弱效果，持续2秒",
              "双响：攻击时同时攻击两个目标，攻击有25%概率造成1秒寒冷"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击时同时攻击两个目标，攻击有25%概率造成1秒寒冷"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 356,
        "def": 89,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1251
      },
      "elite": {
        "atk": 411,
        "def": 99,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1515
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_slbell_1",
          "name": "传音回响",
          "description": "同时攻击2个目标，攻击范围内所有敌人攻击速度-",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 13,
          "infinite": false,
          "spCost": 40,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": -40,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_slbell_2",
          "name": "自然震慑",
          "description": "攻击范围内所有敌人防御力-，法术抗性-",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 14,
          "infinite": false,
          "spCost": 40,
          "initSp": 13,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_slbell_1",
          "name": "传音回响",
          "description": "同时攻击2个目标，攻击范围内所有敌人攻击速度-",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 40,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": -50,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_slbell_2",
          "name": "自然震慑",
          "description": "攻击范围内所有敌人防御力-，法术抗性-",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 40,
          "initSp": 16,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "179_cgbird",
    "profession": "MEDIC",
    "subProfessionId": "ringhealer",
    "position": "RANGED",
    "damageType": "heal",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_cgbird",
    "modules": [
      {
        "id": "uniequip_002_cgbird",
        "name": "“封闭的希望”",
        "typeIcon": "rin-x",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 5,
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
              "攻击力 +40，法术抗性 +5",
              "攻击范围扩大"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 5,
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
              "攻击力 +65，法术抗性 +5",
              "攻击范围扩大",
              "白恶魔的庇护：攻击范围内的友方单位法术抗性+15且受到的治疗效果提升5%"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击范围内的友方单位法术抗性+15且受到的治疗效果提升5%"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_cgbird",
        "name": "“莺歌”",
        "typeIcon": "rin-y",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 5,
            "def": 0,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击速度 +5",
              "同时恢复四个友方单位的生命"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 7,
            "def": 0,
            "res": 0,
            "maxHp": 220,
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
              "生命上限 +220，攻击速度 +7",
              "同时恢复四个友方单位的生命",
              "转瞬即逝的幻影：可以使用幻影。幻影无法攻击和阻挡敌人，拥有75法术抗性，40%的物理闪避，并且更容易吸引敌人的攻击，同时每秒流失3%的最大生命；夜莺部署时获得3个幻影",
              "转瞬即逝的幻影：拥有75法术抗性，40%的物理闪避，并且更容易吸引敌人的攻击，同时每秒流失3%的最大生命"
            ],
            "notes": [
              "模组天赋未完整模拟：可以使用幻影。幻影无法攻击和阻挡敌人，拥有75法术抗性，40%的物理闪避，并且更容易吸引敌人的攻击，同时每秒流失3%的最大生命；夜莺部署时获得3个幻影",
              "模组天赋未完整模拟：拥有75法术抗性，40%的物理闪避，并且更容易吸引敌人的攻击，同时每秒流失3%的最大生命"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 280,
        "def": 140,
        "res": 5,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1346
      },
      "elite": {
        "atk": 326,
        "def": 159,
        "res": 5,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1584
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_heal_up[3]",
          "name": "治疗强化·γ型",
          "description": "攻击力+55%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 35,
          "initSp": 20,
          "atkPct": 0.55,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cgbird_2",
          "name": "法术护盾",
          "description": "下次治疗使所有目标获得一个持续3.5秒的屏障 屏障能吸收相当于夜莺攻击力50%的法术伤害，同时使目标法术抗性+10；可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 3.5,
          "infinite": false,
          "spCost": 10,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cgbird_3",
          "name": "圣域",
          "description": "攻击范围扩大，攻击力+40%，攻击范围内的友方单位法术抗性+90%并获得15%的法术闪避",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 60,
          "infinite": false,
          "spCost": 120,
          "initSp": 105,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_heal_up[3]",
          "name": "治疗强化·γ型",
          "description": "攻击力+70%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 32,
          "initSp": 20,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cgbird_2",
          "name": "法术护盾",
          "description": "下次治疗使所有目标获得一个持续4秒的屏障 屏障能吸收相当于夜莺攻击力60%的法术伤害，同时使目标法术抗性+15；可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 4,
          "infinite": false,
          "spCost": 10,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cgbird_3",
          "name": "圣域",
          "description": "攻击范围扩大，攻击力+50%，攻击范围内的友方单位法术抗性+105%并获得20%的法术闪避",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 60,
          "infinite": false,
          "spCost": 120,
          "initSp": 110,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "180_amgoat",
    "profession": "CASTER",
    "subProfessionId": "corecaster",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_amgoat",
    "modules": [
      {
        "id": "uniequip_002_amgoat",
        "name": "“错过的声音”",
        "typeIcon": "ccr-x",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 130,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 10,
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
              "生命上限 +130，攻击力 +40",
              "无视目标10点法术抗性"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0.22,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 180,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 10,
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
              "生命上限 +180，攻击力 +65",
              "无视目标10点法术抗性",
              "炎息：携带时，所有友方【术师】职业干员的攻击力+22%"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_amgoat",
        "name": "宠物大赛第一名",
        "typeIcon": "ccr-y",
        "levels": {
          "1": {
            "flatAtk": 25,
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
              "生命上限 +180，攻击力 +25",
              "普通攻击命中精英或领袖敌人时获得1点技力"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 230,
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
              "生命上限 +230，攻击力 +50",
              "普通攻击命中精英或领袖敌人时获得1点技力",
              "乱火：部署后立即随机获得7~15点技力并随机提升6~15的攻击速度；部署后范围内存在精英或领袖敌人时，获得的技力和提升的攻击速度取最大值"
            ],
            "notes": [
              "模组天赋未完整模拟：部署后立即随机获得7~15点技力并随机提升6~15的攻击速度；部署后范围内存在精英或领袖敌人时，获得的技力和提升的攻击速度取最大值"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 535,
        "def": 109,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1359
      },
      "elite": {
        "atk": 608,
        "def": 118,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1614
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_amgoat_1",
          "name": "二重咏唱",
          "description": "攻击速度+38 第二次及以后使用时追加攻击力+38%的效果",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 42,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_amgoat_2",
          "name": "点燃",
          "description": "下次攻击造成相当于攻击力275%的法术伤害，命中目标周围的敌人受到一半的爆炸伤害且在6秒内法术抗性- 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 6,
          "infinite": false,
          "spCost": 7,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.375,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_amgoat_3",
          "name": "火山",
          "description": "攻击力+70%，攻击范围增大，攻击间隔大幅度缩短，攻击变为随机对攻击范围内至多4个敌人发射熔岩",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 80,
          "initSp": 33,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -1.1,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_amgoat_1",
          "name": "二重咏唱",
          "description": "攻击速度+45 第二次及以后使用时追加攻击力+45%的效果",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 39,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_amgoat_2",
          "name": "点燃",
          "description": "下次攻击造成相当于攻击力310%的法术伤害，命中目标周围的敌人受到一半的爆炸伤害且在6秒内法术抗性- 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 6,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.55,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_amgoat_3",
          "name": "火山",
          "description": "攻击力+85%，攻击范围增大，攻击间隔大幅度缩短，攻击变为随机对攻击范围内至多5个敌人发射熔岩",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 80,
          "initSp": 40,
          "atkPct": 0.85,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -1.1,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "183_skgoat",
    "profession": "SUPPORT",
    "subProfessionId": "slower",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 0,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_skgoat",
    "modules": [
      {
        "id": "uniequip_002_skgoat",
        "name": "待确认的申请表",
        "typeIcon": "dec-y",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 20,
            "res": 0,
            "maxHp": 90,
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
              "生命上限 +90，防御力 +20",
              "攻击造成法术伤害，并对敌人造成较长的停顿"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，并对敌人造成较长的停顿"
            ],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 38,
            "res": 0,
            "maxHp": 130,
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
              "生命上限 +130，防御力 +38",
              "攻击造成法术伤害，并对敌人造成较长的停顿",
              "地质勘探：进一步延长特性停顿的持续时间"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，并对敌人造成较长的停顿",
              "模组天赋未完整模拟：进一步延长特性停顿的持续时间"
            ],
            "damageType": "arts"
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 390,
        "def": 83,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.9,
        "maxHp": 946
      },
      "elite": {
        "atk": 456,
        "def": 96,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.9,
        "maxHp": 1135
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_atk_up[2]",
          "name": "攻击力强化·β型",
          "description": "攻击力+35%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 37,
          "initSp": 0,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_skgoat_2",
          "name": "流沙化",
          "description": "停止攻击；攻击范围内的敌方单位每1.7秒受到一次停顿效果",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 54,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_atk_up[2]",
          "name": "攻击力强化·β型",
          "description": "攻击力+50%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 37,
          "initSp": 5,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_skgoat_2",
          "name": "流沙化",
          "description": "停止攻击；攻击范围内的敌方单位每1.6秒受到一次停顿效果",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 48,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "188_helage",
    "profession": "WARRIOR",
    "subProfessionId": "musha",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_helage",
    "modules": [
      {
        "id": "uniequip_002_helage",
        "name": "藏锋",
        "typeIcon": "sbl-x",
        "levels": {
          "1": {
            "flatAtk": 55,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 230,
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
              "生命上限 +230，攻击力 +55",
              "生命值低于50%时，获得25%的庇护"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 90,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 350,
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
              "生命上限 +350，攻击力 +90",
              "生命值低于50%时，获得25%的庇护",
              "月盈星亏：在场时，自身获得最高+130攻击速度的坚忍（损失50%生命值时达到最大加成）"
            ],
            "notes": [
              "模组天赋未完整模拟：在场时，自身获得最高+130攻击速度的坚忍（损失50%生命值时达到最大加成）"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_helage",
        "name": "“热的雪”",
        "typeIcon": "sbl-y",
        "levels": {
          "1": {
            "flatAtk": 55,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 50,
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
              "攻击力 +55，防御力 +50",
              "被击倒时不撤退且回复30%生命（单次部署只触发1次）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 90,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 60,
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
              "攻击力 +90，防御力 +60",
              "被击倒时不撤退且回复30%生命（单次部署只触发1次）",
              "运筹帷幄：未阻挡敌人或生命值低于30%时每秒回复80生命"
            ],
            "notes": [
              "模组天赋未完整模拟：未阻挡敌人或生命值低于30%时每秒回复80生命"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 632,
        "def": 283,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2868
      },
      "elite": {
        "atk": 718,
        "def": 317,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 3502
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_helage_1",
          "name": "新月",
          "description": "下次攻击的攻击力提升至125%，并连续攻击两次",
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
          "id": "skchr_helage_2",
          "name": "弦月",
          "description": "攻击力+35%，攻击变为二连击，获得75%的物理闪避",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 11,
          "infinite": false,
          "spCost": 32,
          "initSp": 5,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_helage_3",
          "name": "满月",
          "description": "攻击力+55%，攻击范围+1格，最多可以同时攻击3个目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 13,
          "infinite": false,
          "spCost": 43,
          "initSp": 15,
          "atkPct": 0.55,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_helage_1",
          "name": "新月",
          "description": "下次攻击的攻击力提升至145%，并连续攻击两次",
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
          "id": "skchr_helage_2",
          "name": "弦月",
          "description": "攻击力+50%，攻击变为二连击，获得75%的物理闪避",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 12,
          "infinite": false,
          "spCost": 29,
          "initSp": 10,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_helage_3",
          "name": "满月",
          "description": "攻击力+70%，攻击范围+1格，最多可以同时攻击3个目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 14,
          "infinite": false,
          "spCost": 41,
          "initSp": 15,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "193_frostl",
    "profession": "WARRIOR",
    "subProfessionId": "lord",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_frostl",
    "modules": [
      {
        "id": "uniequip_002_frostl",
        "name": "不歇律动",
        "typeIcon": "lor-x",
        "levels": {
          "1": {
            "flatAtk": 34,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 22,
            "res": 0,
            "maxHp": 0,
            "extraArtsScale": 0.1,
            "extraArtsHits": 1,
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
              "攻击力 +34，防御力 +22",
              "攻击附带10%攻击力的法术伤害"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 35,
            "res": 0,
            "maxHp": 0,
            "extraArtsScale": 0.1,
            "extraArtsHits": 1,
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
              "攻击力 +50，防御力 +35",
              "攻击附带10%攻击力的法术伤害",
              "掩护打击：攻击范围扩大，攻击有25%概率造成1.5秒寒冷，但攻击间隔略微增大"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 523,
        "def": 263,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1749
      },
      "elite": {
        "atk": 623,
        "def": 307,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 2122
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_frostl_1",
          "name": "寒霜枪刃",
          "description": "下次攻击造成攻击力120%的物理伤害，令命中目标在2秒内移动速度-",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 2,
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
          "id": "skchr_frostl_2",
          "name": "凝冰枪刃",
          "description": "攻击速度+20；每次攻击使命中目标移动速度-，并有20%的几率使其束缚1.5秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 57,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 20,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_frostl_1",
          "name": "寒霜枪刃",
          "description": "下次攻击造成攻击力135%的物理伤害，令命中目标在2.5秒内移动速度-",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 2.5,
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
          "id": "skchr_frostl_2",
          "name": "凝冰枪刃",
          "description": "攻击速度+35；每次攻击使命中目标移动速度-，并有25%的几率使其束缚1.5秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 54,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 35,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "194_leto",
    "profession": "WARRIOR",
    "subProfessionId": "lord",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_leto",
    "modules": [
      {
        "id": "uniequip_002_leto",
        "name": "旧衣服",
        "typeIcon": "lor-y",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 24,
            "def": 25,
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
              "攻击力 +40，防御力 +25",
              "攻击范围内存在2名及以上敌人时攻击速度+12"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 59,
            "atkPct": 0,
            "attackSpeed": 56,
            "def": 50,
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
              "攻击力 +59，防御力 +50",
              "攻击范围内存在2名及以上敌人时攻击速度+12",
              "快点快点！：开启技能时，【乌萨斯学生自治团】干员攻击速度+32，持续至技能结束"
            ],
            "notes": [
              "模组天赋未完整模拟：开启技能时，【乌萨斯学生自治团】干员攻击速度+32，持续至技能结束"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 522,
        "def": 297,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1707
      },
      "elite": {
        "atk": 631,
        "def": 351,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 2098
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+27%，攻击速度+25",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 42,
          "initSp": 5,
          "atkPct": 0.27,
          "atkScale": 1,
          "attackSpeed": 25,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_leto_2",
          "name": "一呼百应",
          "description": "立刻使技能就绪的【乌萨斯学生自治团】干员同时开启技能，自身攻击力+50%，额外攻击一个目标，远程攻击不再降低攻击力",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 43,
          "initSp": 9,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+34%，攻击速度+35",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 39,
          "initSp": 10,
          "atkPct": 0.34,
          "atkScale": 1,
          "attackSpeed": 35,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_leto_2",
          "name": "一呼百应",
          "description": "立刻使技能就绪的【乌萨斯学生自治团】干员同时开启技能，自身攻击力+80%，额外攻击一个目标，远程攻击不再降低攻击力",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 35,
          "initSp": 12,
          "atkPct": 0.8,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "195_glassb",
    "profession": "SUPPORT",
    "subProfessionId": "slower",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_glassb",
    "modules": [
      {
        "id": "uniequip_002_glassb",
        "name": "读书笔记",
        "typeIcon": "dec-y",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 3,
            "def": 0,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击速度 +3",
              "攻击造成法术伤害，并对敌人造成较长的停顿"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，并对敌人造成较长的停顿"
            ],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 26,
            "def": 0,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击速度 +5",
              "攻击造成法术伤害，并对敌人造成较长的停顿",
              "探知者：防御力-35%，但攻击速度+21，技能期间攻速加成额外提升10"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，并对敌人造成较长的停顿",
              "模组天赋未完整模拟：防御力-35%，但攻击速度+21，技能期间攻速加成额外提升10"
            ],
            "damageType": "arts"
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 413,
        "def": 84,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.9,
        "maxHp": 991
      },
      "elite": {
        "atk": 490,
        "def": 99,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.9,
        "maxHp": 1199
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_glassb_1",
          "name": "专心致志",
          "description": "攻击间隔较大幅度缩短",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 23,
          "infinite": false,
          "spCost": 47,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.9,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_glassb_2",
          "name": "文学风暴",
          "description": "攻击力+25%，攻击范围扩大，额外攻击两个目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 22,
          "infinite": false,
          "spCost": 50,
          "initSp": 10,
          "atkPct": 0.25,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_glassb_1",
          "name": "专心致志",
          "description": "攻击间隔大幅度缩短",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 26,
          "infinite": false,
          "spCost": 44,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -1,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_glassb_2",
          "name": "文学风暴",
          "description": "攻击力+30%，攻击范围扩大，额外攻击两个目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 50,
          "initSp": 20,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "199_yak",
    "profession": "TANK",
    "subProfessionId": "protector",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_yak",
    "modules": [
      {
        "id": "uniequip_002_yak",
        "name": "父亲的袍子",
        "typeIcon": "pro-y",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 30,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，防御力 +30",
              "能够阻挡四个敌人"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 50,
            "res": 0,
            "maxHp": 380,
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
              "生命上限 +380，防御力 +50",
              "能够阻挡四个敌人",
              "雪原卫士：法术抗性+20"
            ],
            "notes": [
              "模组天赋未完整模拟：法术抗性+20"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 313,
        "def": 478,
        "res": 5,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2216
      },
      "elite": {
        "atk": 358,
        "def": 618,
        "res": 5,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2954
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_yak_1",
          "name": "体能强化",
          "description": "生命上限+30%，每秒恢复点生命",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 42,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_yak_2",
          "name": "抗寒体质",
          "description": "生命上限+30%，防御力+10%，法术抗性+60%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 47,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_yak_1",
          "name": "体能强化",
          "description": "生命上限+40%，每秒恢复点生命",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 39,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_yak_2",
          "name": "抗寒体质",
          "description": "生命上限+40%，防御力+15%，法术抗性+70%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 44,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "2015_dusk",
    "profession": "CASTER",
    "subProfessionId": "splashcaster",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_dusk",
    "modules": [
      {
        "id": "uniequip_002_dusk",
        "name": "无题长卷",
        "typeIcon": "spc-x",
        "levels": {
          "1": {
            "flatAtk": 55,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +55",
              "攻击范围扩大"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 80,
            "atkPct": 0.02,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 190,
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
              "生命上限 +190，攻击力 +80",
              "攻击范围扩大",
              "化境：夕与\"小自在\"击杀一名敌人时，夕获得2%攻击力，最多可叠加21层"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_dusk",
        "name": "“终夜无寐”",
        "typeIcon": "spc-y",
        "levels": {
          "1": {
            "flatAtk": 51,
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
              "攻击力 +51，攻击速度 +5",
              "部署费用减少"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 82,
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
              "攻击力 +82，攻击速度 +7",
              "部署费用减少",
              "点睛：部署后首次攻击敌人时，在目标位置和周围4格（可部署地面）召唤2个“小自在”（持续25秒）；所有小自在属性更强且每1.5秒为夕回复1点技力"
            ],
            "notes": [
              "模组天赋未完整模拟：部署后首次攻击敌人时，在目标位置和周围4格（可部署地面）召唤2个“小自在”（持续25秒）；所有小自在属性更强且每1.5秒为夕回复1点技力"
            ]
          }
        }
      },
      {
        "id": "uniequip_004_dusk",
        "name": "夕特限证章",
        "typeIcon": "isw-a",
        "levels": {
          "1": {
            "flatAtk": 48,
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
              "攻击力 +48，攻击速度 +5",
              "在集成战略中，额外攻击一个目标"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 74,
            "atkPct": 0,
            "attackSpeed": 10,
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
              "攻击力 +74，攻击速度 +10",
              "在集成战略中，额外攻击一个目标",
              "点睛：部署后首次攻击敌人时，在目标位置（可部署地面）召唤“小自在”（持续25秒）；在集成战略中，“小自在”生成时获得1层护盾，攻击时附带夕100%攻击力的法术伤害；携带夕时，所有干员首次攻击时在目标所在位置召唤一个“小自在”"
            ],
            "notes": [
              "模组天赋未完整模拟：部署后首次攻击敌人时，在目标位置（可部署地面）召唤“小自在”（持续25秒）；在集成战略中，“小自在”生成时获得1层护盾，攻击时附带夕100%攻击力的法术伤害；携带夕时，所有干员首次攻击时在目标所在位置召唤一个“小自在”"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 771,
        "def": 106,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 2.9,
        "maxHp": 1404
      },
      "elite": {
        "atk": 868,
        "def": 120,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 2.9,
        "maxHp": 1667
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_dusk_1",
          "name": "工笔入化",
          "description": "下一次攻击溅射范围扩大，造成相当于攻击力180%的法术伤害 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 7,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.8,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_dusk_2",
          "name": "泼墨淋漓",
          "description": "攻击范围扩大，攻击力+29%，攻击速度+29，攻击范围内的所有敌人且对生命值低于一半的敌人造成的法术伤害提升至120%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 17,
          "infinite": false,
          "spCost": 47,
          "initSp": 15,
          "atkPct": 0.29,
          "atkScale": 1,
          "attackSpeed": 29,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_dusk_3",
          "name": "写意胜形",
          "description": "攻击间隔增大，优先攻击未阻挡的敌人，攻击范围与溅射范围扩大，攻击力+70%，每次攻击时在目标位置（可部署地面）召唤/刷新一个\"小自在\"（持续25秒）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 60,
          "infinite": false,
          "spCost": 107,
          "initSp": 50,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.4,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_dusk_1",
          "name": "工笔入化",
          "description": "下一次攻击溅射范围扩大，造成相当于攻击力210%的法术伤害 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_dusk_2",
          "name": "泼墨淋漓",
          "description": "攻击范围扩大，攻击力+40%，攻击速度+40，攻击范围内的所有敌人且对生命值低于一半的敌人造成的法术伤害提升至125%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 44,
          "initSp": 15,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 40,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_dusk_3",
          "name": "写意胜形",
          "description": "攻击间隔增大，优先攻击未阻挡的敌人，攻击范围与溅射范围扩大，攻击力+100%，每次攻击时在目标位置（可部署地面）召唤/刷新一个\"小自在\"（持续25秒）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 60,
          "infinite": false,
          "spCost": 104,
          "initSp": 55,
          "atkPct": 1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.4,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "202_demkni",
    "profession": "TANK",
    "subProfessionId": "guardian",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_demkni",
    "modules": [
      {
        "id": "uniequip_002_demkni",
        "name": "闲置的拳击手套",
        "typeIcon": "gua-x",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +50",
              "治疗生命值低于50%的友方单位时治疗量提升15%"
            ],
            "notes": [
              "模组特性未完整模拟：治疗生命值低于50%的友方单位时治疗量提升15%"
            ]
          },
          "3": {
            "flatAtk": 70,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 350,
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
              "生命上限 +350，攻击力 +70",
              "治疗生命值低于50%的友方单位时治疗量提升15%",
              "精神回复：每次回复友方单位生命值时额外回复该单位2点技力，【莱茵生命】干员单位回复3点技力"
            ],
            "notes": [
              "模组特性未完整模拟：治疗生命值低于50%的友方单位时治疗量提升15%",
              "模组天赋未完整模拟：每次回复友方单位生命值时额外回复该单位2点技力，【莱茵生命】干员单位回复3点技力"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_demkni",
        "name": "科技新星",
        "typeIcon": "gua-y",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 35,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击力 +35，防御力 +35",
              "受到的伤害减少15%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 50,
            "atkPct": 0.07,
            "attackSpeed": 0,
            "def": 50,
            "res": 0,
            "maxHp": 270,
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
              "生命上限 +270，攻击力 +50，防御力 +50",
              "受到的伤害减少15%",
              "莱茵充能护服：每在场上停留18秒，攻击力+7%，防御力+6%，最多叠加5层"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 388,
        "def": 487,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2268
      },
      "elite": {
        "atk": 452,
        "def": 559,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2853
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_demkni_1",
          "name": "急救",
          "description": "下一次攻击会为周围血量不足一半的一名友方单位恢复相当于攻击力130%的生命 可充能1次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_demkni_2",
          "name": "药物配置",
          "description": "治疗附近一定范围内的所有友军相当于塞雷娅攻击力95%的生命",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 9,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_demkni_3",
          "name": "钙质化",
          "description": "附近所有友军每秒回复相当于塞雷娅攻击力15%的生命 附近所有敌军受到的法术伤害+30%，移动速度-",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 80,
          "initSp": 50,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_demkni_1",
          "name": "急救",
          "description": "下一次攻击会为周围血量不足一半的一名友方单位恢复相当于攻击力150%的生命 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_demkni_2",
          "name": "药物配置",
          "description": "治疗附近一定范围内的所有友军相当于塞雷娅攻击力110%的生命",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_demkni_3",
          "name": "钙质化",
          "description": "附近所有友军每秒回复相当于塞雷娅攻击力20%的生命 附近所有敌军受到的法术伤害+40%，移动速度-",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 22,
          "infinite": false,
          "spCost": 80,
          "initSp": 55,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "2025_shu",
    "profession": "TANK",
    "subProfessionId": "guardian",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_shu",
    "modules": [
      {
        "id": "uniequip_002_shu",
        "name": "“钦天司时”",
        "typeIcon": "gua-x",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 30,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击力 +30，防御力 +30",
              "治疗生命值低于50%的友方单位时治疗量提升15%"
            ],
            "notes": [
              "模组特性未完整模拟：治疗生命值低于50%的友方单位时治疗量提升15%"
            ]
          },
          "3": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 50,
            "res": 0,
            "maxHp": 270,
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
              "生命上限 +270，攻击力 +50，防御力 +50",
              "治疗生命值低于50%的友方单位时治疗量提升15%",
              "百谷长青：治疗干员时对其与周围四格地块进行播种施加如下效果：每秒恢复80生命、获得15%庇护，部署时立即给所处地块播种该效果"
            ],
            "notes": [
              "模组特性未完整模拟：治疗生命值低于50%的友方单位时治疗量提升15%",
              "模组天赋未完整模拟：治疗干员时对其与周围四格地块进行播种施加如下效果：每秒恢复80生命、获得15%庇护，部署时立即给所处地块播种该效果"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_shu",
        "name": "好时节",
        "typeIcon": "gua-y",
        "levels": {
          "1": {
            "flatAtk": 25,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 40,
            "res": 0,
            "maxHp": 190,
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
              "生命上限 +190，攻击力 +25，防御力 +40",
              "受到的伤害减少15%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 40,
            "atkPct": 0.21000000000000002,
            "attackSpeed": 16,
            "def": 55,
            "res": 0,
            "maxHp": 300,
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
              "生命上限 +300，攻击力 +40，防御力 +55",
              "受到的伤害减少15%",
              "天有四时：场上有三名不同职业干员时所有干员生命上限+16%、三名相同职业干员时所有干员攻击速度+16，编队中有四名【岁】干员时所有干员攻击力+16%且4秒获得1点技力；上述三个条件达成两种或以上时，则额外使所有干员攻击力+5%"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 392,
        "def": 493,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2313
      },
      "elite": {
        "atk": 450,
        "def": 565,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2910
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_shu_1",
          "name": "化被草木",
          "description": "下一次攻击会为周围血量不足一半的一名友方单位恢复相当于攻击力130%的生命 可充能1次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_shu_2",
          "name": "嘉禾盈仓",
          "description": "停止攻击专注治疗范围内至多两名我方单位，攻击力+60%，阻挡数+1，第一天赋效果提升至1.3倍 治疗拥有特殊间隔",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 35,
          "initSp": 15,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 1.3,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_shu_3",
          "name": "离离枯荣",
          "description": "治疗范围扩大，攻击同时可治疗我方干员，攻击力+22%，有地面敌人处于播种地块时技能范围内的我方单位攻击力+15%、攻击速度+15，敌人经过播种地块时获得如下效果：当远离该地块超过4格时被传送回该地块",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 55,
          "initSp": 25,
          "atkPct": 0.22,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_shu_1",
          "name": "化被草木",
          "description": "下一次攻击会为周围血量不足一半的一名友方单位恢复相当于攻击力150%的生命 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_shu_2",
          "name": "嘉禾盈仓",
          "description": "停止攻击专注治疗范围内至多两名我方单位，攻击力+90%，阻挡数+1，第一天赋效果提升至1.4倍 治疗拥有特殊间隔",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 30,
          "initSp": 20,
          "atkPct": 0.9,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 1.3,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_shu_3",
          "name": "离离枯荣",
          "description": "治疗范围扩大，攻击同时可治疗我方干员，攻击力+34%，有地面敌人处于播种地块时技能范围内的我方单位攻击力+20%、攻击速度+20，敌人经过播种地块时获得如下效果：当远离该地块超过3格时被传送回该地块",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 50,
          "initSp": 30,
          "atkPct": 0.34,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "2026_yu",
    "profession": "TANK",
    "subProfessionId": "primprotector",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_yu",
    "modules": [
      {
        "id": "uniequip_002_yu",
        "name": "人间百味",
        "typeIcon": "prp-x",
        "levels": {
          "1": {
            "flatAtk": 55,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +55",
              "阻挡敌人时，自身造成的元素损伤提升15%"
            ],
            "notes": [
              "模组特性未完整模拟：阻挡敌人时，自身造成的元素损伤提升15%"
            ]
          },
          "3": {
            "flatAtk": 85,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 400,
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
              "生命上限 +400，攻击力 +85",
              "阻挡敌人时，自身造成的元素损伤提升15%",
              "闲云隐市：场上干员数量不低于2时，自身每秒回复相当于生命上限1.5%的生命与元素损伤；不低于4时，自身对处于灼燃损伤爆发期间的目标造成的法术伤害提升14%"
            ],
            "notes": [
              "模组特性未完整模拟：阻挡敌人时，自身造成的元素损伤提升15%",
              "模组天赋未完整模拟：场上干员数量不低于2时，自身每秒回复相当于生命上限1.5%的生命与元素损伤；不低于4时，自身对处于灼燃损伤爆发期间的目标造成的法术伤害提升14%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 548,
        "def": 444,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 2433
      },
      "elite": {
        "atk": 639,
        "def": 532,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 3030
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_yu_1",
          "name": "今日做东",
          "description": "被动效果：自身更容易受到敌人攻击 生命上限+25%，防御力+25%，每次受到攻击对目标造成相当于余攻击力30%的灼燃损伤",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 22,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_yu_2",
          "name": "厚礼上宾",
          "description": "立即对周围所有敌人造成相当于攻击力100%的法术伤害并将其中的地面可达目标传送至自身位置，阻挡数+2，生命上限+100%，攻击力+170%，普通攻击造成法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 32,
          "initSp": 12,
          "atkPct": 1.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_yu_3",
          "name": "灶里乾坤",
          "description": "生命上限+50%，攻击力+50%，防御力+50%，将第二天赋效果赋予全场所有干员；生成一面跨越整个战场的火墙，其他友方穿过火墙造成法术伤害时附带相当于余攻击力6%的灼燃损伤，敌方子弹穿过火墙时有10%几率被清除",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 41,
          "infinite": false,
          "spCost": 55,
          "initSp": 24,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_yu_1",
          "name": "今日做东",
          "description": "被动效果：自身更容易受到敌人攻击 生命上限+40%，防御力+40%，每次受到攻击对目标造成相当于余攻击力40%的灼燃损伤",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 19,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_yu_2",
          "name": "厚礼上宾",
          "description": "立即对周围所有敌人造成相当于攻击力100%的法术伤害并将其中的地面可达目标传送至自身位置，阻挡数+2，生命上限+130%，攻击力+200%，普通攻击造成法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 29,
          "initSp": 14,
          "atkPct": 2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_yu_3",
          "name": "灶里乾坤",
          "description": "生命上限+80%，攻击力+80%，防御力+80%，将第二天赋效果赋予全场所有干员；生成一面跨越整个战场的火墙，其他友方穿过火墙造成法术伤害时附带相当于余攻击力7%的灼燃损伤，敌方子弹穿过火墙时有15%几率被清除",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 42,
          "infinite": false,
          "spCost": 55,
          "initSp": 33,
          "atkPct": 0.8,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "206_gnosis",
    "profession": "SUPPORT",
    "subProfessionId": "underminer",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_gnosis",
    "modules": [
      {
        "id": "uniequip_002_gnosis",
        "name": "“誓言”",
        "typeIcon": "umd-x",
        "levels": {
          "1": {
            "flatAtk": 15,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 15,
            "res": 0,
            "maxHp": 105,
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
              "生命上限 +105，攻击力 +15，防御力 +15",
              "并对目标造成10％虚弱效果，持续2秒"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 25,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 30,
            "res": 0,
            "maxHp": 145,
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
              "生命上限 +145，攻击力 +25，防御力 +30",
              "并对目标造成10％虚弱效果，持续2秒",
              "坚冰：攻击造成1秒寒冷；范围内寒冷的敌人受到30%的脆弱，范围内冻结的敌人脆弱效果提升至2倍"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击造成1秒寒冷；范围内寒冷的敌人受到30%的脆弱，范围内冻结的敌人脆弱效果提升至2倍"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_gnosis",
        "name": "一号项目模型",
        "typeIcon": "umd-y",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 90,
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
              "生命上限 +90，攻击力 +35",
              "攻击范围内存在精英或领袖敌人时技力自然恢复速度+0.25/秒"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 55,
            "atkPct": 0.15,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +55",
              "攻击范围内存在精英或领袖敌人时技力自然恢复速度+0.25/秒",
              "殊途同归：灵知在场且部署后经过10秒时，使所有【谢拉格】干员获得抵抗，且攻击力+15%"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_004_gnosis",
        "name": "灵知特限证章",
        "typeIcon": "isw-a",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击力 +35",
              "在集成战略中，自身在场时，处于寒冷、冻结的敌人每0.5秒受到灵知攻击力50%的法术伤害"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 60,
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
              "生命上限 +100，攻击力 +60",
              "在集成战略中，自身在场时，处于寒冷、冻结的敌人每0.5秒受到灵知攻击力50%的法术伤害",
              "坚冰：攻击造成1秒寒冷；在集成战略中，在场时全场寒冷的敌人受到30%的脆弱，冻结的敌人脆弱效果提升至2倍，寒冷或冻结状态下的敌人每秒受到的脆弱提升5%，最高提升至80%；其他【谢拉格】干员每次开启技能后，对攻击范围内的敌人造成4秒的寒冷"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击造成1秒寒冷；在集成战略中，在场时全场寒冷的敌人受到30%的脆弱，冻结的敌人脆弱效果提升至2倍，寒冷或冻结状态下的敌人每秒受到的脆弱提升5%，最高提升至80%；其他【谢拉格】干员每次开启技能后，对攻击范围内的敌人造成4秒的寒冷"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 377,
        "def": 116,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1587
      },
      "elite": {
        "atk": 429,
        "def": 127,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1884
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_gnosis_1",
          "name": "高速思考",
          "description": "下次攻击连续攻击两次，每次造成相当于攻击力135%的法术伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.35,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_gnosis_2",
          "name": "零度爆发",
          "description": "对范围内所有敌人造成2.5秒寒冷和相当于攻击力130%的法术伤害；蓄力：额外造成一层寒冷",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.3,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_gnosis_3",
          "name": "失温症",
          "description": "攻击速度+120，同时攻击2个敌人；范围内所有敌人的冻结延长至技能结束，且技能结束时对所有冻结的敌人造成300%的法术伤害并结束冻结；优先攻击未冻结的单位",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 9,
          "infinite": false,
          "spCost": 47,
          "initSp": 25,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 120,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_gnosis_1",
          "name": "高速思考",
          "description": "下次攻击连续攻击两次，每次造成相当于攻击力150%的法术伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.5,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_gnosis_2",
          "name": "零度爆发",
          "description": "对范围内所有敌人造成3秒寒冷和相当于攻击力160%的法术伤害；蓄力：额外造成一层寒冷",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 7,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.6,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_gnosis_3",
          "name": "失温症",
          "description": "攻击速度+122，同时攻击2个敌人；范围内所有敌人的冻结延长至技能结束，且技能结束时对所有冻结的敌人造成400%的法术伤害并结束冻结；优先攻击未冻结的单位",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 10,
          "infinite": false,
          "spCost": 44,
          "initSp": 25,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 122,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "218_cuttle",
    "profession": "SNIPER",
    "subProfessionId": "longrange",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_cuttle",
    "modules": [
      {
        "id": "uniequip_002_cuttle",
        "name": "枪支调试工具组",
        "typeIcon": "dea-x",
        "levels": {
          "1": {
            "flatAtk": 65,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 70,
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
              "生命上限 +70，攻击力 +65",
              "攻击越远的敌人造成的伤害越高（最高提升15%）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 91,
            "atkPct": 0,
            "attackSpeed": 20,
            "def": 0,
            "res": 0,
            "maxHp": 121,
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
              "生命上限 +121，攻击力 +91",
              "攻击越远的敌人造成的伤害越高（最高提升15%）",
              "深海直觉：编入队伍时，所有【深海猎人】干员攻击速度+20"
            ],
            "notes": [
              "模组天赋未完整模拟：编入队伍时，所有【深海猎人】干员攻击速度+20"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 846,
        "def": 101,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.7,
        "maxHp": 1163
      },
      "elite": {
        "atk": 1009,
        "def": 120,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.7,
        "maxHp": 1403
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_atk_up[3]",
          "name": "攻击力强化·γ型",
          "description": "攻击力+45%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 37,
          "initSp": 5,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cuttle_2",
          "name": "阻滞射击战术",
          "description": "攻击力+160%，但普通攻击不再以生命值低于50%的敌人为目标，被击中的目标在3秒内移动速度-",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 37,
          "initSp": 11,
          "atkPct": 1.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_atk_up[3]",
          "name": "攻击力强化·γ型",
          "description": "攻击力+60%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 35,
          "initSp": 10,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cuttle_2",
          "name": "阻滞射击战术",
          "description": "攻击力+190%，但普通攻击不再以生命值低于50%的敌人为目标，被击中的目标在4秒内移动速度-",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 34,
          "initSp": 12,
          "atkPct": 1.9,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "219_meteo",
    "profession": "SNIPER",
    "subProfessionId": "aoesniper",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_meteo",
    "modules": [
      {
        "id": "uniequip_002_meteo",
        "name": "无名的身份牌",
        "typeIcon": "art-y",
        "levels": {
          "1": {
            "flatAtk": 37,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 100,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 100,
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
              "生命上限 +100，攻击力 +37",
              "攻击时无视敌人100点的防御力"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0.6,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 180,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 100,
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
              "生命上限 +180，攻击力 +65",
              "攻击时无视敌人100点的防御力",
              "爆破附着改装：普通攻击和技能释放时，50%几率当次攻击的攻击力+60%"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 645,
        "def": 93,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.8,
        "maxHp": 1152
      },
      "elite": {
        "atk": 792,
        "def": 109,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.8,
        "maxHp": 1391
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_meteo_1",
          "name": "霰射弹头",
          "description": "下次攻击的爆炸范围扩大，造成相当于攻击力150%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.5,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_meteo_2",
          "name": "高爆弹头",
          "description": "立即发射一枚火焰弹，对目标范围内所有敌人造成相当于攻击力210%的物理伤害，所有命中目标在10秒内防御力-",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 10,
          "infinite": false,
          "spCost": 24,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ],
      "elite": [
        {
          "id": "skchr_meteo_1",
          "name": "霰射弹头",
          "description": "下次攻击的爆炸范围扩大，造成相当于攻击力170%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.7,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_meteo_2",
          "name": "高爆弹头",
          "description": "立即发射一枚火焰弹，对目标范围内所有敌人造成相当于攻击力240%的物理伤害，所有命中目标在10秒内防御力-",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 10,
          "infinite": false,
          "spCost": 23,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.4,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ]
    }
  },
  {
    "operatorId": "249_mlyss",
    "profession": "PIONEER",
    "subProfessionId": "tactician",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_mlyss",
    "modules": [
      {
        "id": "uniequip_002_mlyss",
        "name": "梳妆流形",
        "typeIcon": "tac-x",
        "levels": {
          "1": {
            "flatAtk": 15,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 20,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击力 +15，防御力 +20",
              "可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%"
            ],
            "notes": [
              "模组特性未完整模拟：可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%"
            ]
          },
          "3": {
            "flatAtk": 25,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 30,
            "res": 0,
            "maxHp": 190,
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
              "生命上限 +190，攻击力 +25，防御力 +30",
              "可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%",
              "净水即生命：可召唤流形来复制待部署干员的全部属性（生命上限、攻击、防御、法抗、阻挡数、攻击间隔、攻击范围、伤害类型、根据近/远程位获得特殊特性）协助作战，首次部署后立即获得5点技力，其被击败后会在25秒后自动刷新",
              "技能开启时复制目标100%的生命值、攻击力、防御力、法抗，以及阻挡数、攻击间隔、攻击范围、初始伤害类型（不攻击、治疗类型则不继承）"
            ],
            "notes": [
              "模组特性未完整模拟：可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%",
              "模组天赋未完整模拟：可召唤流形来复制待部署干员的全部属性（生命上限、攻击、防御、法抗、阻挡数、攻击间隔、攻击范围、伤害类型、根据近/远程位获得特殊特性）协助作战，首次部署后立即获得5点技力，其被击败后会在25秒后自动刷新",
              "模组天赋未完整模拟：技能开启时复制目标100%的生命值、攻击力、防御力、法抗，以及阻挡数、攻击间隔、攻击范围、初始伤害类型（不攻击、治疗类型则不继承）"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_mlyss",
        "name": "落叶四季",
        "typeIcon": "tac-y",
        "levels": {
          "1": {
            "flatAtk": 21,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 17,
            "res": 0,
            "maxHp": 142,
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
              "生命上限 +142，攻击力 +21，防御力 +17",
              "可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%"
            ],
            "notes": [
              "模组特性未完整模拟：可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%"
            ]
          },
          "3": {
            "flatAtk": 28,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 28,
            "res": 0,
            "maxHp": 170,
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
              "生命上限 +170，攻击力 +28，防御力 +28",
              "可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%",
              "开源节流：携带时【莱茵生命】干员部署费用-2，首名【莱茵生命】干员部署费用额外-1。使用流形复制【莱茵生命】干员时，缪尔赛思立刻获得10技力；且部署当前复制的【莱茵生命】干员时使其立刻获得10技力"
            ],
            "notes": [
              "模组特性未完整模拟：可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%",
              "模组天赋未完整模拟：携带时【莱茵生命】干员部署费用-2，首名【莱茵生命】干员部署费用额外-1。使用流形复制【莱茵生命】干员时，缪尔赛思立刻获得10技力；且部署当前复制的【莱茵生命】干员时使其立刻获得10技力"
            ]
          }
        }
      },
      {
        "id": "uniequip_004_mlyss",
        "name": "“缪尔赛思和朋友们”",
        "typeIcon": "tac-d",
        "levels": {
          "1": {
            "flatAtk": 56,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 50,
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
              "生命上限 +50，攻击力 +56",
              "自身与援军造成伤害时附带相当于12%伤害的侵蚀损伤"
            ],
            "notes": [
              "模组特性未完整模拟：自身与援军造成伤害时附带相当于12%伤害的侵蚀损伤"
            ]
          },
          "3": {
            "flatAtk": 90,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 70,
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
              "生命上限 +70，攻击力 +90",
              "自身与援军造成伤害时附带相当于12%伤害的侵蚀损伤",
              "净水即生命：可召唤流形来复制待部署干员的全部属性（生命上限、攻击、防御、法抗、阻挡数、攻击间隔、攻击范围、伤害类型、根据近/远程位获得特殊特性）协助作战，其被击败后会在25秒后自动刷新；缪尔赛思或流形攻击范围内有敌人侵蚀损伤爆发后，对其造成相当于缪尔赛思攻击力400%元素伤害且流形获得80点技力",
              "技能开启时复制目标100%的生命值、攻击力、防御力、法抗，以及阻挡数、攻击间隔、攻击范围、初始伤害类型（不攻击、治疗类型则不继承）"
            ],
            "notes": [
              "模组特性未完整模拟：自身与援军造成伤害时附带相当于12%伤害的侵蚀损伤",
              "模组天赋未完整模拟：可召唤流形来复制待部署干员的全部属性（生命上限、攻击、防御、法抗、阻挡数、攻击间隔、攻击范围、伤害类型、根据近/远程位获得特殊特性）协助作战，其被击败后会在25秒后自动刷新；缪尔赛思或流形攻击范围内有敌人侵蚀损伤爆发后，对其造成相当于缪尔赛思攻击力400%元素伤害且流形获得80点技力",
              "模组天赋未完整模拟：技能开启时复制目标100%的生命值、攻击力、防御力、法抗，以及阻挡数、攻击间隔、攻击范围、初始伤害类型（不攻击、治疗类型则不继承）"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 407,
        "def": 98,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1486
      },
      "elite": {
        "atk": 467,
        "def": 111,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1703
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_mlyss_1",
          "name": "渐进性润化",
          "description": "期间逐渐回复11点费用，自身与流形攻击力+22%，攻击速度+22",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 35,
          "initSp": 4,
          "atkPct": 0.22,
          "atkScale": 1,
          "attackSpeed": 22,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_mlyss_2",
          "name": "生态耦合",
          "description": "立即获得13点费用，自身与流形攻击力+22%，若流形为近战复制体时，每秒回复2%的生命值，获得15%的庇护，若为远程复制体时，攻击变为二连击，随机攻击范围内的目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 42,
          "initSp": 10,
          "atkPct": 0.22,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_mlyss_3",
          "name": "浅层非熵适应",
          "description": "立即获得13点费用，自身与流形攻击力+22%，若流形为近战复制体时每2秒对周围八格敌人向自己中心小力度地拖拽并使所有阻挡的单位持续晕眩，若为远程复制体时刷新所有流形且攻击附带持续1.5秒的束缚",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 42,
          "initSp": 10,
          "atkPct": 0.22,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_mlyss_1",
          "name": "渐进性润化",
          "description": "期间逐渐回复12点费用，自身与流形攻击力+35%，攻击速度+35",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 32,
          "initSp": 8,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 35,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_mlyss_2",
          "name": "生态耦合",
          "description": "立即获得14点费用，自身与流形攻击力+35%，若流形为近战复制体时，每秒回复3%的生命值，获得20%的庇护，若为远程复制体时，攻击变为二连击，随机攻击范围内的目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 39,
          "initSp": 15,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_mlyss_3",
          "name": "浅层非熵适应",
          "description": "立即获得14点费用，自身与流形攻击力+35%，若流形为近战复制体时每2秒对周围八格敌人向自己中心小力度地拖拽并使所有阻挡的单位持续晕眩，若为远程复制体时刷新所有流形且攻击附带持续1.5秒的束缚",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 39,
          "initSp": 15,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "258_podego",
    "profession": "SUPPORT",
    "subProfessionId": "slower",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_podego",
    "modules": [
      {
        "id": "uniequip_002_podego",
        "name": "“不谢的苗圃”",
        "typeIcon": "dec-x",
        "levels": {
          "1": {
            "flatAtk": 25,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 70,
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
              "生命上限 +70，攻击力 +25",
              "攻击范围内存在敌人时技力自然恢复速度+0.2/秒"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 40,
            "atkPct": 0.09,
            "attackSpeed": 5,
            "def": 0,
            "res": 0,
            "maxHp": 110,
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
              "生命上限 +110，攻击力 +40",
              "攻击范围内存在敌人时技力自然恢复速度+0.2/秒",
              "园丁：在场时，所有【辅助】干员攻击力+9%，攻击速度+5"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 408,
        "def": 80,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.9,
        "maxHp": 930
      },
      "elite": {
        "atk": 474,
        "def": 93,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.9,
        "maxHp": 1112
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_podego_1",
          "name": "花香疗法",
          "description": "攻击力+20%，普通攻击改为治疗友方单位",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 21,
          "infinite": false,
          "spCost": 32,
          "initSp": 3,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_podego_2",
          "name": "孢子扩散",
          "description": "立即投掷一个小瓶，碎裂后在周围产生一个持续5秒的孢子群 孢子群范围内所有敌人被停顿且失去特殊能力，每秒受到相当于攻击力50%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 32,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 0.5,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_podego_1",
          "name": "花香疗法",
          "description": "攻击力+30%，普通攻击改为治疗友方单位",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 22,
          "infinite": false,
          "spCost": 29,
          "initSp": 6,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_podego_2",
          "name": "孢子扩散",
          "description": "立即投掷一个小瓶，碎裂后在周围产生一个持续5秒的孢子群 孢子群范围内所有敌人被停顿且失去特殊能力，每秒受到相当于攻击力60%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 29,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 0.6,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "263_skadi",
    "profession": "WARRIOR",
    "subProfessionId": "fearless",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_skadi",
    "modules": [
      {
        "id": "uniequip_002_skadi",
        "name": "潮湿的剑袋",
        "typeIcon": "dre-y",
        "levels": {
          "1": {
            "flatAtk": 55,
            "atkPct": 0,
            "attackSpeed": 30,
            "def": 0,
            "res": 0,
            "maxHp": 300,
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
              "生命上限 +300，攻击力 +55",
              "被击倒时不撤退且回复所有生命但生命上限-60%，攻击速度+30（单次部署只触发1次）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 85,
            "atkPct": 0.22,
            "attackSpeed": 30,
            "def": 0,
            "res": 0,
            "maxHp": 450,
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
              "生命上限 +450，攻击力 +85",
              "被击倒时不撤退且回复所有生命但生命上限-60%，攻击速度+30（单次部署只触发1次）",
              "深海掠食者：编入队伍时，所有【深海猎人】干员的攻击力+22%，生命值+20%"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_skadi",
        "name": "往日残梦",
        "typeIcon": "dre-x",
        "levels": {
          "1": {
            "flatAtk": 70,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +70",
              "攻击被阻挡的敌人时攻击力提升至115%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 105,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 320,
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
              "生命上限 +320，攻击力 +105",
              "攻击被阻挡的敌人时攻击力提升至115%",
              "迅捷出击：自身再部署时间-30秒"
            ],
            "notes": [
              "模组天赋未完整模拟：自身再部署时间-30秒"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 842,
        "def": 220,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 2938
      },
      "elite": {
        "atk": 957,
        "def": 249,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 3553
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+27%，攻击速度+25",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 42,
          "initSp": 5,
          "atkPct": 0.27,
          "atkScale": 1,
          "attackSpeed": 25,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_skadi_2",
          "name": "跃浪击",
          "description": "部署后20秒内攻击力+100%",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_skadi_3",
          "name": "涌潮悲歌",
          "description": "攻击力、防御力和生命上限各+85%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 38,
          "infinite": false,
          "spCost": 90,
          "initSp": 55,
          "atkPct": 0.85,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+34%，攻击速度+35",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 39,
          "initSp": 10,
          "atkPct": 0.34,
          "atkScale": 1,
          "attackSpeed": 35,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_skadi_2",
          "name": "跃浪击",
          "description": "部署后25秒内攻击力+120%",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 1.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_skadi_3",
          "name": "涌潮悲歌",
          "description": "攻击力、防御力和生命上限各+100%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 41,
          "infinite": false,
          "spCost": 90,
          "initSp": 60,
          "atkPct": 1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "264_f12yin",
    "profession": "WARRIOR",
    "subProfessionId": "fighter",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_f12yin",
    "modules": [
      {
        "id": "uniequip_002_f12yin",
        "name": "“自由的代价”",
        "typeIcon": "fgt-y",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 10,
            "def": 15,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击力 +35，防御力 +15",
              "能够阻挡一个敌人，生命值高于50%时攻击速度+10"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 10,
            "def": 20,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +60，防御力 +20",
              "能够阻挡一个敌人，生命值高于50%时攻击速度+10",
              "巨力重拳：攻击时有25%的几率攻击力提升至170%，并在3秒内使目标攻击力降低15%（不可叠加）"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击时有25%的几率攻击力提升至170%，并在3秒内使目标攻击力降低15%（不可叠加）"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_f12yin",
        "name": "“夜深人静”",
        "typeIcon": "fgt-x",
        "levels": {
          "1": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +45",
              "能够阻挡一个敌人，拥有15%的物理闪避"
            ],
            "notes": [
              "模组特性未完整模拟：能够阻挡一个敌人，拥有15%的物理闪避"
            ]
          },
          "3": {
            "flatAtk": 75,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 250,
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
              "生命上限 +250，攻击力 +75",
              "能够阻挡一个敌人，拥有15%的物理闪避",
              "强壮肉体：防御力+20%，获得25%的物理闪避；触发闪避时下次攻击使目标战栗3秒"
            ],
            "notes": [
              "模组特性未完整模拟：能够阻挡一个敌人，拥有15%的物理闪避",
              "模组天赋未完整模拟：防御力+20%，获得25%的物理闪避；触发闪避时下次攻击使目标战栗3秒"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 475,
        "def": 299,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 0.78,
        "maxHp": 2250
      },
      "elite": {
        "atk": 549,
        "def": 337,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 0.78,
        "maxHp": 2578
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_f12yin_1",
          "name": "左勾扫拳",
          "description": "下次攻击的攻击力提升至170%，额外攻击一个目标",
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
          "id": "skchr_f12yin_2",
          "name": "横扫架势",
          "description": "可以在下列状态和初始状态间切换： 防御力-，攻击距离缩短，攻击力+35%，阻挡数+1，同时攻击阻挡的所有敌人，每秒恢复最大生命的",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 9,
          "initSp": 0,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_f12yin_3",
          "name": "震地碎岩击",
          "description": "攻击间隔增大，攻击力+55%，攻击变为2连击，第一天赋的发动几率提升至48%，每次攻击周围最多3个敌人并将其中等力度地推动",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 26,
          "infinite": false,
          "spCost": 47,
          "initSp": 25,
          "atkPct": 0.55,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.7,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_f12yin_1",
          "name": "左勾扫拳",
          "description": "下次攻击的攻击力提升至200%，额外攻击一个目标",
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
          "id": "skchr_f12yin_2",
          "name": "横扫架势",
          "description": "可以在下列状态和初始状态间切换： 防御力-，攻击距离缩短，攻击力+50%，阻挡数+1，同时攻击阻挡的所有敌人，每秒恢复最大生命的",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_f12yin_3",
          "name": "震地碎岩击",
          "description": "攻击间隔增大，攻击力+70%，攻击变为2连击，第一天赋的发动几率提升至55%，每次攻击周围最多3个敌人并将其中等力度地推动",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 44,
          "initSp": 25,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.7,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "274_astesi",
    "profession": "WARRIOR",
    "subProfessionId": "artsfghter",
    "position": "MELEE",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_astesi",
    "modules": [
      {
        "id": "uniequip_002_astesi",
        "name": "未卜星图",
        "typeIcon": "aft-y",
        "levels": {
          "1": {
            "flatAtk": 25,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 25,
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
              "攻击力 +25，防御力 +25",
              "自身阻挡的敌人受到10%的法术脆弱效果"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 42,
            "atkPct": 0,
            "attackSpeed": 7,
            "def": 42,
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
              "攻击力 +42，防御力 +42",
              "自身阻挡的敌人受到10%的法术脆弱效果",
              "天体仪：每在场上停留20秒，攻击速度+7，防御力+4%，最多可以叠加5次"
            ],
            "notes": [
              "模组天赋未完整模拟：每在场上停留20秒，攻击速度+7，防御力+4%，最多可以叠加5次"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 516,
        "def": 316,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 1859
      },
      "elite": {
        "atk": 620,
        "def": 372,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 2331
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_astesi_1",
          "name": "星座守护",
          "description": "攻击力+30%，防御力+45%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 37,
          "initSp": 3,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_astesi_2",
          "name": "星辉剑",
          "description": "攻击力+45%，防御力+45%，阻挡数+1，同时攻击阻挡的所有敌人",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 11,
          "infinite": false,
          "spCost": 27,
          "initSp": 3,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_astesi_1",
          "name": "星座守护",
          "description": "攻击力+40%，防御力+60%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 34,
          "initSp": 6,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_astesi_2",
          "name": "星辉剑",
          "description": "攻击力+60%，防御力+60%，阻挡数+1，同时攻击阻挡的所有敌人",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 12,
          "infinite": false,
          "spCost": 24,
          "initSp": 6,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "291_aglina",
    "profession": "SUPPORT",
    "subProfessionId": "slower",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_aglina",
    "modules": [
      {
        "id": "uniequip_002_aglina",
        "name": "重力校准模块",
        "typeIcon": "dec-y",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 90,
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
              "生命上限 +90，攻击力 +35",
              "攻击造成法术伤害，并对敌人造成较长的停顿"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，并对敌人造成较长的停顿"
            ],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +50",
              "攻击造成法术伤害，并对敌人造成较长的停顿",
              "兼职工作：技能未开启时，全场友方单位每秒回复35点生命"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，并对敌人造成较长的停顿",
              "模组天赋未完整模拟：技能未开启时，全场友方单位每秒回复35点生命"
            ],
            "damageType": "arts"
          }
        }
      },
      {
        "id": "uniequip_003_aglina",
        "name": "实验用反重力模块",
        "typeIcon": "dec-X",
        "levels": {
          "1": {
            "flatAtk": 10,
            "atkPct": 0,
            "attackSpeed": 4,
            "def": 0,
            "res": 0,
            "maxHp": 60,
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
              "生命上限 +60，攻击力 +10，攻击速度 +4",
              "攻击范围内存在敌人时技力自然恢复速度+0.2/秒"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 11,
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
              "生命上限 +100，攻击力 +20，攻击速度 +6",
              "攻击范围内存在敌人时技力自然恢复速度+0.2/秒",
              "加速力场：全场友方单位攻速+7，自身攻击范围内的友方单位攻速额外+5"
            ],
            "notes": [
              "模组天赋未完整模拟：全场友方单位攻速+7，自身攻击范围内的友方单位攻速额外+5"
            ]
          }
        }
      },
      {
        "id": "uniequip_004_aglina",
        "name": "安洁莉娜特限证章",
        "typeIcon": "isw-a",
        "levels": {
          "1": {
            "flatAtk": 35,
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
              "攻击力 +35，攻击速度 +5",
              "在集成战略中，在场时全场敌人重量额外-1"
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
              "在集成战略中，在场时全场敌人重量额外-1",
              "加速力场：全场友方单位攻速+7；在集成战略中，在场时全场处于失衡、浮空状态的敌人每0.5秒受到安洁莉娜60%攻击力的法术伤害；安洁莉娜开启技能期间攻击使目标浮空3秒，且攻击浮空状态目标时使其浮空时间刷新"
            ],
            "notes": [
              "模组天赋未完整模拟：全场友方单位攻速+7；在集成战略中，在场时全场处于失衡、浮空状态的敌人每0.5秒受到安洁莉娜60%攻击力的法术伤害；安洁莉娜开启技能期间攻击使目标浮空3秒，且攻击浮空状态目标时使其浮空时间刷新"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 449,
        "def": 100,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.9,
        "maxHp": 1108
      },
      "elite": {
        "atk": 511,
        "def": 113,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.9,
        "maxHp": 1292
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_aglina_1",
          "name": "秘杖·速充模式",
          "description": "攻击力+60% 技能自动开启",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 10,
          "initSp": 0,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_aglina_2",
          "name": "秘杖·微粒模式",
          "description": "攻击间隔极大幅度缩短，但每次攻击只能造成相当于攻击力35%的法术伤害 技能未开启时无法普通攻击",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 23,
          "infinite": false,
          "spCost": 20,
          "initSp": 3,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.15,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_aglina_3",
          "name": "秘杖·反重力模式",
          "description": "全场所有敌人失重，攻击范围扩大，攻击力+90%，可以攻击4个敌人 技能未开启时无法普通攻击",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 14,
          "infinite": false,
          "spCost": 25,
          "initSp": 3,
          "atkPct": 0.9,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_aglina_1",
          "name": "秘杖·速充模式",
          "description": "攻击力+80% 技能自动开启",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 10,
          "initSp": 0,
          "atkPct": 0.8,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_aglina_2",
          "name": "秘杖·微粒模式",
          "description": "攻击间隔极大幅度缩短，但每次攻击只能造成相当于攻击力40%的法术伤害 技能未开启时无法普通攻击",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 26,
          "infinite": false,
          "spCost": 20,
          "initSp": 6,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.15,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_aglina_3",
          "name": "秘杖·反重力模式",
          "description": "全场所有敌人失重，攻击范围扩大，攻击力+105%，可以攻击5个敌人 技能未开启时无法普通攻击",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 25,
          "initSp": 6,
          "atkPct": 1.05,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "308_swire",
    "profession": "WARRIOR",
    "subProfessionId": "instructor",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_swire",
    "modules": [
      {
        "id": "uniequip_002_swire",
        "name": "防身口红",
        "typeIcon": "ins-x",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +50",
              "可以攻击到较远敌人，攻击自身未阻挡的敌人时攻击力提升至130%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 75,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 170,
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
              "生命上限 +170，攻击力 +75",
              "可以攻击到较远敌人，攻击自身未阻挡的敌人时攻击力提升至130%",
              "不落人后：周围8格内有近战友方单位时，自身每3秒回复1点技力"
            ],
            "notes": [
              "模组天赋未完整模拟：周围8格内有近战友方单位时，自身每3秒回复1点技力"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 551,
        "def": 346,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.05,
        "maxHp": 1378
      },
      "elite": {
        "atk": 629,
        "def": 396,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.05,
        "maxHp": 1778
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_swire_1",
          "name": "指挥调度",
          "description": "第一天赋生效范围扩大，效果提升至2倍",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 21,
          "infinite": false,
          "spCost": 55,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_swire_2",
          "name": "协同作战",
          "description": "攻击力+40%，第一天赋效果提升至2.4倍",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 55,
          "initSp": 20,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_swire_1",
          "name": "指挥调度",
          "description": "第一天赋生效范围大幅度扩大，效果提升至2倍",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 50,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_swire_2",
          "name": "协同作战",
          "description": "攻击力+50%，第一天赋效果提升至2.7倍",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 21,
          "infinite": false,
          "spCost": 50,
          "initSp": 20,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "322_lmlee",
    "profession": "SPECIAL",
    "subProfessionId": "merchant",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_lmlee",
    "modules": [
      {
        "id": "uniequip_002_lmlee",
        "name": "“无问吉凶”",
        "typeIcon": "mer-x",
        "levels": {
          "1": {
            "flatAtk": 55,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +55",
              "再部署时间减少，撤退时不返还部署费用，在场时每3秒消耗2点部署费用（不足时自动撤退）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 74,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 300,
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
              "生命上限 +300，攻击力 +74",
              "再部署时间减少，撤退时不返还部署费用，在场时每3秒消耗2点部署费用（不足时自动撤退）",
              "有备无患：特性消耗费用时，若费用足够则改为消耗4费用，抵消自身受到的下一次晕眩/冻结，并使攻击来源晕眩4秒"
            ],
            "notes": [
              "模组天赋未完整模拟：特性消耗费用时，若费用足够则改为消耗4费用，抵消自身受到的下一次晕眩/冻结，并使攻击来源晕眩4秒"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_lmlee",
        "name": "“但思善恶”",
        "typeIcon": "mer-y",
        "levels": {
          "1": {
            "flatAtk": 57,
            "atkPct": 0.08,
            "attackSpeed": 0,
            "def": 35,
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
              "攻击力 +57，防御力 +35",
              "每次特性消耗费用时攻击力+4%，最多可以叠加5次"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 76,
            "atkPct": 0.08,
            "attackSpeed": -20,
            "def": 50,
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
              "攻击力 +76，防御力 +50",
              "每次特性消耗费用时攻击力+4%，最多可以叠加5次",
              "和气生财：老鲤阻挡目标时，使其攻击速度-20，且自身攻击速度+20；当周围八格内仅存在一个敌人时效果翻倍"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 654,
        "def": 395,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1917
      },
      "elite": {
        "atk": 743,
        "def": 441,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 2255
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_lmlee_1",
          "name": "小惩大诫",
          "description": "攻击力+25%，并获得20%的法术闪避 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 11,
          "initSp": 0,
          "atkPct": 0.25,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_lmlee_2",
          "name": "驱凶辟邪",
          "description": "被动效果：攻击速度+15；主动开启：标记目标使其更易受我方攻击，5秒后标记爆炸对周围造成230%的法术伤害。期间我方每对目标造成一次伤害，爆炸伤害增加老鲤攻击力的10%（最多增加20次，达到上限或目标被击倒时提前爆炸）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 11,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 15,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_lmlee_3",
          "name": "贵客盈门",
          "description": "攻击范围扩大，攻击力和防御力+31%；攻击小力度推开范围内除当前目标外的敌人。自身容易成为攻击目标，且有55%概率闪避来自范围外的物理或法术伤害 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 11,
          "initSp": 0,
          "atkPct": 0.31,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_lmlee_1",
          "name": "小惩大诫",
          "description": "攻击力+40%，并获得25%的法术闪避 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 10,
          "initSp": 0,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_lmlee_2",
          "name": "驱凶辟邪",
          "description": "被动效果：攻击速度+20；主动开启：标记目标使其更易受我方攻击，5秒后标记爆炸对周围造成260%的法术伤害。期间我方每对目标造成一次伤害，爆炸伤害增加老鲤攻击力的15%（最多增加25次，达到上限或目标被击倒时提前爆炸）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 10,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 20,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_lmlee_3",
          "name": "贵客盈门",
          "description": "攻击范围扩大，攻击力和防御力+37%；攻击小力度推开范围内除当前目标外的敌人。自身容易成为攻击目标，且有60%概率闪避来自范围外的物理或法术伤害 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 10,
          "initSp": 0,
          "atkPct": 0.37,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "325_bison",
    "profession": "TANK",
    "subProfessionId": "protector",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_bison",
    "modules": [
      {
        "id": "uniequip_002_bison",
        "name": "“一路以来”",
        "typeIcon": "pro-x",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 60,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，防御力 +60",
              "阻挡敌人时防御力+20%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 85,
            "res": 0,
            "maxHp": 250,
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
              "生命上限 +250，防御力 +85",
              "阻挡敌人时防御力+20%",
              "交叉掩护：在场时自身防御力+80，自己身后的干员也能享受到相同效果"
            ],
            "notes": [
              "模组天赋未完整模拟：在场时自身防御力+80，自己身后的干员也能享受到相同效果"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 304,
        "def": 474,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2396
      },
      "elite": {
        "atk": 353,
        "def": 626,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 3101
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_def_up[3]",
          "name": "防御力强化·γ型",
          "description": "防御力+45%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 40,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_bison_2",
          "name": "深化阵线",
          "description": "停止攻击敌人；防御力+65%，周围4格内的其余友方单位防御力+20%，自身更容易受到敌人攻击",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 57,
          "initSp": 13,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_def_up[3]",
          "name": "防御力强化·γ型",
          "description": "防御力+60%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 35,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_bison_2",
          "name": "深化阵线",
          "description": "停止攻击敌人；防御力+80%，周围4格内的其余友方单位防御力+25%，自身更容易受到敌人攻击",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 54,
          "initSp": 16,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "333_sidero",
    "profession": "WARRIOR",
    "subProfessionId": "artsfghter",
    "position": "MELEE",
    "damageType": "arts",
    "defaultSkillIndex": 0,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_sidero",
    "modules": [
      {
        "id": "uniequip_002_sidero",
        "name": "漫游者的压舱石",
        "typeIcon": "aft-y",
        "levels": {
          "1": {
            "flatAtk": 25,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +25",
              "自身阻挡的敌人受到10%的法术脆弱效果"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 23,
            "def": 0,
            "res": 0,
            "maxHp": 320,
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
              "生命上限 +320，攻击力 +40",
              "自身阻挡的敌人受到10%的法术脆弱效果",
              "佣兵之韧：击杀5个敌人后获得攻击速度+23和抵抗"
            ],
            "notes": [
              "模组天赋未完整模拟：击杀5个敌人后获得攻击速度+23和抵抗"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 485,
        "def": 296,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 2096
      },
      "elite": {
        "atk": 583,
        "def": 349,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 2629
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_heal_self[3]",
          "name": "生命回复·γ型",
          "description": "立即恢复最大生命的40%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 27,
          "initSp": 8,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_sidero_2",
          "name": "破浪回神",
          "description": "攻击距离缩短，攻击力+60%，每秒恢复最大生命的6%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 26,
          "infinite": false,
          "spCost": 37,
          "initSp": 10,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_heal_self[3]",
          "name": "生命回复·γ型",
          "description": "立即恢复最大生命的50%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 24,
          "initSp": 9,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_sidero_2",
          "name": "破浪回神",
          "description": "攻击距离缩短，攻击力+80%，每秒恢复最大生命的7%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 34,
          "initSp": 10,
          "atkPct": 0.8,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "337_utage",
    "profession": "WARRIOR",
    "subProfessionId": "musha",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_utage",
    "modules": [
      {
        "id": "uniequip_002_utage",
        "name": "翻盖手机",
        "typeIcon": "sbl-x",
        "levels": {
          "1": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击力 +45",
              "生命值低于50%时，获得25%的庇护"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0.04,
            "attackSpeed": 0,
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
              "生命上限 +240，攻击力 +60",
              "生命值低于50%时，获得25%的庇护",
              "冷血：生命值低于50%时，攻击力+4%，防御力+4%"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 575,
        "def": 265,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2583
      },
      "elite": {
        "atk": 667,
        "def": 302,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 3257
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_utage_1",
          "name": "分神",
          "description": "停止攻击，阻挡数变为0，防御力+130%，每秒恢复7%的最大生命值",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 8,
          "infinite": false,
          "spCost": 15,
          "initSp": 3,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_utage_2",
          "name": "落地斩·破门",
          "description": "部署后立即流失50%当前生命，并在14秒内攻击力+65%，伤害类型变为法术",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 14,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0.65,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        }
      ],
      "elite": [
        {
          "id": "skchr_utage_1",
          "name": "分神",
          "description": "停止攻击，阻挡数变为0，防御力+160%，每秒恢复8%的最大生命值",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 8,
          "infinite": false,
          "spCost": 15,
          "initSp": 6,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_utage_2",
          "name": "落地斩·破门",
          "description": "部署后立即流失50%当前生命，并在15秒内攻击力+80%，伤害类型变为法术",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0.8,
          "atkScale": 1,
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
    "operatorId": "346_aosta",
    "profession": "SNIPER",
    "subProfessionId": "reaperrange",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_aosta",
    "modules": [
      {
        "id": "uniequip_002_aosta",
        "name": "逃亡路上的应急小包",
        "typeIcon": "rpr-x",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +35",
              "攻击范围内的所有敌人，对自己前方一横排的敌人攻击力提升至160%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +50",
              "攻击范围内的所有敌人，对自己前方一横排的敌人攻击力提升至160%",
              "尖钉：攻击使未被阻挡的敌人流血，每秒受到相当于奥斯塔攻击力25%的法术伤害（不受特性影响），持续5秒"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击使未被阻挡的敌人流血，每秒受到相当于奥斯塔攻击力25%的法术伤害（不受特性影响），持续5秒"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 561,
        "def": 167,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.3,
        "maxHp": 1728
      },
      "elite": {
        "atk": 656,
        "def": 186,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.3,
        "maxHp": 2188
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+27%，攻击速度+25",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 42,
          "initSp": 5,
          "atkPct": 0.27,
          "atkScale": 1,
          "attackSpeed": 25,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_aosta_2",
          "name": "影钉",
          "description": "攻击间隔增大，攻击力+35%且每次攻击令目标束缚1秒，天赋的伤害倍率翻倍",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 21,
          "infinite": false,
          "spCost": 57,
          "initSp": 15,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.5,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+34%，攻击速度+35",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 39,
          "initSp": 10,
          "atkPct": 0.34,
          "atkScale": 1,
          "attackSpeed": 35,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_aosta_2",
          "name": "影钉",
          "description": "攻击间隔增大，攻击力+50%且每次攻击令目标束缚1.2秒，天赋的伤害倍率翻倍",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 22,
          "infinite": false,
          "spCost": 54,
          "initSp": 19,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.5,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "347_jaksel",
    "profession": "WARRIOR",
    "subProfessionId": "fighter",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_jaksel",
    "modules": [
      {
        "id": "uniequip_002_jaksel",
        "name": "D32钢椅",
        "typeIcon": "fgt-x",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 10,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +20，防御力 +10",
              "能够阻挡一个敌人，拥有15%的物理闪避"
            ],
            "notes": [
              "模组特性未完整模拟：能够阻挡一个敌人，拥有15%的物理闪避"
            ]
          },
          "3": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 12,
            "def": 20,
            "res": 0,
            "maxHp": 140,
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
              "生命上限 +140，攻击力 +30，防御力 +20",
              "能够阻挡一个敌人，拥有15%的物理闪避",
              "极速闪避：获得37%的物理闪避，闪避成功后攻击速度+12（持续5秒，不可叠加）"
            ],
            "notes": [
              "模组特性未完整模拟：能够阻挡一个敌人，拥有15%的物理闪避",
              "模组天赋未完整模拟：获得37%的物理闪避，闪避成功后攻击速度+12（持续5秒，不可叠加）"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 419,
        "def": 252,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 0.78,
        "maxHp": 1913
      },
      "elite": {
        "atk": 500,
        "def": 294,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 0.78,
        "maxHp": 2254
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_jaksel_1",
          "name": "给你一拳！",
          "description": "下次攻击的攻击力提高至180%",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.8,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_jaksel_2",
          "name": "全神贯注！",
          "description": "停止攻击敌人。额外获得物理闪避50%。闪避成功后立即对一名敌人进行反击，造成相当于攻击力135%的物理伤害。(反击频率不小于80%的攻击间隔)",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 10,
          "infinite": false,
          "spCost": 38,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1.35,
          "attackSpeed": 0,
          "baseAttackTime": 0.8,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ],
      "elite": [
        {
          "id": "skchr_jaksel_1",
          "name": "给你一拳！",
          "description": "下次攻击的攻击力提高至210%",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_jaksel_2",
          "name": "全神贯注！",
          "description": "停止攻击敌人。额外获得物理闪避60%。闪避成功后立即对一名敌人进行反击，造成相当于攻击力150%的物理伤害。(反击频率不小于60%的攻击间隔)",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 35,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1.5,
          "attackSpeed": 0,
          "baseAttackTime": 0.6,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ]
    }
  },
  {
    "operatorId": "350_surtr",
    "profession": "WARRIOR",
    "subProfessionId": "artsfghter",
    "position": "MELEE",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_003_surtr",
    "modules": [
      {
        "id": "uniequip_002_surtr",
        "name": "萨米的不灭心脏碎片",
        "typeIcon": "aft-x",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 8,
            "def": 0,
            "res": 5,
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
              "攻击力 +30，法术抗性 +5",
              "未阻挡敌人时攻击速度+8"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 8,
            "def": 0,
            "res": 5,
            "maxHp": 0,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 26,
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
              "攻击力 +60，法术抗性 +5",
              "未阻挡敌人时攻击速度+8",
              "熔火：无视攻击目标26法术抗性"
            ],
            "notes": [
              "模组天赋未完整模拟：无视攻击目标26法术抗性"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_surtr",
        "name": "旅游必需品",
        "typeIcon": "aft-y",
        "levels": {
          "1": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 42,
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
              "攻击力 +45，防御力 +42",
              "自身阻挡的敌人受到10%的法术脆弱效果"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 30,
            "def": 65,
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
              "攻击力 +60，防御力 +65",
              "自身阻挡的敌人受到10%的法术脆弱效果",
              "余烬：受到致命伤害时持续使生命值不低于1，期间攻击速度+30，9秒后强制退出战场"
            ],
            "notes": [
              "模组天赋未完整模拟：受到致命伤害时持续使生命值不低于1，期间攻击速度+30，9秒后强制退出战场"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 544,
        "def": 343,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 2216
      },
      "elite": {
        "atk": 629,
        "def": 390,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 2680
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_surtr_1",
          "name": "烈焰魔剑",
          "description": "下次攻击的攻击力提升至220%，如果将目标击倒则立即恢复所有技力",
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
          "id": "skchr_surtr_2",
          "name": "熔核巨影",
          "description": "攻击力+65%，攻击距离+1，攻击目标数+1，仅攻击到一个敌人时对其攻击力提升至140%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 25,
          "initSp": 8,
          "atkPct": 0.65,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_surtr_3",
          "name": "黄昏",
          "description": "立即恢复所有生命；攻击力+210%，攻击距离+2，攻击目标数+2，生命上限+5000，逐渐流失生命（60秒后到达最大生命20%/秒）；持续时间无限",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 60,
          "infinite": false,
          "spCost": 9,
          "initSp": 0,
          "atkPct": 2.1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_surtr_1",
          "name": "烈焰魔剑",
          "description": "下次攻击的攻击力提升至240%，如果将目标击倒则立即恢复所有技力",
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
          "id": "skchr_surtr_2",
          "name": "熔核巨影",
          "description": "攻击力+80%，攻击距离+1，攻击目标数+1，仅攻击到一个敌人时对其攻击力提升至150%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 17,
          "infinite": false,
          "spCost": 22,
          "initSp": 9,
          "atkPct": 0.8,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_surtr_3",
          "name": "黄昏",
          "description": "立即恢复所有生命；攻击力+240%，攻击距离+2，攻击目标数+2，生命上限+5000，逐渐流失生命（60秒后到达最大生命20%/秒）；持续时间无限",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 60,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 2.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "355_ethan",
    "profession": "SPECIAL",
    "subProfessionId": "stalker",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_ethan",
    "modules": [
      {
        "id": "uniequip_002_ethan",
        "name": "超级喷漆套装",
        "typeIcon": "amb-x",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击力 +35",
              "攻击范围内所有敌人移动速度-20%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 300,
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
              "生命上限 +300，攻击力 +60",
              "攻击范围内所有敌人移动速度-20%",
              "缠绕：攻击时有28%的几率使目标束缚3.5秒"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击时有28%的几率使目标束缚3.5秒"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 601,
        "def": 279,
        "res": 30,
        "attackSpeed": 100,
        "baseAttackTime": 3.5,
        "maxHp": 1300
      },
      "elite": {
        "atk": 722,
        "def": 329,
        "res": 30,
        "attackSpeed": 100,
        "baseAttackTime": 3.5,
        "maxHp": 1497
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_ethan_1",
          "name": "花式回旋",
          "description": "普通攻击时对击中目标额外造成每秒55的法术伤害，持续3秒",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ethan_2",
          "name": "十字悬挂",
          "description": "攻击力+35%，天赋的触发几率提升至2倍",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 22,
          "infinite": false,
          "spCost": 25,
          "initSp": 0,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_ethan_1",
          "name": "花式回旋",
          "description": "普通攻击时对击中目标额外造成每秒70的法术伤害，持续4秒",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ethan_2",
          "name": "十字悬挂",
          "description": "攻击力+50%，天赋的触发几率提升至2.5倍",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 24,
          "infinite": false,
          "spCost": 25,
          "initSp": 0,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "358_lisa",
    "profession": "SUPPORT",
    "subProfessionId": "slower",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_lisa",
    "modules": [
      {
        "id": "uniequip_002_lisa",
        "name": "怀中御守",
        "typeIcon": "dec-x",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 4,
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
              "生命上限 +100，攻击速度 +4",
              "攻击范围内存在敌人时技力自然恢复速度+0.2/秒"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0.09,
            "attackSpeed": 6,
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
              "生命上限 +180，攻击速度 +6",
              "攻击范围内存在敌人时技力自然恢复速度+0.2/秒",
              "技力光环·辅助：在场时所有【辅助】干员的技力自然回复速度+0.4/秒（同类效果取最高），攻击力+9%"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_lisa",
        "name": "孩子们",
        "typeIcon": "dec-y",
        "levels": {
          "1": {
            "flatAtk": 38,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 90,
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
              "生命上限 +90，攻击力 +38",
              "攻击造成法术伤害，并对敌人造成较长的停顿"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，并对敌人造成较长的停顿"
            ],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 46,
            "atkPct": 0.92,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +46",
              "攻击造成法术伤害，并对敌人造成较长的停顿",
              "画地为牢：攻击范围内被停顿的敌人在下一瞬间起还会受到等长时间的22%的脆弱效果和8％虚弱效果"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，并对敌人造成较长的停顿"
            ],
            "damageType": "arts"
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 432,
        "def": 107,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.9,
        "maxHp": 1184
      },
      "elite": {
        "atk": 491,
        "def": 121,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.9,
        "maxHp": 1380
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_lisa_1",
          "name": "全力以赴",
          "description": "攻击力+45%，攻击速度+10 技能自动开启",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 23,
          "infinite": false,
          "spCost": 20,
          "initSp": 0,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 10,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_lisa_2",
          "name": "儿时的舞乐",
          "description": "攻击力+20%，可以同时攻击2个敌方单位 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 101,
          "initSp": 0,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_lisa_3",
          "name": "狐火渺然",
          "description": "停止攻击，攻击范围扩大，第二天赋效果提升至1.4倍，攻击范围内的所有敌人被停顿，且每秒回复范围内所有友方单位相当于攻击力9%的生命",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 70,
          "initSp": 43,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_lisa_1",
          "name": "全力以赴",
          "description": "攻击力+60%，攻击速度+15 技能自动开启",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 26,
          "infinite": false,
          "spCost": 20,
          "initSp": 0,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 15,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_lisa_2",
          "name": "儿时的舞乐",
          "description": "攻击力+30%，可以同时攻击2个敌方单位 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 92,
          "initSp": 0,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_lisa_3",
          "name": "狐火渺然",
          "description": "停止攻击，攻击范围扩大，第二天赋效果提升至1.7倍，攻击范围内的所有敌人被停顿，且每秒回复范围内所有友方单位相当于攻击力11%的生命",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 29,
          "infinite": false,
          "spCost": 70,
          "initSp": 46,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "367_swllow",
    "profession": "SNIPER",
    "subProfessionId": "fastshot",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_swllow",
    "modules": [
      {
        "id": "uniequip_002_swllow",
        "name": "母爱的倒影",
        "typeIcon": "mar-y",
        "levels": {
          "1": {
            "flatAtk": 24,
            "atkPct": 0,
            "attackSpeed": 16,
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
              "生命上限 +100，攻击力 +24",
              "范围内存在地面敌人时攻击速度+8"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 33,
            "atkPct": 0,
            "attackSpeed": 22,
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
              "生命上限 +180，攻击力 +33",
              "范围内存在地面敌人时攻击速度+8",
              "顺风：攻击速度+6，攻击时有21%的概率攻击力提升至150%"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击速度+6，攻击时有21%的概率攻击力提升至150%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 392,
        "def": 120,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1165
      },
      "elite": {
        "atk": 478,
        "def": 143,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1391
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_swllow_1",
          "name": "飞羽",
          "description": "下次攻击时连续射击2次，每次射击造成相当于攻击力110%的物理伤害 可以充能1次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_swllow_2",
          "name": "回流",
          "description": "攻击力+15%，攻击变为3连射",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 37,
          "initSp": 11,
          "atkPct": 0.15,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_swllow_1",
          "name": "飞羽",
          "description": "下次攻击时连续射击2次，每次射击造成相当于攻击力125%的物理伤害 可以充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.25,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_swllow_2",
          "name": "回流",
          "description": "攻击力+20%，攻击变为3连射",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 17,
          "infinite": false,
          "spCost": 34,
          "initSp": 12,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "381_bubble",
    "profession": "TANK",
    "subProfessionId": "protector",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_bubble",
    "modules": [
      {
        "id": "uniequip_002_bubble",
        "name": "泡泡闪光必杀剑",
        "typeIcon": "pro-x",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 50,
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
              "生命上限 +180，防御力 +50",
              "阻挡敌人时防御力+20%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 65,
            "res": 0,
            "maxHp": 250,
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
              "生命上限 +250，防御力 +65",
              "阻挡敌人时防御力+20%",
              "尖刺盾：敌人攻击泡泡后，攻击力下降12%，持续5秒"
            ],
            "notes": [
              "模组天赋未完整模拟：敌人攻击泡泡后，攻击力下降12%，持续5秒"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 314,
        "def": 470,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2391
      },
      "elite": {
        "atk": 358,
        "def": 607,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 3193
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_def_up[2]",
          "name": "防御力强化·β型",
          "description": "防御力+35%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 40,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_bubble_2",
          "name": "“挨打”",
          "description": "停止攻击敌人；防御力+65%，自身更易受敌人攻击，每次受到攻击时对目标造成相当于泡泡防御力40%的物理伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 50,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_def_up[2]",
          "name": "防御力强化·β型",
          "description": "防御力+50%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 38,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_bubble_2",
          "name": "“挨打”",
          "description": "停止攻击敌人；防御力+85%，自身更易受敌人攻击，每次受到攻击时对目标造成相当于泡泡防御力40%的物理伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 49,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "400_weedy",
    "profession": "SPECIAL",
    "subProfessionId": "pusher",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_weedy",
    "modules": [
      {
        "id": "uniequip_002_weedy",
        "name": "仿生海龙改型",
        "typeIcon": "pus-x",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 140,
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
              "生命上限 +140，攻击力 +50",
              "同时攻击阻挡的所有敌人 可以放置于远程位，并返还该次部署费用的一半"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 72,
            "atkPct": 0.2,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 210,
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
              "生命上限 +210，攻击力 +72",
              "同时攻击阻挡的所有敌人 可以放置于远程位，并返还该次部署费用的一半",
              "蓄水炮强化：普通攻击和技能的推力增加一级，且在温蒂周围4格内时令其每2秒获得1点技力，攻击力额外+20%",
              "蓄水炮强化：蓄水炮普通攻击和技能的推力增加一级，且在温蒂周围4格内时令其每2秒获得1点技力，攻击力额外+20%"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_weedy",
        "name": "新型仿生原型",
        "typeIcon": "pus-y",
        "levels": {
          "1": {
            "flatAtk": 46,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 30,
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
              "攻击力 +46，防御力 +30",
              "同时攻击阻挡的所有敌人，阻挡2个及以上敌人时自身推力增加一级 可以放置于远程位"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 68,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 40,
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
              "攻击力 +68，防御力 +40",
              "同时攻击阻挡的所有敌人，阻挡2个及以上敌人时自身推力增加一级 可以放置于远程位",
              "工程蓄水炮：可以使用一个持续20秒的蓄水炮，能攻击单个敌人并将其小力度地推开，蓄水炮的再部署时间减少8秒"
            ],
            "notes": [
              "模组天赋未完整模拟：可以使用一个持续20秒的蓄水炮，能攻击单个敌人并将其小力度地推开，蓄水炮的再部署时间减少8秒"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 548,
        "def": 327,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 1663
      },
      "elite": {
        "atk": 634,
        "def": 371,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 1975
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_weedy_1",
          "name": "炮管敲击",
          "description": "下次攻击会把目标往攻击方向中等力度地推开，造成相当于攻击力120%的物理伤害并令其晕眩0.8秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_weedy_2",
          "name": "水炮模式",
          "description": "攻击间隔增大，攻击力+140%，攻击距离+1格且切换为远程群体攻击，且会把击中目标小力地推开 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 84,
          "initSp": 0,
          "atkPct": 1.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 2.2,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_weedy_3",
          "name": "液氮大炮",
          "description": "立即发射一个压缩液氮炮，造成相当于攻击力290%的群体法术伤害并将敌人中等力度地推开，令其5秒内移动时受到正比于距离的真实伤害；如果蓄水炮在周围4格内的话也会同样进行发射",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 5,
          "infinite": false,
          "spCost": 40,
          "initSp": 13,
          "atkPct": 0,
          "atkScale": 2.9,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        }
      ],
      "elite": [
        {
          "id": "skchr_weedy_1",
          "name": "炮管敲击",
          "description": "下次攻击会把目标往攻击方向中等力度地推开，造成相当于攻击力135%的物理伤害并令其晕眩0.9秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.35,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_weedy_2",
          "name": "水炮模式",
          "description": "攻击间隔增大，攻击力+170%，攻击距离+1格且切换为远程群体攻击，且会把击中目标小力地推开 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 78,
          "initSp": 0,
          "atkPct": 1.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 2.2,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_weedy_3",
          "name": "液氮大炮",
          "description": "立即发射一个压缩液氮炮，造成相当于攻击力320%的群体法术伤害并将敌人较大力地推开，令其6秒内移动时受到正比于距离的真实伤害；如果蓄水炮在周围4格内的话也会同样进行发射",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 6,
          "infinite": false,
          "spCost": 37,
          "initSp": 16,
          "atkPct": 0,
          "atkScale": 3.2,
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
    "operatorId": "4009_irene",
    "profession": "WARRIOR",
    "subProfessionId": "sword",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_irene",
    "modules": [
      {
        "id": "uniequip_002_irene",
        "name": "厚重的经卷",
        "typeIcon": "swo-y",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 35,
            "res": 0,
            "maxHp": 0,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 70,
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
              "攻击力 +50，防御力 +35",
              "攻击时无视敌人70点的防御力"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0.05,
            "attackSpeed": 18,
            "def": 50,
            "res": 0,
            "maxHp": 0,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 70,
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
              "攻击力 +65，防御力 +50",
              "攻击时无视敌人70点的防御力",
              "净化之剑：攻击速度+18，攻击力+5%，场上有【海怪】敌人时效果翻倍"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_irene",
        "name": "审判官口粮",
        "typeIcon": "swo-x",
        "levels": {
          "1": {
            "flatAtk": 50,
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
              "攻击力 +50，攻击速度 +5",
              "技能造成的伤害提升10%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 80,
            "atkPct": 0,
            "attackSpeed": 7,
            "def": 0,
            "res": 0,
            "maxHp": 0,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0.55,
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
              "攻击力 +80，攻击速度 +7",
              "技能造成的伤害提升10%",
              "审判之火：对敌人造成物理伤害时有50%概率无视其55%防御力，对空中单位概率提升至100%，技能期间若击倒空中单位，技能结束时获得6点技力"
            ],
            "notes": [
              "模组天赋未完整模拟：对敌人造成物理伤害时有50%概率无视其55%防御力，对空中单位概率提升至100%，技能期间若击倒空中单位，技能结束时获得6点技力"
            ]
          }
        }
      },
      {
        "id": "uniequip_004_irene",
        "name": "艾丽妮特限证章",
        "typeIcon": "isw-a",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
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
              "生命上限 +240，攻击力 +40",
              "在集成战略中，再部署时间-60%，部署后立即获得8点技力"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 300,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0.5,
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
              "生命上限 +300，攻击力 +65",
              "在集成战略中，再部署时间-60%，部署后立即获得8点技力",
              "审判之火：对敌人造成物理伤害时有50%概率无视其50%防御力，对空中单位概率提升至100%； 在集成战略中，技能范围内空中敌人受到的物理伤害提升140%，此范围内部署其他干员时，使其中的地面敌人浮空3秒；自身撤退时此范围内效果持续生效，范围内敌人结束浮空状态时，若满足部署条件，待部署区的艾丽妮立即部署至原位置开启技能（不消耗费用）"
            ],
            "notes": [
              "模组天赋未完整模拟：对敌人造成物理伤害时有50%概率无视其50%防御力，对空中单位概率提升至100%； 在集成战略中，技能范围内空中敌人受到的物理伤害提升140%，此范围内部署其他干员时，使其中的地面敌人浮空3秒；自身撤退时此范围内效果持续生效，范围内敌人结束浮空状态时，若满足部署条件，待部署区的艾丽妮立即部署至原位置开启技能（不消耗费用）"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 484,
        "def": 282,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 2201
      },
      "elite": {
        "atk": 575,
        "def": 326,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 2688
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_irene_1",
          "name": "起风",
          "description": "下一次攻击对目标造成相当于攻击力130%的物理伤害并使其浮空1秒，再对其追加一次相当于攻击力130%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.3,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_irene_2",
          "name": "裂潮",
          "description": "对前方范围内最多5名地面敌人造成相当于攻击力310%的物理伤害并使其中重量小于等于3的目标浮空2秒 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 11,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 3.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_irene_3",
          "name": "判决",
          "description": "对周围所有地面敌人造成相当于攻击力250%的物理伤害并使其浮空2秒，然后快速轰击10次，每次对随机目标周围小范围内所有敌人造成相当于攻击力200%的物理伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 32,
          "initSp": 8,
          "atkPct": 0,
          "atkScale": 2.5,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ],
      "elite": [
        {
          "id": "skchr_irene_1",
          "name": "起风",
          "description": "下一次攻击对目标造成相当于攻击力160%的物理伤害并使其浮空1秒，再对其追加一次相当于攻击力160%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.6,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_irene_2",
          "name": "裂潮",
          "description": "对前方范围内最多6名地面敌人造成相当于攻击力340%的物理伤害并使其中重量小于等于3的目标浮空3秒 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 10,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 3.4,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_irene_3",
          "name": "判决",
          "description": "对周围所有地面敌人造成相当于攻击力250%的物理伤害并使其浮空3秒，然后快速轰击10次，每次对随机目标周围小范围内所有敌人造成相当于攻击力230%的物理伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 30,
          "initSp": 16,
          "atkPct": 0,
          "atkScale": 2.5,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ]
    }
  },
  {
    "operatorId": "4013_kjera",
    "profession": "CASTER",
    "subProfessionId": "funnel",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_kjera",
    "modules": [
      {
        "id": "uniequip_002_kjera",
        "name": "以雪为线",
        "typeIcon": "fun-y",
        "levels": {
          "1": {
            "flatAtk": 18,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 65,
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
              "生命上限 +65，攻击力 +18",
              "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（最高造成干员120%攻击力的伤害）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 28,
            "atkPct": 0.18,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 102,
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
              "生命上限 +102，攻击力 +28",
              "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（最高造成干员120%攻击力的伤害）",
              "低眉：攻击力+18%，攻击范围内存在2格以上的地面地形时，改为攻击力+24%"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 246,
        "def": 101,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1121
      },
      "elite": {
        "atk": 282,
        "def": 116,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1385
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_atk_up[3]",
          "name": "攻击力强化·γ型",
          "description": "攻击力+45%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 37,
          "initSp": 5,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_kjera_2",
          "name": "心随意动",
          "description": "浮游单元+1，释放浮游单元锁定敌人攻击，攻击力+29%，自身与浮游单元攻击有15%概率对敌人造成2.5秒寒冷。 浮游单元锁敌后直至敌人被击杀或技能结束后返回干员身边",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 47,
          "initSp": 15,
          "atkPct": 0.29,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_atk_up[3]",
          "name": "攻击力强化·γ型",
          "description": "攻击力+60%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 35,
          "initSp": 10,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_kjera_2",
          "name": "心随意动",
          "description": "浮游单元+1，释放浮游单元锁定敌人攻击，攻击力+40%，自身与浮游单元攻击有20%概率对敌人造成2.5秒寒冷。 浮游单元锁敌后直至敌人被击杀或技能结束后返回干员身边",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 44,
          "initSp": 20,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4016_kazema",
    "profession": "SPECIAL",
    "subProfessionId": "dollkeeper",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_kazema",
    "modules": [
      {
        "id": "uniequip_002_kazema",
        "name": "旧物",
        "typeIcon": "pum-x",
        "levels": {
          "1": {
            "flatAtk": 45,
            "atkPct": 0.15,
            "attackSpeed": 0,
            "def": 25,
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
              "攻击力 +45，防御力 +25",
              "受到致命伤时不撤退，切换成<替身>作战（替身阻挡数为0但攻击力提升），持续20秒后自身再次替换<替身>"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0.15,
            "attackSpeed": 0,
            "def": 40,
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
              "攻击力 +65，防御力 +40",
              "受到致命伤时不撤退，切换成<替身>作战（替身阻挡数为0但攻击力提升），持续20秒后自身再次替换<替身>",
              "折纸生花：<替身>出现时对其周围8格内所有敌方单位造成相当于其攻击力285%的法术伤害"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 567,
        "def": 263,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 1873
      },
      "elite": {
        "atk": 660,
        "def": 304,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2246
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_kazema_1",
          "name": "纸艺·迅击",
          "description": "下次攻击的攻击力提高至235%，并使自身流失10%的生命",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.35,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_kazema_2",
          "name": "纸艺·双影",
          "description": "立即流失50%当前生命，攻击力+70%，并在周围的近战部署位召唤<替身>协助作战",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 25,
          "initSp": 5,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_kazema_1",
          "name": "纸艺·迅击",
          "description": "下次攻击的攻击力提高至275%，并使自身流失10%的生命",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.75,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_kazema_2",
          "name": "纸艺·双影",
          "description": "立即流失50%当前生命，攻击力+90%，并在周围的近战部署位召唤<替身>协助作战",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 20,
          "initSp": 10,
          "atkPct": 0.9,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4026_vulpis",
    "profession": "PIONEER",
    "subProfessionId": "pioneer",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_vulpis",
    "modules": [
      {
        "id": "uniequip_002_vulpis",
        "name": "杀手也有假期",
        "typeIcon": "sol-x",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0.08,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 175,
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
              "生命上限 +175，攻击力 +35",
              "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 45,
            "atkPct": 0.08,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 300,
            "extraArtsScale": 0.4,
            "extraArtsHits": 1,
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
              "生命上限 +300，攻击力 +45",
              "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％",
              "追凶：对每个敌人造成首次伤害后，10秒内忍冬对该敌人造成伤害时额外造成攻击力40%的法术伤害"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_vulpis",
        "name": "剑舞",
        "typeIcon": "sol-y",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 10,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击力 +35，防御力 +10",
              "首次部署时部署费用-4"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 55,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 20,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +55，防御力 +20",
              "首次部署时部署费用-4",
              "蓄势：在场时，部署费用的自然回复速度+15%，若4秒内自身未受到伤害，则每秒恢复4%的最大生命值，首次部署后获得迷彩直至开启技能"
            ],
            "notes": [
              "模组天赋未完整模拟：在场时，部署费用的自然回复速度+15%，若4秒内自身未受到伤害，则每秒恢复4%的最大生命值，首次部署后获得迷彩直至开启技能"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 460,
        "def": 304,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.05,
        "maxHp": 1481
      },
      "elite": {
        "atk": 528,
        "def": 354,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.05,
        "maxHp": 1845
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_vulpis_1",
          "name": "小施惩戒",
          "description": "下次攻击额外造成攻击力215%的法术伤害，并获得1点部署费用 可充能3次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 4,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_vulpis_2",
          "name": "坠刃拷问",
          "description": "立即获得5点部署费用，对周围最多6名敌人造成相当于攻击力200%的法术伤害，并令击中目标停顿4.5秒；若敌人已经处于停顿状态，则额外使敌人晕眩4秒 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 22,
          "initSp": 16,
          "atkPct": 0,
          "atkScale": 2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_vulpis_3",
          "name": "隐狐之艺",
          "description": "技能开启时立即获得7点部署费用，攻击距离+1，攻击力+65%，攻击速度从+160逐渐衰减至+0，同时攻击阻挡的所有敌人，每次攻击晕眩敌人0.2秒 若技能期间击倒敌人，则技能结束时进入迷彩状态，直至下一次开启技能",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 10,
          "infinite": false,
          "spCost": 21,
          "initSp": 6,
          "atkPct": 0.65,
          "atkScale": 1,
          "attackSpeed": 160,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_vulpis_1",
          "name": "小施惩戒",
          "description": "下次攻击额外造成攻击力245%的法术伤害，并获得1点部署费用 可充能3次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 4,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_vulpis_2",
          "name": "坠刃拷问",
          "description": "立即获得6点部署费用，对周围最多6名敌人造成相当于攻击力245%的法术伤害，并令击中目标停顿4.5秒；若敌人已经处于停顿状态，则额外使敌人晕眩4.5秒 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 21,
          "initSp": 17,
          "atkPct": 0,
          "atkScale": 2.45,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_vulpis_3",
          "name": "隐狐之艺",
          "description": "技能开启时立即获得8点部署费用，攻击距离+1，攻击力+80%，攻击速度从+170逐渐衰减至+0，同时攻击阻挡的所有敌人，每次攻击晕眩敌人0.2秒 若技能期间击倒敌人，则技能结束时进入迷彩状态，直至下一次开启技能",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 10,
          "infinite": false,
          "spCost": 20,
          "initSp": 7,
          "atkPct": 0.8,
          "atkScale": 1,
          "attackSpeed": 170,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4027_heyak",
    "profession": "CASTER",
    "subProfessionId": "corecaster",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_heyak",
    "modules": [
      {
        "id": "uniequip_002_heyak",
        "name": "“图书馆”",
        "typeIcon": "ccr-x",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 10,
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
              "生命上限 +120，攻击力 +40",
              "无视目标10点法术抗性"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 175,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 10,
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
              "生命上限 +175，攻击力 +65",
              "无视目标10点法术抗性",
              "传承终焉：攻击空中目标时攻击力提升至135%，并使其特殊能力失效5秒"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击空中目标时攻击力提升至135%，并使其特殊能力失效5秒"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_heyak",
        "name": "羽蛇的时间博物馆",
        "typeIcon": "ccr-y",
        "levels": {
          "1": {
            "flatAtk": 32,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 15,
            "res": 0,
            "maxHp": 105,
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
              "生命上限 +105，攻击力 +32，防御力 +15",
              "普通攻击命中精英或领袖敌人时获得1点技力"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 25,
            "res": 0,
            "maxHp": 140,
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
              "生命上限 +140，攻击力 +45，防御力 +25",
              "普通攻击命中精英或领袖敌人时获得1点技力",
              "曾有羽翼：攻击范围内所有生命值高于50%的敌人失重，生命值低于50%的敌人获得20%的【法术脆弱】"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击范围内所有生命值高于50%的敌人失重，生命值低于50%的敌人获得20%的【法术脆弱】"
            ]
          }
        }
      },
      {
        "id": "uniequip_004_heyak",
        "name": "霍尔海雅特限证章",
        "typeIcon": "isw-a",
        "levels": {
          "1": {
            "flatAtk": 55,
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
            "magicPenetrateFixed": 10,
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
              "生命上限 +100，攻击力 +55",
              "在集成战略中，无视目标10点法术抗性，每个敌人首次进入目标点所在地块时，恢复自身30%的技力"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 80,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 130,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 10,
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
              "生命上限 +130，攻击力 +80",
              "在集成战略中，无视目标10点法术抗性，每个敌人首次进入目标点所在地块时，恢复自身30%的技力",
              "传承终焉：攻击空中敌人时攻击力提升至145%，并使其特殊能力失效5秒；在集成战略中，首次部署获得1点临时目标生命值；每次部署后，首次有敌人进入目标点所在地块时，场上所有敌人浮空15秒；自身技能会对敌人及其周围的目标同时造成浮空效果和伤害效果"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击空中敌人时攻击力提升至145%，并使其特殊能力失效5秒；在集成战略中，首次部署获得1点临时目标生命值；每次部署后，首次有敌人进入目标点所在地块时，场上所有敌人浮空15秒；自身技能会对敌人及其周围的目标同时造成浮空效果和伤害效果"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 525,
        "def": 116,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1380
      },
      "elite": {
        "atk": 597,
        "def": 125,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1639
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_heyak_1",
          "name": "但为求索",
          "description": "下次攻击额外攻击一个目标并造成相当于攻击力200%的法术伤害，仅攻击到1名目标时使其浮空2.5秒 可充能1次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_heyak_2",
          "name": "群星逶迤",
          "description": "攻击变为攻击力27%的9连发，随机攻击范围内的目标，每发有10%的概率使目标浮空1秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 36,
          "initSp": 21,
          "atkPct": 0,
          "atkScale": 0.27,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_heyak_3",
          "name": "博览者的狂语",
          "description": "攻击范围扩大，攻击间隔延长，攻击变为向前吹出平行的旋风，旋风伤害随行进距离正比增强并在行进三格后达到最大，使命中的第一个目标浮空1.8秒，并造成最高350%攻击力的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 45,
          "infinite": false,
          "spCost": 67,
          "initSp": 41,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 1.4,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_heyak_1",
          "name": "但为求索",
          "description": "下次攻击额外攻击一个目标并造成相当于攻击力240%的法术伤害，仅攻击到1名目标时使其浮空3秒 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.4,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_heyak_2",
          "name": "群星逶迤",
          "description": "攻击变为攻击力35%的9连发，随机攻击范围内的目标，每发有12%的概率使目标浮空1秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 32,
          "initSp": 22,
          "atkPct": 0,
          "atkScale": 0.35,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_heyak_3",
          "name": "博览者的狂语",
          "description": "攻击范围扩大，攻击间隔延长，攻击变为向前吹出平行的旋风，旋风伤害随行进距离正比增强并在行进三格后达到最大，使命中的第一个目标浮空2秒，并造成最高380%攻击力的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 45,
          "infinite": false,
          "spCost": 64,
          "initSp": 42,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 1.4,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4031_liesel",
    "profession": "CASTER",
    "subProfessionId": "splashcaster",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_liesel",
    "modules": [
      {
        "id": "uniequip_002_liesel",
        "name": "“暮约”",
        "typeIcon": "spc-y",
        "levels": {
          "1": {
            "flatAtk": 55,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 75,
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
              "生命上限 +75，攻击力 +55",
              "部署费用减少"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 75,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.3,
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
              "生命上限 +120，攻击力 +75",
              "部署费用减少",
              "执棒素养：攻击溅射范围内有大于或等于3个敌人时，使当次攻击造成的伤害提升至130%"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击溅射范围内有大于或等于3个敌人时，使当次攻击造成的伤害提升至130%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 638,
        "def": 101,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 2.9,
        "maxHp": 1174
      },
      "elite": {
        "atk": 745,
        "def": 119,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 2.9,
        "maxHp": 1442
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_liesel_1",
          "name": "合奏起拍",
          "description": "下一次攻击溅射范围扩大，造成相当于攻击力150%的法术伤害 可充能1次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 9,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.5,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_liesel_2",
          "name": "直到终曲",
          "description": "溅射范围扩大且立即对攻击范围内3个目标造成相当于攻击力130%的法术伤害，并使攻击到的所有敌人在6秒内每秒受到相当于复奏攻击力15%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 15,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.3,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        }
      ],
      "elite": [
        {
          "id": "skchr_liesel_1",
          "name": "合奏起拍",
          "description": "下一次攻击溅射范围扩大，造成相当于攻击力180%的法术伤害 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.8,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_liesel_2",
          "name": "直到终曲",
          "description": "溅射范围扩大且立即对攻击范围内3个目标造成相当于攻击力160%的法术伤害，并使攻击到的所有敌人在6秒内每秒受到相当于复奏攻击力30%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 13,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.6,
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
    "operatorId": "4037_demetr",
    "profession": "WARRIOR",
    "subProfessionId": "fighter",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_demetr",
    "modules": [
      {
        "id": "uniequip_002_demetr",
        "name": "实用的工具",
        "typeIcon": "fgt-y",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 10,
            "def": 0,
            "res": 0,
            "maxHp": 140,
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
              "生命上限 +140，攻击力 +50",
              "能够阻挡一个敌人，生命值高于50%时攻击速度+10"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 80,
            "atkPct": 0,
            "attackSpeed": 10,
            "def": 0,
            "res": 0,
            "maxHp": 230,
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
              "生命上限 +230，攻击力 +80",
              "能够阻挡一个敌人，生命值高于50%时攻击速度+10",
              "家族手段：攻击使目标在10秒内防御力降低8%（最多叠加5次），并且目标剩余生命值比例越低自身对其造成的伤害越高，在剩余20%以下生命值时伤害提高到最高142%"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击使目标在10秒内防御力降低8%（最多叠加5次），并且目标剩余生命值比例越低自身对其造成的伤害越高，在剩余20%以下生命值时伤害提高到最高142%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 490,
        "def": 298,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 0.78,
        "maxHp": 2152
      },
      "elite": {
        "atk": 566,
        "def": 336,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 0.78,
        "maxHp": 2466
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_demetr_1",
          "name": "家主的余裕",
          "description": "下次攻击对目标造成两次相当于攻击力180%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.8,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_demetr_2",
          "name": "军师的手段",
          "description": "攻击范围扩大，攻击速度+40，每次攻击对3名目标造成相当于攻击力155%的物理伤害；技能期间第一天赋使目标防御力降低的效果改为最多叠加8次，并且叠满后对目标造成持续的停顿效果",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 29,
          "initSp": 14,
          "atkPct": 0,
          "atkScale": 1.55,
          "attackSpeed": 40,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_demetr_3",
          "name": "清算",
          "description": "攻击力+110%，攻击速度+30，攻击时有35%的几率造成相当于攻击力140%的物理伤害；技能开启后立即选取自身周围一定范围内的一名地面目标，若其所在位置可部署，自身会移动至目标所在位置进行攻击；自身攻击的精英、领袖敌人被击倒，或自身持续1秒未进行攻击时，会立即重新选取目标 受到致命伤害时不撤退但会结束技能，技能结束后返回初始位置",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 42,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ],
      "elite": [
        {
          "id": "skchr_demetr_1",
          "name": "家主的余裕",
          "description": "下次攻击对目标造成两次相当于攻击力210%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_demetr_2",
          "name": "军师的手段",
          "description": "攻击范围扩大，攻击速度+60，每次攻击对3名目标造成相当于攻击力170%的物理伤害；技能期间第一天赋使目标防御力降低的效果改为最多叠加8次，并且叠满后对目标造成持续的停顿效果",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 26,
          "initSp": 14,
          "atkPct": 0,
          "atkScale": 1.7,
          "attackSpeed": 60,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_demetr_3",
          "name": "清算",
          "description": "攻击力+140%，攻击速度+40，攻击时有40%的几率造成相当于攻击力150%的物理伤害；技能开启后立即选取自身周围一定范围内的一名地面目标，若其所在位置可部署，自身会移动至目标所在位置进行攻击；自身攻击的精英、领袖敌人被击倒，或自身持续1秒未进行攻击时，会立即重新选取目标 受到致命伤害时不撤退但会结束技能，技能结束后返回初始位置",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 39,
          "initSp": 23,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ]
    }
  },
  {
    "operatorId": "4041_chnut",
    "profession": "MEDIC",
    "subProfessionId": "wandermedic",
    "position": "RANGED",
    "damageType": "heal",
    "defaultSkillIndex": 0,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_chnut",
    "modules": [
      {
        "id": "uniequip_002_chnut",
        "name": "地上巡旅纪念灯",
        "typeIcon": "wdm-x",
        "levels": {
          "1": {
            "flatAtk": 15,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 50,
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
              "生命上限 +50，攻击力 +15",
              "恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）"
            ],
            "notes": [
              "模组特性未完整模拟：恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）"
            ]
          },
          "3": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 70,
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
              "生命上限 +70，攻击力 +30",
              "恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）",
              "脚踏实地：治疗地面单位，元素损伤回复量提高27%"
            ],
            "notes": [
              "模组特性未完整模拟：恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）",
              "模组天赋未完整模拟：治疗地面单位，元素损伤回复量提高27%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 304,
        "def": 79,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 964
      },
      "elite": {
        "atk": 366,
        "def": 95,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1091
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_chnut_1",
          "name": "积微成著",
          "description": "立即进行一次治疗，并且该次治疗元素损伤回复量提升至200% 可以充能1次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 17,
          "initSp": 4,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_chnut_2",
          "name": "厚土迸发",
          "description": "攻击范围缩小，攻击速度+90，连续治疗同一目标时，治疗量和元素损伤回复量提高至120%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 82,
          "initSp": 25,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 90,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_chnut_1",
          "name": "积微成著",
          "description": "立即进行一次治疗，并且该次治疗元素损伤回复量提升至250% 可以充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 14,
          "initSp": 6,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_chnut_2",
          "name": "厚土迸发",
          "description": "攻击范围缩小，攻击速度+100，连续治疗同一目标时，治疗量和元素损伤回复量提高至135%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 74,
          "initSp": 30,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 100,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4042_lumen",
    "profession": "MEDIC",
    "subProfessionId": "healer",
    "position": "RANGED",
    "damageType": "heal",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_lumen",
    "modules": [
      {
        "id": "uniequip_002_lumen",
        "name": "纯铜单筒望远镜",
        "typeIcon": "wah-x",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +30",
              "自身获得抵抗且更不容易受到敌人的攻击"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击力 +45",
              "自身获得抵抗且更不容易受到敌人的攻击",
              "凡人之愿：治疗的目标获得5秒抵抗，若目标生命值高于75%则改为8秒抵抗"
            ],
            "notes": [
              "模组天赋未完整模拟：治疗的目标获得5秒抵抗，若目标生命值高于75%则改为8秒抵抗"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_lumen",
        "name": "“幸运”",
        "typeIcon": "WAH-Y",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 20,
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
              "攻击力 +30，防御力 +20",
              "拥有较大治疗范围，治疗较远目标时治疗量不再降低"
            ],
            "notes": [
              "模组特性未完整模拟：拥有较大治疗范围，治疗较远目标时治疗量不再降低"
            ]
          },
          "3": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 28,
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
              "攻击力 +45，防御力 +28",
              "拥有较大治疗范围，治疗较远目标时治疗量不再降低",
              "应急处理：攻击范围内的友方受到异常状态时，立刻治疗目标相当于流明攻击力100%的生命，该效果有10秒冷却时间"
            ],
            "notes": [
              "模组特性未完整模拟：拥有较大治疗范围，治疗较远目标时治疗量不再降低",
              "模组天赋未完整模拟：攻击范围内的友方受到异常状态时，立刻治疗目标相当于流明攻击力100%的生命，该效果有10秒冷却时间"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 432,
        "def": 88,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1569
      },
      "elite": {
        "atk": 504,
        "def": 103,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1739
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_lumen_1",
          "name": "沐雨",
          "description": "下次攻击使目标和周围的友军每秒受到相当于32%流明攻击力的治疗效果，持续4秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 12,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_lumen_2",
          "name": "沛霖",
          "description": "立刻恢复攻击范围内最多2名友方单位相当于攻击力160%的生命； 蓄力额外效果：并解除目标所受的异常状态",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 19,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_lumen_3",
          "name": "灯火不灭",
          "description": "攻击力+30%，攻击速度+20，优先治疗处于异常状态中的单位；只在治疗异常状态中的单位时会消耗子弹，使该次治疗量提升至攻击力的135%并解除目标所受的异常状态 攻击装有4发子弹，打完后技能结束（期间可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 61,
          "initSp": 0,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 20,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 4
        }
      ],
      "elite": [
        {
          "id": "skchr_lumen_1",
          "name": "沐雨",
          "description": "下次攻击使目标和周围的友军每秒受到相当于40%流明攻击力的治疗效果，持续5秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 11,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_lumen_2",
          "name": "沛霖",
          "description": "立刻恢复攻击范围内最多2名友方单位相当于攻击力200%的生命； 蓄力额外效果：并解除目标所受的异常状态",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 16,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_lumen_3",
          "name": "灯火不灭",
          "description": "攻击力+40%，攻击速度+20，优先治疗处于异常状态中的单位；只在治疗异常状态中的单位时会消耗子弹，使该次治疗量提升至攻击力的150%并解除目标所受的异常状态 攻击装有6发子弹，打完后技能结束（期间可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 57,
          "initSp": 0,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 20,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 6
        }
      ]
    }
  },
  {
    "operatorId": "4046_ebnhlz",
    "profession": "CASTER",
    "subProfessionId": "mystic",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_004_ebnhlz",
    "modules": [
      {
        "id": "uniequip_002_ebnhlz",
        "name": "源石骰子收纳盒",
        "typeIcon": "msc-x",
        "levels": {
          "1": {
            "flatAtk": 58,
            "atkPct": 0,
            "attackSpeed": 3,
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
              "攻击力 +58，攻击速度 +3",
              "攻击造成法术伤害，在找不到攻击目标时可以将攻击能量储存起来之后一齐发射（最多4个）"
            ],
            "notes": [],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 90,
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
            "damageScale": 1.43,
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
              "攻击力 +90，攻击速度 +5",
              "攻击造成法术伤害，在找不到攻击目标时可以将攻击能量储存起来之后一齐发射（最多4个）",
              "强弱法：储存的攻击能量造成的伤害提升至143%，可额外储存1份只用于攻击精英或领袖敌人的攻击能量"
            ],
            "notes": [
              "模组天赋未完整模拟：储存的攻击能量造成的伤害提升至143%，可额外储存1份只用于攻击精英或领袖敌人的攻击能量"
            ],
            "damageType": "arts"
          }
        }
      },
      {
        "id": "uniequip_003_ebnhlz",
        "name": "“乐理阐释者”",
        "typeIcon": "msc-y",
        "levels": {
          "1": {
            "flatAtk": 88,
            "atkPct": 0,
            "attackSpeed": 60,
            "def": 0,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击力 +88",
              "拥有已储存的攻击能量时，攻击速度+30"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 135,
            "atkPct": 0,
            "attackSpeed": 60,
            "def": 0,
            "res": 0,
            "maxHp": 175,
            "extraArtsScale": 0.2,
            "extraArtsHits": 1,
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
              "生命上限 +175，攻击力 +135",
              "拥有已储存的攻击能量时，攻击速度+30",
              "倚音：若攻击目标周围没有其他敌人，攻击对其额外造成相当于攻击力20%的法术伤害，反之则对其周围造成相当于攻击力36%的法术伤害"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_004_ebnhlz",
        "name": "朽坏传承",
        "typeIcon": "msc-d",
        "levels": {
          "1": {
            "flatAtk": 76,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 4,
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
              "攻击力 +76，法术抗性 +4",
              "造成法术伤害时附带相当于8%伤害的凋亡损伤"
            ],
            "notes": [
              "模组特性未完整模拟：造成法术伤害时附带相当于8%伤害的凋亡损伤"
            ]
          },
          "3": {
            "flatAtk": 124,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 5,
            "maxHp": 0,
            "extraArtsScale": 0.3,
            "extraArtsHits": 1,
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
              "攻击力 +124，法术抗性 +5",
              "造成法术伤害时附带相当于8%伤害的凋亡损伤",
              "倚音：若攻击目标周围没有其他敌人，攻击对其额外造成相当于攻击力30%的法术伤害；若攻击目标处于凋亡损伤爆发期间，攻击对其额外造成相当于攻击力30%的元素伤害"
            ],
            "notes": [
              "模组特性未完整模拟：造成法术伤害时附带相当于8%伤害的凋亡损伤"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 1134,
        "def": 120,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 3,
        "maxHp": 1359
      },
      "elite": {
        "atk": 1310,
        "def": 130,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 3,
        "maxHp": 1570
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_ebnhlz_1",
          "name": "渐快急板",
          "description": "攻击范围改变，攻击间隔大幅度缩短，每次攻击造成相当于攻击力35%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 5,
          "infinite": false,
          "spCost": 22,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 0.35,
          "attackSpeed": 0,
          "baseAttackTime": 0.2,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_ebnhlz_2",
          "name": "荒芜回响",
          "description": "消耗所有攻击能量，在攻击范围内的可放置地块召唤消耗能量数+1个旧日残影（持续30秒），残影在敌人接近时激活，对周围的敌人造成攻击力170%的法术伤害并以中等力度拖拽敌人至自身中心",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 15,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ebnhlz_3",
          "name": "寂静之声",
          "description": "攻击速度+50，攻击力+43%，只以精英或领袖敌人为攻击目标，第一天赋的伤害加成提升至原本的123% 可主动关闭技能（期间可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 24,
          "initSp": 6,
          "atkPct": 0.43,
          "atkScale": 1,
          "attackSpeed": 50,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_ebnhlz_1",
          "name": "渐快急板",
          "description": "攻击范围改变，攻击间隔大幅度缩短，每次攻击造成相当于攻击力40%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 5,
          "infinite": false,
          "spCost": 19,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 0.4,
          "attackSpeed": 0,
          "baseAttackTime": 0.2,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_ebnhlz_2",
          "name": "荒芜回响",
          "description": "消耗所有攻击能量，在攻击范围内的可放置地块召唤消耗能量数+1个旧日残影（持续30秒），残影在敌人接近时激活，对周围的敌人造成攻击力200%的法术伤害并以中等力度拖拽敌人至自身中心",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 14,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ebnhlz_3",
          "name": "寂静之声",
          "description": "攻击速度+60，攻击力+50%，只以精英或领袖敌人为攻击目标，第一天赋的伤害加成提升至原本的130% 可主动关闭技能（期间可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 22,
          "initSp": 8,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 60,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4047_pianst",
    "profession": "TANK",
    "subProfessionId": "artsprotector",
    "position": "MELEE",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_pianst",
    "modules": [
      {
        "id": "uniequip_002_pianst",
        "name": "“日复一日”",
        "typeIcon": "ast-x",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 35,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，防御力 +35",
              "技能开启时普通攻击会造成法术伤害，且攻击和受到攻击时对目标额外造成10％攻击力的法术伤害"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 57,
            "res": 0,
            "maxHp": 275,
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
              "生命上限 +275，防御力 +57",
              "技能开启时普通攻击会造成法术伤害，且攻击和受到攻击时对目标额外造成10％攻击力的法术伤害",
              "回声：法术抗性+10，每次受到法术攻击时对目标造成相当于车尔尼攻击力110%的法术伤害"
            ],
            "notes": [
              "模组天赋未完整模拟：法术抗性+10，每次受到法术攻击时对目标造成相当于车尔尼攻击力110%的法术伤害"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 500,
        "def": 461,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 2247
      },
      "elite": {
        "atk": 593,
        "def": 548,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 2900
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_pianst_1",
          "name": "纷飞十指",
          "description": "攻击力+35%，法术抗性+65%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 46,
          "initSp": 6,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_pianst_2",
          "name": "曲惊四座",
          "description": "生命上限+50%，自身更容易受到敌人攻击，每次受到攻击使自身攻击力提升+20%（最多10层），技能结束时对周围所有敌人造成相当于攻击力170%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 37,
          "initSp": 3,
          "atkPct": 0.2,
          "atkScale": 1.7,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        }
      ],
      "elite": [
        {
          "id": "skchr_pianst_1",
          "name": "纷飞十指",
          "description": "攻击力+50%，法术抗性+80%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 29,
          "infinite": false,
          "spCost": 42,
          "initSp": 12,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_pianst_2",
          "name": "曲惊四座",
          "description": "生命上限+70%，自身更容易受到敌人攻击，每次受到攻击使自身攻击力提升+24%（最多10层），技能结束时对周围所有敌人造成相当于攻击力190%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 34,
          "initSp": 6,
          "atkPct": 0.24,
          "atkScale": 1.9,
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
    "operatorId": "4054_malist",
    "profession": "CASTER",
    "subProfessionId": "funnel",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_malist",
    "modules": [
      {
        "id": "uniequip_002_malist",
        "name": "“新家园”",
        "typeIcon": "fun-y",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 60,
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
              "生命上限 +60，攻击力 +20",
              "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（最高造成干员120%攻击力的伤害）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 30,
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
              "生命上限 +100，攻击力 +30",
              "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（最高造成干员120%攻击力的伤害）",
              "忽有所悟：攻击时，30％几率当次攻击的攻击力提升至160％"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击时，30％几率当次攻击的攻击力提升至160％"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 268,
        "def": 100,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1064
      },
      "elite": {
        "atk": 307,
        "def": 115,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1315
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+27%，攻击速度+25",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 42,
          "initSp": 5,
          "atkPct": 0.27,
          "atkScale": 1,
          "attackSpeed": 25,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_malist_2",
          "name": "神工意匠",
          "description": "下次攻击造成相当于攻击力130%的法术伤害，并连续攻击两次 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 7,
          "initSp": 1,
          "atkPct": 0,
          "atkScale": 1.3,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 2,
          "ammo": null,
          "damageType": "arts"
        }
      ],
      "elite": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+34%，攻击速度+35",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 39,
          "initSp": 10,
          "atkPct": 0.34,
          "atkScale": 1,
          "attackSpeed": 35,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_malist_2",
          "name": "神工意匠",
          "description": "下次攻击造成相当于攻击力160%的法术伤害，并连续攻击两次 可充能3次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 2,
          "atkPct": 0,
          "atkScale": 1.6,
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
    "operatorId": "4055_bgsnow",
    "profession": "SNIPER",
    "subProfessionId": "closerange",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_003_bgsnow",
    "modules": [
      {
        "id": "uniequip_002_bgsnow",
        "name": "打字机色带",
        "typeIcon": "arc-y",
        "levels": {
          "1": {
            "flatAtk": 55,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 130,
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
              "生命上限 +130，攻击力 +55",
              "攻击正前方的敌人时攻击力提升至105%且无视其物理闪避"
            ],
            "notes": [
              "模组特性未完整模拟：攻击正前方的敌人时攻击力提升至105%且无视其物理闪避"
            ]
          },
          "3": {
            "flatAtk": 75,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 170,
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
              "生命上限 +170，攻击力 +75",
              "攻击正前方的敌人时攻击力提升至105%且无视其物理闪避",
              "自动打字机：可使用一个持续25秒属性更强的“打字机”，“打字机”拥有和自己一样的技能，拥有独立的再部署时间"
            ],
            "notes": [
              "模组特性未完整模拟：攻击正前方的敌人时攻击力提升至105%且无视其物理闪避",
              "模组天赋未完整模拟：可使用一个持续25秒属性更强的“打字机”，“打字机”拥有和自己一样的技能，拥有独立的再部署时间"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_bgsnow",
        "name": "仪式感",
        "typeIcon": "arc-x",
        "levels": {
          "1": {
            "flatAtk": 80,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 10,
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
              "攻击力 +80，防御力 +10",
              "再部署时间减少"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 120,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 16,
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
              "攻击力 +120，防御力 +16",
              "再部署时间减少",
              "弱点速记：“打字机”的攻击会使命中目标的防御力下降28%，持续4秒；若“打字机”放在鸿雪周围八格则效果提升至33%"
            ],
            "notes": [
              "模组天赋未完整模拟：“打字机”的攻击会使命中目标的防御力下降28%，持续4秒；若“打字机”放在鸿雪周围八格则效果提升至33%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 674,
        "def": 140,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1369
      },
      "elite": {
        "atk": 808,
        "def": 175,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1656
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_bgsnow_1",
          "name": "抑扬格",
          "description": "攻击力+35%，攻击时，30%几率当次攻击的攻击力提升至145% 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 29,
          "initSp": 0,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_bgsnow_2",
          "name": "点题",
          "description": "被动效果：携带此技能时，“打字机”的再部署时间缩短至65% 主动开启：立即对前方进行3次攻击，每次造成自身攻击力180%的物理伤害 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 11,
          "initSp": 3,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_bgsnow_3",
          "name": "锐笔速写",
          "description": "攻击范围扩大，攻击间隔缩短，每次攻击的攻击力提升至155%（对正前方3格提升至185%）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 26,
          "infinite": false,
          "spCost": 42,
          "initSp": 17,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.6,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_bgsnow_1",
          "name": "抑扬格",
          "description": "攻击力+50%，攻击时，30%几率当次攻击的攻击力提升至160% 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 25,
          "initSp": 0,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_bgsnow_2",
          "name": "点题",
          "description": "被动效果：携带此技能时，“打字机”的再部署时间缩短至60% 主动开启：立即对前方进行3次攻击，每次造成自身攻击力200%的物理伤害 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 10,
          "initSp": 6,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_bgsnow_3",
          "name": "锐笔速写",
          "description": "攻击范围扩大，攻击间隔缩短，每次攻击的攻击力提升至170%（对正前方3格提升至215%）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 39,
          "initSp": 19,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.6,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4058_pepe",
    "profession": "WARRIOR",
    "subProfessionId": "hammer",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_pepe",
    "modules": [
      {
        "id": "uniequip_002_pepe",
        "name": "晴雨",
        "typeIcon": "ham-x",
        "levels": {
          "1": {
            "flatAtk": 87,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +87",
              "溅射范围内有大于或等于3个敌人时，使当次攻击力提升至115%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 113,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 300,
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
              "生命上限 +300，攻击力 +113",
              "溅射范围内有大于或等于3个敌人时，使当次攻击力提升至115%",
              "往昔传承：技能期间每击倒1名敌人，技能结束时获得2点技力，至多回复17点"
            ],
            "notes": [
              "模组天赋未完整模拟：技能期间每击倒1名敌人，技能结束时获得2点技力，至多回复17点"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_pepe",
        "name": "佩佩特限证章",
        "typeIcon": "ra-a",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 80,
            "res": 0,
            "maxHp": 250,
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
              "生命上限 +250，攻击力 +50，防御力 +80",
              "在生息演算中，若携带资源，则再部署时间大幅度减少"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 85,
            "atkPct": 0.16,
            "attackSpeed": 0,
            "def": 135,
            "res": 0,
            "maxHp": 350,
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
              "生命上限 +350，攻击力 +85，防御力 +135",
              "在生息演算中，若携带资源，则再部署时间大幅度减少",
              "弥漫莲香：在场时，所有【近卫】干员的攻击力+16%，在生息演算中，部署时获得宝箱处的视野，每次攻击对所有近卫干员所在位置产生相当于攻击力50%的余震，主目标为资源时，对所有相连的资源也产生一次相当于攻击力50%的余震（最多触发10次）"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 1083,
        "def": 328,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.8,
        "maxHp": 2223
      },
      "elite": {
        "atk": 1220,
        "def": 367,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.8,
        "maxHp": 2639
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_pepe_1",
          "name": "盖戳！",
          "description": "下次攻击造成相当于攻击力190%的物理伤害，处于异常状态时可以释放技能并清除异常状态 可充能1次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 7,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.9,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_pepe_2",
          "name": "阻遏混乱锤",
          "description": "攻击范围扩大，攻击力+55%，攻击速度+50，随机攻击范围内的目标 每次使用时，使后续开启技能的攻击速度额外+25，最多叠加2层",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 34,
          "initSp": 14,
          "atkPct": 0.55,
          "atkScale": 1,
          "attackSpeed": 50,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_pepe_3",
          "name": "时光震荡",
          "description": "攻击间隔略微增大，攻击力+150%，攻击使命中的目标晕眩0.8秒，对主目标提升至1秒，每次攻击后使溅射范围扩大且攻击力额外+13%，最多叠加4层",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 57,
          "initSp": 30,
          "atkPct": 1.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.2,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_pepe_1",
          "name": "盖戳！",
          "description": "下次攻击造成相当于攻击力230%的物理伤害，处于异常状态时可以释放技能并清除异常状态 可充能1次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.3,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_pepe_2",
          "name": "阻遏混乱锤",
          "description": "攻击范围扩大，攻击力+70%，攻击速度+70，随机攻击范围内的目标 每次使用时，使后续开启技能的攻击速度额外+30，最多叠加2层",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 28,
          "initSp": 16,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 70,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_pepe_3",
          "name": "时光震荡",
          "description": "攻击间隔略微增大，攻击力+180%，攻击使命中的目标晕眩0.8秒，对主目标提升至1.5秒，每次攻击后使溅射范围扩大且攻击力额外+16%，最多叠加4层",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 51,
          "initSp": 32,
          "atkPct": 1.8,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.2,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4064_mlynar",
    "profession": "WARRIOR",
    "subProfessionId": "librator",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_mlynar",
    "modules": [
      {
        "id": "uniequip_002_mlynar",
        "name": "“鞘中人”",
        "typeIcon": "lib-x",
        "levels": {
          "1": {
            "flatAtk": 18,
            "atkPct": 0,
            "attackSpeed": 5,
            "def": 0,
            "res": 0,
            "maxHp": 225,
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
              "生命上限 +225，攻击力 +18，攻击速度 +5",
              "部署后获得+100%加成"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 7,
            "def": 0,
            "res": 0,
            "maxHp": 360,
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
              "生命上限 +360，攻击力 +35，攻击速度 +7",
              "部署后获得+100%加成",
              "游侠：攻击敌人时攻击力提升至120%。周围存在3名及以上敌人时攻击力提升至125%且受到的伤害减少25%"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击敌人时攻击力提升至120%。周围存在3名及以上敌人时攻击力提升至125%且受到的伤害减少25%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 301,
        "def": 426,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 3241
      },
      "elite": {
        "atk": 337,
        "def": 476,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 3682
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_mlynar_1",
          "name": "未声张的怒火",
          "description": "攻击造成相当于145%攻击力的物理伤害，防御力+30%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 35,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1.45,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_mlynar_2",
          "name": "未宽解的悲哀",
          "description": "攻击间隔延长，攻击范围扩大，攻击造成相当于130%攻击力的二连击。 技能期间若击倒敌人，技能结束时特性效果不重置，可主动关闭（期间可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 35,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1.3,
          "attackSpeed": 0,
          "baseAttackTime": 0.3,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_mlynar_3",
          "name": "未照耀的荣光",
          "description": "攻击范围扩大，特性提升至2倍（每击倒一名敌人时特性倍率-10%），攻击对5个目标造成相当于125%攻击力的物理伤害。范围内所有敌人受到卡西米尔干员攻击时额外附带玛恩纳10%攻击力的真实伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 26,
          "infinite": false,
          "spCost": 50,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1.25,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_mlynar_1",
          "name": "未声张的怒火",
          "description": "攻击造成相当于170%攻击力的物理伤害，防御力+40%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 30,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1.7,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_mlynar_2",
          "name": "未宽解的悲哀",
          "description": "攻击间隔延长，攻击范围扩大，攻击造成相当于160%攻击力的二连击。 技能期间若击倒敌人，技能结束时特性效果不重置，可主动关闭（期间可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 30,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1.6,
          "attackSpeed": 0,
          "baseAttackTime": 0.3,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_mlynar_3",
          "name": "未照耀的荣光",
          "description": "攻击范围扩大，特性提升至2倍（每击倒一名敌人时特性倍率-10%），攻击对5个目标造成相当于150%攻击力的物理伤害。范围内所有敌人受到卡西米尔干员攻击时额外附带玛恩纳11%攻击力的真实伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 26,
          "infinite": false,
          "spCost": 45,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1.5,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4065_judge",
    "profession": "TANK",
    "subProfessionId": "unyield",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_judge",
    "modules": [
      {
        "id": "uniequip_002_judge",
        "name": "通往未来的荆棘之路",
        "typeIcon": "uny-x",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 15,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +35，防御力 +15",
              "受到来自自身阻挡单位的伤害降低15%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 33,
            "res": 0,
            "maxHp": 300,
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
              "生命上限 +300，攻击力 +50，防御力 +33",
              "受到来自自身阻挡单位的伤害降低15%",
              "律法卫士：部署后立即获得相当于生命上限70%的屏障，每击倒一名敌人时获得相当于生命上限12%的屏障（最多不超过生命上限300%）"
            ],
            "notes": [
              "模组天赋未完整模拟：部署后立即获得相当于生命上限70%的屏障，每击倒一名敌人时获得相当于生命上限12%的屏障（最多不超过生命上限300%）"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_judge",
        "name": "“无罪”",
        "typeIcon": "uny-y",
        "levels": {
          "1": {
            "flatAtk": 60,
            "atkPct": 0.08,
            "attackSpeed": 0,
            "def": 48,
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
              "攻击力 +60，防御力 +48",
              "周围8格没有友方干员时攻击力和防御力+8%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 85,
            "atkPct": 0.08,
            "attackSpeed": 0,
            "def": 70,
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
              "攻击力 +85，防御力 +70",
              "周围8格没有友方干员时攻击力和防御力+8%",
              "荆棘环身：拥有来源于自身的屏障时，每次受到攻击对目标造成相当于斥罪攻击力58%的法术伤害"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 683,
        "def": 474,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 2960
      },
      "elite": {
        "atk": 811,
        "def": 568,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 3686
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_judge_1",
          "name": "一锤定音",
          "description": "下次攻击额外造成相当于攻击力160%的法术伤害 蓄力额外效果：攻击时攻击力提升至180%并使目标晕眩3秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_judge_2",
          "name": "坚心苦修",
          "description": "停止攻击，获得40%的庇护，每秒对周围所有地面敌人造成相当于攻击力90%的法术伤害，技能期间第一天赋的屏障获取效果提升60%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 37,
          "initSp": 12,
          "atkPct": 0,
          "atkScale": 0.9,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_judge_3",
          "name": "披荆斩棘",
          "description": "立即获得相当于生命上限70%的屏障，攻击间隔增大，攻击力+260%，自身更容易受到敌人攻击",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 27,
          "initSp": 0,
          "atkPct": 2.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.9,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_judge_1",
          "name": "一锤定音",
          "description": "下次攻击额外造成相当于攻击力180%的法术伤害 蓄力额外效果：攻击时攻击力提升至180%并使目标晕眩3秒",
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
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_judge_2",
          "name": "坚心苦修",
          "description": "停止攻击，获得50%的庇护，每秒对周围所有地面敌人造成相当于攻击力110%的法术伤害，技能期间第一天赋的屏障获取效果提升80%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 34,
          "initSp": 14,
          "atkPct": 0,
          "atkScale": 1.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_judge_3",
          "name": "披荆斩棘",
          "description": "立即获得相当于生命上限100%的屏障，攻击间隔增大，攻击力+320%，自身更容易受到敌人攻击",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 24,
          "initSp": 0,
          "atkPct": 3.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.9,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4066_highmo",
    "profession": "WARRIOR",
    "subProfessionId": "reaper",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_highmo",
    "modules": [
      {
        "id": "uniequip_002_highmo",
        "name": "“启航”",
        "typeIcon": "rea-x",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 4,
            "def": 0,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击速度 +4",
              "无法被友方角色治疗，攻击造成群体伤害，每攻击到一个敌人回复自身60生命，最大生效数等于阻挡数"
            ],
            "notes": [
              "模组特性未完整模拟：无法被友方角色治疗，攻击造成群体伤害，每攻击到一个敌人回复自身60生命，最大生效数等于阻挡数"
            ]
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 6,
            "def": 0,
            "res": 0,
            "maxHp": 300,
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
              "生命上限 +300，攻击速度 +6",
              "无法被友方角色治疗，攻击造成群体伤害，每攻击到一个敌人回复自身60生命，最大生效数等于阻挡数",
              "收割，给养：每攻击到一个敌人回复自身40元素损伤，最大生效数等于阻挡数"
            ],
            "notes": [
              "模组特性未完整模拟：无法被友方角色治疗，攻击造成群体伤害，每攻击到一个敌人回复自身60生命，最大生效数等于阻挡数",
              "模组天赋未完整模拟：每攻击到一个敌人回复自身40元素损伤，最大生效数等于阻挡数"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 569,
        "def": 385,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1759
      },
      "elite": {
        "atk": 644,
        "def": 437,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 2029
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_highmo_1",
          "name": "回首，断舍",
          "description": "下次攻击的攻击力提升至120%，并连续攻击两次",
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
          "id": "skchr_highmo_2",
          "name": "泡影，殆尽",
          "description": "攻击力+40%，获得45%的物理闪避，攻击范围内有敌人倒下时，恢复自身最大生命值的6%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 37,
          "initSp": 12,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_highmo_1",
          "name": "回首，断舍",
          "description": "下次攻击的攻击力提升至135%，并连续攻击两次",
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
          "id": "skchr_highmo_2",
          "name": "泡影，殆尽",
          "description": "攻击力+50%，获得50%的物理闪避，攻击范围内有敌人倒下时，恢复自身最大生命值的7%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 34,
          "initSp": 14,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4072_ironmn",
    "profession": "SUPPORT",
    "subProfessionId": "craftsman",
    "position": "MELEE",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_ironmn",
    "modules": [
      {
        "id": "uniequip_002_ironmn",
        "name": "铁钳号·爬行者",
        "typeIcon": "cra-x",
        "levels": {
          "1": {
            "flatAtk": 25,
            "atkPct": 0,
            "attackSpeed": 5,
            "def": 25,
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
              "攻击力 +25，防御力 +25，攻击速度 +5",
              "<支援装置>的持有上限+1且部署费用减少"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 5,
            "def": 45,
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
              "攻击力 +45，防御力 +45，攻击速度 +5",
              "<支援装置>的持有上限+1且部署费用减少",
              "节约经费：当白铁周围8格存在自身装置时技力回复速度+0.2/秒，当这些装置损毁时有90%的几率回收使白铁额外获得1个装置"
            ],
            "notes": [
              "模组天赋未完整模拟：当白铁周围8格存在自身装置时技力回复速度+0.2/秒，当这些装置损毁时有90%的几率回收使白铁额外获得1个装置"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_ironmn",
        "name": "海布里印记",
        "typeIcon": "cra-y",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 45,
            "res": 0,
            "maxHp": 260,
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
              "生命上限 +260，防御力 +45",
              "<支援装置>的再部署时间减少"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 12,
            "def": 60,
            "res": 0,
            "maxHp": 400,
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
              "生命上限 +400，防御力 +60",
              "<支援装置>的再部署时间减少",
              "战地工程师：可以携带3个<支援装置>(最多可部署2个)，效果根据技能改变而改变，自身装置天赋生效的干员攻击速度+6（此效果不受技能影响）"
            ],
            "notes": [
              "模组天赋未完整模拟：可以携带3个<支援装置>(最多可部署2个)，效果根据技能改变而改变，自身装置天赋生效的干员攻击速度+6（此效果不受技能影响）"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 492,
        "def": 354,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 2042
      },
      "elite": {
        "atk": 559,
        "def": 398,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 2493
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_ironmn_1",
          "name": "极致火力",
          "description": "携带此技能时：装置使一名我方干员的攻击力+12% 开启时立即获得一个装置，攻击造成相当于140%的物理伤害，装置效果提升至2.5倍 技能结束时所有场上的装置被销毁",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 50,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1.4,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ironmn_2",
          "name": "高效补给",
          "description": "携带此技能时：装置使一名我方干员每3.5秒获得1点技力 攻击力+25%，防御力+25%，攻击所有阻挡的敌人，装置强化为每2.5秒使目标获得1点技力但生命流失翻倍。 技能结束时获得一个装置",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 60,
          "initSp": 20,
          "atkPct": 0.25,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ironmn_3",
          "name": "铁钳号·原型机",
          "description": "携带此技能时：装置可被我方干员攻击但不会受伤，可通过技能造成群体物理伤害但会流失生命 开启时立即获得一个装置，攻击力+25%，攻击速度+25",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 45,
          "initSp": 15,
          "atkPct": 0.25,
          "atkScale": 1,
          "attackSpeed": 25,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_ironmn_1",
          "name": "极致火力",
          "description": "携带此技能时：装置使一名我方干员的攻击力+12% 开启时立即获得一个装置，攻击造成相当于170%的物理伤害，装置效果提升至3倍 技能结束时所有场上的装置被销毁",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 17,
          "infinite": false,
          "spCost": 45,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1.7,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ironmn_2",
          "name": "高效补给",
          "description": "携带此技能时：装置使一名我方干员每3.5秒获得1点技力 攻击力+40%，防御力+40%，攻击所有阻挡的敌人，装置强化为每2秒使目标获得1点技力但生命流失翻倍。 技能结束时获得一个装置",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 55,
          "initSp": 20,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ironmn_3",
          "name": "铁钳号·原型机",
          "description": "携带此技能时：装置可被我方干员攻击但不会受伤，可通过技能造成群体物理伤害但会流失生命 开启时立即获得一个装置，攻击力+40%，攻击速度+40",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 40,
          "initSp": 20,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 40,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4078_bdhkgt",
    "profession": "SNIPER",
    "subProfessionId": "aoesniper",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_bdhkgt",
    "modules": [
      {
        "id": "uniequip_002_bdhkgt",
        "name": "小石头",
        "typeIcon": "art-y",
        "levels": {
          "1": {
            "flatAtk": 37,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 100,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 100,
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
              "生命上限 +100，攻击力 +37",
              "攻击时无视敌人100点的防御力"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0.18,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 180,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 100,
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
              "生命上限 +180，攻击力 +65",
              "攻击时无视敌人100点的防御力",
              "初出荒野：首次部署时，攻击力+18%，费用-3"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 632,
        "def": 94,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.8,
        "maxHp": 1282
      },
      "elite": {
        "atk": 777,
        "def": 109,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.8,
        "maxHp": 1546
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_bdhkgt_1",
          "name": "探前路",
          "description": "攻击力+40%，攻击速度+20",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 30,
          "initSp": 5,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 20,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_bdhkgt_2",
          "name": "掷旧尘",
          "description": "停止攻击，向前掷出飞轮，飞轮到达位置后停止，溅射范围扩大，飞轮对周围所有敌人每秒造成相当于攻击力100%的物理伤害，并使敌人移动速度-",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 15,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ],
      "elite": [
        {
          "id": "skchr_bdhkgt_1",
          "name": "探前路",
          "description": "攻击力+55%，攻击速度+20",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 30,
          "initSp": 10,
          "atkPct": 0.55,
          "atkScale": 1,
          "attackSpeed": 20,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_bdhkgt_2",
          "name": "掷旧尘",
          "description": "停止攻击，向前掷出飞轮，飞轮到达位置后停止，溅射范围扩大，飞轮对周围所有敌人每秒造成相当于攻击力120%的物理伤害，并使敌人移动速度-",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 12,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ]
    }
  },
  {
    "operatorId": "4082_qiubai",
    "profession": "WARRIOR",
    "subProfessionId": "lord",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_qiubai",
    "modules": [
      {
        "id": "uniequip_002_qiubai",
        "name": "雪浸过的斗笠",
        "typeIcon": "lor-x",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 5,
            "def": 20,
            "res": 0,
            "maxHp": 0,
            "extraArtsScale": 0.1,
            "extraArtsHits": 1,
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
              "攻击力 +35，防御力 +20，攻击速度 +5",
              "攻击附带10%攻击力的法术伤害"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 55,
            "atkPct": 0,
            "attackSpeed": 7,
            "def": 45,
            "res": 0,
            "maxHp": 0,
            "extraArtsScale": 0.1,
            "extraArtsHits": 1,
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
              "攻击力 +55，防御力 +45，攻击速度 +7",
              "攻击附带10%攻击力的法术伤害",
              "入隙：攻击处于停顿、束缚的敌人时，额外造成相当于攻击力45%的法术伤害，目标同时处于停顿和束缚时该伤害提升至原本的1.2倍"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_qiubai",
        "name": "欲雪时",
        "typeIcon": "lor-y",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 17,
            "def": 0,
            "res": 0,
            "maxHp": 190,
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
              "生命上限 +190，攻击力 +30，攻击速度 +5",
              "攻击范围内存在2名及以上敌人时攻击速度+12"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 19,
            "def": 0,
            "res": 0,
            "maxHp": 280,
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
              "生命上限 +280，攻击力 +50，攻击速度 +7",
              "攻击范围内存在2名及以上敌人时攻击速度+12",
              "落英：攻击时有25%的几率使目标束缚1.5秒，首次命中敌人时提升至100%且束缚时间提升至3秒"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击时有25%的几率使目标束缚1.5秒，首次命中敌人时提升至100%且束缚时间提升至3秒"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 581,
        "def": 333,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1959
      },
      "elite": {
        "atk": 672,
        "def": 379,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 2304
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_qiubai_1",
          "name": "留羽",
          "description": "下次攻击使目标束缚2秒，该次束缚结束时对目标和附近的所有敌人造成相当于攻击力210%的法术伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 2,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_qiubai_2",
          "name": "承影",
          "description": "对前方范围内的地面敌人造成攻击力195%的法术伤害；攻击范围改变，攻击力+75%，攻击范围内的地面敌人停顿；技能结束时对范围内的地面敌人造成攻击力195%的物理伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 5,
          "infinite": false,
          "spCost": 13,
          "initSp": 2,
          "atkPct": 0.75,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_qiubai_3",
          "name": "问雪",
          "description": "攻击范围扩大，攻击力+30%，伤害类型变为法术，额外攻击2个目标，远程攻击不再降低伤害，每次攻击使自身攻击速度+10（最多叠加5次）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 61,
          "initSp": 34,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 10,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        }
      ],
      "elite": [
        {
          "id": "skchr_qiubai_1",
          "name": "留羽",
          "description": "下次攻击使目标束缚2.5秒，该次束缚结束时对目标和附近的所有敌人造成相当于攻击力240%的法术伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 2.5,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_qiubai_2",
          "name": "承影",
          "description": "对前方范围内的地面敌人造成攻击力240%的法术伤害；攻击范围改变，攻击力+90%，攻击范围内的地面敌人停顿；技能结束时对范围内的地面敌人造成攻击力240%的物理伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 5,
          "infinite": false,
          "spCost": 12,
          "initSp": 4,
          "atkPct": 0.9,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_qiubai_3",
          "name": "问雪",
          "description": "攻击范围扩大，攻击力+40%，伤害类型变为法术，额外攻击2个目标，远程攻击不再降低伤害，每次攻击使自身攻击速度+13（最多叠加6次）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 58,
          "initSp": 38,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 13,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        }
      ]
    }
  },
  {
    "operatorId": "4088_hodrer",
    "profession": "WARRIOR",
    "subProfessionId": "crusher",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_hodrer",
    "modules": [
      {
        "id": "uniequip_002_hodrer",
        "name": "新的生活",
        "typeIcon": "cru-x",
        "levels": {
          "1": {
            "flatAtk": 92,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 290,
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
              "生命上限 +290，攻击力 +92",
              "受到的治疗效果提升20%"
            ],
            "notes": [
              "模组特性未完整模拟：受到的治疗效果提升20%"
            ]
          },
          "3": {
            "flatAtk": 130,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 450,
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
              "生命上限 +450，攻击力 +130",
              "受到的治疗效果提升20%",
              "余火之氅：使自身与身后一格的友军获得28%的庇护，且造成的物理伤害提升10%"
            ],
            "notes": [
              "模组特性未完整模拟：受到的治疗效果提升20%",
              "模组天赋未完整模拟：使自身与身后一格的友军获得28%的庇护，且造成的物理伤害提升10%"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_hodrer",
        "name": "笔迹",
        "typeIcon": "cru-y",
        "levels": {
          "1": {
            "flatAtk": 110,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 300,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.1,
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
              "生命上限 +300，攻击力 +110",
              "对被阻挡的敌人伤害提升至110%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 160,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 400,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.1,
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
              "生命上限 +400，攻击力 +160",
              "对被阻挡的敌人伤害提升至110%",
              "及锋而试：攻击敌人时攻击力提升至130%，若目标处于晕眩、束缚则改为提升至160%，且对阻挡的敌人首次造成伤害时对其造成2.5秒晕眩效果"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击敌人时攻击力提升至130%，若目标处于晕眩、束缚则改为提升至160%，且对阻挡的敌人首次造成伤害时对其造成2.5秒晕眩效果"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 1323,
        "def": 0,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.5,
        "maxHp": 4670
      },
      "elite": {
        "atk": 1491,
        "def": 0,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.5,
        "maxHp": 5544
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_hodrer_1",
          "name": "重锋不熄",
          "description": "下次攻击造成相当于攻击力180%的物理伤害，并回复自身15%的生命",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.8,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_hodrer_2",
          "name": "余烬重荷",
          "description": "被动效果：攻击力+16% 主动触发可以在下列状态和初始状态间切换： 攻击间隔略微增大，阻挡数+1，攻击使目标晕眩1秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 9,
          "initSp": 0,
          "atkPct": 0.16,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.5,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_hodrer_3",
          "name": "死境硝烟",
          "description": "每秒流失100点生命，并使自身攻击过和攻击过自身的敌人每秒受到200点真实伤害；攻击距离+1，生命上限+30%，攻击力+60%，每次攻击回复自身5%的生命且有25%概率使目标晕眩3秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 70,
          "infinite": false,
          "spCost": 70,
          "initSp": 40,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_hodrer_1",
          "name": "重锋不熄",
          "description": "下次攻击造成相当于攻击力200%的物理伤害，并回复自身20%的生命",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_hodrer_2",
          "name": "余烬重荷",
          "description": "被动效果：攻击力+28% 主动触发可以在下列状态和初始状态间切换： 攻击间隔略微增大，阻挡数+1，攻击使目标晕眩1秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 0.28,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.5,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_hodrer_3",
          "name": "死境硝烟",
          "description": "每秒流失100点生命，并使自身攻击过和攻击过自身的敌人每秒受到200点真实伤害；攻击距离+1，生命上限+45%，攻击力+90%，每次攻击回复自身5%的生命且有25%概率使目标晕眩4秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 70,
          "infinite": false,
          "spCost": 60,
          "initSp": 40,
          "atkPct": 0.9,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4098_vvana",
    "profession": "WARRIOR",
    "subProfessionId": "artsfghter",
    "position": "MELEE",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_vvana",
    "modules": [
      {
        "id": "uniequip_002_vvana",
        "name": "目不能及之处",
        "typeIcon": "aft-d",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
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
              "攻击灼燃损伤爆发期间的目标时额外造成攻击力15%的元素伤害"
            ],
            "notes": [
              "模组特性未完整模拟：攻击灼燃损伤爆发期间的目标时额外造成攻击力15%的元素伤害"
            ]
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 0,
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
              "攻击灼燃损伤爆发期间的目标时额外造成攻击力15%的元素伤害",
              "燃烛施明：造成的法术伤害+8%，受到的物理和法术伤害-8%，攻击附带相当于9%伤害的灼燃损伤。攻击范围内存在精英或领袖敌人时，该效果提升至2倍"
            ],
            "notes": [
              "模组特性未完整模拟：攻击灼燃损伤爆发期间的目标时额外造成攻击力15%的元素伤害",
              "模组天赋未完整模拟：造成的法术伤害+8%，受到的物理和法术伤害-8%，攻击附带相当于9%伤害的灼燃损伤。攻击范围内存在精英或领袖敌人时，该效果提升至2倍"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_vvana",
        "name": "“最后一行”",
        "typeIcon": "aft-y",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 30,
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
              "生命上限 +240，攻击力 +30，防御力 +30",
              "自身阻挡的敌人受到10%的法术脆弱效果"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 45,
            "res": 0,
            "maxHp": 300,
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
              "生命上限 +300，攻击力 +45，防御力 +45",
              "自身阻挡的敌人受到10%的法术脆弱效果",
              "散华：攻击精英或领袖敌人时，有25%概率获得一层仅抵挡近战攻击的护盾（最多2层）"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击精英或领袖敌人时，有25%概率获得一层仅抵挡近战攻击的护盾（最多2层）"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 523,
        "def": 371,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 2219
      },
      "elite": {
        "atk": 605,
        "def": 421,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 2684
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_vvana_1",
          "name": "光影迅捷剑",
          "description": "下次攻击的攻击力提高至155%，并连续攻击两次； 蓄力额外效果：攻击距离+2，改为连续攻击三次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.55,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_vvana_2",
          "name": "烛燃影息",
          "description": "攻击力+20%，防御力+80%，阻挡数+1，同时攻击阻挡的所有敌人。每次攻击有20%的概率变为130%攻击力的二连击，并偷取目标25点攻击速度（最多25点，持续至技能结束或薇薇安娜离场）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 28,
          "infinite": false,
          "spCost": 32,
          "initSp": 9,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_vvana_3",
          "name": "“明灭”",
          "description": "攻击间隔延长，攻击力+55%，防御力+40%，法术抗性+15，攻击变为二连击，第二天赋的触发几率提升至1.8倍，优先攻击精英或领袖敌人 第二次及以后使用时，攻击距离+2，攻击变为三连击，持续时间延长至25秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 32,
          "initSp": 9,
          "atkPct": 0.55,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.5,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_vvana_1",
          "name": "光影迅捷剑",
          "description": "下次攻击的攻击力提高至170%，并连续攻击两次； 蓄力额外效果：攻击距离+2，改为连续攻击三次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.7,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_vvana_2",
          "name": "烛燃影息",
          "description": "攻击力+30%，防御力+110%，阻挡数+1，同时攻击阻挡的所有敌人。每次攻击有20%的概率变为140%攻击力的二连击，并偷取目标30点攻击速度（最多30点，持续至技能结束或薇薇安娜离场）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 30,
          "initSp": 12,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_vvana_3",
          "name": "“明灭”",
          "description": "攻击间隔延长，攻击力+75%，防御力+60%，法术抗性+20，攻击变为二连击，第二天赋的触发几率提升至2倍，优先攻击精英或领袖敌人 第二次及以后使用时，攻击距离+2，攻击变为三连击，持续时间延长至25秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 30,
          "initSp": 12,
          "atkPct": 0.75,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.5,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4114_harold",
    "profession": "MEDIC",
    "subProfessionId": "wandermedic",
    "position": "RANGED",
    "damageType": "heal",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_harold",
    "modules": [
      {
        "id": "uniequip_002_harold",
        "name": "腿部护理套装",
        "typeIcon": "wdm-x",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 70,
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
              "生命上限 +70，攻击力 +20",
              "恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）"
            ],
            "notes": [
              "模组特性未完整模拟：恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）"
            ]
          },
          "3": {
            "flatAtk": 32,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 90,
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
              "生命上限 +90，攻击力 +32",
              "恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）",
              "我即军营：攻击范围内元素损伤累计超过一半的目标受到的元素损伤降低23%"
            ],
            "notes": [
              "模组特性未完整模拟：恢复友方单位生命，并回复相当于攻击力60%的元素损伤（可以回复未受伤友方单位的元素损伤）",
              "模组天赋未完整模拟：攻击范围内元素损伤累计超过一半的目标受到的元素损伤降低23%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 295,
        "def": 78,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1176
      },
      "elite": {
        "atk": 361,
        "def": 94,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1338
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_heal_up[3]",
          "name": "治疗强化·γ型",
          "description": "攻击力+55%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 35,
          "initSp": 20,
          "atkPct": 0.55,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_harold_2",
          "name": "重症优先",
          "description": "攻击速度+55，优先治疗元素损伤最严重的目标。治疗元素损伤累计超过一半的目标时，元素损伤回复量提升至160%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 37,
          "initSp": 13,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 55,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_heal_up[3]",
          "name": "治疗强化·γ型",
          "description": "攻击力+70%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 32,
          "initSp": 20,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_harold_2",
          "name": "重症优先",
          "description": "攻击速度+80，优先治疗元素损伤最严重的目标。治疗元素损伤累计超过一半的目标时，元素损伤回复量提升至200%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 35,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 80,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4116_blkkgt",
    "profession": "WARRIOR",
    "subProfessionId": "sword",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_blkkgt",
    "modules": [
      {
        "id": "uniequip_002_blkkgt",
        "name": "“过往的注脚”",
        "typeIcon": "swo-x",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 35,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击力 +35，防御力 +35",
              "技能造成的伤害提升10%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 50,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +50，防御力 +50",
              "技能造成的伤害提升10%",
              "“天生的武者”：造成伤害时有10%的几率攻击力提升至170%，并使目标战栗5秒"
            ],
            "notes": [
              "模组天赋未完整模拟：造成伤害时有10%的几率攻击力提升至170%，并使目标战栗5秒"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_blkkgt",
        "name": "新合同",
        "typeIcon": "swo-y",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 100,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 70,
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
              "生命上限 +100，攻击力 +50",
              "攻击时无视敌人70点的防御力"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 80,
            "atkPct": 0.08,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 150,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0.33,
            "defPenetrateFixed": 70,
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
              "生命上限 +150，攻击力 +80",
              "攻击时无视敌人70点的防御力",
              "活着的传奇：攻击力+8%，攻击被战栗的目标时，无视目标33%的防御力，地面敌人首次进入自身攻击范围时，使其战栗6秒"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 495,
        "def": 274,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 2168
      },
      "elite": {
        "atk": 588,
        "def": 317,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 2647
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_blkkgt_1",
          "name": "纯粹的武力",
          "description": "下次攻击对周围最多5名地面敌人造成两次相当于攻击力175%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_blkkgt_2",
          "name": "无声的嘲笑",
          "description": "对前方范围内最多5名地面敌人发动2次斩击，攻击被阻挡的敌人时改为3次斩击，天赋的发动概率提升至100%，每次斩击造成相当于攻击力250%的物理伤害 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 15,
          "initSp": 2,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_blkkgt_3",
          "name": "归于宁静",
          "description": "持续发动总计10次斩击，每次斩击对最多5名敌人造成相当于攻击力180%的物理伤害，天赋的发动概率提升至100%，并持续将敌人中等力度地拖拽至自身中心，之后将造成一次相当于攻击力300%的物理伤害并将敌人较大力地拖拽至自身中心",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 35,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ],
      "elite": [
        {
          "id": "skchr_blkkgt_1",
          "name": "纯粹的武力",
          "description": "下次攻击对周围最多6名地面敌人造成两次相当于攻击力190%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_blkkgt_2",
          "name": "无声的嘲笑",
          "description": "对前方范围内最多5名地面敌人发动2次斩击，攻击被阻挡的敌人时改为3次斩击，天赋的发动概率提升至100%，每次斩击造成相当于攻击力280%的物理伤害 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 12,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_blkkgt_3",
          "name": "归于宁静",
          "description": "持续发动总计10次斩击，每次斩击对最多6名敌人造成相当于攻击力200%的物理伤害，天赋的发动概率提升至100%，并持续将敌人中等力度地拖拽至自身中心，之后将造成一次相当于攻击力300%的物理伤害并将敌人较大力地拖拽至自身中心",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 33,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ]
    }
  },
  {
    "operatorId": "4133_logos",
    "profession": "CASTER",
    "subProfessionId": "corecaster",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_003_logos",
    "modules": [
      {
        "id": "uniequip_002_logos",
        "name": "来自河谷的笔盒",
        "typeIcon": "ccr-d",
        "levels": {
          "1": {
            "flatAtk": 36,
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
              "生命上限 +100，攻击力 +36",
              "造成法术伤害时附带相当于8%伤害的凋亡损伤"
            ],
            "notes": [
              "模组特性未完整模拟：造成法术伤害时附带相当于8%伤害的凋亡损伤"
            ]
          },
          "3": {
            "flatAtk": 67,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 170,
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
              "生命上限 +170，攻击力 +67",
              "造成法术伤害时附带相当于8%伤害的凋亡损伤",
              "语汇演化：对一个目标发起攻击时，有60%几率额外对攻击范围内一个随机目标造成相当于攻击力60%的法术伤害并使其停顿0.8秒，若该随机目标处于凋亡损伤爆发期间则同时造成相当于攻击力60%的元素伤害"
            ],
            "notes": [
              "模组特性未完整模拟：造成法术伤害时附带相当于8%伤害的凋亡损伤",
              "模组天赋未完整模拟：对一个目标发起攻击时，有60%几率额外对攻击范围内一个随机目标造成相当于攻击力60%的法术伤害并使其停顿0.8秒，若该随机目标处于凋亡损伤爆发期间则同时造成相当于攻击力60%的元素伤害"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_logos",
        "name": "《语义范式百科》",
        "typeIcon": "ccr-y",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 5,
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
              "攻击力 +35，法术抗性 +5",
              "普通攻击命中精英或领袖敌人时获得1点技力"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 5,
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
              "攻击力 +60，法术抗性 +5",
              "普通攻击命中精英或领袖敌人时获得1点技力",
              "语汇演化：对一个目标发起攻击时，有40%几率额外对攻击范围内两个随机目标造成相当于攻击力65%的法术伤害并使其停顿0.8秒"
            ],
            "notes": [
              "模组天赋未完整模拟：对一个目标发起攻击时，有40%几率额外对攻击范围内两个随机目标造成相当于攻击力65%的法术伤害并使其停顿0.8秒"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 556,
        "def": 106,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1297
      },
      "elite": {
        "atk": 632,
        "def": 115,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1540
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_logos_1",
          "name": "殁亡",
          "description": "攻击范围扩大，攻击力+40%，使攻击范围内生命值低于逻各斯攻击力90%的敌人立刻倒下、并对另一个随机目标造成与倒下单位生命值相等的法术伤害 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 74,
          "initSp": 0,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_logos_2",
          "name": "提喻",
          "description": "法术抗性+40，攻击改为锁定一个目标对其每0.5秒造成一次相当于攻击力35%的法术伤害，对相同目标的伤害逐渐提高至3倍并使其移动速度逐渐降低至40%(锁定5秒后达到上限)，被打断或目标倒下时重新索敌且效果重置",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 39,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_logos_3",
          "name": "延异视阈",
          "description": "攻击范围扩大，攻击力+160%，同时攻击3个目标，使攻击范围内敌方子弹的飞行速度大幅降低、并在技能结束时将其全部清除",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 45,
          "initSp": 9,
          "atkPct": 1.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_logos_1",
          "name": "殁亡",
          "description": "攻击范围扩大，攻击力+70%，使攻击范围内生命值低于逻各斯攻击力120%的敌人立刻倒下、并对另一个随机目标造成与倒下单位生命值相等的法术伤害 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 68,
          "initSp": 0,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_logos_2",
          "name": "提喻",
          "description": "法术抗性+50，攻击改为锁定一个目标对其每0.5秒造成一次相当于攻击力50%的法术伤害，对相同目标的伤害逐渐提高至3倍并使其移动速度逐渐降低至40%(锁定5秒后达到上限)，被打断或目标倒下时重新索敌且效果重置",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 36,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_logos_3",
          "name": "延异视阈",
          "description": "攻击范围扩大，攻击力+220%，同时攻击3个目标，使攻击范围内敌方子弹的飞行速度大幅降低、并在技能结束时将其全部清除",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 45,
          "initSp": 18,
          "atkPct": 2.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4137_udflow",
    "profession": "TANK",
    "subProfessionId": "shotprotector",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_udflow",
    "modules": [
      {
        "id": "uniequip_002_udflow",
        "name": "基于咖啡的神经活性剂",
        "typeIcon": "spt-x",
        "levels": {
          "1": {
            "flatAtk": 38,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 30,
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
              "攻击力 +38，防御力 +30",
              "攻击范围内敌人的隐匿效果失效"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 52,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 43,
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
              "攻击力 +52，防御力 +43",
              "攻击范围内敌人的隐匿效果失效",
              "细胞活性抑制剂：攻击使目标在3秒内每秒受到100点法术伤害（对【海怪】敌人伤害加倍）"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击使目标在3秒内每秒受到100点法术伤害（对【海怪】敌人伤害加倍）"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 364,
        "def": 508,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2334
      },
      "elite": {
        "atk": 420,
        "def": 648,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 3020
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_udflow_1",
          "name": "侵袭破坏应对",
          "description": "攻击力+32%，防御力+32%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 37,
          "initSp": 5,
          "atkPct": 0.32,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_udflow_2",
          "name": "行动能力剥夺",
          "description": "攻击距离加长，攻击力+30%，攻击速度+25，攻击变为向正前方发射的毒性鳍刺，能穿过3个目标且造成1秒停顿。",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 39,
          "initSp": 21,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 25,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_udflow_1",
          "name": "侵袭破坏应对",
          "description": "攻击力+39%，防御力+39%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 35,
          "initSp": 10,
          "atkPct": 0.39,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_udflow_2",
          "name": "行动能力剥夺",
          "description": "攻击距离加长，攻击力+40%，攻击速度+30，攻击变为向正前方发射的毒性鳍刺，能穿过3个目标且造成1秒停顿。",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 36,
          "initSp": 22,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 30,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4139_papyrs",
    "profession": "MEDIC",
    "subProfessionId": "chainhealer",
    "position": "RANGED",
    "damageType": "heal",
    "defaultSkillIndex": 0,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_papyrs",
    "modules": [
      {
        "id": "uniequip_002_papyrs",
        "name": "小小的种子",
        "typeIcon": "xah-x",
        "levels": {
          "1": {
            "flatAtk": 38,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 23,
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
              "攻击力 +38，防御力 +23",
              "恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%"
            ],
            "notes": [
              "模组特性未完整模拟：恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%"
            ]
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 33,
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
              "攻击力 +60，防御力 +33",
              "恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%",
              "博览古卷：治疗会为目标干员附加相当于自身27%攻击力的屏障，持续10秒"
            ],
            "notes": [
              "模组特性未完整模拟：恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%",
              "模组天赋未完整模拟：治疗会为目标干员附加相当于自身27%攻击力的屏障，持续10秒"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 338,
        "def": 124,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1440
      },
      "elite": {
        "atk": 412,
        "def": 150,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1639
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_papyrs_1",
          "name": "巧思乍现",
          "description": "下次治疗时的治疗量提升至攻击力的160%，天赋附加屏障效果提升至150% 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 9,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_papyrs_2",
          "name": "临考发挥",
          "description": "立刻锁定攻击范围内除自身外生命值上限最高的干员，技能期间莎草仅可以该干员作为治疗主目标，攻击间隔缩短，攻击力+20%，每次治疗跳跃次数+1",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 37,
          "initSp": 15,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -1.1,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_papyrs_1",
          "name": "巧思乍现",
          "description": "下次治疗时的治疗量提升至攻击力的175%，天赋附加屏障效果提升至200% 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 9,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_papyrs_2",
          "name": "临考发挥",
          "description": "立刻锁定攻击范围内除自身外生命值上限最高的干员，技能期间莎草仅可以该干员作为治疗主目标，攻击间隔缩短，攻击力+35%，每次治疗跳跃次数+1",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 34,
          "initSp": 15,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -1.1,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4145_ulpia",
    "profession": "WARRIOR",
    "subProfessionId": "crusher",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_ulpia",
    "modules": [
      {
        "id": "uniequip_002_ulpia",
        "name": "乌尔比安的衣橱",
        "typeIcon": "cru-x",
        "levels": {
          "1": {
            "flatAtk": 84,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 330,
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
              "生命上限 +330，攻击力 +84",
              "受到的治疗效果提升20%"
            ],
            "notes": [
              "模组特性未完整模拟：受到的治疗效果提升20%"
            ]
          },
          "3": {
            "flatAtk": 120,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 510,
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
              "生命上限 +510，攻击力 +120",
              "受到的治疗效果提升20%",
              "本性的坚守：每次受到伤害时，治疗自身130点生命值；生命值低于60%时，治疗效果提升至175点生命值"
            ],
            "notes": [
              "模组特性未完整模拟：受到的治疗效果提升20%",
              "模组天赋未完整模拟：每次受到伤害时，治疗自身130点生命值；生命值低于60%时，治疗效果提升至175点生命值"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_ulpia",
        "name": "“前路”",
        "typeIcon": "cru-y",
        "levels": {
          "1": {
            "flatAtk": 100,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 360,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.1,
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
              "生命上限 +360，攻击力 +100",
              "对被阻挡的敌人伤害提升至110%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 150,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 460,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.1,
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
              "生命上限 +460，攻击力 +150",
              "对被阻挡的敌人伤害提升至110%",
              "血脉的哺养：在场时，【深海猎人】每次击倒一名敌人时，乌尔比安的生命上限提高150，攻击力提高38，最多叠加9次，其他【深海猎人】干员获得60%的提高效果，叠加9层后乌尔比安的阻挡数+1"
            ],
            "notes": [
              "模组天赋未完整模拟：在场时，【深海猎人】每次击倒一名敌人时，乌尔比安的生命上限提高150，攻击力提高38，最多叠加9次，其他【深海猎人】干员获得60%的提高效果，叠加9层后乌尔比安的阻挡数+1"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 1317,
        "def": 0,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.5,
        "maxHp": 4697
      },
      "elite": {
        "atk": 1484,
        "def": 0,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.5,
        "maxHp": 5575
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_ulpia_1",
          "name": "必须促成的接触",
          "description": "向前方扔出船锚，船锚会把目标地点周围的两名敌人中等力度地拖拽至面前，对其造成相当于攻击力185%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.85,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_ulpia_2",
          "name": "必须维系的界限",
          "description": "第一天赋的效果提升至1.6倍，阻挡数+1，生命上限+30%，攻击力+115% 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 84,
          "initSp": 0,
          "atkPct": 1.15,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ulpia_3",
          "name": "必须开辟的通路",
          "description": "最大生命值+40%，攻击力+200%，立即朝面前扔出一个船锚，撞击到目标或达到最远距离时停止，并对周围所有敌人造成攻击力135%的物理伤害和6秒晕眩。若船锚停留的位置可以部署，乌尔比安会移动到该位置 可以手动结束技能，技能结束时乌尔比安会返回到初始的位置",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 29,
          "initSp": 10,
          "atkPct": 2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_ulpia_1",
          "name": "必须促成的接触",
          "description": "向前方扔出船锚，船锚会把目标地点周围的两名敌人中等力度地拖拽至面前，对其造成相当于攻击力210%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_ulpia_2",
          "name": "必须维系的界限",
          "description": "第一天赋的效果提升至1.8倍，阻挡数+1，生命上限+40%，攻击力+130% 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 78,
          "initSp": 0,
          "atkPct": 1.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ulpia_3",
          "name": "必须开辟的通路",
          "description": "最大生命值+60%，攻击力+230%，立即朝面前扔出一个船锚，撞击到目标或达到最远距离时停止，并对周围所有敌人造成攻击力140%的物理伤害和6秒晕眩。若船锚停留的位置可以部署，乌尔比安会移动到该位置 可以手动结束技能，技能结束时乌尔比安会返回到初始的位置",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 28,
          "initSp": 15,
          "atkPct": 2.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4146_nymph",
    "profession": "CASTER",
    "subProfessionId": "primcaster",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_nymph",
    "modules": [
      {
        "id": "uniequip_002_nymph",
        "name": "心声",
        "typeIcon": "pri-x",
        "levels": {
          "1": {
            "flatAtk": 50,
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
            "damageScale": 1.1,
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
              "生命上限 +100，攻击力 +50",
              "对处于元素爆发期间的敌人造成的伤害提升至110%"
            ],
            "notes": [
              "模组特性未完整模拟：对处于元素爆发期间的敌人造成的伤害提升至110%"
            ]
          },
          "3": {
            "flatAtk": 80,
            "atkPct": 0.03,
            "attackSpeed": 12,
            "def": 0,
            "res": 0,
            "maxHp": 150,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.1,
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
              "生命上限 +150，攻击力 +80",
              "对处于元素爆发期间的敌人造成的伤害提升至110%",
              "窥心钥：全场有敌人凋亡损伤爆发时，攻击力+3%，最多可叠加10层，叠至10层后，攻击速度+12"
            ],
            "notes": [
              "模组特性未完整模拟：对处于元素爆发期间的敌人造成的伤害提升至110%"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_nymph",
        "name": "烦恼问诊匣",
        "typeIcon": "pri-y",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +50",
              "攻击范围内存在元素损伤爆发的敌人时，技力自然恢复速度+0.2/秒"
            ],
            "notes": [
              "模组特性未完整模拟：攻击范围内存在元素损伤爆发的敌人时，技力自然恢复速度+0.2/秒"
            ]
          },
          "3": {
            "flatAtk": 75,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 170,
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
              "生命上限 +170，攻击力 +75",
              "攻击范围内存在元素损伤爆发的敌人时，技力自然恢复速度+0.2/秒",
              "失魂：攻击处于凋亡损伤爆发期间的敌人时使其每0.7秒受到相当于攻击力40%的元素伤害，持续至凋亡损伤爆发结束"
            ],
            "notes": [
              "模组特性未完整模拟：攻击范围内存在元素损伤爆发的敌人时，技力自然恢复速度+0.2/秒",
              "模组天赋未完整模拟：攻击处于凋亡损伤爆发期间的敌人时使其每0.7秒受到相当于攻击力40%的元素伤害，持续至凋亡损伤爆发结束"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 550,
        "def": 107,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1237
      },
      "elite": {
        "atk": 620,
        "def": 122,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1511
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_nymph_1",
          "name": "笞心击",
          "description": "攻击力+60%，攻击附带造成法术伤害10%的凋亡损伤，若目标处于凋亡损伤爆发期间则对其额外造成相当于攻击力30%的元素伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 36,
          "initSp": 5,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_nymph_2",
          "name": "怵然震爆",
          "description": "对敌人造成一次相当于攻击力270%的法术伤害、使其恐惧4秒，并对目标周围造成一次等额法术溅射伤害，均附带造成法术伤害18%的凋亡损伤；若攻击到的单位处于凋亡损伤爆发期间，使第一天赋造成的伤害效果提高至攻击力的70% 可充能1次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 17,
          "initSp": 3,
          "atkPct": 0,
          "atkScale": 2.7,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_nymph_3",
          "name": "心防溃决",
          "description": "攻击范围扩大，攻击力+140%，攻击速度+30，同时攻击2个目标，若目标处于凋亡损伤爆发期间，攻击造成元素伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 55,
          "initSp": 19,
          "atkPct": 1.4,
          "atkScale": 1,
          "attackSpeed": 30,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_nymph_1",
          "name": "笞心击",
          "description": "攻击力+80%，攻击附带造成法术伤害10%的凋亡损伤，若目标处于凋亡损伤爆发期间则对其额外造成相当于攻击力40%的元素伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 33,
          "initSp": 15,
          "atkPct": 0.8,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_nymph_2",
          "name": "怵然震爆",
          "description": "对敌人造成一次相当于攻击力300%的法术伤害、使其恐惧5秒，并对目标周围造成一次等额法术溅射伤害，均附带造成法术伤害22%的凋亡损伤；若攻击到的单位处于凋亡损伤爆发期间，使第一天赋造成的伤害效果提高至攻击力的85% 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 14,
          "initSp": 6,
          "atkPct": 0,
          "atkScale": 3,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_nymph_3",
          "name": "心防溃决",
          "description": "攻击范围扩大，攻击力+170%，攻击速度+45，同时攻击2个目标，若目标处于凋亡损伤爆发期间，攻击造成元素伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 29,
          "infinite": false,
          "spCost": 55,
          "initSp": 27,
          "atkPct": 1.7,
          "atkScale": 1,
          "attackSpeed": 45,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4147_mitm",
    "profession": "PIONEER",
    "subProfessionId": "tactician",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_mitm",
    "modules": [
      {
        "id": "uniequip_002_mitm",
        "name": "内敛锋芒",
        "typeIcon": "tac-y",
        "levels": {
          "1": {
            "flatAtk": 25,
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
              "生命上限 +100，攻击力 +25",
              "可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%"
            ],
            "notes": [
              "模组特性未完整模拟：可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%"
            ]
          },
          "3": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +40",
              "可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%",
              "废品战车：作为小车形态存在时被击败后会在15秒后自动刷新，并在周围四格生成生命值进一步提高的残骸；作为残骸形态存在时可以阻挡1个敌人",
              "废品战车：可以在战术点召唤樱桃三号协助作战，其被击败后会在15秒后自动刷新，并在周围四格生成生命值进一步提高的残骸"
            ],
            "notes": [
              "模组特性未完整模拟：可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%",
              "模组天赋未完整模拟：作为小车形态存在时被击败后会在15秒后自动刷新，并在周围四格生成生命值进一步提高的残骸；作为残骸形态存在时可以阻挡1个敌人",
              "模组天赋未完整模拟：可以在战术点召唤樱桃三号协助作战，其被击败后会在15秒后自动刷新，并在周围四格生成生命值进一步提高的残骸"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 391,
        "def": 98,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1087
      },
      "elite": {
        "atk": 467,
        "def": 116,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1292
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_mitm_1",
          "name": "遥控解体",
          "description": "立即获得6点部署费用，并使樱桃三号自毁且对周围四格敌人造成相当于渡桥攻击力320%的物理伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 26,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_mitm_2",
          "name": "承压功率",
          "description": "技能持续时间内逐渐获得12点部署费用，攻击力+45%；樱桃三号停止攻击，阻挡数+1，防御力+95% 技能结束后樱桃三号销毁自身",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 47,
          "initSp": 15,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_mitm_1",
          "name": "遥控解体",
          "description": "立即获得6点部署费用，并使樱桃三号自毁且对周围四格敌人造成相当于渡桥攻击力355%的物理伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 23,
          "initSp": 6,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_mitm_2",
          "name": "承压功率",
          "description": "技能持续时间内逐渐获得12点部署费用，攻击力+60%；樱桃三号停止攻击，阻挡数+1，防御力+110% 技能结束后樱桃三号销毁自身",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 44,
          "initSp": 17,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4151_tinman",
    "profession": "SPECIAL",
    "subProfessionId": "alchemist",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_tinman",
    "modules": [
      {
        "id": "uniequip_002_tinman",
        "name": "“颅相学”",
        "typeIcon": "alc-x",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击力 +20",
              "场上存在炼金单元时，技力自然恢复速度+0.1/秒"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 35,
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
            "damageScale": 1.25,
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
              "生命上限 +100，攻击力 +35",
              "场上存在炼金单元时，技力自然恢复速度+0.1/秒",
              "凋敝魂灵：使自身炼金单元影响范围内地面敌人受到的持续伤害提高25%"
            ],
            "notes": [
              "模组天赋未完整模拟：使自身炼金单元影响范围内地面敌人受到的持续伤害提高25%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 366,
        "def": 80,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 851
      },
      "elite": {
        "atk": 441,
        "def": 94,
        "res": 30,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 1040
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_tinman_1",
          "name": "“老科利”",
          "description": "投掷一个炼金单元，在8秒内使落点周围的地面敌人获得的虚弱效果且每秒受到相当于攻击力45%的法术伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 7,
          "initSp": 0,
          "atkPct": -0.2,
          "atkScale": 0.45,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_tinman_2",
          "name": "“大拉里”",
          "description": "投掷一个炼金单元，在11秒内使落点周围的地面敌人每秒受到相当于攻击力65%的法术伤害、友方单位每秒恢复相当于攻击力15%的生命 可充能1次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 30,
          "initSp": 12,
          "atkPct": 0,
          "atkScale": 0.65,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_tinman_1",
          "name": "“老科利”",
          "description": "投掷一个炼金单元，在8秒内使落点周围的地面敌人获得的虚弱效果且每秒受到相当于攻击力60%的法术伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": -0.25,
          "atkScale": 0.6,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_tinman_2",
          "name": "“大拉里”",
          "description": "投掷一个炼金单元，在12秒内使落点周围的地面敌人每秒受到相当于攻击力80%的法术伤害、友方单位每秒恢复相当于攻击力20%的生命 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 25,
          "initSp": 14,
          "atkPct": 0,
          "atkScale": 0.8,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "416_zumama",
    "profession": "TANK",
    "subProfessionId": "duelist",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_zumama",
    "modules": [
      {
        "id": "uniequip_002_zumama",
        "name": "祖玛玛的工具箱",
        "typeIcon": "hes-x",
        "levels": {
          "1": {
            "flatAtk": 80,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 70,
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
              "攻击力 +80，防御力 +70",
              "缓慢回复技力，只有阻挡敌人时恢复技力回复速度"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 105,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 85,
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
              "攻击力 +105，防御力 +85",
              "缓慢回复技力，只有阻挡敌人时恢复技力回复速度",
              "愈战愈勇：阻挡敌人时技力回复速度+0.55/秒"
            ],
            "notes": [
              "模组天赋未完整模拟：阻挡敌人时技力回复速度+0.55/秒"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_zumama",
        "name": "“小小的丑东西”",
        "typeIcon": "hes-y",
        "levels": {
          "1": {
            "flatAtk": 70,
            "atkPct": 0.15,
            "attackSpeed": 0,
            "def": 80,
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
              "攻击力 +70，防御力 +80",
              "不阻挡敌人时无法自我回复技力，阻挡敌人时恢复技力回复速度且攻击力+15%，防御力+15%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 85,
            "atkPct": 0.15,
            "attackSpeed": 0,
            "def": 110,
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
              "攻击力 +85，防御力 +110",
              "不阻挡敌人时无法自我回复技力，阻挡敌人时恢复技力回复速度且攻击力+15%，防御力+15%",
              "勇冠三军：生命值高于一半时，攻击造成123%伤害；生命值不高于一半时，获得28%的庇护"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_004_zumama",
        "name": "森蚺特限证章",
        "typeIcon": "ra-a",
        "levels": {
          "1": {
            "flatAtk": 80,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 280,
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
              "生命上限 +280，攻击力 +80",
              "在生息演算中，拥有食物效果时可以回复技力，且开启技能时会吸引大范围的敌人走向自身所在位置"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 130,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 380,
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
              "生命上限 +380，攻击力 +130",
              "在生息演算中，拥有食物效果时可以回复技力，且开启技能时会吸引大范围的敌人走向自身所在位置",
              "愈战愈勇：阻挡敌人时技力回复速度+0.2/秒；在生息演算中，阻挡敌人时技力回复速度+0.4/秒，技能期间阻挡数+2且可同时攻击阻挡的所有敌人，被阻挡的敌人受到40%的【物理脆弱】"
            ],
            "notes": [
              "模组天赋未完整模拟：阻挡敌人时技力回复速度+0.2/秒；在生息演算中，阻挡敌人时技力回复速度+0.4/秒，技能期间阻挡数+2且可同时攻击阻挡的所有敌人，被阻挡的敌人受到40%的【物理脆弱】"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 835,
        "def": 492,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 3440
      },
      "elite": {
        "atk": 949,
        "def": 574,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 4121
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_zumama_1",
          "name": "轻型挂斧",
          "description": "攻击力+14%，防御力+14%",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0.14,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_zumama_2",
          "name": "震慑劈砍",
          "description": "攻击间隔略微增大，攻击力+100%，技能期间持续使阻挡的敌人全部晕眩",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 35,
          "initSp": 11,
          "atkPct": 1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.4,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_zumama_3",
          "name": "钢铁意志",
          "description": "攻击力+140%，防御力+90%，阻挡数+2，每秒恢复3%生命 技能结束后自身晕眩5秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 31,
          "infinite": false,
          "spCost": 52,
          "initSp": 21,
          "atkPct": 1.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_zumama_1",
          "name": "轻型挂斧",
          "description": "攻击力+18%，防御力+18%",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0.18,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_zumama_2",
          "name": "震慑劈砍",
          "description": "攻击间隔略微增大，攻击力+130%，技能期间持续使阻挡的敌人全部晕眩",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 17,
          "infinite": false,
          "spCost": 32,
          "initSp": 12,
          "atkPct": 1.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.4,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_zumama_3",
          "name": "钢铁意志",
          "description": "攻击力+170%，防御力+120%，阻挡数+2，每秒恢复3%生命 技能结束后自身晕眩5秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 32,
          "infinite": false,
          "spCost": 49,
          "initSp": 22,
          "atkPct": 1.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4162_cathy",
    "profession": "SUPPORT",
    "subProfessionId": "craftsman",
    "position": "MELEE",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_cathy",
    "modules": [
      {
        "id": "uniequip_002_cathy",
        "name": "闲暇时分",
        "typeIcon": "cra-x",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 20,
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
              "生命上限 +100，攻击力 +20，防御力 +20",
              "<支援装置>的持有上限+1且部署费用减少"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 30,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +30，防御力 +30",
              "<支援装置>的持有上限+1且部署费用减少",
              "定向支援信号：携带3个支援装置（最多部署2个），使一名干员获得相当于凯瑟琳生命上限28%的屏障（若目标最近5秒内未受攻击，则每秒补充相当于凯瑟琳生命上限6%的屏障，不超过初始上限），装置效果不叠加",
              "定向支援信号：使攻击范围内一名友方干员获得相当于凯瑟琳生命上限28%的屏障（若目标最近5秒内未受攻击，则每秒补充相当于凯瑟琳生命上限6%的屏障，不超过初始上限），装置效果不叠加，持续时间无限"
            ],
            "notes": [
              "模组天赋未完整模拟：携带3个支援装置（最多部署2个），使一名干员获得相当于凯瑟琳生命上限28%的屏障（若目标最近5秒内未受攻击，则每秒补充相当于凯瑟琳生命上限6%的屏障，不超过初始上限），装置效果不叠加",
              "模组天赋未完整模拟：使攻击范围内一名友方干员获得相当于凯瑟琳生命上限28%的屏障（若目标最近5秒内未受攻击，则每秒补充相当于凯瑟琳生命上限6%的屏障，不超过初始上限），装置效果不叠加，持续时间无限"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 456,
        "def": 353,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 2144
      },
      "elite": {
        "atk": 526,
        "def": 403,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 2544
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_cathy_1",
          "name": "岁月锻打",
          "description": "自身和拥有装置屏障的其他干员攻击力+8%，防御力+8%",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cathy_2",
          "name": "战火淬炼",
          "description": "停止攻击，生命上限+40%，防御力+10%，装置效果改为使目标干员每秒获得相当于凯瑟琳生命上限6%的屏障（不会超过天赋上限）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 35,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_cathy_1",
          "name": "岁月锻打",
          "description": "自身和拥有装置屏障的其他干员攻击力+11%，防御力+11%",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cathy_2",
          "name": "战火淬炼",
          "description": "停止攻击，生命上限+55%，防御力+15%，装置效果改为使目标干员每秒获得相当于凯瑟琳生命上限6%的屏障（不会超过天赋上限）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 32,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4163_rosesa",
    "profession": "MEDIC",
    "subProfessionId": "ringhealer",
    "position": "RANGED",
    "damageType": "heal",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_rosesa",
    "modules": [
      {
        "id": "uniequip_002_rosesa",
        "name": "多彩盐漠生活",
        "typeIcon": "rin-x",
        "levels": {
          "1": {
            "flatAtk": 25,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 70,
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
              "生命上限 +70，攻击力 +25",
              "攻击范围扩大"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 47,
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
              "生命上限 +100，攻击力 +47",
              "攻击范围扩大",
              "最好的草药医生：自身攻击力-5%，但攻击范围内的友方干员受到的治疗效果提升20%"
            ],
            "notes": [
              "模组天赋未完整模拟：自身攻击力-5%，但攻击范围内的友方干员受到的治疗效果提升20%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 254,
        "def": 121,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1285
      },
      "elite": {
        "atk": 309,
        "def": 143,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1564
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_rosesa_1",
          "name": "上佳的应急药呀",
          "description": "下次治疗可以恢复相当于攻击力150%的生命 可充能1次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 10,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_rosesa_2",
          "name": "绝妙的长效药呀",
          "description": "攻击间隔小幅度缩短，攻击范围内的友方干员受到的物理与法术伤害的20%变为持续5秒的生命流失",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 43,
          "initSp": 19,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -1.05,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_rosesa_1",
          "name": "上佳的应急药呀",
          "description": "下次治疗可以恢复相当于攻击力165%的生命 可充能1次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 10,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_rosesa_2",
          "name": "绝妙的长效药呀",
          "description": "攻击间隔缩短，攻击范围内的友方干员受到的物理与法术伤害的30%变为持续5秒的生命流失",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 40,
          "initSp": 21,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -1.35,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4165_ctrail",
    "profession": "SPECIAL",
    "subProfessionId": "skywalker",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": null,
    "modules": [],
    "stats": {
      "normal": {
        "atk": 546,
        "def": 310,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 1781
      },
      "elite": {
        "atk": 660,
        "def": 375,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 2152
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_ctrail_1",
          "name": "紧急升空",
          "description": "部署后立刻起飞，攻击范围扩大，攻击力+45%，获得50%的物理闪避",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ctrail_2",
          "name": "掠空飞翎",
          "description": "立刻起飞，攻击范围扩大，攻击力+45%，同时攻击2个敌人且可额外攻击1个飞行敌人，击中飞行敌人时使其停顿1秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 19,
          "initSp": 5,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_ctrail_1",
          "name": "紧急升空",
          "description": "部署后立刻起飞，攻击范围扩大，攻击力+60%，获得60%的物理闪避",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_ctrail_2",
          "name": "掠空飞翎",
          "description": "立刻起飞，攻击范围扩大，攻击力+60%，同时攻击2个敌人且可额外攻击1个飞行敌人，击中飞行敌人时使其停顿1.5秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 17,
          "initSp": 5,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4166_varkis",
    "profession": "WARRIOR",
    "subProfessionId": "centurion",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_varkis",
    "modules": [
      {
        "id": "uniequip_002_varkis",
        "name": "回家的路",
        "typeIcon": "cen-y",
        "levels": {
          "1": {
            "flatAtk": 48,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +48",
              "生命值高于50%时受到的物理伤害降低20%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 66,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +66",
              "生命值高于50%时受到的物理伤害降低20%",
              "永志不忘：在场时，所有【米诺斯】干员攻击生命比例不高于自身的敌人时攻击力提升至116%"
            ],
            "notes": [
              "模组天赋未完整模拟：在场时，所有【米诺斯】干员攻击生命比例不高于自身的敌人时攻击力提升至116%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 544,
        "def": 258,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 1872
      },
      "elite": {
        "atk": 691,
        "def": 310,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2373
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_varkis_1",
          "name": "奔流",
          "description": "下次攻击造成相当于攻击力110%的物理伤害，并连续攻击三次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_varkis_2",
          "name": "同胞的意志",
          "description": "每次攻击造成相当于攻击力155%的物理伤害，并回复自身6%最大生命值；超出自身生命上限的生命值可转化为屏障 屏障最高叠加至最大生命值的100%，技能结束后逐渐流失",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 52,
          "initSp": 25,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ],
      "elite": [
        {
          "id": "skchr_varkis_1",
          "name": "奔流",
          "description": "下次攻击造成相当于攻击力120%的物理伤害，并连续攻击三次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_varkis_2",
          "name": "同胞的意志",
          "description": "每次攻击造成相当于攻击力175%的物理伤害，并回复自身7%最大生命值；超出自身生命上限的生命值可转化为屏障 屏障最高叠加至最大生命值的100%，技能结束后逐渐流失",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 48,
          "initSp": 25,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ]
    }
  },
  {
    "operatorId": "4177_brigid",
    "profession": "SNIPER",
    "subProfessionId": "loopshooter",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_brigid",
    "modules": [
      {
        "id": "uniequip_002_brigid",
        "name": "风的颜色",
        "typeIcon": "lps-x",
        "levels": {
          "1": {
            "flatAtk": 18,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +18",
              "攻击周围8格的敌人时攻击力提升至110%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 40,
            "atkPct": 0.1,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 210,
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
              "生命上限 +210，攻击力 +40",
              "攻击周围8格的敌人时攻击力提升至110%",
              "结绳老手：造成16次伤害后，攻击力+10%，获得45%物理闪避"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 518,
        "def": 140,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1880
      },
      "elite": {
        "atk": 609,
        "def": 159,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 2231
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_brigid_1",
          "name": "所熟知的",
          "description": "下次攻击造成相当于攻击力110%的物理伤害，并且回旋投射物可以在敌人间重复弹射（最多弹跳2次）",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 2,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_brigid_2",
          "name": "可驯服的",
          "description": "攻击力+20%，回旋投射物命中后会继续附着目标，造成1秒的停顿并额外斩击目标4次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 31,
          "initSp": 10,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_brigid_1",
          "name": "所熟知的",
          "description": "下次攻击造成相当于攻击力115%的物理伤害，并且回旋投射物可以在敌人间重复弹射（最多弹跳3次）",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.15,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 3,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_brigid_2",
          "name": "可驯服的",
          "description": "攻击力+35%，回旋投射物命中后会继续附着目标，造成1秒的停顿并额外斩击目标4次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 28,
          "initSp": 15,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4179_monstr",
    "profession": "MEDIC",
    "subProfessionId": "chainhealer",
    "position": "RANGED",
    "damageType": "heal",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_monstr",
    "modules": [
      {
        "id": "uniequip_002_monstr",
        "name": "记忆存档",
        "typeIcon": "xah-x",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 30,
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
              "攻击力 +40，防御力 +30",
              "恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%"
            ],
            "notes": [
              "模组特性未完整模拟：恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%"
            ]
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0.25,
            "attackSpeed": 0,
            "def": 40,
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
              "攻击力 +65，防御力 +40",
              "恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%",
              "自我修复：可以在攻击范围内的地面使用一个仅可被自身治疗的重构体，重构体周围友方单位的攻击力+25%，重构体受到自身和Mon3tr治疗时，可额外进行一次不会衰减的治疗跳跃，且下次跳跃也不衰减"
            ],
            "notes": [
              "模组特性未完整模拟：恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 422,
        "def": 176,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1492
      },
      "elite": {
        "atk": 492,
        "def": 206,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1653
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_monstr_1",
          "name": "策略：超压链接",
          "description": "下次治疗可以恢复相当于攻击力135%的生命，治疗的跳跃次数+1",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_monstr_2",
          "name": "策略：超负荷",
          "description": "技能期间优先治疗重构体，重构体每受到一次Mon3tr的治疗，就会进行一次跳跃治疗，第二天赋的效果提升至1.8倍",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 15,
          "initSp": 7,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_monstr_3",
          "name": "策略：熔毁",
          "description": "攻击范围改变，移动至重构体位置，攻击力+250%，攻击间隔降低，阻挡数+2，生命上限+5000，每秒流失80点生命值，同时攻击阻挡的所有敌人，伤害类型变为真实，攻击治疗自身相当于攻击力50%的生命值 技能结束或受到致命伤害时，返回初始位置",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 15,
          "initSp": 5,
          "atkPct": 2.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -1.5,
          "hitCount": 1,
          "ammo": null,
          "damageType": "true"
        }
      ],
      "elite": [
        {
          "id": "skchr_monstr_1",
          "name": "策略：超压链接",
          "description": "下次治疗可以恢复相当于攻击力170%的生命，治疗的跳跃次数+1",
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
          "id": "skchr_monstr_2",
          "name": "策略：超负荷",
          "description": "技能期间优先治疗重构体，重构体每受到一次Mon3tr的治疗，就会进行一次跳跃治疗，第二天赋的效果提升至2.3倍",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 15,
          "initSp": 8,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_monstr_3",
          "name": "策略：熔毁",
          "description": "攻击范围改变，移动至重构体位置，攻击力+280%，攻击间隔降低，阻挡数+2，生命上限+5000，每秒流失80点生命值，同时攻击阻挡的所有敌人，伤害类型变为真实，攻击治疗自身相当于攻击力50%的生命值 技能结束或受到致命伤害时，返回初始位置",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 15,
          "initSp": 7,
          "atkPct": 2.8,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -1.5,
          "hitCount": 1,
          "ammo": null,
          "damageType": "true"
        }
      ]
    }
  },
  {
    "operatorId": "4193_lemuen",
    "profession": "SNIPER",
    "subProfessionId": "longrange",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_lemuen",
    "modules": [
      {
        "id": "uniequip_002_lemuen",
        "name": "“弹匣与花窗”",
        "typeIcon": "dea-y",
        "levels": {
          "1": {
            "flatAtk": 80,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击力 +80",
              "攻击的敌人未被击倒时自身额外获得1点技力"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 120,
            "atkPct": 0.18,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +120",
              "攻击的敌人未被击倒时自身额外获得1点技力",
              "逃犯引渡手续：在场15秒后，攻击力+18%，自身弹药类技能弹药上限+2，其他拉特兰干员弹药类技能弹药上限+1"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_lemuen",
        "name": "胜算",
        "typeIcon": "dea-x",
        "levels": {
          "1": {
            "flatAtk": 80,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 15,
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
              "攻击力 +80，防御力 +15",
              "攻击越远的敌人造成的伤害越高（最高提升15%）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 120,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 20,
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
              "攻击力 +120，防御力 +20",
              "攻击越远的敌人造成的伤害越高（最高提升15%）",
              "跨境追缉许可：精英或领袖敌人在拉特兰干员的攻击范围内停留超过6秒后被通缉，受到来自拉特兰干员的伤害提升22%，来自蕾缪安的伤害改为提升32%；蕾缪安可以攻击到所有被通缉的目标"
            ],
            "notes": [
              "模组天赋未完整模拟：精英或领袖敌人在拉特兰干员的攻击范围内停留超过6秒后被通缉，受到来自拉特兰干员的伤害提升22%，来自蕾缪安的伤害改为提升32%；蕾缪安可以攻击到所有被通缉的目标"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 984,
        "def": 143,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.7,
        "maxHp": 1158
      },
      "elite": {
        "atk": 1128,
        "def": 164,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.7,
        "maxHp": 1350
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_lemuen_1",
          "name": "重逢问候",
          "description": "攻击时攻击力提升至165%，额外攻击1名敌人 攻击装有5发弹药，打完后结束（可随时停止技能）",
          "skillType": "AUTO",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 11,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.65,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 5
        },
        {
          "id": "skchr_lemuen_2",
          "name": "归乡邀约",
          "description": "攻击速度+50，攻击力+40%，场上有被通缉敌人时会消耗子弹对其瞄准最多2.5秒后进行无视闪避的狙击（期间攻击力从180%逐渐提升至355%，攻击力高于敌人剩余生命值和防御力之和时停止瞄准并立刻攻击） 攻击装有6发弹药，打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 37,
          "initSp": 8,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 50,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 6
        },
        {
          "id": "skchr_lemuen_3",
          "name": "礼炮·强制追思",
          "description": "停止攻击，每0.5秒消耗1发子弹依次锁定敌人，技能结束时对每名被锁定的敌人所在位置进行轰炸，轰炸造成攻击力240%的范围物理伤害（中心伤害提升至攻击力的360%） 攻击装有5发弹药，打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 45,
          "initSp": 26,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 5
        }
      ],
      "elite": [
        {
          "id": "skchr_lemuen_1",
          "name": "重逢问候",
          "description": "攻击时攻击力提升至180%，额外攻击1名敌人 攻击装有5发弹药，打完后结束（可随时停止技能）",
          "skillType": "AUTO",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 10,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.8,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 5
        },
        {
          "id": "skchr_lemuen_2",
          "name": "归乡邀约",
          "description": "攻击速度+65，攻击力+50%，场上有被通缉敌人时会消耗子弹对其瞄准最多3秒后进行无视闪避的狙击（期间攻击力从180%逐渐提升至390%，攻击力高于敌人剩余生命值和防御力之和时停止瞄准并立刻攻击） 攻击装有6发弹药，打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 34,
          "initSp": 12,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 65,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 6
        },
        {
          "id": "skchr_lemuen_3",
          "name": "礼炮·强制追思",
          "description": "停止攻击，每0.5秒消耗1发子弹依次锁定敌人，技能结束时对每名被锁定的敌人所在位置进行轰炸，轰炸造成攻击力270%的范围物理伤害（中心伤害提升至攻击力的390%） 攻击装有5发弹药，打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 42,
          "initSp": 29,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 5
        }
      ]
    }
  },
  {
    "operatorId": "4202_haruka",
    "profession": "SUPPORT",
    "subProfessionId": "blessing",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_haruka",
    "modules": [
      {
        "id": "uniequip_002_haruka",
        "name": "迟来的纪念",
        "typeIcon": "bls-y",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 130,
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
              "生命上限 +130，攻击力 +30",
              "攻击对2个目标造成法术伤害，技能开启后改为治疗2个友方单位（治疗量相当于75%攻击力）"
            ],
            "notes": [
              "模组特性未完整模拟：攻击对2个目标造成法术伤害，技能开启后改为治疗2个友方单位（治疗量相当于75%攻击力）"
            ]
          },
          "3": {
            "flatAtk": 52,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 210,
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
              "生命上限 +210，攻击力 +52",
              "攻击对2个目标造成法术伤害，技能开启后改为治疗2个友方单位（治疗量相当于75%攻击力）",
              "扶摇花火：浮泡破碎时，为所在的单位治疗相当于遥攻击力25%的生命值，并有20%的概率回复1点技力"
            ],
            "notes": [
              "模组特性未完整模拟：攻击对2个目标造成法术伤害，技能开启后改为治疗2个友方单位（治疗量相当于75%攻击力）",
              "模组天赋未完整模拟：浮泡破碎时，为所在的单位治疗相当于遥攻击力25%的生命值，并有20%的概率回复1点技力"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 398,
        "def": 142,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1415
      },
      "elite": {
        "atk": 452,
        "def": 166,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1728
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_haruka_1",
          "name": "夜啼彩羽",
          "description": "攻击速度+30，技能期间浮泡破碎时，立即使周围8格一名没有浮泡的友方单位获得浮泡",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 19,
          "infinite": false,
          "spCost": 25,
          "initSp": 7,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 30,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_haruka_2",
          "name": "幽隙栖萤",
          "description": "友方单位受到遥的治疗效果时，对周围2名敌人造成相当于治疗量140%的法术伤害 第二次及以后使用时攻击力+20%，且持续时间无限",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 22,
          "infinite": false,
          "spCost": 21,
          "initSp": 0,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_haruka_3",
          "name": "夏末游鳞",
          "description": "攻击力+25%，攻击范围扩大，攻击间隔一定程度缩短，技能期间浮泡提供的庇护提升至1.4倍；攻击我方浮泡的敌人将浮空3秒，在此浮空期间每秒受到相当于遥攻击力60%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 60,
          "initSp": 43,
          "atkPct": 0.25,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.4,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_haruka_1",
          "name": "夜啼彩羽",
          "description": "攻击速度+45，技能期间浮泡破碎时，立即使周围8格一名没有浮泡的友方单位获得浮泡",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 25,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 45,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_haruka_2",
          "name": "幽隙栖萤",
          "description": "治疗目标数+1，浮光泡影的目标数+1；友方单位受到遥的治疗效果时，对周围3名敌人造成相当于治疗量200%的法术伤害 第二次及以后使用时攻击力+25%，且持续时间无限",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 23,
          "infinite": false,
          "spCost": 20,
          "initSp": 0,
          "atkPct": 0.25,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_haruka_3",
          "name": "夏末游鳞",
          "description": "攻击力+40%，攻击范围扩大，攻击间隔缩短，技能期间浮泡提供的庇护提升至1.7倍；攻击我方浮泡的敌人将浮空4秒，在此浮空期间每秒受到相当于遥攻击力70%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 60,
          "initSp": 46,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.6,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4203_kichi",
    "profession": "SNIPER",
    "subProfessionId": "reaperrange",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_kichi",
    "modules": [
      {
        "id": "uniequip_002_kichi",
        "name": "可疑的宣传页",
        "typeIcon": "rpr-x",
        "levels": {
          "1": {
            "flatAtk": 37,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 110,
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
              "生命上限 +110，攻击力 +37",
              "攻击范围内的所有敌人，对自己前方一横排的敌人攻击力提升至160%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 52,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 190,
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
              "生命上限 +190，攻击力 +52",
              "攻击范围内的所有敌人，对自己前方一横排的敌人攻击力提升至160%",
              "好运连击！：上场后每击倒过一种敌人，自身造成的伤害+8%，最多叠加4次"
            ],
            "notes": [
              "模组天赋未完整模拟：上场后每击倒过一种敌人，自身造成的伤害+8%，最多叠加4次"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 610,
        "def": 171,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.3,
        "maxHp": 1732
      },
      "elite": {
        "atk": 697,
        "def": 185,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.3,
        "maxHp": 2164
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_kichi_1",
          "name": "欢迎您来！",
          "description": "攻击间隔略微增大，每次攻击后攻击力+15%，最多叠加4次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 33,
          "infinite": false,
          "spCost": 55,
          "initSp": 30,
          "atkPct": 0.15,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.5,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_kichi_2",
          "name": "吉星高照！",
          "description": "攻击间隔增大，攻击力+45%；攻击时将依次并且循环对命中的目标施加不同效果：停顿1秒、束缚1秒、晕眩1秒；",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 47,
          "initSp": 19,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.7,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_kichi_1",
          "name": "欢迎您来！",
          "description": "攻击间隔略微增大，每次攻击后攻击力+20%，最多叠加4次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 36,
          "infinite": false,
          "spCost": 50,
          "initSp": 30,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.5,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_kichi_2",
          "name": "吉星高照！",
          "description": "攻击间隔增大，攻击力+60%；攻击时将依次并且循环对命中的目标施加不同效果：停顿1.3秒、束缚1.3秒、晕眩1.3秒；",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 44,
          "initSp": 22,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.7,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4204_mantra",
    "profession": "CASTER",
    "subProfessionId": "primcaster",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_mantra",
    "modules": [
      {
        "id": "uniequip_002_mantra",
        "name": "中枢神经探测模块",
        "typeIcon": "pri-x",
        "levels": {
          "1": {
            "flatAtk": 43,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 90,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.1,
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
              "生命上限 +90，攻击力 +43",
              "对处于元素爆发期间的敌人造成的伤害提升至110%"
            ],
            "notes": [
              "模组特性未完整模拟：对处于元素爆发期间的敌人造成的伤害提升至110%"
            ]
          },
          "3": {
            "flatAtk": 87,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 145,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.1,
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
              "生命上限 +145，攻击力 +87",
              "对处于元素爆发期间的敌人造成的伤害提升至110%",
              "噤声限域：场上敌人触发麻痹效果时立即受到相当于真言攻击力160%的元素伤害，且触发麻痹时有15%概率不消耗麻痹层数"
            ],
            "notes": [
              "模组特性未完整模拟：对处于元素爆发期间的敌人造成的伤害提升至110%",
              "模组天赋未完整模拟：场上敌人触发麻痹效果时立即受到相当于真言攻击力160%的元素伤害，且触发麻痹时有15%概率不消耗麻痹层数"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 583,
        "def": 107,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1071
      },
      "elite": {
        "atk": 657,
        "def": 122,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1308
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_mantra_1",
          "name": "共鸣溃缩",
          "description": "下次攻击造成攻击力230%的法术伤害并附带伤害15%的神经损伤，若目标处于神经损伤爆发期间则额外造成150%攻击力的元素伤害",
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
          "id": "skchr_mantra_2",
          "name": "意识联协",
          "description": "攻击间隔小幅度缩短，攻击造成攻击力170%的法术伤害并跳跃至其他2名敌人造成攻击力100%的法术伤害，均附带伤害13%的神经损伤，若目标处于神经损伤爆发期间则附带18%攻击力的元素伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 33,
          "initSp": 16,
          "atkPct": 0,
          "atkScale": 1.7,
          "attackSpeed": 0,
          "baseAttackTime": -0.6,
          "hitCount": 3,
          "ammo": null
        },
        {
          "id": "skchr_mantra_3",
          "name": "无言为真",
          "description": "攻击范围扩大，范围内敌人隐匿失效且麻痹层数上限降为2，攻击力+170%同时攻击2个目标，范围中干员开启技能时（包括自身）使范围内敌人获得2层麻痹（至多3次），范围内敌人麻痹层数每超过上限1层在目标及1名敌人间跳跃1次110%攻击力的元素伤害，跳跃间存在短暂间隔",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 52,
          "initSp": 24,
          "atkPct": 1.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_mantra_1",
          "name": "共鸣溃缩",
          "description": "下次攻击造成攻击力275%的法术伤害并附带伤害20%的神经损伤，若目标处于神经损伤爆发期间则额外造成160%攻击力的元素伤害",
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
          "id": "skchr_mantra_2",
          "name": "意识联协",
          "description": "攻击间隔缩短，攻击造成攻击力210%的法术伤害并以短暂间隔跳跃至其他3名敌人造成攻击力110%的法术伤害，均附带伤害15%的神经损伤，若目标处于神经损伤爆发期间附带20%攻击力的元素伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 30,
          "initSp": 17,
          "atkPct": 0,
          "atkScale": 2.1,
          "attackSpeed": 0,
          "baseAttackTime": -0.7,
          "hitCount": 4,
          "ammo": null
        },
        {
          "id": "skchr_mantra_3",
          "name": "无言为真",
          "description": "攻击范围扩大，范围内敌人隐匿失效且麻痹层数上限降为2，攻击力+210%同时攻击2个目标，范围中干员开启技能时（包括自身）使范围内敌人获得2层麻痹（至多3次），范围内敌人麻痹层数每超过上限1层在目标及1名敌人间跳跃1次145%攻击力的元素伤害，跳跃间存在短暂间隔",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 46,
          "initSp": 26,
          "atkPct": 2.1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4207_branch",
    "profession": "TANK",
    "subProfessionId": "unyield",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_branch",
    "modules": [
      {
        "id": "uniequip_002_branch",
        "name": "“时间的痕迹”",
        "typeIcon": "uny-x",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 35,
            "res": 0,
            "maxHp": 210,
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
              "生命上限 +210，防御力 +35",
              "受到来自自身阻挡单位的伤害降低15%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 68,
            "res": 0,
            "maxHp": 385,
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
              "生命上限 +385，防御力 +68",
              "受到来自自身阻挡单位的伤害降低15%",
              "简易包扎：技能期间防御力+18%；技能结束时恢复自身70%最大生命值"
            ],
            "notes": [
              "模组天赋未完整模拟：技能期间防御力+18%；技能结束时恢复自身70%最大生命值"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 637,
        "def": 392,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 2599
      },
      "elite": {
        "atk": 792,
        "def": 493,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 3364
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_branch_1",
          "name": "绝境抵抗",
          "description": "防御力+75%，获得抵抗",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 12,
          "infinite": false,
          "spCost": 20,
          "initSp": 4,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_branch_2",
          "name": "生存决心",
          "description": "技能开启时使自身周围的地面敌人战栗5秒；攻击力+100%，防御力+30%，同时攻击阻挡的所有敌人",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 24,
          "initSp": 0,
          "atkPct": 1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_branch_1",
          "name": "绝境抵抗",
          "description": "防御力+90%，获得抵抗",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 12,
          "infinite": false,
          "spCost": 20,
          "initSp": 6,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_branch_2",
          "name": "生存决心",
          "description": "技能开启时使自身周围的地面敌人战栗5秒；攻击力+120%，防御力+40%，同时攻击阻挡的所有敌人",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 22,
          "initSp": 3,
          "atkPct": 1.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4211_snhunt",
    "profession": "SNIPER",
    "subProfessionId": "hunter",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_snhunt",
    "modules": [
      {
        "id": "uniequip_002_snhunt",
        "name": "过去的狩猎",
        "typeIcon": "hun-x",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 140,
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
              "生命上限 +140，攻击力 +50",
              "子弹数量为空时下次装填额外加装1发子弹"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 75,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 210,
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
              "生命上限 +210，攻击力 +75",
              "子弹数量为空时下次装填额外加装1发子弹",
              "裂云一击：开启技能时，派出裂云兽进行攻击，造成相当于攻击力205%的物理伤害和3秒寒冷"
            ],
            "notes": [
              "模组天赋未完整模拟：开启技能时，派出裂云兽进行攻击，造成相当于攻击力205%的物理伤害和3秒寒冷"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 799,
        "def": 171,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1274
      },
      "elite": {
        "atk": 931,
        "def": 208,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1585
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_snhunt_1",
          "name": "强力击·β型",
          "description": "下次攻击的攻击力提高至185%",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.85,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_snhunt_2",
          "name": "风雪连弩",
          "description": "立即使用特殊子弹发动相当于攻击力160%的两连击（对非移动敌人提升至185%） 可充能1次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 20,
          "initSp": 7,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_snhunt_1",
          "name": "强力击·β型",
          "description": "下次攻击的攻击力提高至200%",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_snhunt_2",
          "name": "风雪连弩",
          "description": "立即使用特殊子弹发动相当于攻击力180%的两连击（对非移动敌人提升至210%） 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 14,
          "initSp": 7,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "422_aurora",
    "profession": "TANK",
    "subProfessionId": "duelist",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_aurora",
    "modules": [
      {
        "id": "uniequip_002_aurora",
        "name": "盾用摄制模块",
        "typeIcon": "hes-x",
        "levels": {
          "1": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 250,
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
              "生命上限 +250，攻击力 +60",
              "缓慢回复技力，只有阻挡敌人时恢复技力回复速度"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 90,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 380,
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
              "生命上限 +380，攻击力 +90",
              "缓慢回复技力，只有阻挡敌人时恢复技力回复速度",
              "低温休憩：未开启技能且技力小于或等于最大值一半时，停止攻击并每秒恢复4%最大生命值"
            ],
            "notes": [
              "模组天赋未完整模拟：未开启技能且技力小于或等于最大值一半时，停止攻击并每秒恢复4%最大生命值"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 747,
        "def": 512,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 3100
      },
      "elite": {
        "atk": 862,
        "def": 608,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 3792
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_aurora_1",
          "name": "固守家园",
          "description": "阻挡数+2，防御力+120%，获得抵抗 技能结束后自身晕眩5秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 26,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_aurora_2",
          "name": "人工降雪",
          "description": "攻击间隔略微增大，攻击力+45%，攻击对目标造成2.5秒寒冷，若目标已经处于冻结状态，则改为使本次攻击的攻击力提高至250% 攻击装有9发子弹，打完后技能结束（期间可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 24,
          "initSp": 9,
          "atkPct": 0.45,
          "atkScale": 2.5,
          "attackSpeed": 0,
          "baseAttackTime": 0.25,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_aurora_1",
          "name": "固守家园",
          "description": "阻挡数+2，防御力+180%，获得抵抗 技能结束后自身晕眩5秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 22,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_aurora_2",
          "name": "人工降雪",
          "description": "攻击间隔略微增大，攻击力+60%，攻击对目标造成2.5秒寒冷，若目标已经处于冻结状态，则改为使本次攻击的攻击力提高至300% 攻击装有9发子弹，打完后技能结束（期间可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 20,
          "initSp": 10,
          "atkPct": 0.6,
          "atkScale": 3,
          "attackSpeed": 0,
          "baseAttackTime": 0.25,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4222_taraxa",
    "profession": "MEDIC",
    "subProfessionId": "watchman",
    "position": "RANGED",
    "damageType": "heal",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": null,
    "modules": [],
    "stats": {
      "normal": {
        "atk": 368,
        "def": 148,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1556
      },
      "elite": {
        "atk": 437,
        "def": 176,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1746
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_taraxa_1",
          "name": "何处着",
          "description": "立刻起飞，攻击间隔大幅度缩短，每次随机回复攻击范围内已受伤的一名单位相当于攻击力45%的生命",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 43,
          "infinite": false,
          "spCost": 63,
          "initSp": 30,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_taraxa_2",
          "name": "扶风起",
          "description": "立刻起飞，攻击力+80%，可以额外治疗一名起飞的干员，治疗目标时对目标周围的至多2名单位造成攻击力40%的治疗效果",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 22,
          "infinite": false,
          "spCost": 45,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_taraxa_1",
          "name": "何处着",
          "description": "立刻起飞，攻击间隔大幅度缩短，每次随机回复攻击范围内已受伤的一名单位相当于攻击力50%的生命",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 45,
          "infinite": false,
          "spCost": 60,
          "initSp": 30,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_taraxa_2",
          "name": "扶风起",
          "description": "立刻起飞，攻击力+105%，可以额外治疗一名起飞的干员，治疗目标时对目标周围的至多2名单位造成攻击力50%的治疗效果",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 40,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4224_turdus",
    "profession": "MEDIC",
    "subProfessionId": "chainhealer",
    "position": "RANGED",
    "damageType": "heal",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_turdus",
    "modules": [
      {
        "id": "uniequip_002_turdus",
        "name": "“睡前故事”",
        "typeIcon": "xah-x",
        "levels": {
          "1": {
            "flatAtk": 38,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 165,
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
              "生命上限 +165，攻击力 +38",
              "恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%"
            ],
            "notes": [
              "模组特性未完整模拟：恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%"
            ]
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 205,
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
              "生命上限 +205，攻击力 +60",
              "恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%",
              "久病良医：受到自身的跳跃治疗时，治疗量提升至130%，并额外进行一次不衰减的治疗跳跃"
            ],
            "notes": [
              "模组特性未完整模拟：恢复友方单位生命，且会在3个友方单位间跳跃，每次跳跃治疗量降低15%",
              "模组天赋未完整模拟：受到自身的跳跃治疗时，治疗量提升至130%，并额外进行一次不衰减的治疗跳跃"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 352,
        "def": 140,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1419
      },
      "elite": {
        "atk": 418,
        "def": 166,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.85,
        "maxHp": 1592
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_turdus_1",
          "name": "火钳秘咒",
          "description": "攻击速度+40，每次治疗的跳跃次数+1",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 35,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 40,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_turdus_2",
          "name": "“捉迷藏！”",
          "description": "流失15%当前生命值，立即进行一次治疗，并使目标每秒受到治疗量为20%攻击力的增益治疗，治疗的所有目标获得迷彩，持续10秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 42,
          "initSp": 30,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_turdus_1",
          "name": "火钳秘咒",
          "description": "攻击速度+55，每次治疗的跳跃次数+1",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 32,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 55,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_turdus_2",
          "name": "“捉迷藏！”",
          "description": "流失15%当前生命值，立即进行一次治疗，并使目标每秒受到治疗量为26%攻击力的增益治疗，治疗的所有目标获得迷彩，持续12秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 39,
          "initSp": 30,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4226_veen",
    "profession": "CASTER",
    "subProfessionId": "mystic",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_veen",
    "modules": [
      {
        "id": "uniequip_002_veen",
        "name": "军械库",
        "typeIcon": "msc-y",
        "levels": {
          "1": {
            "flatAtk": 85,
            "atkPct": 0,
            "attackSpeed": 60,
            "def": 0,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击力 +85",
              "拥有已储存的攻击能量时，攻击速度+30"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 120,
            "atkPct": 0,
            "attackSpeed": 60,
            "def": 0,
            "res": 0,
            "maxHp": 190,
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
              "生命上限 +190，攻击力 +120",
              "拥有已储存的攻击能量时，攻击速度+30",
              "战争技艺：攻击和储存的能量使目标在5秒内每秒受到120点法术伤害（至多叠加4次，发射转置能量可以叠加3次），维伊不以该效果影响的敌人为攻击目标"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击和储存的能量使目标在5秒内每秒受到120点法术伤害（至多叠加4次，发射转置能量可以叠加3次），维伊不以该效果影响的敌人为攻击目标"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 1142,
        "def": 108,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 3,
        "maxHp": 1215
      },
      "elite": {
        "atk": 1320,
        "def": 117,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 3,
        "maxHp": 1404
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_veen_1",
          "name": "“自呼号生发”",
          "description": "攻击速度+60",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 31,
          "initSp": 7,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 60,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_veen_2",
          "name": "“以鲜血洗去”",
          "description": "攻击间隔小幅缩短，每次攻击或发射储存能量后，使自身后续攻击力+9%，攻击速度+6（至多叠加8层，发射转置能量可叠加3层），持续至技能结束",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 28,
          "infinite": false,
          "spCost": 36,
          "initSp": 4,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.5,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_veen_3",
          "name": "“用赤铁铭记”",
          "description": "攻击速度+110，储存的能量发射后会在敌人间（优先不同目标）跳跃一次，并造成相当于130%攻击力的法术伤害，转置能量改为跳跃3次 攻击装有18发弹药，仅在发射每个储存能量时消耗1发弹药，发射转置能量消耗3发弹药，弹药打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 57,
          "initSp": 22,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 110,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 18
        }
      ],
      "elite": [
        {
          "id": "skchr_veen_1",
          "name": "“自呼号生发”",
          "description": "攻击速度+75",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 18,
          "infinite": false,
          "spCost": 29,
          "initSp": 9,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 75,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_veen_2",
          "name": "“以鲜血洗去”",
          "description": "攻击间隔小幅缩短，每次攻击或发射储存能量后，使自身后续攻击力+11%，攻击速度+7（至多叠加9层，发射转置能量可叠加3层），持续至技能结束",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 28,
          "infinite": false,
          "spCost": 34,
          "initSp": 6,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.5,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_veen_3",
          "name": "“用赤铁铭记”",
          "description": "攻击速度+140，储存的能量发射后会在敌人间（优先不同目标）跳跃一次，并造成相当于140%攻击力的法术伤害，转置能量改为跳跃3次 攻击装有21发弹药，仅在发射每个储存能量时消耗1发弹药，发射转置能量消耗3发弹药，弹药打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 51,
          "initSp": 24,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 140,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 21
        }
      ]
    }
  },
  {
    "operatorId": "4228_closur",
    "profession": "PIONEER",
    "subProfessionId": "tactician",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_closur",
    "modules": [
      {
        "id": "uniequip_002_closur",
        "name": "给自己的小奖杯",
        "typeIcon": "tac-x",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 15,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +20，防御力 +15",
              "可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%"
            ],
            "notes": [
              "模组特性未完整模拟：可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%"
            ]
          },
          "3": {
            "flatAtk": 30,
            "atkPct": 0.08,
            "attackSpeed": 0,
            "def": 25,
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
              "生命上限 +180，攻击力 +30，防御力 +25",
              "可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%",
              "极限调度：携带可露希尔时，部署费用下限降低5，【罗德岛】干员攻击力+8%"
            ],
            "notes": [
              "模组特性未完整模拟：可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 393,
        "def": 110,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1444
      },
      "elite": {
        "atk": 451,
        "def": 124,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1655
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_closur_1",
          "name": "递归策略",
          "description": "立即使自身的援军获得1层护盾（不叠加），技能持续时间内逐渐获得3点部署费用；部署后每使用过一次技能，获得的部署费用+1（最多提升至6点）",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 8,
          "infinite": false,
          "spCost": 14,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_closur_2",
          "name": "模型扩展",
          "description": "立即获得6点部署费用，持续时间内逐渐获得15点部署费用，自身的援军防御力+30%，阻挡数+1，自身攻击力+40%，同时攻击2个目标且能攻击到自身援军阻挡的敌人；在战术点效果范围内部署干员时，立即返还部署费用的40%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 47,
          "initSp": 28,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_closur_3",
          "name": "Q.E.D.",
          "description": "技能持续时间内逐渐获得18点部署费用，攻击间隔缩短，锁定自身和援军原本攻击范围内的敌人进行攻击，造成可露希尔150%攻击力的物理伤害并施加持续3秒的4%迟钝效果（可叠加，最高40%），每攻击9次后攻击目标数+1（最多触发6次）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 39,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1.5,
          "attackSpeed": 0,
          "baseAttackTime": -0.5,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_closur_1",
          "name": "递归策略",
          "description": "立即使自身的援军获得1层护盾（不叠加），技能持续时间内逐渐获得3点部署费用；部署后每使用过一次技能，获得的部署费用+1（最多提升至7点）",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 8,
          "infinite": false,
          "spCost": 11,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_closur_2",
          "name": "模型扩展",
          "description": "立即获得7点部署费用，持续时间内逐渐获得15点部署费用，自身的援军防御力+45%，阻挡数+1，自身攻击力+55%，同时攻击2个目标且能攻击到自身援军阻挡的敌人；在战术点效果范围内部署干员时，立即返还部署费用的40%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 44,
          "initSp": 31,
          "atkPct": 0.55,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_closur_3",
          "name": "Q.E.D.",
          "description": "技能持续时间内逐渐获得18点部署费用，攻击间隔缩短，锁定自身和援军原本攻击范围内的敌人进行攻击，造成可露希尔190%攻击力的物理伤害并施加持续3秒的5%迟钝效果（可叠加，最高50%），每攻击9次后攻击目标数+1（最多触发6次）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 36,
          "initSp": 18,
          "atkPct": 0,
          "atkScale": 1.9,
          "attackSpeed": 0,
          "baseAttackTime": -0.5,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "423_blemsh",
    "profession": "TANK",
    "subProfessionId": "guardian",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_blemsh",
    "modules": [
      {
        "id": "uniequip_002_blemsh",
        "name": "工匠团的回响",
        "typeIcon": "gua-y",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 35,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击力 +35，防御力 +35",
              "受到的伤害减少15%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 50,
            "res": 0,
            "maxHp": 270,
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
              "生命上限 +270，攻击力 +50，防御力 +50",
              "受到的伤害减少15%",
              "剑盾骑士：在场时所有受击回复的技能在干员攻击时也回复1点技力，其他卡西米尔干员部署时自身获得3点技力"
            ],
            "notes": [
              "模组天赋未完整模拟：在场时所有受击回复的技能在干员攻击时也回复1点技力，其他卡西米尔干员部署时自身获得3点技力"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_blemsh",
        "name": "“长骑”",
        "typeIcon": "gua-x",
        "levels": {
          "1": {
            "flatAtk": 53,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 230,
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
              "生命上限 +230，攻击力 +53",
              "治疗生命值低于50%的友方单位时治疗量提升15%"
            ],
            "notes": [
              "模组特性未完整模拟：治疗生命值低于50%的友方单位时治疗量提升15%"
            ]
          },
          "3": {
            "flatAtk": 69,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 460,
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
              "生命上限 +460，攻击力 +69",
              "治疗生命值低于50%的友方单位时治疗量提升15%",
              "仁慈：自身可以攻击并优先攻击沉睡的目标且攻击力提升至160%；部署后，使自身这格内的所有地面敌人陷入8秒沉睡"
            ],
            "notes": [
              "模组特性未完整模拟：治疗生命值低于50%的友方单位时治疗量提升15%",
              "模组天赋未完整模拟：自身可以攻击并优先攻击沉睡的目标且攻击力提升至160%；部署后，使自身这格内的所有地面敌人陷入8秒沉睡"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 402,
        "def": 476,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2334
      },
      "elite": {
        "atk": 461,
        "def": 546,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2936
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_blemsh_1",
          "name": "光芒涌动",
          "description": "下次攻击造成相当于攻击力200%的物理伤害，且恢复周围一名友方单位相当于攻击力110%的生命 可充能1次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_blemsh_2",
          "name": "慑敌辉光",
          "description": "攻击力+55%，立即使自身这格内的所有地面敌人陷入沉睡，且周围的所有友方单位每秒恢复相当于攻击力16%的生命值",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 10,
          "infinite": false,
          "spCost": 18,
          "initSp": 0,
          "atkPct": 0.55,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_blemsh_3",
          "name": "先贤化身",
          "description": "攻击力+65%，防御力+25%，每次攻击额外造成相当于攻击力60%的法术伤害，并恢复周围一名其他友方单位相当于攻击力70%的生命",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 23,
          "infinite": false,
          "spCost": 29,
          "initSp": 15,
          "atkPct": 0.65,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        }
      ],
      "elite": [
        {
          "id": "skchr_blemsh_1",
          "name": "光芒涌动",
          "description": "下次攻击造成相当于攻击力220%的物理伤害，且恢复周围一名友方单位相当于攻击力120%的生命 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_blemsh_2",
          "name": "慑敌辉光",
          "description": "攻击力+70%，立即使自身这格内的所有地面敌人陷入沉睡，且周围的所有友方单位每秒恢复相当于攻击力17%的生命值",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 10,
          "infinite": false,
          "spCost": 16,
          "initSp": 0,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_blemsh_3",
          "name": "先贤化身",
          "description": "攻击力+80%，防御力+30%，每次攻击额外造成相当于攻击力70%的法术伤害，并恢复周围一名其他友方单位相当于攻击力80%的生命",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 26,
          "infinite": false,
          "spCost": 28,
          "initSp": 15,
          "atkPct": 0.8,
          "atkScale": 1,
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
    "operatorId": "4230_mcnist",
    "profession": "TANK",
    "subProfessionId": "shotprotector",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_mcnist",
    "modules": [
      {
        "id": "uniequip_002_mcnist",
        "name": "机械师特勤证章",
        "typeIcon": "so-a",
        "levels": {
          "1": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 40,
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
              "攻击力 +60，防御力 +40",
              "在【沉沦者的黑流树海】中，攻击被自身或召唤物阻挡的敌人时攻击力提升至150%"
            ],
            "notes": [
              "模组特性未完整模拟：在【沉沦者的黑流树海】中，攻击被自身或召唤物阻挡的敌人时攻击力提升至150%"
            ]
          },
          "3": {
            "flatAtk": 100,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 80,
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
              "攻击力 +100，防御力 +80",
              "在【沉沦者的黑流树海】中，攻击被自身或召唤物阻挡的敌人时攻击力提升至150%",
              "结构性原理：可以使用一个持续30秒的结构性原理，拥有独立的再部署时间；在【沉沦者的黑流树海】中，结构性原理的持续时间无限，5秒内未受到伤害后每秒获得4%最大生命的屏障（上限为最大生命的20%）",
              "结构性原理：持续时间无限"
            ],
            "notes": [
              "模组特性未完整模拟：在【沉沦者的黑流树海】中，攻击被自身或召唤物阻挡的敌人时攻击力提升至150%",
              "模组天赋未完整模拟：可以使用一个持续30秒的结构性原理，拥有独立的再部署时间；在【沉沦者的黑流树海】中，结构性原理的持续时间无限，5秒内未受到伤害后每秒获得4%最大生命的屏障（上限为最大生命的20%）",
              "模组天赋未完整模拟：持续时间无限"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 425,
        "def": 514,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2614
      },
      "elite": {
        "atk": 483,
        "def": 641,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 3288
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_mcnist_1",
          "name": "聚类分析",
          "description": "攻击间隔增大，攻击变为五连击的群体攻击，每次造成攻击力95%的范围物理伤害 攻击装有3发弹药，打完后结束（可随时停止技能）",
          "skillType": "AUTO",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 11,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 0.95,
          "attackSpeed": 0,
          "baseAttackTime": 1.3,
          "hitCount": 5,
          "ammo": 3
        },
        {
          "id": "skchr_mcnist_2",
          "name": "协防术式",
          "description": "攻击力+90%，自身和结构性原理立刻获得最大生命10%的屏障，屏障被摧毁时对周围敌人造成攻击力200%的法术伤害和2秒的战栗，并消耗1发弹药再次获得屏障 攻击装有6发弹药，打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 60,
          "initSp": 30,
          "atkPct": 0.9,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 6
        },
        {
          "id": "skchr_mcnist_3",
          "name": "工程学十字星",
          "description": "攻击力+160%，攻击间隔大幅增大，攻击变为对十字范围内所有敌人造成攻击力220%的法术伤害，可攻击结构性原理阻挡的目标 结构性原理向前方冲锋，碰到敌人或高台时对范围内所有敌人造成机械师攻击力300%的物理伤害并停下，周围的敌人获得逐渐衰减的50%的虚弱效果",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 43,
          "initSp": 20,
          "atkPct": 1.6,
          "atkScale": 2.2,
          "attackSpeed": 0,
          "baseAttackTime": 2.3,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_mcnist_1",
          "name": "聚类分析",
          "description": "攻击间隔增大，攻击变为五连击的群体攻击，每次造成攻击力110%的范围物理伤害 攻击装有3发弹药，打完后结束（可随时停止技能）",
          "skillType": "AUTO",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 9,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.1,
          "attackSpeed": 0,
          "baseAttackTime": 1.3,
          "hitCount": 5,
          "ammo": 3
        },
        {
          "id": "skchr_mcnist_2",
          "name": "协防术式",
          "description": "攻击力+120%，自身和结构性原理立刻获得最大生命10%的屏障，屏障被摧毁时对周围敌人造成攻击力200%的法术伤害和2秒的战栗，并消耗1发弹药再次获得屏障 攻击装有7发弹药，打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 55,
          "initSp": 33,
          "atkPct": 1.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 7
        },
        {
          "id": "skchr_mcnist_3",
          "name": "工程学十字星",
          "description": "攻击力+220%，攻击间隔大幅增大，攻击变为对十字范围内所有敌人造成攻击力240%的法术伤害，可攻击结构性原理阻挡的目标 结构性原理向前方冲锋，碰到敌人或高台时对范围内所有敌人造成机械师攻击力300%的物理伤害并停下，周围的敌人获得逐渐衰减的50%的虚弱效果",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 41,
          "initSp": 22,
          "atkPct": 2.2,
          "atkScale": 2.4,
          "attackSpeed": 0,
          "baseAttackTime": 2.3,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4231_clemnt",
    "profession": "WARRIOR",
    "subProfessionId": "primguard",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": null,
    "modules": [],
    "stats": {
      "normal": {
        "atk": 763,
        "def": 315,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2040
      },
      "elite": {
        "atk": 867,
        "def": 352,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2491
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_clemnt_1",
          "name": "冲蚀",
          "description": "下次攻击的攻击力提高至205%并造成相当于物理伤害25%的侵蚀损伤",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.05,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_clemnt_2",
          "name": "风暴潮",
          "description": "攻击范围扩大，攻击速度+100，每次攻击对目标及其周围最多5名地面敌人造成相当于攻击力220%的物理伤害；向前方召唤浮游放逐舱，放逐舱使周围累计不超过8重量的最多15名地面敌人不断向前移动；放逐舱在移动3格后消失并留下漩涡，处于漩涡的所有敌人移动速度-70%且每秒受到200点侵蚀损伤和相当于攻击力265%的物理伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 22,
          "initSp": 9,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 100,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_clemnt_3",
          "name": "与海为敌",
          "description": "攻击范围扩大，攻击目标数+2，每次攻击对目标造成相当于攻击力180%的物理伤害并额外造成相当于物理伤害20%的侵蚀损伤；当全场有敌人侵蚀损伤爆发时，消耗1发弹药对目标所在位置及其周围四格内所有地面敌人造成3次相当于攻击力250%的物理伤害与相当于攻击力180%的元素伤害 技能装有10发弹药，打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 58,
          "initSp": 27,
          "atkPct": 0,
          "atkScale": 1.8,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 10,
          "damageType": "phys"
        }
      ],
      "elite": [
        {
          "id": "skchr_clemnt_1",
          "name": "冲蚀",
          "description": "下次攻击的攻击力提高至225%并造成相当于物理伤害30%的侵蚀损伤",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.25,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_clemnt_2",
          "name": "风暴潮",
          "description": "攻击范围扩大，攻击速度+100，每次攻击对目标及其周围最多5名地面敌人造成相当于攻击力230%的物理伤害；向前方召唤浮游放逐舱，放逐舱使周围累计不超过8重量的最多15名地面敌人不断向前移动；放逐舱在移动3格后消失并留下漩涡，处于漩涡的所有敌人移动速度-70%且每秒受到200点侵蚀损伤和相当于攻击力285%的物理伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 20,
          "initSp": 12,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 100,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_clemnt_3",
          "name": "与海为敌",
          "description": "攻击范围扩大，攻击目标数+2，每次攻击对目标造成相当于攻击力200%的物理伤害并额外造成相当于物理伤害20%的侵蚀损伤；当全场有敌人侵蚀损伤爆发时，消耗1发弹药对目标所在位置及其周围四格内所有地面敌人造成3次相当于攻击力270%的物理伤害与相当于攻击力200%的元素伤害 技能装有10发弹药，打完后结束（可随时停止技能）",
          "skillType": "MANUAL",
          "durationType": "AMMO",
          "duration": 0,
          "infinite": false,
          "spCost": 45,
          "initSp": 28,
          "atkPct": 0,
          "atkScale": 2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": 10,
          "damageType": "phys"
        }
      ]
    }
  },
  {
    "operatorId": "4232_hbound",
    "profession": "SPECIAL",
    "subProfessionId": "alchemist",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_hbound",
    "modules": [
      {
        "id": "uniequip_002_hbound",
        "name": "看不见的大海",
        "typeIcon": "alc-x",
        "levels": {
          "1": {
            "flatAtk": 20,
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
              "生命上限 +100，攻击力 +20",
              "场上存在炼金单元时，技力自然恢复速度+0.1/秒"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 130,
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
              "生命上限 +130，攻击力 +30",
              "场上存在炼金单元时，技力自然恢复速度+0.1/秒",
              "潜水作业：使自身炼金单元影响范围内地面敌人的物理和法术命中率-14%；若敌人重量大于等于3，改为物理和法术命中率-18%"
            ],
            "notes": [
              "模组天赋未完整模拟：使自身炼金单元影响范围内地面敌人的物理和法术命中率-14%；若敌人重量大于等于3，改为物理和法术命中率-18%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 373,
        "def": 84,
        "res": 30,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 916
      },
      "elite": {
        "atk": 439,
        "def": 96,
        "res": 30,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 1098
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_hbound_1",
          "name": "触礁",
          "description": "投掷一个炼金单元，在8秒内使落点周围的地面敌人移动速度-30%，每秒受到相当于攻击力40%的法术伤害 可充能1次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 19,
          "initSp": 4,
          "atkPct": 0,
          "atkScale": 0.4,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_hbound_2",
          "name": "座浅",
          "description": "投掷一个炼金单元，在31秒内使落点周围的地面敌人每秒受到相当于攻击力14%的法术伤害；重量大于等于3的敌人移动速度-60%，每秒额外受到相当于攻击力120%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 57,
          "initSp": 26,
          "atkPct": 0,
          "atkScale": 0.14,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_hbound_1",
          "name": "触礁",
          "description": "投掷一个炼金单元，在9秒内使落点周围的地面敌人移动速度-40%，每秒受到相当于攻击力60%的法术伤害 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 18,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 0.6,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_hbound_2",
          "name": "座浅",
          "description": "投掷一个炼金单元，在32秒内使落点周围的地面敌人每秒受到相当于攻击力17%的法术伤害；重量大于等于3的敌人移动速度-70%，每秒额外受到相当于攻击力150%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 54,
          "initSp": 29,
          "atkPct": 0,
          "atkScale": 0.17,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4244_tocka",
    "profession": "SUPPORT",
    "subProfessionId": "supportiveranger",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": null,
    "modules": [],
    "stats": {
      "normal": {
        "atk": 664,
        "def": 198,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 2.1,
        "maxHp": 1315
      },
      "elite": {
        "atk": 755,
        "def": 216,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 2.1,
        "maxHp": 1562
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_tocka_1",
          "name": "一无所有之人",
          "description": "对范围内2名干员施加触发型效果（只选择未持有该效果的目标）： 受到攻击时，获得相当于冻河160%攻击力的屏障（在10秒内衰减），并使攻击者晕眩3秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 18,
          "initSp": 6,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_tocka_2",
          "name": "意欲呼啸之心",
          "description": "对全场1名干员施加触发型效果（只选择未持有该效果的目标）： 技能可开启时，在15秒内攻击速度+25，期间技能变为自动开启",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 25,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_tocka_3",
          "name": "踽踽独行之春",
          "description": "攻击速度+60，攻击对4个敌人造成攻击力175%的物理伤害并使目标晕眩0.5秒，立刻对范围内另一名干员施加触发型效果（已存在时改为将其触发）： 开启技能时自身和冻河攻击力+70%（在15秒内衰减），并将该触发型效果转移给冻河攻击范围内技力比例最高的另一名干员；冻河技能期间拥有该效果的干员每秒获得1点技力",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 27,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1.75,
          "attackSpeed": 60,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_tocka_1",
          "name": "一无所有之人",
          "description": "对范围内2名干员施加触发型效果（只选择未持有该效果的目标）： 受到攻击时，获得相当于冻河190%攻击力的屏障（在10秒内衰减），并使攻击者晕眩3秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 15,
          "initSp": 8,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_tocka_2",
          "name": "意欲呼啸之心",
          "description": "对全场1名干员施加触发型效果（只选择未持有该效果的目标）： 技能可开启时，在15秒内攻击速度+35，期间技能变为自动开启",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 35,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_tocka_3",
          "name": "踽踽独行之春",
          "description": "攻击速度+70，攻击对4个敌人造成攻击力190%的物理伤害并使目标晕眩0.5秒，立刻对范围内另一名干员施加触发型效果（已存在时改为将其触发）： 开启技能时自身和冻河攻击力+90%（在15秒内衰减），并将该触发型效果转移给冻河攻击范围内技力比例最高的另一名干员；冻河技能期间拥有该效果的干员每秒获得1点技力",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 25,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1.9,
          "attackSpeed": 70,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4245_alga",
    "profession": "WARRIOR",
    "subProfessionId": "instructor",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_alga",
    "modules": [
      {
        "id": "uniequip_002_alga",
        "name": "来自昨天",
        "typeIcon": "ins-x",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 20,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +20，防御力 +20",
              "可以攻击到较远敌人，攻击自身未阻挡的敌人时攻击力提升至130%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 32,
            "atkPct": 0.05,
            "attackSpeed": 0,
            "def": 32,
            "res": 0,
            "maxHp": 190,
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
              "生命上限 +190，攻击力 +32，防御力 +32",
              "可以攻击到较远敌人，攻击自身未阻挡的敌人时攻击力提升至130%",
              "先声夺人：周围8格内所有干员攻击力+5%， 自身攻击范围内存在精英及领袖敌人时周围所有干员攻击力额外+10%且自身优先攻击攻击力最高的精英及领袖敌人"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 537,
        "def": 353,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.05,
        "maxHp": 1431
      },
      "elite": {
        "atk": 614,
        "def": 404,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.05,
        "maxHp": 1847
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_alga_1",
          "name": "交叉施压",
          "description": "下次攻击造成相当于攻击力125%的物理伤害，并连续攻击两次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.25,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_alga_2",
          "name": "只为我的答案",
          "description": "攻击力+40%，攻击距离延长，天赋效果提升至1.4倍，每次攻击使目标更容易受到友方攻击且使其受到停顿效果，持续2秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 32,
          "initSp": 10,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_alga_1",
          "name": "交叉施压",
          "description": "下次攻击造成相当于攻击力145%的物理伤害，并连续攻击两次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.45,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_alga_2",
          "name": "只为我的答案",
          "description": "攻击力+50%，攻击距离延长，天赋效果提升至1.7倍，每次攻击使目标更容易受到友方攻击且使其受到停顿效果，持续2秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 30,
          "initSp": 15,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "4247_oxi",
    "profession": "WARRIOR",
    "subProfessionId": "primguard",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": null,
    "modules": [],
    "stats": {
      "normal": {
        "atk": 743,
        "def": 361,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2415
      },
      "elite": {
        "atk": 831,
        "def": 403,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2743
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_oxi_1",
          "name": "照霎白夜",
          "description": "对目标所在地块上的所有地面敌人造成攻击力400%的法术伤害，并造成2秒恐惧",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_oxi_2",
          "name": "阂断骤雪",
          "description": "获得90%的庇护（持续0.2秒后逐渐降低），对攻击来源造成塔露拉攻击力170%的范围法术伤害，并治疗塔露拉相当于伤害量5%的生命值；之后5秒内攻击所有阻挡的敌人，攻击力+37%和防御力+37%（可叠加5层） 受到攻击后触发，可充能5次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 9,
          "initSp": 17,
          "atkPct": 0.37,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_oxi_3",
          "name": "日冕重烈",
          "description": "攻击力+108%；停止攻击以持续引导场地进入以下状态：每2.67秒在5行范围内，朝部署方向召唤“簇火”，“簇火”碰到敌人时爆炸造成攻击力130%的范围法术伤害；若目标处于灼燃损伤爆发期间则改为造成元素伤害 过载：“簇火”生成间隔缩短至2秒，范围扩展最多13行 被同波次的多个“簇火”命中时，后续“簇火”造成的伤害降低至15% 该技能可随时主动关闭",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 36,
          "infinite": false,
          "spCost": 45,
          "initSp": 38,
          "atkPct": 1.08,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_oxi_1",
          "name": "照霎白夜",
          "description": "对目标所在地块上的所有地面敌人造成攻击力490%的法术伤害，并造成2.5秒恐惧",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_oxi_2",
          "name": "阂断骤雪",
          "description": "获得90%的庇护（持续0.2秒后逐渐降低），对攻击来源造成塔露拉攻击力230%的范围法术伤害，并治疗塔露拉相当于伤害量5%的生命值；之后5秒内攻击所有阻挡的敌人，攻击力+47%和防御力+47%（可叠加5层） 受到攻击后触发，可充能5次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 18,
          "atkPct": 0.47,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_oxi_3",
          "name": "日冕重烈",
          "description": "攻击力+120%；停止攻击以持续引导场地进入以下状态：每2.67秒在5行范围内，朝部署方向召唤“簇火”，“簇火”碰到敌人时爆炸造成攻击力175%的范围法术伤害；若目标处于灼燃损伤爆发期间则改为造成元素伤害 过载：“簇火”生成间隔缩短至2秒，范围扩展最多13行 被同波次的多个“簇火”命中时，后续“簇火”造成的伤害降低至15% 该技能可随时主动关闭",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 36,
          "infinite": false,
          "spCost": 45,
          "initSp": 38,
          "atkPct": 1.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "426_billro",
    "profession": "CASTER",
    "subProfessionId": "phalanx",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_billro",
    "modules": [
      {
        "id": "uniequip_002_billro",
        "name": "风信子与匕首",
        "typeIcon": "plx-x",
        "levels": {
          "1": {
            "flatAtk": 66,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 200,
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
              "生命上限 +200，攻击力 +66",
              "通常时不攻击且防御力和法术抗性更大幅度提升，技能开启时保留部分效果且攻击造成群体法术伤害"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 85,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 260,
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
              "生命上限 +260，攻击力 +85",
              "通常时不攻击且防御力和法术抗性更大幅度提升，技能开启时保留部分效果且攻击造成群体法术伤害",
              "生命之餐：技能期间提高自身45%生命值上限，开启技能时立即恢复45%最大生命值； 蓄力时效果翻倍"
            ],
            "notes": [
              "模组天赋未完整模拟：技能期间提高自身45%生命值上限，开启技能时立即恢复45%最大生命值； 蓄力时效果翻倍"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_billro",
        "name": "乡音",
        "typeIcon": "plx-y",
        "levels": {
          "1": {
            "flatAtk": 65,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 30,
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
              "攻击力 +65，防御力 +30",
              "范围内敌人越多造成的伤害越高（最高提升15%）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 95,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 38,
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
              "攻击力 +95，防御力 +38",
              "范围内敌人越多造成的伤害越高（最高提升15%）",
              "蓄势待发：技力超过上限时，技力自然回复速度+1.0/秒；蓄力状态开启技能时，更不容易受到敌人攻击"
            ],
            "notes": [
              "模组天赋未完整模拟：技力超过上限时，技力自然回复速度+1.0/秒；蓄力状态开启技能时，更不容易受到敌人攻击"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 727,
        "def": 198,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 2,
        "maxHp": 1726
      },
      "elite": {
        "atk": 806,
        "def": 218,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 2,
        "maxHp": 1978
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_billro_1",
          "name": "沙暴守卫",
          "description": "攻击力+25%，防御力+40%； 蓄力额外效果：特性效果在技能期间继续生效",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 18,
          "initSp": 0,
          "atkPct": 0.25,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_billro_2",
          "name": "沙缚镣锁",
          "description": "攻击间隔缩短，每次攻击对目标造成0.3秒停顿； 蓄力额外效果：攻击力+10%且停顿变为束缚0.3秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 25,
          "initSp": 4,
          "atkPct": 0.1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.6,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_billro_3",
          "name": "食噬之印",
          "description": "攻击范围扩大，攻击力逐渐增至+140% 蓄力额外效果：每次攻击使目标受到来自卡涅利安的伤害提升20%（最多叠加5次），持续至技能结束",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 21,
          "infinite": false,
          "spCost": 28,
          "initSp": 0,
          "atkPct": 1.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_billro_1",
          "name": "沙暴守卫",
          "description": "攻击力+40%，防御力+70%； 蓄力额外效果：特性效果在技能期间继续生效",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 17,
          "infinite": false,
          "spCost": 18,
          "initSp": 1,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_billro_2",
          "name": "沙缚镣锁",
          "description": "攻击间隔较大幅度缩短，每次攻击对目标造成0.3秒停顿； 蓄力额外效果：攻击力+15%且停顿变为束缚0.4秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 25,
          "initSp": 7,
          "atkPct": 0.15,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.8,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_billro_3",
          "name": "食噬之印",
          "description": "攻击范围扩大，攻击力逐渐增至+200% 蓄力额外效果：每次攻击使目标受到来自卡涅利安的伤害提升20%（最多叠加5次），持续至技能结束",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 21,
          "infinite": false,
          "spCost": 28,
          "initSp": 1,
          "atkPct": 2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "427_vigil",
    "profession": "PIONEER",
    "subProfessionId": "tactician",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_vigil",
    "modules": [
      {
        "id": "uniequip_002_vigil",
        "name": "叙拉古式入门礼",
        "typeIcon": "tac-x",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 15,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +20，防御力 +15",
              "可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%"
            ],
            "notes": [
              "模组特性未完整模拟：可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%"
            ]
          },
          "3": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 25,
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
              "生命上限 +180，攻击力 +30，防御力 +25",
              "可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%",
              "狼群领袖：可以在战术点召唤由初始三只“狼影”构成的狼群协助作战，“狼影”的数量每25秒增加一只（至多3只；每只“狼影”使狼群阻挡数+1且攻击额外造成一次伤害，每次“狼影”损失时使狼群10秒内获得50%的物理闪避）",
              "狼群领袖：每25秒增加一只“狼影”（至多3只），每存在一只“狼影”，狼群阻挡数+1，每次攻击额外造成一次伤害；当存在多于1只“狼影”时，每次受到致命伤害时损失一只“狼影”但回复所有生命，并使狼群10秒内获得50%的物理闪避"
            ],
            "notes": [
              "模组特性未完整模拟：可以在攻击范围内选择一次战术点来召唤援军，援军受到来自自身阻挡单位的伤害降低15%，自身攻击援军阻挡的敌人时攻击力提升至150%",
              "模组天赋未完整模拟：可以在战术点召唤由初始三只“狼影”构成的狼群协助作战，“狼影”的数量每25秒增加一只（至多3只；每只“狼影”使狼群阻挡数+1且攻击额外造成一次伤害，每次“狼影”损失时使狼群10秒内获得50%的物理闪避）",
              "模组天赋未完整模拟：每25秒增加一只“狼影”（至多3只），每存在一只“狼影”，狼群阻挡数+1，每次攻击额外造成一次伤害；当存在多于1只“狼影”时，每次受到致命伤害时损失一只“狼影”但回复所有生命，并使狼群10秒内获得50%的物理闪避"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_vigil",
        "name": "时光不再",
        "typeIcon": "tac-y",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 125,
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
              "生命上限 +125，攻击力 +30",
              "可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%"
            ],
            "notes": [
              "模组特性未完整模拟：可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%"
            ]
          },
          "3": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 150,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 225,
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
              "生命上限 +150，攻击力 +50",
              "可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%",
              "狼群天性：敌人被狼群阻挡时，伺夜和狼群对其的攻击无视其225防御力，并偷取其20点防御力（最高100点）",
              "狼群天性：攻击阻挡的目标时无视其225的防御力，并偷取其20点防御力（最高100点）"
            ],
            "notes": [
              "模组特性未完整模拟：可以在攻击范围内选择一次战术点来召唤援军，援军阻挡的敌人更容易受到我方的攻击，自身攻击援军阻挡的敌人时攻击力提升至165%",
              "模组天赋未完整模拟：敌人被狼群阻挡时，伺夜和狼群对其的攻击无视其225防御力，并偷取其20点防御力（最高100点）",
              "模组天赋未完整模拟：攻击阻挡的目标时无视其225的防御力，并偷取其20点防御力（最高100点）"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 378,
        "def": 130,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1439
      },
      "elite": {
        "atk": 434,
        "def": 146,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1648
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_vigil_1",
          "name": "领袖的呼唤",
          "description": "立即获得7点部署费用，并增加一只“狼影”",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 27,
          "initSp": 1,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_vigil_2",
          "name": "领袖的馈赠",
          "description": "立即获得2点部署费用，并使狼群下次攻击的攻击力提升至155%且狼群恢复10%生命值；若狼群击倒敌人则额外获得1点部署费用",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 7,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_vigil_3",
          "name": "领袖的尊严",
          "description": "技能持续时间内逐渐获得10点部署费用，攻击变为三连击；狼群与伺夜攻击被狼群阻挡的单位造成伤害时，额外造成相当于伺夜攻击力20%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 42,
          "initSp": 6,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_vigil_1",
          "name": "领袖的呼唤",
          "description": "立即获得7点部署费用，并增加一只“狼影”",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 24,
          "initSp": 2,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_vigil_2",
          "name": "领袖的馈赠",
          "description": "立即获得2点部署费用，并使狼群下次攻击的攻击力提升至170%且狼群恢复15%生命值；若狼群击倒敌人则额外获得1点部署费用",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 1,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_vigil_3",
          "name": "领袖的尊严",
          "description": "技能持续时间内逐渐获得11点部署费用，攻击变为三连击；狼群与伺夜攻击被狼群阻挡的单位造成伤害时，额外造成相当于伺夜攻击力30%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 39,
          "initSp": 7,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "430_fartth",
    "profession": "SNIPER",
    "subProfessionId": "longrange",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_fartth",
    "modules": [
      {
        "id": "uniequip_002_fartth",
        "name": "首战支援套组",
        "typeIcon": "dea-x",
        "levels": {
          "1": {
            "flatAtk": 70,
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
              "攻击力 +70，攻击速度 +5",
              "攻击越远的敌人造成的伤害越高（最高提升15%）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 100,
            "atkPct": 0.22,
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
              "攻击力 +100，攻击速度 +7",
              "攻击越远的敌人造成的伤害越高（最高提升15%）",
              "凝神：最近6秒内未受伤害时，攻击力+22%"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_fartth",
        "name": "支持者来信",
        "typeIcon": "dea-y",
        "levels": {
          "1": {
            "flatAtk": 80,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击力 +80",
              "攻击的敌人未被击倒时自身额外获得1点技力"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 120,
            "atkPct": 0.15,
            "attackSpeed": 7,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +120",
              "攻击的敌人未被击倒时自身额外获得1点技力",
              "凝神：最近3秒内未受伤害时，攻击力+15%，攻击速度+7"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 980,
        "def": 133,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.7,
        "maxHp": 1217
      },
      "elite": {
        "atk": 1123,
        "def": 153,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.7,
        "maxHp": 1419
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+27%，攻击速度+25",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 42,
          "initSp": 5,
          "atkPct": 0.27,
          "atkScale": 1,
          "attackSpeed": 25,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_fartth_2",
          "name": "同盟支援",
          "description": "可以攻击到范围外被阻挡的敌方单位，攻击速度+75",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 28,
          "infinite": false,
          "spCost": 40,
          "initSp": 18,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 75,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_fartth_3",
          "name": "光羽箭",
          "description": "攻击范围改为前方无限长的直线，攻击力+80%，攻击原本范围以外的目标时，造成的伤害提高至125%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 16,
          "infinite": false,
          "spCost": 27,
          "initSp": 6,
          "atkPct": 0.8,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+34%，攻击速度+35",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 39,
          "initSp": 10,
          "atkPct": 0.34,
          "atkScale": 1,
          "attackSpeed": 35,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_fartth_2",
          "name": "同盟支援",
          "description": "可以攻击到范围外被阻挡的敌方单位，攻击速度+90",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 31,
          "infinite": false,
          "spCost": 40,
          "initSp": 21,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 90,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_fartth_3",
          "name": "光羽箭",
          "description": "攻击范围改为前方无限长的直线，攻击力+100%，攻击原本范围以外的目标时，造成的伤害提高至130%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 17,
          "infinite": false,
          "spCost": 24,
          "initSp": 7,
          "atkPct": 1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "437_mizuki",
    "profession": "SPECIAL",
    "subProfessionId": "stalker",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_mizuki",
    "modules": [
      {
        "id": "uniequip_002_mizuki",
        "name": "使者之约",
        "typeIcon": "amb-x",
        "levels": {
          "1": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +60",
              "攻击范围内所有敌人移动速度-20%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 90,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 220,
            "extraArtsScale": 0.6,
            "extraArtsHits": 1,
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
              "生命上限 +220，攻击力 +90",
              "攻击范围内所有敌人移动速度-20%",
              "创伤性癔症：攻击时对攻击目标中生命值最少的2名敌人额外造成相当于攻击力60%的法术伤害"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_mizuki",
        "name": "深蓝之籽",
        "typeIcon": "amb-y",
        "levels": {
          "1": {
            "flatAtk": 50,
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
              "攻击力 +50，攻击速度 +5",
              "对攻击范围内所有敌人造成伤害 拥有65%的物理和法术闪避且不容易成为敌人的攻击目标"
            ],
            "notes": [
              "模组特性未完整模拟：对攻击范围内所有敌人造成伤害 拥有65%的物理和法术闪避且不容易成为敌人的攻击目标"
            ]
          },
          "3": {
            "flatAtk": 70,
            "atkPct": 0.2,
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
              "攻击力 +70，攻击速度 +7",
              "对攻击范围内所有敌人造成伤害 拥有65%的物理和法术闪避且不容易成为敌人的攻击目标",
              "反移情：攻击范围内存在生命值低于一半的敌人时，攻击力+20%；每击杀一名敌人，回复10%的最大生命"
            ],
            "notes": [
              "模组特性未完整模拟：对攻击范围内所有敌人造成伤害 拥有65%的物理和法术闪避且不容易成为敌人的攻击目标"
            ]
          }
        }
      },
      {
        "id": "uniequip_004_mizuki",
        "name": "水月特限证章",
        "typeIcon": "isw-a",
        "levels": {
          "1": {
            "flatAtk": 85,
            "atkPct": 0,
            "attackSpeed": 100,
            "def": 0,
            "res": 0,
            "maxHp": 140,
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
              "生命上限 +140，攻击力 +85",
              "在集成战略中，攻击速度+50，每秒恢复4%生命值"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 125,
            "atkPct": 0,
            "attackSpeed": 100,
            "def": 0,
            "res": 0,
            "maxHp": 240,
            "extraArtsScale": 0.5,
            "extraArtsHits": 1,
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
              "生命上限 +240，攻击力 +125",
              "在集成战略中，攻击速度+50，每秒恢复4%生命值",
              "创伤性癔症：攻击时对攻击目标中生命值最少的敌人额外造成相当于攻击力50%的法术伤害；在集成战略中，目标数+1并将其大力地拖拽至面前，技能期间目标数再+2"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 692,
        "def": 302,
        "res": 30,
        "attackSpeed": 100,
        "baseAttackTime": 3.5,
        "maxHp": 1336
      },
      "elite": {
        "atk": 807,
        "def": 338,
        "res": 30,
        "attackSpeed": 100,
        "baseAttackTime": 3.5,
        "maxHp": 1616
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_mizuki_1",
          "name": "唤醒",
          "description": "下次攻击造成相当于攻击力200%的物理伤害，且第一天赋伤害倍率提升至2倍 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 9,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_mizuki_2",
          "name": "囚徒困境",
          "description": "攻击间隔小幅度缩短，攻击力+15%，第一天赋额外攻击1个目标并附加0.8秒束缚",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 17,
          "infinite": false,
          "spCost": 22,
          "initSp": 5,
          "atkPct": 0.15,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.7,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_mizuki_3",
          "name": "镜花水月",
          "description": "攻击范围扩大，攻击力+90%，第一天赋额外攻击2个目标并附加0.7秒晕眩；每次攻击命中目标少于3名敌人时，自身流失最大生命值的15%。",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 75,
          "initSp": 25,
          "atkPct": 0.9,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_mizuki_1",
          "name": "唤醒",
          "description": "下次攻击造成相当于攻击力230%的物理伤害，且第一天赋伤害倍率提升至2.3倍 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.3,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_mizuki_2",
          "name": "囚徒困境",
          "description": "攻击间隔缩短，攻击力+20%，第一天赋额外攻击1个目标并附加1秒束缚",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 19,
          "infinite": false,
          "spCost": 19,
          "initSp": 5,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -1.2,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_mizuki_3",
          "name": "镜花水月",
          "description": "攻击范围扩大，攻击力+105%，第一天赋额外攻击2个目标并附加1秒晕眩；每次攻击命中目标少于3名敌人时，自身流失最大生命值的15%。",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 70,
          "initSp": 30,
          "atkPct": 1.05,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "472_pasngr",
    "profession": "CASTER",
    "subProfessionId": "chain",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 0,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_pasngr",
    "modules": [
      {
        "id": "uniequip_002_pasngr",
        "name": "电磁调节器",
        "typeIcon": "cha-x",
        "levels": {
          "1": {
            "flatAtk": 65,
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
              "攻击力 +65，攻击速度 +5",
              "攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害降低10%并造成一定时间停顿"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害降低10%并造成一定时间停顿"
            ],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 90,
            "atkPct": 0.08,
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
              "攻击力 +90，攻击速度 +5",
              "攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害降低10%并造成一定时间停顿",
              "孤卒：当周围4格没有敌人时，攻击力+8%，技力自然回复速度+0.25/秒"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害降低10%并造成一定时间停顿"
            ],
            "damageType": "arts"
          }
        }
      },
      {
        "id": "uniequip_003_pasngr",
        "name": "王权金币",
        "typeIcon": "cha-y",
        "levels": {
          "1": {
            "flatAtk": 70,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 20,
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
              "生命上限 +20，攻击力 +70",
              "攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害不再降低并造成短暂的停顿"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害不再降低并造成短暂的停顿"
            ],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 100,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 60,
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
              "生命上限 +60，攻击力 +100",
              "攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害不再降低并造成短暂的停顿",
              "机理分析：攻击命中生命值在70%以上的敌人时，4秒内异客对其造成的伤害提升28%"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害不再降低并造成短暂的停顿",
              "模组天赋未完整模拟：攻击命中生命值在70%以上的敌人时，4秒内异客对其造成的伤害提升28%"
            ],
            "damageType": "arts"
          }
        }
      },
      {
        "id": "uniequip_004_pasngr",
        "name": "异客特限证章",
        "typeIcon": "ra-a",
        "levels": {
          "1": {
            "flatAtk": 70,
            "atkPct": 1.2,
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
              "生命上限 +100，攻击力 +70",
              "在生息演算中，友方单位受到来自自然环境的伤害-100%，自身攻击力+60%，每秒获得1点技力"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 90,
            "atkPct": 1.2,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +90",
              "在生息演算中，友方单位受到来自自然环境的伤害-100%，自身攻击力+60%，每秒获得1点技力",
              "机理分析：攻击命中生命值在80%以上的敌人时，3秒内异客对其造成的伤害提升20%；在生息演算中，每10秒选择场上5个目标进行雷击（密集的目标更易被选中），对范围内所有单位造成异客攻击力500%的法术伤害，并获得该范围内的视野12秒，使命中的友方单位获得2点技力"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 571,
        "def": 116,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 2.3,
        "maxHp": 1215
      },
      "elite": {
        "atk": 649,
        "def": 125,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 2.3,
        "maxHp": 1442
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_pasngr_1",
          "name": "电能之触",
          "description": "下次攻击时攻击力提升至180%，最多在4个目标间跳跃，攻击造成的停顿时间延长至1.5秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_pasngr_2",
          "name": "聚焦指令",
          "description": "攻击距离+1，攻击力+15%，攻击间隔小幅度缩短，攻击最大弹跳次数提升至5",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 28,
          "infinite": false,
          "spCost": 47,
          "initSp": 13,
          "atkPct": 0.15,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.3,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_pasngr_3",
          "name": "辉煌裂片",
          "description": "立即寻找大范围内生命值最高的目标，在其位置生成持续4秒的雷暴区域，期间每0.5秒以115%的攻击力对雷暴区域内的随机敌人进行一次额外攻击；可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 4,
          "infinite": false,
          "spCost": 35,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_pasngr_1",
          "name": "电能之触",
          "description": "下次攻击时攻击力提升至210%，最多在4个目标间跳跃，攻击造成的停顿时间延长至1.5秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_pasngr_2",
          "name": "聚焦指令",
          "description": "攻击距离+1，攻击力+20%，攻击间隔缩短，攻击最大弹跳次数提升至5",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 31,
          "infinite": false,
          "spCost": 44,
          "initSp": 16,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.4,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_pasngr_3",
          "name": "辉煌裂片",
          "description": "立即寻找大范围内生命值最高的目标，在其位置生成持续4秒的雷暴区域，期间每0.5秒以130%的攻击力对雷暴区域内的随机敌人进行一次额外攻击；可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 4,
          "infinite": false,
          "spCost": 34,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "474_glady",
    "profession": "SPECIAL",
    "subProfessionId": "hookmaster",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_glady",
    "modules": [
      {
        "id": "uniequip_002_glady",
        "name": "执政官手镜",
        "typeIcon": "hok-x",
        "levels": {
          "1": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 110,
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
              "生命上限 +110，攻击力 +45",
              "拖拽期间敌人受到正比于距离的法术伤害"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 70,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 210,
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
              "生命上限 +210，攻击力 +70",
              "拖拽期间敌人受到正比于距离的法术伤害",
              "阿戈尔的波涛：在场时，所有【深海猎人】干员每秒回复3.5%最大生命值且受到敌人的物理与法术伤害降低30%"
            ],
            "notes": [
              "模组天赋未完整模拟：在场时，所有【深海猎人】干员每秒回复3.5%最大生命值且受到敌人的物理与法术伤害降低30%"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_glady",
        "name": "淡金坠饰",
        "typeIcon": "hok-y",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 30,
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
              "攻击力 +50，防御力 +30",
              "技能可以使敌人产生位移，向自身拖拽较远的敌人时力度提升一个等级 可以放置于远程位"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 74,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 45,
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
              "攻击力 +74，防御力 +45",
              "技能可以使敌人产生位移，向自身拖拽较远的敌人时力度提升一个等级 可以放置于远程位",
              "弱肉强食：攻击重量小于等于3的敌人时攻击力提升至145%"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击重量小于等于3的敌人时攻击力提升至145%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 640,
        "def": 281,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.8,
        "maxHp": 1754
      },
      "elite": {
        "atk": 747,
        "def": 314,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.8,
        "maxHp": 2122
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_glady_1",
          "name": "缺水的大洋裂断",
          "description": "下次攻击会将目标中等力度地拖拽至面前，并对其造成相当于攻击力150%的物理伤害 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.5,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_glady_2",
          "name": "缺水的掌握怒海",
          "description": "攻击间隔增大，攻击范围扩大，每次攻击优先对被阻挡的两个目标造成相当于攻击力135%的物理伤害且以中等力度地拖拽至自己面前",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 32,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1.35,
          "attackSpeed": 0,
          "baseAttackTime": 0.5,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_glady_3",
          "name": "缺水的碎漩狂舞",
          "description": "对一个远处目标束缚并制造一个龙卷风使周围敌人移动速度-，每1.5秒造成85%攻击力的法术伤害并小力地拖拽至中心。技能结束时把目标地点周围的敌人小力地拖拽至面前",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 8,
          "infinite": false,
          "spCost": 42,
          "initSp": 22,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_glady_1",
          "name": "缺水的大洋裂断",
          "description": "下次攻击会将目标中等力度地拖拽至面前，并对其造成相当于攻击力180%的物理伤害 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.8,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_glady_2",
          "name": "缺水的掌握怒海",
          "description": "攻击间隔增大，攻击范围扩大，每次攻击优先对被阻挡的两个目标造成相当于攻击力150%的物理伤害且以中等力度地拖拽至自己面前",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 29,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 1.5,
          "attackSpeed": 0,
          "baseAttackTime": 0.5,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_glady_3",
          "name": "缺水的碎漩狂舞",
          "description": "对一个远处目标束缚并制造一个龙卷风使周围敌人移动速度-，每1.5秒造成100%攻击力的法术伤害并中等力度地拖拽至中心。技能结束时把目标地点周围的敌人中等力度地拖拽至面前",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 8,
          "infinite": false,
          "spCost": 39,
          "initSp": 24,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "484_robrta",
    "profession": "SUPPORT",
    "subProfessionId": "craftsman",
    "position": "MELEE",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_robrta",
    "modules": [
      {
        "id": "uniequip_002_robrta",
        "name": "半自动造型工具套组",
        "typeIcon": "cra-x",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 28,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，防御力 +28",
              "<支援装置>的持有上限+1且部署费用减少"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 46,
            "res": 0,
            "maxHp": 250,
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
              "生命上限 +250，防御力 +46",
              "<支援装置>的持有上限+1且部署费用减少",
              "造型仪调试：携带3个造型仪（最多部署3个），使一名近战位上的单位防御力+40%并获得2层护盾（持续25秒，防御加成不叠加）",
              "造型仪调试：使一名近战位上的单位防御力+40%并获得2层护盾（持续25秒，防御加成不叠加）"
            ],
            "notes": [
              "模组天赋未完整模拟：携带3个造型仪（最多部署3个），使一名近战位上的单位防御力+40%并获得2层护盾（持续25秒，防御加成不叠加）",
              "模组天赋未完整模拟：使一名近战位上的单位防御力+40%并获得2层护盾（持续25秒，防御加成不叠加）"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 444,
        "def": 349,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 1976
      },
      "elite": {
        "atk": 522,
        "def": 405,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 2398
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_robrta_1",
          "name": "叙拉古式上妆",
          "description": "攻击力+22%，防御力+22%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 35,
          "initSp": 10,
          "atkPct": 0.22,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_robrta_2",
          "name": "全自动造型仪",
          "description": "停止攻击，阻挡数+1，防御力+35%，技能结束时获得一个造型仪",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 40,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_robrta_1",
          "name": "叙拉古式上妆",
          "description": "攻击力+35%，防御力+35%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 30,
          "initSp": 15,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_robrta_2",
          "name": "全自动造型仪",
          "description": "停止攻击，阻挡数+1，防御力+50%，技能结束时获得一个造型仪",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 35,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "496_wildmn",
    "profession": "PIONEER",
    "subProfessionId": "charger",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_wildmn",
    "modules": [
      {
        "id": "uniequip_002_wildmn",
        "name": "长枪替补套装",
        "typeIcon": "chg-x",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 3,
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
              "攻击力 +40，攻击速度 +3",
              "击杀敌人后获得2点部署费用，撤退时返还该次部署费用"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 60,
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
              "攻击力 +60，攻击速度 +5",
              "击杀敌人后获得2点部署费用，撤退时返还该次部署费用",
              "一致向前：自身再部署时间减少15秒；部署后，所有未部署的【近卫】干员的部署费用-1（每个干员每次被部署前，最多可被减少5费）"
            ],
            "notes": [
              "模组天赋未完整模拟：自身再部署时间减少15秒；部署后，所有未部署的【近卫】干员的部署费用-1（每个干员每次被部署前，最多可被减少5费）"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 443,
        "def": 290,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1482
      },
      "elite": {
        "atk": 524,
        "def": 347,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1971
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_wildmn_1",
          "name": "骑枪刺击",
          "description": "部署后攻击速度+80",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 80,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_wildmn_2",
          "name": "夹枪冲锋",
          "description": "攻击范围扩大，攻击力+45%，攻击会把目标往攻击方向中等力度地推开",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 40,
          "initSp": 20,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_wildmn_1",
          "name": "骑枪刺击",
          "description": "部署后攻击速度+100",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 100,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_wildmn_2",
          "name": "夹枪冲锋",
          "description": "攻击范围扩大，攻击力+60%，攻击会把目标往攻击方向中等力度地推开",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 40,
          "initSp": 25,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "616_pithst",
    "profession": "SUPPORT",
    "subProfessionId": "ritualist",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 0,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_pithst",
    "modules": [
      {
        "id": "uniequip_002_pithst",
        "name": "盟约·辅助干员证章",
        "typeIcon": "rit-x",
        "levels": {
          "1": {
            "flatAtk": 23,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 90,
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
              "生命上限 +90，攻击力 +23",
              "对精英和领袖敌人造成的元素损伤提升18%",
              "迭代元素：攻击同时附带18%攻击力的神经损伤（优先）、灼燃损伤、凋亡损伤；优先攻击未处于损伤爆发的目标"
            ],
            "notes": [
              "模组特性未完整模拟：对精英和领袖敌人造成的元素损伤提升18%",
              "模组天赋未完整模拟：攻击同时附带18%攻击力的神经损伤（优先）、灼燃损伤、凋亡损伤；优先攻击未处于损伤爆发的目标"
            ]
          },
          "3": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 135,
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
              "生命上限 +135，攻击力 +30",
              "对精英和领袖敌人造成的元素损伤提升18%",
              "迭代元素：攻击同时附带20%攻击力的神经损伤（优先）、灼燃损伤、凋亡损伤；优先攻击未处于损伤爆发的目标"
            ],
            "notes": [
              "模组特性未完整模拟：对精英和领袖敌人造成的元素损伤提升18%",
              "模组天赋未完整模拟：攻击同时附带20%攻击力的神经损伤（优先）、灼燃损伤、凋亡损伤；优先攻击未处于损伤爆发的目标"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 354,
        "def": 88,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 855
      },
      "elite": {
        "atk": 416,
        "def": 98,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1062
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_pithst_1",
          "name": "战术咏唱·双型",
          "description": "攻击速度+70，同时攻击2个目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 20,
          "initSp": 9,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 70,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_pithst_1",
          "name": "战术咏唱·双型",
          "description": "攻击速度+80，同时攻击2个目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 17,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 80,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "618_acrbot",
    "profession": "TANK",
    "subProfessionId": "unyield",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_acrbot",
    "modules": [
      {
        "id": "uniequip_002_acrbot",
        "name": "“暴躁铁皮”证章",
        "typeIcon": "uny-x",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 15,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击力 +30，防御力 +15",
              "受到来自自身阻挡单位的伤害降低15%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 43,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 35,
            "res": 0,
            "maxHp": 320,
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
              "生命上限 +320，攻击力 +43，防御力 +35",
              "受到来自自身阻挡单位的伤害降低15%",
              "荒蛮之心：被击倒时，以自身为中心造成相当于攻击力200%的法术溅射伤害并晕眩目标7秒"
            ],
            "notes": [
              "模组天赋未完整模拟：被击倒时，以自身为中心造成相当于攻击力200%的法术溅射伤害并晕眩目标7秒"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 691,
        "def": 504,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 3249
      },
      "elite": {
        "atk": 821,
        "def": 604,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 4046
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_acrbot_1",
          "name": "大丑的愤怒",
          "description": "攻击间隔缩短，攻击力+160%，生命上限+60%，技能期间免疫异常状态并同时攻击敌方与我方",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 21,
          "initSp": 5,
          "atkPct": 1.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.6,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_acrbot_1",
          "name": "大丑的愤怒",
          "description": "攻击间隔缩短，攻击力+190%，生命上限+75%，技能期间免疫异常状态并同时攻击敌方与我方",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 18,
          "initSp": 10,
          "atkPct": 1.9,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.6,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "astesia",
    "profession": "CASTER",
    "subProfessionId": "chain",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 0,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_halo",
    "modules": [
      {
        "id": "uniequip_002_halo",
        "name": "未组装的钟表",
        "typeIcon": "cha-y",
        "levels": {
          "1": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 50,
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
              "生命上限 +50，攻击力 +45",
              "攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害不再降低并造成短暂的停顿"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害不再降低并造成短暂的停顿"
            ],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 74,
            "atkPct": 0,
            "attackSpeed": 4,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +74",
              "攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害不再降低并造成短暂的停顿",
              "科研热忱：每在场上停留10秒，攻击速度+4，最多可以叠加7次"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，且会在4个敌人间跳跃，每次跳跃伤害不再降低并造成短暂的停顿",
              "模组天赋未完整模拟：每在场上停留10秒，攻击速度+4，最多可以叠加7次"
            ],
            "damageType": "arts"
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 505,
        "def": 98,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 2.3,
        "maxHp": 1057
      },
      "elite": {
        "atk": 596,
        "def": 116,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 2.3,
        "maxHp": 1331
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_halo_1",
          "name": "双端导流",
          "description": "下次攻击时攻击力提升至107%，同时攻击2个目标且分别最多在4个敌人间跳跃 可充能1次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_halo_2",
          "name": "星束交汇",
          "description": "攻击范围扩大，攻击力+18%，同时攻击2个目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 50,
          "initSp": 13,
          "atkPct": 0.18,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_halo_1",
          "name": "双端导流",
          "description": "下次攻击时攻击力提升至110%，同时攻击2个目标且分别最多在4个敌人间跳跃 可充能2次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 8,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_halo_2",
          "name": "星束交汇",
          "description": "攻击范围扩大，攻击力+25%，同时攻击2个目标",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 40,
          "initSp": 16,
          "atkPct": 0.25,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "aurora_guard",
    "profession": "PIONEER",
    "subProfessionId": "pioneer",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_buildr",
    "modules": [
      {
        "id": "uniequip_002_buildr",
        "name": "寻乡人的启明星",
        "typeIcon": "sol-x",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0.08,
            "attackSpeed": 0,
            "def": 32,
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
              "生命上限 +180，防御力 +32",
              "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0.08,
            "attackSpeed": 0,
            "def": 37,
            "res": 0,
            "maxHp": 260,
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
              "生命上限 +260，防御力 +37",
              "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％",
              "拆迁队守则：在战场停留30秒后，生命上限+20%"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 364,
        "def": 298,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.05,
        "maxHp": 1550
      },
      "elite": {
        "atk": 432,
        "def": 344,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.05,
        "maxHp": 2047
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_charge_cost[3]",
          "name": "冲锋号令·γ型",
          "description": "立即获得12点部署费用",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 41,
          "initSp": 12,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_buildr_2",
          "name": "工程者之愿",
          "description": "立即获得10点费用；技能持续时间内攻击力+10%，防御力+40% 第二次及以后使用时，每4.5秒额外获得1点费用，且持续时间无限",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 47,
          "initSp": 25,
          "atkPct": 0.1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_charge_cost[3]",
          "name": "冲锋号令·γ型",
          "description": "立即获得12点部署费用",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 38,
          "initSp": 14,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_buildr_2",
          "name": "工程者之愿",
          "description": "立即获得11点费用；技能持续时间内攻击力+20%，防御力+50% 第二次及以后使用时，每4秒额外获得1点费用，且持续时间无限",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 44,
          "initSp": 25,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "cada",
    "profession": "CASTER",
    "subProfessionId": "funnel",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_cammou",
    "modules": [
      {
        "id": "uniequip_002_cammou",
        "name": "大菲林脱敏实验",
        "typeIcon": "fun-y",
        "levels": {
          "1": {
            "flatAtk": 15,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 10,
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
              "攻击力 +15，防御力 +10",
              "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（最高造成干员120%攻击力的伤害）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 25,
            "atkPct": 0,
            "attackSpeed": 18,
            "def": 15,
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
              "攻击力 +25，防御力 +15",
              "操作浮游单元造成法术伤害 单元攻击同一敌人伤害提升（最高造成干员120%攻击力的伤害）",
              "协调一致：自身与浮游单元的攻击速度+18"
            ],
            "notes": [
              "模组天赋未完整模拟：自身与浮游单元的攻击速度+18"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 259,
        "def": 98,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1073
      },
      "elite": {
        "atk": 300,
        "def": 114,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1340
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_atk_up[2]",
          "name": "攻击力强化·β型",
          "description": "攻击力+35%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 37,
          "initSp": 0,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cammou_2",
          "name": "同步索敌攻击",
          "description": "攻击范围扩大，攻击力+49%，释放浮游单元锁定敌人攻击，自身与浮游单元有23%的概率晕眩敌人0.4秒 浮游单元锁敌后直至敌人被击杀或技能结束后返回干员身边",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 23,
          "infinite": false,
          "spCost": 45,
          "initSp": 5,
          "atkPct": 0.49,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_atk_up[2]",
          "name": "攻击力强化·β型",
          "description": "攻击力+50%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 37,
          "initSp": 5,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cammou_2",
          "name": "同步索敌攻击",
          "description": "攻击范围扩大，攻击力+58%，释放浮游单元锁定敌人攻击，自身与浮游单元有23%的概率晕眩敌人0.7秒 浮游单元锁敌后直至敌人被击杀或技能结束后返回干员身边",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 26,
          "infinite": false,
          "spCost": 45,
          "initSp": 10,
          "atkPct": 0.58,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "chestnut",
    "profession": "SUPPORT",
    "subProfessionId": "blessing",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_quercu",
    "modules": [
      {
        "id": "uniequip_002_quercu",
        "name": "锈枝",
        "typeIcon": "bls-x",
        "levels": {
          "1": {
            "flatAtk": 15,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 10,
            "res": 0,
            "maxHp": 60,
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
              "生命上限 +60，攻击力 +15，防御力 +10",
              "攻击造成法术伤害，技能开启后改为治疗友方单位（治疗量相当于100%攻击力）"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，技能开启后改为治疗友方单位（治疗量相当于100%攻击力）"
            ],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 25,
            "res": 0,
            "maxHp": 110,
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
              "生命上限 +110，攻击力 +30，防御力 +25",
              "攻击造成法术伤害，技能开启后改为治疗友方单位（治疗量相当于100%攻击力）",
              "丛林的荫庇：攻击范围内的友军生命大于60%时，使其获得16%的庇护"
            ],
            "notes": [
              "模组特性未完整模拟：攻击造成法术伤害，技能开启后改为治疗友方单位（治疗量相当于100%攻击力）",
              "模组天赋未完整模拟：攻击范围内的友军生命大于60%时，使其获得16%的庇护"
            ],
            "damageType": "arts"
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 366,
        "def": 143,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1236
      },
      "elite": {
        "atk": 433,
        "def": 164,
        "res": 25,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1539
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_quercu_1",
          "name": "大地的慈悲",
          "description": "攻击力+20% 技能持续时间无限，可主动关闭技能",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 50,
          "initSp": 0,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_quercu_2",
          "name": "生灵的回响",
          "description": "攻击速度+36，并在治疗目标时为其恢复1点技力",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 13,
          "infinite": false,
          "spCost": 32,
          "initSp": 11,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 36,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_quercu_1",
          "name": "大地的慈悲",
          "description": "攻击力+30% 技能持续时间无限，可主动关闭技能",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 46,
          "initSp": 0,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_quercu_2",
          "name": "生灵的回响",
          "description": "攻击速度+45，并在治疗目标时为其恢复1点技力",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 28,
          "initSp": 13,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 45,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "christine",
    "profession": "CASTER",
    "subProfessionId": "primcaster",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_christ",
    "modules": [
      {
        "id": "uniequip_002_christ",
        "name": "“黑色”贩卖机",
        "typeIcon": "pri-x",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 60,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.1,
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
              "生命上限 +60，攻击力 +35",
              "对处于元素爆发期间的敌人造成的伤害提升至110%"
            ],
            "notes": [
              "模组特性未完整模拟：对处于元素爆发期间的敌人造成的伤害提升至110%"
            ]
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 80,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.1,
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
              "生命上限 +80，攻击力 +65",
              "对处于元素爆发期间的敌人造成的伤害提升至110%",
              "诱人美馔：攻击处于麻痹状态的目标时，攻击力提升至120%，攻击范围内的敌人触发麻痹时立即受到相当于攻击力140%的元素伤害"
            ],
            "notes": [
              "模组特性未完整模拟：对处于元素爆发期间的敌人造成的伤害提升至110%",
              "模组天赋未完整模拟：攻击处于麻痹状态的目标时，攻击力提升至120%，攻击范围内的敌人触发麻痹时立即受到相当于攻击力140%的元素伤害"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 469,
        "def": 93,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 960
      },
      "elite": {
        "atk": 546,
        "def": 111,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1219
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_christ_1",
          "name": "自由用餐礼仪",
          "description": "攻击力+15%，同时攻击2名敌人，攻击附带造成法术伤害15%的神经损伤",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 43,
          "initSp": 5,
          "atkPct": 0.15,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_christ_2",
          "name": "狂饮之宴",
          "description": "停止攻击，向目标所在的位置释放感知灵体，感知灵体每秒对周围所有敌人造成一次相当于攻击力75%的法术伤害且对处于神经损伤爆发期间的目标额外造成相当于攻击力60%的元素伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 42,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 0.75,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_christ_1",
          "name": "自由用餐礼仪",
          "description": "攻击力+20%，同时攻击2名敌人，攻击附带造成法术伤害15%的神经损伤",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 37,
          "initSp": 10,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_christ_2",
          "name": "狂饮之宴",
          "description": "停止攻击，向目标所在的位置释放感知灵体，感知灵体每秒对周围所有敌人造成一次相当于攻击力85%的法术伤害且对处于神经损伤爆发期间的目标额外造成相当于攻击力75%的元素伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 39,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 0.85,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "civilight",
    "profession": "SUPPORT",
    "subProfessionId": "bard",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_cetsyr",
    "modules": [
      {
        "id": "uniequip_002_cetsyr",
        "name": "故事的结局",
        "typeIcon": "bar-x",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0.16,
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
              "生命上限 +180，攻击力 +20",
              "攻击范围内存在2名及以上其他干员时，攻击力+8%（不受技能影响）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 27,
            "atkPct": 0.16,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 280,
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
              "生命上限 +280，攻击力 +27",
              "攻击范围内存在2名及以上其他干员时，攻击力+8%（不受技能影响）",
              "过往尘埃：魔王周围持续围绕3枚“微尘”，“微尘”碰撞友方干员时，消失并使该干员受到魔王特性效果提升至1.6倍，持续6秒，消失的“微尘”在6秒后重生，干员受到“微尘”效果影响时立刻恢复相当于魔王30%攻击力的生命值"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 306,
        "def": 188,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1221
      },
      "elite": {
        "atk": 348,
        "def": 220,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1491
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_cetsyr_1",
          "name": "往昔萦绕身旁",
          "description": "自身特性效果提高至20%，“微尘”的重生速度加快 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 80,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cetsyr_2",
          "name": "明日渺远不及",
          "description": "“微尘”上限+3，立刻获得6枚“微尘”，“微尘”旋转半径扩大，攻击范围内所有其他友方单位获得相当于魔王65%攻击力的鼓舞效果，“微尘”不再碰撞友方干员，“微尘”碰撞敌方单位时造成相当于魔王攻击力220%的真实伤害，并使目标束缚3秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 35,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cetsyr_3",
          "name": "编织重构现世",
          "description": "攻击范围扩大，自身特性效果提高至65%，“微尘”不再消失，攻击范围内所有其它友方单位获得相当于魔王65%的最大生命值的鼓舞效果，每隔2秒重新分配攻击范围内所有友方单位的生命",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 80,
          "initSp": 35,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_cetsyr_1",
          "name": "往昔萦绕身旁",
          "description": "自身特性效果提高至28%，“微尘”的重生速度加快 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 75,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cetsyr_2",
          "name": "明日渺远不及",
          "description": "“微尘”上限+3，立刻获得6枚“微尘”，“微尘”旋转半径扩大，攻击范围内所有其他友方单位获得相当于魔王80%攻击力的鼓舞效果，“微尘”不再碰撞友方干员，“微尘”碰撞敌方单位时造成相当于魔王攻击力260%的真实伤害，并使目标束缚3秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 35,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_cetsyr_3",
          "name": "编织重构现世",
          "description": "攻击范围扩大，自身特性效果提高至75%，“微尘”不再消失，攻击范围内所有其它友方单位获得相当于魔王80%的最大生命值的鼓舞效果，每隔2秒重新分配攻击范围内所有友方单位的生命",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 70,
          "initSp": 35,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "coldshot",
    "profession": "SNIPER",
    "subProfessionId": "fastshot",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 3,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_archet",
    "modules": [
      {
        "id": "uniequip_002_archet",
        "name": "“明天的种子”",
        "typeIcon": "mar-y",
        "levels": {
          "1": {
            "flatAtk": 17,
            "atkPct": 0,
            "attackSpeed": 10,
            "def": 17,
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
              "攻击力 +17，防御力 +17，攻击速度 +2",
              "范围内存在地面敌人时攻击速度+8"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 24,
            "atkPct": 0,
            "attackSpeed": 12,
            "def": 24,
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
              "攻击力 +24，防御力 +24，攻击速度 +4",
              "范围内存在地面敌人时攻击速度+8",
              "铁弦：部署后立即获得9点技力与一层护盾，护盾破裂后获得7点技力"
            ],
            "notes": [
              "模组天赋未完整模拟：部署后立即获得9点技力与一层护盾，护盾破裂后获得7点技力"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_archet",
        "name": "旧日重现",
        "typeIcon": "mar-x",
        "levels": {
          "1": {
            "flatAtk": 32,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 90,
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
              "生命上限 +90，攻击力 +32",
              "攻击空中单位时攻击力提升至110%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 48,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击力 +48",
              "攻击空中单位时攻击力提升至110%",
              "兰登战术：在场时所有【狙击】干员的攻击回复技能每2.2秒回复1点技力，场上存在其他【狙击】干员时自身改为每1.8秒回复1点技力"
            ],
            "notes": [
              "模组天赋未完整模拟：在场时所有【狙击】干员的攻击回复技能每2.2秒回复1点技力，场上存在其他【狙击】干员时自身改为每1.8秒回复1点技力"
            ]
          }
        }
      },
      {
        "id": "uniequip_004_archet",
        "name": "空弦特限证章",
        "typeIcon": "isw-a",
        "levels": {
          "1": {
            "flatAtk": 32,
            "atkPct": 0,
            "attackSpeed": 6,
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
              "攻击力 +32，攻击速度 +6",
              "在集成战略中，每有一个携带攻击回复技能的干员在场，空弦攻击距离+1（最高提升至+3）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 55,
            "atkPct": 1,
            "attackSpeed": 8,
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
              "攻击力 +55，攻击速度 +8",
              "在集成战略中，每有一个携带攻击回复技能的干员在场，空弦攻击距离+1（最高提升至+3）",
              "兰登战术：在场时所有【狙击】干员的攻击回复技能每2.5秒回复1点技力；在集成战略中，所有干员的攻击回复技能都享受该效果且能被空弦的攻击回复技力，所有干员的攻击回复技能持续时间内攻击力+50%"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 427,
        "def": 146,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1364
      },
      "elite": {
        "atk": 494,
        "def": 163,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1,
        "maxHp": 1590
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_archet_1",
          "name": "箭矢·散逸",
          "description": "下次攻击造成相当于攻击力185%的物理伤害，并额外选择目标周围最多3名其他敌人造成攻击力135%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.85,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_archet_2",
          "name": "箭矢·追猎",
          "description": "立即发射箭矢对目标进行攻击力114%的5次攻击，可弹射至目标周围的下一个未选择过的敌人（每次弹射减少1次攻击次数）；可充能1次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 13,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 5,
          "ammo": null
        },
        {
          "id": "skchr_archet_3",
          "name": "箭矢·暴风",
          "description": "攻击力+10%，攻击距离+1，攻击变为3连击，每次可以攻击2个敌人",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 37,
          "initSp": 15,
          "atkPct": 0.1,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 3,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_archet_1",
          "name": "箭矢·散逸",
          "description": "下次攻击造成相当于攻击力200%的物理伤害，并额外选择目标周围最多3名其他敌人造成攻击力150%的物理伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 4,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_archet_2",
          "name": "箭矢·追猎",
          "description": "立即发射箭矢对目标进行攻击力120%的5次攻击，可弹射至目标周围的下一个未选择过的敌人（每次弹射减少1次攻击次数）；可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 12,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 5,
          "ammo": null
        },
        {
          "id": "skchr_archet_3",
          "name": "箭矢·暴风",
          "description": "攻击力+15%，攻击距离+1，攻击变为3连击，每次可以攻击2个敌人",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 34,
          "initSp": 15,
          "atkPct": 0.15,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 3,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "cuora",
    "profession": "TANK",
    "subProfessionId": "protector",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_snakek",
    "modules": [
      {
        "id": "uniequip_002_snakek",
        "name": "超强棒球套装",
        "typeIcon": "pro-x",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 60,
            "res": 0,
            "maxHp": 130,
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
              "生命上限 +130，防御力 +60",
              "阻挡敌人时防御力+20%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 80,
            "res": 0,
            "maxHp": 170,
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
              "生命上限 +170，防御力 +80",
              "阻挡敌人时防御力+20%",
              "防御专精：防御力+18%"
            ],
            "notes": [
              "模组天赋未完整模拟：防御力+18%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 310,
        "def": 503,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2173
      },
      "elite": {
        "atk": 353,
        "def": 649,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.2,
        "maxHp": 2902
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_def_up[2]",
          "name": "防御力强化·β型",
          "description": "防御力+35%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 40,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_snakek_2",
          "name": "壳状防御",
          "description": "停止攻击敌人；阻挡数+1，防御力+75%，每秒恢复最大生命的1%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 40,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_def_up[2]",
          "name": "防御力强化·β型",
          "description": "防御力+50%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 38,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_snakek_2",
          "name": "壳状防御",
          "description": "停止攻击敌人；阻挡数+1，防御力+95%，每秒恢复最大生命的2%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 40,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "Ebenholz",
    "profession": "WARRIOR",
    "subProfessionId": "reaper",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_etlchi",
    "modules": [
      {
        "id": "uniequip_002_etlchi",
        "name": "易枯萎的航船",
        "typeIcon": "rea-x",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 20,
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
              "攻击力 +50，防御力 +20",
              "无法被友方角色治疗，攻击造成群体伤害，每攻击到一个敌人回复自身60生命，最大生效数等于阻挡数"
            ],
            "notes": [
              "模组特性未完整模拟：无法被友方角色治疗，攻击造成群体伤害，每攻击到一个敌人回复自身60生命，最大生效数等于阻挡数"
            ]
          },
          "3": {
            "flatAtk": 70,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 50,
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
              "攻击力 +70，防御力 +50",
              "无法被友方角色治疗，攻击造成群体伤害，每攻击到一个敌人回复自身60生命，最大生效数等于阻挡数",
              "重盈：生命值低于25%时，仅一次立刻回复85%最大生命值，且自身之后受到的物理伤害降低20%"
            ],
            "notes": [
              "模组特性未完整模拟：无法被友方角色治疗，攻击造成群体伤害，每攻击到一个敌人回复自身60生命，最大生效数等于阻挡数",
              "模组天赋未完整模拟：生命值低于25%时，仅一次立刻回复85%最大生命值，且自身之后受到的物理伤害降低20%"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_etlchi",
        "name": "玫瑰色故事集",
        "typeIcon": "rea-y",
        "levels": {
          "1": {
            "flatAtk": 62,
            "atkPct": 0,
            "attackSpeed": 17,
            "def": 0,
            "res": 0,
            "maxHp": 220,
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
              "生命上限 +220，攻击力 +62，攻击速度 +5",
              "攻击范围内存在2名及以上敌人时攻击速度+12"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 75,
            "atkPct": 0,
            "attackSpeed": 19,
            "def": 0,
            "res": 0,
            "maxHp": 300,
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
              "生命上限 +300，攻击力 +75，攻击速度 +7",
              "攻击范围内存在2名及以上敌人时攻击速度+12",
              "萃血：每次攻击敌人时偷取目标120点生命上限（最高2160）并使目标每秒受到450点法术伤害持续6秒，场上存在该法术伤害效果时，自身每秒回复3.5%最大生命值"
            ],
            "notes": [
              "模组天赋未完整模拟：每次攻击敌人时偷取目标120点生命上限（最高2160）并使目标每秒受到450点法术伤害持续6秒，场上存在该法术伤害效果时，自身每秒回复3.5%最大生命值"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 581,
        "def": 388,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 2038
      },
      "elite": {
        "atk": 660,
        "def": 430,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 2397
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_etlchi_1",
          "name": "玫影觅迹",
          "description": "下次攻击的攻击力提升至125%，并连续攻击两次",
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
          "id": "skchr_etlchi_2",
          "name": "绯红壁合",
          "description": "停止攻击，在自身及1名其他地面单位处召唤血镰，对周围所有敌人进行切割，每0.5秒造成相当于攻击力135%的物理伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 12,
          "infinite": false,
          "spCost": 25,
          "initSp": 8,
          "atkPct": 0,
          "atkScale": 1.35,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_etlchi_3",
          "name": "灵与欲的惜别",
          "description": "攻击范围扩大，攻击力+80%，攻击速度+100，立刻为攻击范围内最多3名生命值最高的地面敌人召唤对应的心烛，每次攻击对心烛至少造成35%攻击力的伤害，心烛继承原敌人当前60%的生命值，被攻击时原敌人也会流失同等生命值 心烛只受隐德来希攻击的影响",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 36,
          "initSp": 20,
          "atkPct": 0.8,
          "atkScale": 1,
          "attackSpeed": 100,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_etlchi_1",
          "name": "玫影觅迹",
          "description": "下次攻击的攻击力提升至145%，并连续攻击两次",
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
          "id": "skchr_etlchi_2",
          "name": "绯红壁合",
          "description": "停止攻击，在自身及1名其他地面单位处召唤血镰，对周围所有敌人进行切割，每0.5秒造成相当于攻击力170%的物理伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 12,
          "infinite": false,
          "spCost": 20,
          "initSp": 12,
          "atkPct": 0,
          "atkScale": 1.7,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_etlchi_3",
          "name": "灵与欲的惜别",
          "description": "攻击范围扩大，攻击力+110%，攻击速度+100，立刻为攻击范围内最多3名生命值最高的地面敌人召唤对应的心烛，每次攻击对心烛至少造成35%攻击力的伤害，心烛继承原敌人当前60%的生命值，被攻击时原敌人也会流失同等生命值 心烛只受隐德来希攻击的影响",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 35,
          "initSp": 20,
          "atkPct": 1.1,
          "atkScale": 1,
          "attackSpeed": 100,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "flametail",
    "profession": "PIONEER",
    "subProfessionId": "pioneer",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_flamtl",
    "modules": [
      {
        "id": "uniequip_002_flamtl",
        "name": "红松的起点",
        "typeIcon": "sol-y",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 175,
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
              "生命上限 +175，攻击力 +35",
              "首次部署时部署费用-4"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 300,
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
              "生命上限 +300，攻击力 +45",
              "首次部署时部署费用-4",
              "前锋剑术：触发闪避时，下次攻击攻击力提升至120％并变为二连击，且攻击所有阻挡的敌人"
            ],
            "notes": [
              "模组天赋未完整模拟：触发闪避时，下次攻击攻击力提升至120％并变为二连击，且攻击所有阻挡的敌人"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_flamtl",
        "name": "她们的未来",
        "typeIcon": "sol-x",
        "levels": {
          "1": {
            "flatAtk": 44,
            "atkPct": 0.08,
            "attackSpeed": 0,
            "def": 30,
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
              "攻击力 +44，防御力 +30",
              "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 70,
            "atkPct": 0.08,
            "attackSpeed": 0,
            "def": 48,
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
              "攻击力 +70，防御力 +48",
              "能够阻挡两个敌人，阻挡敌人时攻击力和防御力各+8％",
              "红松骑士团团长：在场时，所有【卡西米尔】势力的干员获得30%的物理闪避，且部署其他【卡西米尔】势力干员后获得3点费用"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 431,
        "def": 313,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.05,
        "maxHp": 1560
      },
      "elite": {
        "atk": 494,
        "def": 365,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.05,
        "maxHp": 1943
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_flamtl_1",
          "name": "迅敏直觉",
          "description": "立即获得6点部署费用，并闪避下次物理攻击",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 21,
          "initSp": 3,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_flamtl_2",
          "name": "“红松林”",
          "description": "立即获得11点部署费用；对周围最多6名敌人造成两次相当于攻击力180%的物理伤害，并令击中目标晕眩0.5秒；范围内友方单位获得40%的物理闪避，持续10秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 40,
          "initSp": 23,
          "atkPct": 0,
          "atkScale": 1.8,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_flamtl_3",
          "name": "焰心",
          "description": "技能持续时间内逐渐获得8点部署费用，攻击间隔缩短，攻击力+45%，阻挡数+1，获得60%的物理和法术闪避",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 8,
          "infinite": false,
          "spCost": 21,
          "initSp": 2,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.7,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_flamtl_1",
          "name": "迅敏直觉",
          "description": "立即获得6点部署费用，并闪避下次物理攻击",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 19,
          "initSp": 6,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_flamtl_2",
          "name": "“红松林”",
          "description": "立即获得12点部署费用；对周围最多6名敌人造成两次相当于攻击力210%的物理伤害，并令击中目标晕眩0.5秒；范围内友方单位获得45%的物理闪避，持续10秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 40,
          "initSp": 26,
          "atkPct": 0,
          "atkScale": 2.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_flamtl_3",
          "name": "焰心",
          "description": "技能持续时间内逐渐获得8点部署费用，攻击间隔缩短，攻击力+60%，阻挡数+1，获得80%的物理和法术闪避",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 8,
          "infinite": false,
          "spCost": 19,
          "initSp": 3,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.7,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "gravel",
    "profession": "SPECIAL",
    "subProfessionId": "executor",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 0,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_gravel",
    "modules": [
      {
        "id": "uniequip_002_gravel",
        "name": "隐秘行动工具包",
        "typeIcon": "exe-x",
        "levels": {
          "1": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 40,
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
              "生命上限 +100，防御力 +40",
              "撤退时返还大量该次部署费用"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 0,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 60,
            "res": 0,
            "maxHp": 135,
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
              "生命上限 +135，防御力 +60",
              "撤退时返还大量该次部署费用",
              "战场附庸：部署时，使正在再部署的【卡西米尔】阵营干员缩短5秒"
            ],
            "notes": [
              "模组天赋未完整模拟：部署时，使正在再部署的【卡西米尔】阵营干员缩短5秒"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 352,
        "def": 281,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 0.93,
        "maxHp": 1107
      },
      "elite": {
        "atk": 430,
        "def": 323,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 0.93,
        "maxHp": 1352
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_gravel_1",
          "name": "影袭",
          "description": "部署后防御力+270%，在7秒内持续衰减",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 7,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_gravel_2",
          "name": "鼠群",
          "description": "部署后获得可吸收相当于自己最大生命140%的屏障，该屏障会在10秒内持续衰减",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 10,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_gravel_1",
          "name": "影袭",
          "description": "部署后防御力+340%，在8秒内持续衰减",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 8,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_gravel_2",
          "name": "鼠群",
          "description": "部署后获得可吸收相当于自己最大生命180%的屏障，该屏障会在10秒内持续衰减",
          "skillType": "PASSIVE",
          "durationType": "NONE",
          "duration": 10,
          "infinite": false,
          "spCost": 0,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "indigo",
    "profession": "CASTER",
    "subProfessionId": "mystic",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_indigo",
    "modules": [
      {
        "id": "uniequip_002_indigo",
        "name": "法杖保养套装",
        "typeIcon": "msc-x",
        "levels": {
          "1": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 3,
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
              "攻击力 +45，攻击速度 +3",
              "攻击造成法术伤害，在找不到攻击目标时可以将攻击能量储存起来之后一齐发射（最多4个）"
            ],
            "notes": [],
            "damageType": "arts"
          },
          "3": {
            "flatAtk": 70,
            "atkPct": 0,
            "attackSpeed": 4,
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
              "攻击力 +70，攻击速度 +4",
              "攻击造成法术伤害，在找不到攻击目标时可以将攻击能量储存起来之后一齐发射（最多4个）",
              "柔光缚目：攻击时有25%的几率使目标束缚4秒，不以束缚状态的敌人为攻击目标"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击时有25%的几率使目标束缚4秒，不以束缚状态的敌人为攻击目标"
            ],
            "damageType": "arts"
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 885,
        "def": 102,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 3,
        "maxHp": 1139
      },
      "elite": {
        "atk": 1054,
        "def": 113,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 3,
        "maxHp": 1356
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_indigo_1",
          "name": "灯塔守卫者",
          "description": "攻击范围改变，攻击间隔大幅度缩短，每次攻击造成相当于攻击力35%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 4,
          "infinite": false,
          "spCost": 22,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 0.35,
          "attackSpeed": 0,
          "baseAttackTime": -0.8,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_indigo_2",
          "name": "光影迷宫",
          "description": "攻击间隔略微缩短，天赋的触发几率提升至2倍，攻击范围内处于束缚状态的敌人每0.5秒受到相当于深靛攻击力12%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 47,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.7,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_indigo_1",
          "name": "灯塔守卫者",
          "description": "攻击范围改变，攻击间隔大幅度缩短，每次攻击造成相当于攻击力40%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 4,
          "infinite": false,
          "spCost": 19,
          "initSp": 5,
          "atkPct": 0,
          "atkScale": 0.4,
          "attackSpeed": 0,
          "baseAttackTime": -0.8,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        },
        {
          "id": "skchr_indigo_2",
          "name": "光影迷宫",
          "description": "攻击间隔一定程度缩短，天赋的触发几率提升至2.5倍，攻击范围内处于束缚状态的敌人每0.5秒受到相当于深靛攻击力15%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 44,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.65,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "lappland",
    "profession": "WARRIOR",
    "subProfessionId": "lord",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_whitew",
    "modules": [
      {
        "id": "uniequip_002_whitew",
        "name": "“幼狼的牙齿”",
        "typeIcon": "lor-x",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 4,
            "def": 0,
            "res": 0,
            "maxHp": 110,
            "extraArtsScale": 0.1,
            "extraArtsHits": 1,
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
              "生命上限 +110，攻击力 +20，攻击速度 +4",
              "攻击附带10%攻击力的法术伤害"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 6,
            "def": 0,
            "res": 0,
            "maxHp": 175,
            "extraArtsScale": 0.1,
            "extraArtsHits": 1,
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
              "生命上限 +175，攻击力 +40，攻击速度 +6",
              "攻击附带10%攻击力的法术伤害",
              "精神摧毁：攻击使目标的特殊能力失效并获得8%的脆弱，持续6秒"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 526,
        "def": 288,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 1759
      },
      "elite": {
        "atk": 635,
        "def": 341,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 2162
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_whitew_1",
          "name": "日晷",
          "description": "攻击力+43%，有25%的概率抵挡物理伤害 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 37,
          "initSp": 0,
          "atkPct": 0.43,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_whitew_2",
          "name": "狼魂",
          "description": "攻击力+75%，伤害类型变为法术，额外攻击一个目标，远程攻击不再降低攻击力 技能自动开启",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 27,
          "initSp": 0,
          "atkPct": 0.75,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "arts"
        }
      ],
      "elite": [
        {
          "id": "skchr_whitew_1",
          "name": "日晷",
          "description": "攻击力+55%，有30%的概率抵挡物理伤害 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 33,
          "initSp": 0,
          "atkPct": 0.55,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_whitew_2",
          "name": "狼魂",
          "description": "攻击力+90%，伤害类型变为法术，额外攻击一个目标，远程攻击不再降低攻击力 技能自动开启",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 17,
          "infinite": false,
          "spCost": 24,
          "initSp": 0,
          "atkPct": 0.9,
          "atkScale": 1,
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
    "operatorId": "mirror",
    "profession": "TANK",
    "subProfessionId": "primprotector",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_caledo",
    "modules": [
      {
        "id": "uniequip_002_caledo",
        "name": "“啊哈！”",
        "typeIcon": "prp-x",
        "levels": {
          "1": {
            "flatAtk": 25,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 15,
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
              "攻击力 +25，防御力 +15",
              "阻挡敌人时，自身造成的元素损伤提升15%"
            ],
            "notes": [
              "模组特性未完整模拟：阻挡敌人时，自身造成的元素损伤提升15%"
            ]
          },
          "3": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 50,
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
              "攻击力 +60，防御力 +50",
              "阻挡敌人时，自身造成的元素损伤提升15%",
              "工匠的素养：生命上限+10%，自身处于元素损伤爆发期间，每秒回复自身2%的最大生命值，若为狂躁损伤爆发，则改为6%的最大生命值"
            ],
            "notes": [
              "模组特性未完整模拟：阻挡敌人时，自身造成的元素损伤提升15%",
              "模组天赋未完整模拟：生命上限+10%，自身处于元素损伤爆发期间，每秒回复自身2%的最大生命值，若为狂躁损伤爆发，则改为6%的最大生命值"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 450,
        "def": 352,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 2454
      },
      "elite": {
        "atk": 550,
        "def": 463,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 3221
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_caledo_1",
          "name": "无公差切割",
          "description": "下次攻击对阻挡的所有敌人造成相当于攻击力220%的物理伤害，并造成相当于攻击力50%的狂躁损伤",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 7,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_caledo_2",
          "name": "“多面镜”",
          "description": "攻击力+70%，生命上限+60%，将受到的物理与法术伤害的30%转化为一半的狂躁损伤，同时攻击阻挡的所有敌人，每次攻击额外造成相当于攻击力25%的狂躁损伤",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 58,
          "initSp": 33,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_caledo_1",
          "name": "无公差切割",
          "description": "下次攻击对阻挡的所有敌人造成相当于攻击力250%的物理伤害，并造成相当于攻击力50%的狂躁损伤",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.5,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_caledo_2",
          "name": "“多面镜”",
          "description": "攻击力+90%，生命上限+70%，将受到的物理与法术伤害的30%转化为一半的狂躁损伤，同时攻击阻挡的所有敌人，每次攻击额外造成相当于攻击力25%的狂躁损伤",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 55,
          "initSp": 35,
          "atkPct": 0.9,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "mousse",
    "profession": "WARRIOR",
    "subProfessionId": "artsfghter",
    "position": "MELEE",
    "damageType": "arts",
    "defaultSkillIndex": 0,
    "rank": 1,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_frncat",
    "modules": [
      {
        "id": "uniequip_002_frncat",
        "name": "美爪套装二象性",
        "typeIcon": "aft-x",
        "levels": {
          "1": {
            "flatAtk": 20,
            "atkPct": 0,
            "attackSpeed": 8,
            "def": 0,
            "res": 0,
            "maxHp": 160,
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
              "生命上限 +160，攻击力 +20",
              "未阻挡敌人时攻击速度+8"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 8,
            "def": 0,
            "res": 0,
            "maxHp": 220,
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
              "生命上限 +220，攻击力 +35",
              "未阻挡敌人时攻击速度+8",
              "连击：攻击时有25%的几率连续攻击两次"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击时有25%的几率连续攻击两次"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 505,
        "def": 290,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 1750
      },
      "elite": {
        "atk": 607,
        "def": 339,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 2182
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_frncat_1",
          "name": "挠伤",
          "description": "下次攻击时攻击力+45%，5秒内使击中目标攻击力-",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_frncat_2",
          "name": "炸毛",
          "description": "攻击力和防御力各+36%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 80,
          "initSp": 25,
          "atkPct": 0.36,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_frncat_1",
          "name": "挠伤",
          "description": "下次攻击时攻击力+60%，5秒内使击中目标攻击力-",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_frncat_2",
          "name": "炸毛",
          "description": "攻击力和防御力各+45%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 40,
          "infinite": false,
          "spCost": 80,
          "initSp": 30,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "mulberry",
    "profession": "CASTER",
    "subProfessionId": "splashcaster",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_sntlla",
    "modules": [
      {
        "id": "uniequip_002_sntlla",
        "name": "“冰焰”",
        "typeIcon": "spc-y",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击力 +40",
              "部署费用减少"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 70,
            "atkPct": 0.2,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 155,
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
              "生命上限 +155，攻击力 +70",
              "部署费用减少",
              "生于冰寒：在战场停留15秒后，攻击力+20%且获得抵抗"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 646,
        "def": 103,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 2.9,
        "maxHp": 1279
      },
      "elite": {
        "atk": 739,
        "def": 118,
        "res": 20,
        "attackSpeed": 100,
        "baseAttackTime": 2.9,
        "maxHp": 1549
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+27%，攻击速度+25",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 42,
          "initSp": 5,
          "atkPct": 0.27,
          "atkScale": 1,
          "attackSpeed": 25,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_sntlla_2",
          "name": "“女巫之泪”",
          "description": "攻击范围扩大，攻击间隔超大幅度缩短，攻击变为向攻击范围内的随机地块召唤冰凌，冰凌落地后对周围所有敌人造成1秒寒冷和相当于寒檀攻击力65%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 47,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 0.65,
          "attackSpeed": 0,
          "baseAttackTime": -2.4,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_quickattack[3]",
          "name": "迅捷打击·γ型",
          "description": "攻击力+34%，攻击速度+35",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 39,
          "initSp": 10,
          "atkPct": 0.34,
          "atkScale": 1,
          "attackSpeed": 35,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_sntlla_2",
          "name": "“女巫之泪”",
          "description": "攻击范围扩大，攻击间隔超大幅度缩短，攻击变为向攻击范围内的随机地块召唤冰凌，冰凌落地后对周围所有敌人造成1秒寒冷和相当于寒檀攻击力75%的法术伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 15,
          "infinite": false,
          "spCost": 44,
          "initSp": 20,
          "atkPct": 0,
          "atkScale": 0.75,
          "attackSpeed": 0,
          "baseAttackTime": -2.4,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "pallas",
    "profession": "WARRIOR",
    "subProfessionId": "instructor",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_pallas",
    "modules": [
      {
        "id": "uniequip_002_pallas",
        "name": "“故乡的山岩”",
        "typeIcon": "ins-x",
        "levels": {
          "1": {
            "flatAtk": 55,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +55",
              "可以攻击到较远敌人，攻击自身未阻挡的敌人时攻击力提升至130%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 83,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 210,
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
              "生命上限 +210，攻击力 +83",
              "可以攻击到较远敌人，攻击自身未阻挡的敌人时攻击力提升至130%",
              "英雄的诞生：在场时，所有【米诺斯】干员生命值高于50%时获得+30%攻击力的精力充沛"
            ],
            "notes": [
              "模组天赋未完整模拟：在场时，所有【米诺斯】干员生命值高于50%时获得+30%攻击力的精力充沛"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_pallas",
        "name": "“赫里亚之辉”",
        "typeIcon": "ins-y",
        "levels": {
          "1": {
            "flatAtk": 40,
            "atkPct": 0,
            "attackSpeed": 3,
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
              "攻击力 +40，攻击速度 +3",
              "可以额外部署在远程位"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 60,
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
              "攻击力 +60，攻击速度 +5",
              "可以额外部署在远程位",
              "女神的振奋：每攻击一名敌人时为自身与身前一格的我方干员恢复60点生命值并使所有【米诺斯】干员额外恢复40点生命值"
            ],
            "notes": [
              "模组天赋未完整模拟：每攻击一名敌人时为自身与身前一格的我方干员恢复60点生命值并使所有【米诺斯】干员额外恢复40点生命值"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 577,
        "def": 382,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.05,
        "maxHp": 1413
      },
      "elite": {
        "atk": 650,
        "def": 430,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 1.05,
        "maxHp": 1778
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_pallas_1",
          "name": "胜利的连击",
          "description": "下次攻击造成相当于攻击力125%的物理伤害，并连续攻击两次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.25,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_pallas_2",
          "name": "信念的长鞭",
          "description": "攻击范围向前延伸一格，攻击力+35%，每次攻击有60%几率使目标晕眩0.2秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 32,
          "initSp": 5,
          "atkPct": 0.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_pallas_3",
          "name": "英勇的祝福",
          "description": "攻击力+55%，额外攻击两个目标，身前一格为近战位并部署我方干员时使其获得以下增益：生命值高于80%获得+35%攻击力的精力充沛、防御力+20%、阻挡数+1（若身前一格不存在干员或不为近战位时，该效果由自身获得）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 55,
          "initSp": 25,
          "atkPct": 0.55,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_pallas_1",
          "name": "胜利的连击",
          "description": "下次攻击造成相当于攻击力145%的物理伤害，并连续攻击两次",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 3,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.45,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_pallas_2",
          "name": "信念的长鞭",
          "description": "攻击范围向前延伸一格，攻击力+50%，每次攻击有70%几率使目标晕眩0.2秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 22,
          "infinite": false,
          "spCost": 29,
          "initSp": 10,
          "atkPct": 0.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_pallas_3",
          "name": "英勇的祝福",
          "description": "攻击力+70%，额外攻击两个目标，身前一格为近战位并部署我方干员时使其获得以下增益：生命值高于80%获得+40%攻击力的精力充沛、防御力+25%、阻挡数+1（若身前一格不存在干员或不为近战位时，该效果由自身获得）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 50,
          "initSp": 30,
          "atkPct": 0.7,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "refracting",
    "profession": "CASTER",
    "subProfessionId": "primcaster",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 2,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_kaitou",
    "modules": [
      {
        "id": "uniequip_002_kaitou",
        "name": "凡石",
        "typeIcon": "pri-x",
        "levels": {
          "1": {
            "flatAtk": 35,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 60,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.1,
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
              "生命上限 +60，攻击力 +35",
              "对处于元素爆发期间的敌人造成的伤害提升至110%"
            ],
            "notes": [
              "模组特性未完整模拟：对处于元素爆发期间的敌人造成的伤害提升至110%"
            ]
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0.23,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 80,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 0,
            "magicPenetrateFixed": 0,
            "damageScale": 1.1,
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
              "生命上限 +80，攻击力 +65",
              "对处于元素爆发期间的敌人造成的伤害提升至110%",
              "预先告知：攻击范围内存在处于凋亡损伤爆发期间的敌方单位时，攻击力+23%"
            ],
            "notes": [
              "模组特性未完整模拟：对处于元素爆发期间的敌人造成的伤害提升至110%"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 471,
        "def": 89,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 948
      },
      "elite": {
        "atk": 549,
        "def": 105,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.6,
        "maxHp": 1205
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_kaitou_1",
          "name": "镭射穿凿",
          "description": "攻击力+60%，攻击附带造成法术伤害10%的凋亡损伤，若目标处于凋亡损伤爆发期间则对其额外造成相当于攻击力30%的元素伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 36,
          "initSp": 5,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_kaitou_2",
          "name": "热处理变色",
          "description": "攻击速度+55，额外攻击1个目标，攻击对处于凋亡损伤爆发期间的目标额外造成相当于攻击力50%的元素伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 40,
          "initSp": 10,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 55,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_kaitou_1",
          "name": "镭射穿凿",
          "description": "攻击力+80%，攻击附带造成法术伤害10%的凋亡损伤，若目标处于凋亡损伤爆发期间则对其额外造成相当于攻击力40%的元素伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 20,
          "infinite": false,
          "spCost": 33,
          "initSp": 15,
          "atkPct": 0.8,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_kaitou_2",
          "name": "热处理变色",
          "description": "攻击速度+75，额外攻击1个目标，攻击对处于凋亡损伤爆发期间的目标额外造成相当于攻击力60%的元素伤害",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 35,
          "infinite": false,
          "spCost": 37,
          "initSp": 15,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 75,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "rosmontis",
    "profession": "SNIPER",
    "subProfessionId": "bombarder",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_rosmon",
    "modules": [
      {
        "id": "uniequip_002_rosmon",
        "name": "“记事”",
        "typeIcon": "bom-x",
        "levels": {
          "1": {
            "flatAtk": 55,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 175,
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
              "生命上限 +175，攻击力 +55",
              "攻击对小范围的地面敌人造成三次物理伤害（后两次为余震，伤害降低至攻击力的50％）"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 75,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 275,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 220,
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
              "生命上限 +275，攻击力 +75",
              "攻击对小范围的地面敌人造成三次物理伤害（后两次为余震，伤害降低至攻击力的50％）",
              "歼灭战装备：攻击无视目标220防御力"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击无视目标220防御力"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_rosmon",
        "name": "迷迭香特限证章",
        "typeIcon": "isw-a",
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
              "在集成战略中，攻击额外造成一次攻击力100%的法术伤害"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 90,
            "atkPct": 0.08,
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
              "攻击力 +90，攻击速度 +7",
              "在集成战略中，攻击额外造成一次攻击力100%的法术伤害",
              "能够阻挡两个敌人，在集成战略中，出现造成的晕眩时间延长至5秒，降低阻挡敌人防御力的效果改为使周围8格的地面敌人防御力-400，法术抗性-20（不叠加）",
              "感知稳定：部署后随机选择一名在场的【术师】干员，自身和其的攻击力+8%；在集成战略中，迷迭香可同时享受【术师】收藏品加成，部署【狙击】【术师】干员时在该干员范围内召唤1个具有特殊效果且属性更强的战术装备"
            ],
            "notes": []
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 584,
        "def": 200,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 2.1,
        "maxHp": 1477
      },
      "elite": {
        "atk": 653,
        "def": 230,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 2.1,
        "maxHp": 1787
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_rosmon_1",
          "name": "思维膨大",
          "description": "下次攻击额外造成一次相当于攻击力100%的法术伤害",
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
          "id": "skchr_rosmon_2",
          "name": "末梢阻断",
          "description": "攻击间隔增大，攻击力+20%，溅射范围扩大，每次攻击额外造成2次余震；受到攻击和余震的目标有20%的几率晕眩0.9秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 33,
          "infinite": false,
          "spCost": 37,
          "initSp": 20,
          "atkPct": 0.2,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.5,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_rosmon_3",
          "name": "“如你所愿”",
          "description": "攻击间隔缩短，攻击力+25%，同时攻击2个敌人但仅选择被阻挡的敌人作为目标；立即在攻击范围内的近战位部署两个战术装备（部署后晕眩周围敌人2秒，阻挡的敌人防御力-160）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 26,
          "infinite": false,
          "spCost": 77,
          "initSp": 35,
          "atkPct": 0.25,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.5,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_rosmon_1",
          "name": "思维膨大",
          "description": "下次攻击额外造成一次相当于攻击力120%的法术伤害",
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
          "id": "skchr_rosmon_2",
          "name": "末梢阻断",
          "description": "攻击间隔增大，攻击力+30%，溅射范围扩大，每次攻击额外造成2次余震；受到攻击和余震的目标有20%的几率晕眩1.1秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 36,
          "infinite": false,
          "spCost": 34,
          "initSp": 20,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0.5,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_rosmon_3",
          "name": "“如你所愿”",
          "description": "攻击间隔缩短，攻击力+40%，同时攻击2个敌人但仅选择被阻挡的敌人作为目标；立即在攻击范围内的近战位部署两个战术装备（部署后晕眩周围敌人2.5秒，阻挡的敌人防御力-160）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 27,
          "infinite": false,
          "spCost": 74,
          "initSp": 35,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.5,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "thorns",
    "profession": "WARRIOR",
    "subProfessionId": "lord",
    "position": "MELEE",
    "damageType": "phys",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_thorns",
    "modules": [
      {
        "id": "uniequip_002_thorns",
        "name": "“盐与沙”",
        "typeIcon": "lor-x",
        "levels": {
          "1": {
            "flatAtk": 39,
            "atkPct": 0,
            "attackSpeed": 5,
            "def": 0,
            "res": 0,
            "maxHp": 160,
            "extraArtsScale": 0.1,
            "extraArtsHits": 1,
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
              "生命上限 +160，攻击力 +39，攻击速度 +5",
              "攻击附带10%攻击力的法术伤害"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 55,
            "atkPct": 0,
            "attackSpeed": 7,
            "def": 0,
            "res": 0,
            "maxHp": 260,
            "extraArtsScale": 0.1,
            "extraArtsHits": 1,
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
              "生命上限 +260，攻击力 +55，攻击速度 +7",
              "攻击附带10%攻击力的法术伤害",
              "神经腐蚀：攻击使目标中毒，在3秒内每秒受到135点法术伤害，可叠加4次（对会远程攻击的目标伤害加倍）"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_thorns",
        "name": "沙蚀",
        "typeIcon": "lor-d",
        "levels": {
          "1": {
            "flatAtk": 60,
            "atkPct": 0,
            "attackSpeed": 5,
            "def": 0,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击力 +60，攻击速度 +5",
              "造成伤害时附带相当于10%伤害的神经损伤"
            ],
            "notes": [
              "模组特性未完整模拟：造成伤害时附带相当于10%伤害的神经损伤"
            ]
          },
          "3": {
            "flatAtk": 75,
            "atkPct": 0,
            "attackSpeed": 7,
            "def": 0,
            "res": 0,
            "maxHp": 150,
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
              "生命上限 +150，攻击力 +75，攻击速度 +7",
              "造成伤害时附带相当于10%伤害的神经损伤",
              "神经腐蚀：攻击使目标中毒，在3秒内每秒受到300点法术伤害（对会远程攻击的目标伤害加倍）。如果敌方单位处于神经损伤爆发期间，中毒伤害变为2.5倍且类型改为元素伤害"
            ],
            "notes": [
              "模组特性未完整模拟：造成伤害时附带相当于10%伤害的神经损伤",
              "模组天赋未完整模拟：攻击使目标中毒，在3秒内每秒受到300点法术伤害（对会远程攻击的目标伤害加倍）。如果敌方单位处于神经损伤爆发期间，中毒伤害变为2.5倍且类型改为元素伤害"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 575,
        "def": 333,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 2063
      },
      "elite": {
        "atk": 665,
        "def": 379,
        "res": 10,
        "attackSpeed": 100,
        "baseAttackTime": 1.3,
        "maxHp": 2427
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skcom_atk_up[3]",
          "name": "攻击力强化·γ型",
          "description": "攻击力+45%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 37,
          "initSp": 5,
          "atkPct": 0.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_thorns_2",
          "name": "护身尖刺",
          "description": "停止攻击，攻击力+30%，防御力+55%，受到敌人普通攻击时释放尖刺对前方最多4名敌人进行一次远程攻击（每0.8秒最多触发一次）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 33,
          "infinite": false,
          "spCost": 32,
          "initSp": 10,
          "atkPct": 0.3,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_thorns_3",
          "name": "至高之术",
          "description": "攻击范围扩大，攻击力+33%，攻击速度+14，远程攻击不再降低攻击力 第二次及以后使用时能力加成变为最初的两倍，且持续时间无限",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 15,
          "initSp": 0,
          "atkPct": 0.33,
          "atkScale": 1,
          "attackSpeed": 14,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skcom_atk_up[3]",
          "name": "攻击力强化·γ型",
          "description": "攻击力+60%",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 35,
          "initSp": 10,
          "atkPct": 0.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_thorns_2",
          "name": "护身尖刺",
          "description": "停止攻击，攻击力+40%，防御力+70%，受到敌人普通攻击时释放尖刺对前方最多4名敌人进行一次远程攻击（每0.75秒最多触发一次）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 36,
          "infinite": false,
          "spCost": 29,
          "initSp": 10,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_thorns_3",
          "name": "至高之术",
          "description": "攻击范围扩大，攻击力+40%，攻击速度+16，远程攻击不再降低攻击力 第二次及以后使用时能力加成变为最初的两倍，且持续时间无限",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 30,
          "infinite": false,
          "spCost": 15,
          "initSp": 0,
          "atkPct": 0.4,
          "atkScale": 1,
          "attackSpeed": 16,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "thorns2",
    "profession": "SPECIAL",
    "subProfessionId": "alchemist",
    "position": "RANGED",
    "damageType": "arts",
    "defaultSkillIndex": 1,
    "rank": 6,
    "moduleLevel": 3,
    "defaultModuleId": "uniequip_002_thorn2",
    "modules": [
      {
        "id": "uniequip_002_thorn2",
        "name": "三面的金币",
        "typeIcon": "alc-x",
        "levels": {
          "1": {
            "flatAtk": 30,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 80,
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
              "生命上限 +80，攻击力 +30",
              "场上存在炼金单元时，技力自然恢复速度+0.1/秒"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 50,
            "atkPct": 0.15,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 120,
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
              "生命上限 +120，攻击力 +50",
              "场上存在炼金单元时，技力自然恢复速度+0.1/秒",
              "心相：攻击力+15%，攻击范围内存在其他干员时，自身投掷的炼金单元持续时间延长4秒"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_thorn2",
        "name": "“边界感”",
        "typeIcon": "alc-y",
        "levels": {
          "1": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 10,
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
              "攻击力 +45，防御力 +10",
              "每次投掷炼金单元的瞬间，攻击力提升至115%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 65,
            "atkPct": 0,
            "attackSpeed": 10,
            "def": 16,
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
              "攻击力 +65，防御力 +16",
              "每次投掷炼金单元的瞬间，攻击力提升至115%",
              "视界：在场时，所有友方单位攻击速度+10，敌方单位攻击速度-10；自身部署时向攻击范围内正前方最远地块投掷一个特殊炼金单元，处于特殊炼金单元落点与周围8格内，以及位于连续5格或以上直线道路的友方和敌方单位受到的攻击速度效果翻倍；自身离场时，未构成围绕区域的特殊炼金单元消失"
            ],
            "notes": [
              "模组天赋未完整模拟：在场时，所有友方单位攻击速度+10，敌方单位攻击速度-10；自身部署时向攻击范围内正前方最远地块投掷一个特殊炼金单元，处于特殊炼金单元落点与周围8格内，以及位于连续5格或以上直线道路的友方和敌方单位受到的攻击速度效果翻倍；自身离场时，未构成围绕区域的特殊炼金单元消失"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 405,
        "def": 89,
        "res": 30,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 926
      },
      "elite": {
        "atk": 469,
        "def": 100,
        "res": 30,
        "attackSpeed": 100,
        "baseAttackTime": 1.5,
        "maxHp": 1090
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_thorn2_1",
          "name": "度算浪波",
          "description": "向友方单位投掷一个炼金单元，在6秒内使落点和周围8格的友方单位防御力+60，每秒回复相当于攻击力11%的生命值",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 7,
          "initSp": 1,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_thorn2_2",
          "name": "解构涌潮",
          "description": "投掷一个炼金单元，在12秒内使落点周围的地面敌人受到的治疗和回复效果降低50%，每秒受到相当于攻击力120%的法术伤害，友方单位每秒恢复相当于攻击力12%的生命；炼金单元能在12秒内缓慢沿投掷方向移动且影响范围持续扩大 可充能1次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 27,
          "initSp": 12,
          "atkPct": 0,
          "atkScale": 1.2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_thorn2_3",
          "name": "“我的海疆”",
          "description": "被动效果：攻击范围扩大 主动开启：向阻挡数最低的3名干员投掷炼金单元，在19秒内使围绕区域内的敌人攻击力-，防御力-，法术抗性-（不叠加），每秒受到攻击力120%的法术伤害，效果逐渐提升（15秒后达到最大，攻击力-，防御力-，法术抗性-，每秒伤害300%）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 67,
          "initSp": 36,
          "atkPct": -0.12,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ],
      "elite": [
        {
          "id": "skchr_thorn2_1",
          "name": "度算浪波",
          "description": "向友方单位投掷一个炼金单元，在7秒内使落点和周围8格的友方单位防御力+75，每秒回复相当于攻击力14%的生命值",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 6,
          "initSp": 2,
          "atkPct": 0,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_thorn2_2",
          "name": "解构涌潮",
          "description": "投掷一个炼金单元，在15秒内使落点周围的地面敌人受到的治疗和回复效果降低50%，每秒受到相当于攻击力140%的法术伤害，友方单位每秒恢复相当于攻击力15%的生命；炼金单元能在15秒内缓慢沿投掷方向移动且影响范围持续扩大 可充能2次",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 24,
          "initSp": 13,
          "atkPct": 0,
          "atkScale": 1.4,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_thorn2_3",
          "name": "“我的海疆”",
          "description": "被动效果：攻击范围扩大 主动开启：向阻挡数最低的3名干员投掷炼金单元，在20秒内使围绕区域内的敌人攻击力-，防御力-，法术抗性-（不叠加），每秒受到攻击力150%的法术伤害，效果逐渐提升（15秒后达到最大，攻击力-，防御力-，法术抗性-，每秒伤害330%）",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 64,
          "initSp": 40,
          "atkPct": -0.13,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        }
      ]
    }
  },
  {
    "operatorId": "vina",
    "profession": "WARRIOR",
    "subProfessionId": "artsfghter",
    "position": "MELEE",
    "damageType": "arts",
    "defaultSkillIndex": 2,
    "rank": 5,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_siege2",
    "modules": [
      {
        "id": "uniequip_002_siege2",
        "name": "城主的冒险",
        "typeIcon": "aft-x",
        "levels": {
          "1": {
            "flatAtk": 28,
            "atkPct": 0,
            "attackSpeed": 8,
            "def": 0,
            "res": 0,
            "maxHp": 260,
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
              "生命上限 +260，攻击力 +28",
              "未阻挡敌人时攻击速度+8"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 56,
            "atkPct": 0.07,
            "attackSpeed": 8,
            "def": 0,
            "res": 0,
            "maxHp": 440,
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
              "生命上限 +440，攻击力 +56",
              "未阻挡敌人时攻击速度+8",
              "诸王的叹息：自身与周围8格友方单位受到的物理伤害减少26%，且此范围内每个友方单位使维娜攻击力+7%"
            ],
            "notes": []
          }
        }
      },
      {
        "id": "uniequip_003_siege2",
        "name": "秩序圣“球”",
        "typeIcon": "aft-y",
        "levels": {
          "1": {
            "flatAtk": 50,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 25,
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
              "攻击力 +50，防御力 +25",
              "自身及自身召唤物阻挡的敌人受到10%的脆弱效果"
            ],
            "notes": [
              "模组特性未完整模拟：自身及自身召唤物阻挡的敌人受到10%的脆弱效果"
            ]
          },
          "3": {
            "flatAtk": 75,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 43,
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
              "攻击力 +75，防御力 +43",
              "自身及自身召唤物阻挡的敌人受到10%的脆弱效果",
              "无拘的锋芒：对每个敌人首次造成伤害时，使其战栗6秒，对精英及领袖敌人改为使其战栗12秒。维娜·维多利亚及其召唤物对战栗的目标造成伤害提升15％"
            ],
            "notes": [
              "模组特性未完整模拟：自身及自身召唤物阻挡的敌人受到10%的脆弱效果",
              "模组天赋未完整模拟：对每个敌人首次造成伤害时，使其战栗6秒，对精英及领袖敌人改为使其战栗12秒。维娜·维多利亚及其召唤物对战栗的目标造成伤害提升15％"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 546,
        "def": 348,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 2200
      },
      "elite": {
        "atk": 632,
        "def": 396,
        "res": 15,
        "attackSpeed": 100,
        "baseAttackTime": 1.25,
        "maxHp": 2661
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_siege2_1",
          "name": "重铸晖光",
          "description": "下次攻击对四周所有地面敌人额外造成相当于攻击力90%的真实伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 7,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 0.9,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "true"
        },
        {
          "id": "skchr_siege2_2",
          "name": "进赴故土",
          "description": "被动效果：天赋一生效范围内若有2个及以上友方单位，维娜技力回复速度+0.3/秒 自动开启：攻击距离+1，攻击力+135%，攻击目标数+1 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 80,
          "initSp": 0,
          "atkPct": 1.35,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_siege2_3",
          "name": "俱以我之名",
          "description": "立即在天赋一生效范围内可部署地面召唤“黄金盟誓”；技能期间可攻击被天赋一生效范围友方单位阻挡的敌人，攻击力+145%，攻击目标数+1，攻击间隔缩短，攻击时伤害类型变为真实",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 65,
          "initSp": 25,
          "atkPct": 1.45,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.25,
          "hitCount": 1,
          "ammo": null,
          "damageType": "true"
        }
      ],
      "elite": [
        {
          "id": "skchr_siege2_1",
          "name": "重铸晖光",
          "description": "下次攻击对四周所有地面敌人额外造成相当于攻击力120%的真实伤害",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 5,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 1.2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "true"
        },
        {
          "id": "skchr_siege2_2",
          "name": "进赴故土",
          "description": "被动效果：天赋一生效范围内若有2个及以上友方单位，维娜技力回复速度+0.5/秒 自动开启：攻击距离+1，攻击力+150%，攻击目标数+1 持续时间无限",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": -1,
          "infinite": true,
          "spCost": 70,
          "initSp": 0,
          "atkPct": 1.5,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null
        },
        {
          "id": "skchr_siege2_3",
          "name": "俱以我之名",
          "description": "立即在天赋一生效范围内可部署地面召唤“黄金盟誓”；技能期间可攻击被天赋一生效范围友方单位阻挡的敌人，攻击力+160%，攻击目标数+2，攻击间隔缩短，攻击时伤害类型变为真实",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 25,
          "infinite": false,
          "spCost": 60,
          "initSp": 30,
          "atkPct": 1.6,
          "atkScale": 1,
          "attackSpeed": 0,
          "baseAttackTime": -0.25,
          "hitCount": 1,
          "ammo": null,
          "damageType": "true"
        }
      ]
    }
  },
  {
    "operatorId": "w",
    "profession": "SNIPER",
    "subProfessionId": "aoesniper",
    "position": "RANGED",
    "damageType": "phys",
    "defaultSkillIndex": 1,
    "rank": 4,
    "moduleLevel": 1,
    "defaultModuleId": "uniequip_002_cqbw",
    "modules": [
      {
        "id": "uniequip_002_cqbw",
        "name": "佣兵的行囊",
        "typeIcon": "art-x",
        "levels": {
          "1": {
            "flatAtk": 54,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 130,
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
              "生命上限 +130，攻击力 +54",
              "攻击被阻挡的敌人时攻击力提升至110%"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 78,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 210,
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
              "生命上限 +210，攻击力 +78",
              "攻击被阻挡的敌人时攻击力提升至110%",
              "落井下石：攻击范围内的敌人在被晕眩时受到的物理伤害+24%，击倒敌人时获得1点技力"
            ],
            "notes": [
              "模组天赋未完整模拟：攻击范围内的敌人在被晕眩时受到的物理伤害+24%，击倒敌人时获得1点技力"
            ]
          }
        }
      },
      {
        "id": "uniequip_003_cqbw",
        "name": "刺棱钝刃",
        "typeIcon": "art-y",
        "levels": {
          "1": {
            "flatAtk": 45,
            "atkPct": 0,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 160,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 100,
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
              "生命上限 +160，攻击力 +45",
              "攻击时无视敌人100点的防御力"
            ],
            "notes": []
          },
          "3": {
            "flatAtk": 85,
            "atkPct": 0.0125,
            "attackSpeed": 0,
            "def": 0,
            "res": 0,
            "maxHp": 200,
            "extraArtsScale": 0,
            "extraArtsHits": 0,
            "extraTrueScale": 0,
            "penetrate": 0,
            "defPenetrateFixed": 100,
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
              "生命上限 +200，攻击力 +85",
              "攻击时无视敌人100点的防御力",
              "设伏：在战场停留8秒后获得60%的物理和法术闪避，且不容易成为敌人的攻击目标。未受到伤害时16秒内攻击力逐渐提升至最高+20％，受到伤害时重置攻击力"
            ],
            "notes": [
              "模组天赋未完整模拟：在战场停留8秒后获得60%的物理和法术闪避，且不容易成为敌人的攻击目标。未受到伤害时16秒内攻击力逐渐提升至最高+20％，受到伤害时重置攻击力"
            ]
          }
        }
      }
    ],
    "stats": {
      "normal": {
        "atk": 711,
        "def": 112,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.8,
        "maxHp": 1284
      },
      "elite": {
        "atk": 844,
        "def": 126,
        "res": 0,
        "attackSpeed": 100,
        "baseAttackTime": 2.8,
        "maxHp": 1497
      }
    },
    "skills": {
      "normal": [
        {
          "id": "skchr_cqbw_1",
          "name": "红桃K",
          "description": "立即发射一枚榴弹，造成相当于攻击力270%的物理伤害，并使命中目标晕眩1.8秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 22,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.7,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_cqbw_2",
          "name": "惊吓盒子",
          "description": "下次攻击变为在攻击范围内的一个可放置地块埋下地雷（持续120秒）；地雷在敌人经过时会爆炸，爆炸后对周围所有敌人造成相当于攻击力220%的物理伤害并令其晕眩1.6秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 11,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.2,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_cqbw_3",
          "name": "D12",
          "description": "在攻击范围内生命值最多的3个敌人身上放置一枚炸弹；炸弹会在一定延迟后引爆，每个对其周围的所有敌人造成相当于攻击力250%的物理伤害并令其晕眩3.5秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 42,
          "initSp": 14,
          "atkPct": 0,
          "atkScale": 2.5,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ],
      "elite": [
        {
          "id": "skchr_cqbw_1",
          "name": "红桃K",
          "description": "立即发射一枚榴弹，造成相当于攻击力310%的物理伤害，并使命中目标晕眩2.1秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 19,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 3.1,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_cqbw_2",
          "name": "惊吓盒子",
          "description": "下次攻击变为在攻击范围内的一个可放置地块埋下地雷（持续120秒）；地雷在敌人经过时会爆炸，爆炸后对周围所有敌人造成相当于攻击力250%的物理伤害并令其晕眩1.8秒",
          "skillType": "AUTO",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 10,
          "initSp": 0,
          "atkPct": 0,
          "atkScale": 2.5,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        },
        {
          "id": "skchr_cqbw_3",
          "name": "D12",
          "description": "在攻击范围内生命值最多的3个敌人身上放置一枚炸弹；炸弹会在一定延迟后引爆，每个对其周围的所有敌人造成相当于攻击力280%的物理伤害并令其晕眩4秒",
          "skillType": "MANUAL",
          "durationType": "NONE",
          "duration": 0,
          "infinite": false,
          "spCost": 39,
          "initSp": 17,
          "atkPct": 0,
          "atkScale": 2.8,
          "attackSpeed": 0,
          "baseAttackTime": 0,
          "hitCount": 1,
          "ammo": null,
          "damageType": "phys"
        }
      ]
    }
  }
]

export const COMBAT_OPERATOR_MAP = Object.fromEntries(
  COMBAT_OPERATORS.map((item) => [item.operatorId, item]),
) as Record<string, CombatOperator>
