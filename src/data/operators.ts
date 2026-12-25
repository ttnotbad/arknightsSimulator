import type { OperatorDef } from '@/types/domain'

/** 由 scripts/import-operators.mjs 从 PRTS / 游戏数据生成。每名干员只保留一条。当前赛季 V3_1_1。 */
export const OPERATORS: OperatorDef[] = [
  {
    "id": "127_estell",
    "charId": "char_127_estell",
    "name": "艾丝黛尔",
    "rank": 1,
    "covenants": [
      "sargon",
      "solo"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>每次开启技能时使已激活的【萨尔贡】层数+3（每回合至多叠加3层）",
      "elite": "<战斗中>每次开启技能时使已激活的【萨尔贡】层数+6（每回合至多叠加6层）"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/127_estell.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "sargon"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 3,
            "elite": 3
          },
          "cap": {
            "normal": 3,
            "elite": 3
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "sargon"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 6,
            "elite": 6
          },
          "cap": {
            "normal": 6,
            "elite": 6
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "4166_varkis",
    "charId": "char_4166_varkis",
    "name": "摆渡人",
    "rank": 1,
    "covenants": [
      "hold",
      "unyielding"
    ],
    "traitKind": "stack_once",
    "traitText": {
      "normal": "<获得时>【坚守】【不屈】层数+1",
      "elite": "<获得时>【坚守】【不屈】层数+2"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/4166_varkis.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "hold",
              "unyielding"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 1,
            "elite": 1
          }
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "hold",
              "unyielding"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 2,
            "elite": 2
          }
        }
      ]
    }
  },
  {
    "id": "325_bison",
    "charId": "char_325_bison",
    "name": "拜松",
    "rank": 1,
    "covenants": [
      "yan",
      "hold"
    ],
    "traitKind": "stack_once",
    "traitText": {
      "normal": "<获得时>【炎】【坚守】层数+2",
      "elite": "<获得时>【炎】【坚守】层数+4"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/325_bison.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "yan",
              "hold"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 2,
            "elite": 2
          }
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "yan",
              "hold"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 4,
            "elite": 4
          }
        }
      ]
    }
  },
  {
    "id": "183_skgoat",
    "charId": "char_183_skgoat",
    "name": "地灵",
    "rank": 1,
    "covenants": [
      "leithanien",
      "solo"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>攻击范围内每有一名敌人被击倒，使已激活的【莱塔尼亚】层数+2（每回合至多叠加4层）",
      "elite": "<战斗中>攻击范围内每有一名敌人被击倒，使已激活的【莱塔尼亚】层数+4（每回合至多叠加8层）"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/183_skgoat.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "leithanien"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 4,
            "elite": 4
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "leithanien"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 8,
            "elite": 8
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "4041_chnut",
    "charId": "char_4041_chnut",
    "name": "褐果",
    "rank": 1,
    "covenants": [
      "aggregate"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<售出时>下回合额外获得1资金",
      "elite": "<售出时>下回合额外获得2资金"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/4041_chnut.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "367_swllow",
    "charId": "char_367_swllow",
    "name": "灰喉",
    "rank": 1,
    "covenants": [
      "precision"
    ],
    "traitKind": "stack_once",
    "traitText": {
      "normal": "<获得时>【精准】层数+2",
      "elite": "<获得时>【精准】层数+4"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/367_swllow.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "precision"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 2,
            "elite": 2
          }
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "precision"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 4,
            "elite": 4
          }
        }
      ]
    }
  },
  {
    "id": "199_yak",
    "charId": "char_199_yak",
    "name": "角峰",
    "rank": 1,
    "covenants": [
      "kjerag",
      "hold"
    ],
    "traitKind": "stack_once",
    "traitText": {
      "normal": "<获得时>【谢拉格】层数+1（每次触发后升级，至多叠加8层）",
      "elite": "<获得时>【谢拉格】层数+1（每次触发后升级，至多叠加8层）"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/199_yak.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "kjerag"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 7,
            "elite": 7
          },
          "note": "获得时叠层会随触发次数提升，当前按初始层数估算"
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "kjerag"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 7,
            "elite": 7
          },
          "note": "获得时叠层会随触发次数提升，当前按初始层数估算"
        }
      ]
    }
  },
  {
    "id": "347_jaksel",
    "charId": "char_347_jaksel",
    "name": "杰克",
    "rank": 1,
    "covenants": [
      "assault"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>攻击力和生命上限+25%，造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）",
      "elite": "<战斗中>攻击力和生命上限+50%，造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/347_jaksel.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "mirror",
    "charId": "char_4169_caledo",
    "name": "镜匠",
    "rank": 1,
    "covenants": [
      "assist"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使已激活的附加盟约层数+1",
      "elite": "<休整期结束时>使已激活的附加盟约层数+1（此干员在整备区也生效）"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/mirror.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "active_extra"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "active_extra"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "worksOnBench": true
        }
      ]
    }
  },
  {
    "id": "cada",
    "charId": "char_328_cammou",
    "name": "卡达",
    "rank": 1,
    "covenants": [
      "arts",
      "agile"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使已激活的【奥术】【灵巧】层数+1",
      "elite": "<休整期结束时>使已激活的【奥术】【灵巧】层数+2"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/cada.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          }
        }
      ]
    }
  },
  {
    "id": "lappland",
    "charId": "char_140_whitew",
    "name": "拉普兰德",
    "rank": 1,
    "covenants": [
      "siracusa",
      "solo"
    ],
    "traitKind": "stack_once",
    "traitText": {
      "normal": "<获得时>【叙拉古】层数+3",
      "elite": "<获得时>【叙拉古】层数+6"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/lappland.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "siracusa"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 3,
            "elite": 3
          }
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "siracusa"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 6,
            "elite": 6
          }
        }
      ]
    }
  },
  {
    "id": "194_leto",
    "charId": "char_194_leto",
    "name": "烈夏",
    "rank": 1,
    "covenants": [
      "ursus"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗开始时>使已激活的【乌萨斯】临时层数+4",
      "elite": "<战斗开始时>使已激活的【乌萨斯】临时层数+8"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/194_leto.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 8,
            "elite": 8
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ]
    }
  },
  {
    "id": "mousse",
    "charId": "char_185_frncat",
    "name": "慕斯",
    "rank": 1,
    "covenants": [
      "victoria"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使已激活的【维多利亚】层数+3",
      "elite": "<休整期结束时>使已激活的【维多利亚】层数+6"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/mousse.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 3,
            "elite": 3
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 6,
            "elite": 6
          }
        }
      ]
    }
  },
  {
    "id": "indigo",
    "charId": "char_469_indigo",
    "name": "深靛",
    "rank": 1,
    "covenants": [
      "iberia"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使已激活的【伊比利亚】层数+3",
      "elite": "<休整期结束时>使已激活的【伊比利亚】层数+6"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/indigo.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 3,
            "elite": 3
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 6,
            "elite": 6
          }
        }
      ]
    }
  },
  {
    "id": "193_frostl",
    "charId": "char_193_frostl",
    "name": "霜叶",
    "rank": 1,
    "covenants": [
      "agile"
    ],
    "traitKind": "stack_once",
    "traitText": {
      "normal": "<获得时>【灵巧】层数+2",
      "elite": "<获得时>【灵巧】层数+4"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/193_frostl.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "agile"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 2,
            "elite": 2
          }
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "agile"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 4,
            "elite": 4
          }
        }
      ]
    }
  },
  {
    "id": "chestnut",
    "charId": "char_492_quercu",
    "name": "夏栎",
    "rank": 1,
    "covenants": [
      "support"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使当前已激活且层数最多的盟约层数+1（此干员在整备区也生效）",
      "elite": "<休整期结束时>使当前已激活且层数最多的盟约层数+2（此干员在整备区也生效）"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/chestnut.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "highest_active"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "worksOnBench": true
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "highest_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "worksOnBench": true
        }
      ]
    }
  },
  {
    "id": "496_wildmn",
    "charId": "char_496_wildmn",
    "name": "野鬃",
    "rank": 1,
    "covenants": [
      "kazimierz",
      "support"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>部署时使已激活的【卡西米尔】层数+1（每回合至多叠加2层）",
      "elite": "<战斗中>部署时使已激活的【卡西米尔】层数+2（每回合至多叠加4层）"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/496_wildmn.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "kazimierz"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 2,
            "elite": 2
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "kazimierz"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 4,
            "elite": 4
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ]
    }
  },
  {
    "id": "143_ghost",
    "charId": "char_143_ghost",
    "name": "幽灵鲨",
    "rank": 1,
    "covenants": [
      "aegir",
      "unyielding"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>部署时使已激活的【阿戈尔】层数+1（每回合至多叠加1层）",
      "elite": "<战斗中>部署时使已激活的【阿戈尔】层数+2（每回合至多叠加2层）"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/143_ghost.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "aegir"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 1,
            "elite": 1
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "aegir"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 2,
            "elite": 2
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ]
    }
  },
  {
    "id": "219_meteo",
    "charId": "char_219_meteo",
    "name": "陨星",
    "rank": 1,
    "covenants": [
      "swift",
      "agile"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>每次开启技能时使已激活的【迅捷】【灵巧】层数+1（每回合至多叠加2层）",
      "elite": "<战斗中>每次开启技能时使已激活的【迅捷】【灵巧】层数+2（每回合至多叠加4层）"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/219_meteo.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 2,
            "elite": 2
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 4,
            "elite": 4
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "4207_branch",
    "charId": "char_4207_branch",
    "name": "折桠",
    "rank": 1,
    "covenants": [
      "ursus",
      "unyielding"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<进入休整期时>转化2层【乌萨斯】临时层数为固定层数",
      "elite": "<进入休整期时>转化4层【乌萨斯】临时层数为固定层数"
    },
    "sellPrice": {
      "normal": 1,
      "elite": 1
    },
    "avatar": "/avatars/4207_branch.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "218_cuttle",
    "charId": "char_218_cuttle",
    "name": "安哲拉",
    "rank": 2,
    "covenants": [
      "aegir",
      "support"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>每击倒一名敌人或我方干员使已激活的【阿戈尔】【助力】层数+3（每回合至多叠加9层）",
      "elite": "<战斗中>每击倒一名敌人或我方干员使已激活的【阿戈尔】【助力】层数+6（每回合至多叠加18层）"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/218_cuttle.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 3,
            "elite": 3
          },
          "cap": {
            "normal": 9,
            "elite": 9
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 6,
            "elite": 6
          },
          "cap": {
            "normal": 18,
            "elite": 18
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "346_aosta",
    "charId": "char_346_aosta",
    "name": "奥斯塔",
    "rank": 2,
    "covenants": [
      "siracusa"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<获得时>获得1次免费刷新（触发2次后升级，至多获得3次免费刷新）",
      "elite": "<获得时>获得1次免费刷新（触发2次后升级，至多获得3次免费刷新）"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/346_aosta.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "258_podego",
    "charId": "char_258_podego",
    "name": "波登可",
    "rank": 2,
    "covenants": [
      "aggregate",
      "swift"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<售出时>下回合额外获得1资金",
      "elite": "<售出时>下回合额外获得2资金"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/258_podego.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "1027_greyy2",
    "charId": "char_1027_greyy2",
    "name": "承曦格雷伊",
    "rank": 2,
    "covenants": [
      "precision",
      "agile"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<获得时>获得一件灵巧涡轮手套、精准狙击镜或随身身份牌",
      "elite": "<获得时>获得一件灵巧涡轮手套、精准狙击镜或随身身份牌，重复一次"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/1027_greyy2.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4147_mitm",
    "charId": "char_4147_mitm",
    "name": "渡桥",
    "rank": 2,
    "covenants": [
      "foresight"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使自身及身前一格干员已激活的盟约层数+2",
      "elite": "<休整期结束时>使自身及身前一格干员已激活的盟约层数+4"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/4147_mitm.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_and_front_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_and_front_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          }
        }
      ]
    }
  },
  {
    "id": "4031_liesel",
    "charId": "char_4031_liesel",
    "name": "复奏",
    "rank": 2,
    "covenants": [
      "leithanien",
      "siracusa",
      "miracle"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<刷新时>若为本回合首次主动刷新，使已激活的【莱塔尼亚】【叙拉古】层数+3（此干员在整备区也生效）",
      "elite": "<刷新时>若为本回合首次主动刷新，使已激活的【叙拉古】【莱塔尼亚】层数+6（此干员在整备区也生效）"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/4031_liesel.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4163_rosesa",
    "charId": "char_4163_rosesa",
    "name": "瑰盐",
    "rank": 2,
    "covenants": [
      "iberia",
      "aggregate"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>【伊比利亚】每叠加3层，本干员攻击力+1%",
      "elite": "<战斗中>【伊比利亚】每叠加3层，本干员攻击力+2%"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/4163_rosesa.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4114_harold",
    "charId": "char_4114_harold",
    "name": "哈洛德",
    "rank": 2,
    "covenants": [
      "victoria",
      "kjerag"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<获得时>自身所属盟约层数+4（无需激活盟约）；<战斗中>【维多利亚】【谢拉格】每叠加5层，本干员攻击力+1%",
      "elite": "<获得时>自身所属盟约层数+8（无需激活盟约）；<战斗中>【维多利亚】【谢拉格】每叠加5层，本干员攻击力+2%"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/4114_harold.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "own",
            "requireActive": false
          },
          "amount": {
            "normal": 4,
            "elite": 4
          }
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "own",
            "requireActive": false
          },
          "amount": {
            "normal": 8,
            "elite": 8
          }
        }
      ]
    }
  },
  {
    "id": "4078_bdhkgt",
    "charId": "char_4078_bdhkgt",
    "name": "截云",
    "rank": 2,
    "covenants": [
      "yan",
      "precision"
    ],
    "traitKind": "stack_once",
    "traitText": {
      "normal": "<获得时>获得等同于当前调度中心等级的【炎】层数",
      "elite": "<获得时>获得等同于当前调度中心等级两倍的【炎】层数"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/4078_bdhkgt.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "yan"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "note": "未完全建模的叠层方式：shoplv"
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "yan"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "note": "未完全建模的叠层方式：shoplv"
        }
      ]
    }
  },
  {
    "id": "129_bluep",
    "charId": "char_129_bluep",
    "name": "蓝毒",
    "rank": 2,
    "covenants": [
      "iberia"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>【伊比利亚】每叠加2层，本干员攻击力+1%",
      "elite": "<战斗中>【伊比利亚】每叠加1层，本干员攻击力+1%"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/129_bluep.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "gravel",
    "charId": "char_237_gravel",
    "name": "砾",
    "rank": 2,
    "covenants": [
      "kazimierz",
      "unyielding"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>部署时使已激活的【卡西米尔】【不屈】层数+2（每场战斗至多叠加12层）",
      "elite": "<战斗中>部署时使已激活的【卡西米尔】【不屈】层数+4（每场战斗至多叠加24层）"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/gravel.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 12,
            "elite": 12
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 24,
            "elite": 24
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ]
    }
  },
  {
    "id": "381_bubble",
    "charId": "char_381_bubble",
    "name": "泡泡",
    "rank": 2,
    "covenants": [
      "sargon",
      "hold"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>每次开启技能时使已激活的【萨尔贡】【坚守】层数+5（每回合至多叠加5层）",
      "elite": "<战斗中>每次开启技能时使已激活的【萨尔贡】【坚守】层数+10（每回合至多叠加10层）"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/381_bubble.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 5,
            "elite": 5
          },
          "cap": {
            "normal": 5,
            "elite": 5
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 10,
            "elite": 10
          },
          "cap": {
            "normal": 10,
            "elite": 10
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "4139_papyrs",
    "charId": "char_4139_papyrs",
    "name": "莎草",
    "rank": 2,
    "covenants": [
      "sargon",
      "aggregate"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>每次开启技能时使身前一格干员回复2点技力",
      "elite": "<战斗中>每次开启技能时使身前一格干员回复4点技力"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/4139_papyrs.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "cuora",
    "charId": "char_150_snakek",
    "name": "蛇屠箱",
    "rank": 2,
    "covenants": [
      "hold"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使已激活的【坚守】层数+4",
      "elite": "<休整期结束时>使已激活的【坚守】层数+8"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/cuora.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 8,
            "elite": 8
          }
        }
      ]
    }
  },
  {
    "id": "4151_tinman",
    "charId": "char_4151_tinman",
    "name": "锡人",
    "rank": 2,
    "covenants": [
      "investor"
    ],
    "traitKind": "stack_once",
    "traitText": {
      "normal": "<获得时>【投资人】层数+4",
      "elite": "<获得时>【投资人】层数+8"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/4151_tinman.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "investor"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 4,
            "elite": 4
          }
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "investor"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 8,
            "elite": 8
          }
        }
      ]
    }
  },
  {
    "id": "274_astesi",
    "charId": "char_274_astesi",
    "name": "星极",
    "rank": 2,
    "covenants": [
      "miracle"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "只需两名本干员即可合成精锐",
      "elite": "只需两名本干员即可合成精锐"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/274_astesi.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "astesia",
    "charId": "char_135_halo",
    "name": "星源",
    "rank": 2,
    "covenants": [
      "support",
      "miracle"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使当前已激活且层数最多的盟约层数+2（此干员在整备区也生效）",
      "elite": "<休整期结束时>使当前已激活且层数最多的盟约层数+4（此干员在整备区也生效）"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/astesia.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "highest_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "worksOnBench": true
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "highest_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "worksOnBench": true
        }
      ]
    }
  },
  {
    "id": "4211_snhunt",
    "charId": "char_4211_snhunt",
    "name": "雪猎",
    "rank": 2,
    "covenants": [
      "kjerag",
      "precision"
    ],
    "traitKind": "stack_once",
    "traitText": {
      "normal": "<获得时>【谢拉格】【精准】层数+4",
      "elite": "<获得时>【谢拉格】【精准】层数+8"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/4211_snhunt.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "kjerag",
              "precision"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 4,
            "elite": 4
          }
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "kjerag",
              "precision"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 8,
            "elite": 8
          }
        }
      ]
    }
  },
  {
    "id": "337_utage",
    "charId": "char_337_utage",
    "name": "宴",
    "rank": 2,
    "covenants": [
      "unyielding"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<休整期结束时>自身售出价格+1（自身售出价格至多为3）",
      "elite": "<休整期结束时>自身售出价格+2（自身售出价格至多为6）"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/337_utage.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4165_ctrail",
    "charId": "char_4165_ctrail",
    "name": "云迹",
    "rank": 2,
    "covenants": [
      "agile",
      "miracle"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>每次开启技能时使自身已激活的盟约层数+3（每回合至多叠加6层）",
      "elite": "<战斗中>每次开启技能时使自身已激活的盟约层数+6（每回合至多叠加12层）"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/4165_ctrail.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 3,
            "elite": 3
          },
          "cap": {
            "normal": 6,
            "elite": 6
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 6,
            "elite": 6
          },
          "cap": {
            "normal": 12,
            "elite": 12
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "refracting",
    "charId": "char_499_kaitou",
    "name": "折光",
    "rank": 2,
    "covenants": [
      "leithanien",
      "precision"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使已激活的【莱塔尼亚】【精准】层数+3",
      "elite": "<休整期结束时>使已激活的【莱塔尼亚】【精准】层数+6"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/refracting.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 3,
            "elite": 3
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 6,
            "elite": 6
          }
        }
      ]
    }
  },
  {
    "id": "195_glassb",
    "charId": "char_195_glassb",
    "name": "真理",
    "rank": 2,
    "covenants": [
      "ursus",
      "arts"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "购买价格为1",
      "elite": "购买价格为1"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/195_glassb.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "333_sidero",
    "charId": "char_333_sidero",
    "name": "铸铁",
    "rank": 2,
    "covenants": [
      "assault"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "售出价格为2",
      "elite": "售出价格为4"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 4
    },
    "avatar": "/avatars/333_sidero.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "christine",
    "charId": "char_4198_christ",
    "name": "Miss.Christine",
    "rank": 2,
    "covenants": [
      "victoria",
      "arts"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使已激活的【维多利亚】【奥术】层数+3",
      "elite": "<休整期结束时>使已激活的【维多利亚】【奥术】层数+6"
    },
    "sellPrice": {
      "normal": 2,
      "elite": 2
    },
    "avatar": "/avatars/christine.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 3,
            "elite": 3
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 6,
            "elite": 6
          }
        }
      ]
    }
  },
  {
    "id": "4245_alga",
    "charId": "char_4245_alga",
    "name": "奥尔佳",
    "rank": 3,
    "covenants": [
      "ursus",
      "agile"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<获得时>获得一件乌萨斯呼吸器",
      "elite": "<获得时>获得两件乌萨斯呼吸器"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4245_alga.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4047_pianst",
    "charId": "char_4047_pianst",
    "name": "车尔尼",
    "rank": 3,
    "covenants": [
      "leithanien",
      "hold"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<获得时>获得一件“莱塔尼亚小鼓”",
      "elite": "<获得时>获得两件“莱塔尼亚小鼓”"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4047_pianst.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "174_slbell",
    "charId": "char_174_slbell",
    "name": "初雪",
    "rank": 3,
    "covenants": [
      "kjerag",
      "assist",
      "swift"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>攻击范围内每有一名敌人进入冻结使已激活的【谢拉格】层数+1（每回合至多叠加16层）",
      "elite": "<战斗中>攻击范围内每有一名敌人进入冻结使已激活的【谢拉格】层数+2（每回合至多叠加32层）"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/174_slbell.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "kjerag"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 16,
            "elite": 16
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "kjerag"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 32,
            "elite": 32
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "427_vigil",
    "charId": "char_427_vigil",
    "name": "伺夜",
    "rank": 3,
    "covenants": [
      "siracusa",
      "precision"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）； 每击倒一名敌人使已激活的【叙拉古】【精准】层数+2（每回合至多叠加8层）",
      "elite": "<战斗中>造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）； 每击倒一名敌人使已激活的【叙拉古】【精准】层数+4（每回合至多叠加16层）"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/427_vigil.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 8,
            "elite": 8
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 16,
            "elite": 16
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "4016_kazema",
    "charId": "char_4016_kazema",
    "name": "风丸",
    "rank": 3,
    "covenants": [
      "unyielding"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>自身被击倒或与傀儡发生替换时使已激活的【不屈】层数+2（每回合至多叠加10层）",
      "elite": "<战斗中>自身被击倒或与傀儡发生替换时使已激活的【不屈】层数+4（每回合至多叠加20层）"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4016_kazema.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 10,
            "elite": 10
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 20,
            "elite": 20
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "4222_taraxa",
    "charId": "char_4222_taraxa",
    "name": "风絮",
    "rank": 3,
    "covenants": [
      "yan",
      "aggregate"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>本回合每获得过一名干员，使已激活的【炎】【聚合】层数+2（每回合至多叠加16层）",
      "elite": "<休整期结束时>本回合每获得过一名干员，使已激活的【炎】【聚合】层数+4（每回合至多叠加32层）"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4222_taraxa.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 16,
            "elite": 16
          },
          "useCap": true,
          "note": "休整期结束叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 32,
            "elite": 32
          },
          "useCap": true,
          "note": "休整期结束叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "4066_highmo",
    "charId": "char_4066_highmo",
    "name": "海沫",
    "rank": 3,
    "covenants": [
      "iberia",
      "agile"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<休整期结束时>自身售出价格+1（自身售出价格至多为4）",
      "elite": "<休整期结束时>自身售出价格+2（自身售出价格至多为8）"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4066_highmo.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4203_kichi",
    "charId": "char_4203_kichi",
    "name": "吉星",
    "rank": 3,
    "covenants": [
      "miracle"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<售出时>进行一次I阶干员的免费特殊招募 本干员合成为精锐状态后，上述特殊招募变为V阶干员",
      "elite": "<售出时>进行一次V阶干员的免费特殊招募"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4203_kichi.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "422_aurora",
    "charId": "char_422_aurora",
    "name": "极光",
    "rank": 3,
    "covenants": [
      "kjerag"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>对每名敌人首次造成伤害时使目标陷入4秒寒冷",
      "elite": "<战斗中>对每名敌人首次造成伤害时使目标陷入8秒寒冷"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/422_aurora.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "426_billro",
    "charId": "char_426_billro",
    "name": "卡涅利安",
    "rank": 3,
    "covenants": [
      "leithanien",
      "sargon",
      "swift"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<获得时>获得一件“迅捷作战粮”",
      "elite": "<获得时>获得两件“迅捷作战粮”"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/426_billro.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4162_cathy",
    "charId": "char_4162_cathy",
    "name": "凯瑟琳",
    "rank": 3,
    "covenants": [
      "victoria",
      "foresight"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<获得时>获得一件维式重锤，小概率获得特殊维式重锤",
      "elite": "<获得时>获得一件特殊维式重锤，小概率获得终极维式重锤"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4162_cathy.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "coldshot",
    "charId": "char_332_archet",
    "name": "空弦",
    "rank": 3,
    "covenants": [
      "precision",
      "foresight"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<进入休整期时>使自身及身前一格干员已激活的盟约层数+3",
      "elite": "<进入休整期时>使自身及身前一格干员已激活的盟约层数+6"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/coldshot.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_enter",
          "target": {
            "type": "own_and_front_active"
          },
          "amount": {
            "normal": 3,
            "elite": 3
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_enter",
          "target": {
            "type": "own_and_front_active"
          },
          "amount": {
            "normal": 6,
            "elite": 6
          }
        }
      ]
    }
  },
  {
    "id": "1036_fang2",
    "charId": "char_1036_fang2",
    "name": "历阵锐枪芬",
    "rank": 3,
    "covenants": [
      "kazimierz",
      "foresight"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>被击倒时召唤整备区的一名【卡西米尔】干员（优先选择最右侧）上场，并使整备区干员的当前再部署时间-30%",
      "elite": "<战斗中>被击倒时召唤整备区的一名【卡西米尔】干员（优先选择最右侧）上场，并使整备区干员的当前再部署时间-60%"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/1036_fang2.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4232_hbound",
    "charId": "char_4232_hbound",
    "name": "旅骨",
    "rank": 3,
    "covenants": [
      "iberia",
      "precision"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使自身及身前一格干员已激活的盟约叠加等同于其售出价格的层数",
      "elite": "<休整期结束时>使自身及身前一格干员已激活的盟约叠加等同于其售出价格2倍的层数"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4232_hbound.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "scale": "max_sell_price",
          "note": "按单干员最高售价 8 估算"
        },
        {
          "trigger": "rest_end",
          "target": {
            "type": "front_active"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "scale": "max_sell_price",
          "note": "按单干员最高售价 8 估算"
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "scale": "max_sell_price",
          "note": "按单干员最高售价 8 估算"
        },
        {
          "trigger": "rest_end",
          "target": {
            "type": "front_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "scale": "max_sell_price",
          "note": "按单干员最高售价 8 估算"
        }
      ]
    }
  },
  {
    "id": "484_robrta",
    "charId": "char_484_robrta",
    "name": "罗比菈塔",
    "rank": 3,
    "covenants": [
      "hold",
      "support"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>同一行每有1名干员，使已激活的【坚守】【助力】层数+2",
      "elite": "<休整期结束时>同一行每有1名干员，使已激活的【坚守】【助力】层数+4"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/484_robrta.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "note": "未完全建模的叠层方式：same_row"
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "note": "未完全建模的叠层方式：same_row"
        }
      ]
    }
  },
  {
    "id": "616_pithst",
    "charId": "char_616_pithst",
    "name": "盟约·辅助干员",
    "rank": 3,
    "covenants": [
      "harmony"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>攻击力和生命上限+20%",
      "elite": "<战斗中>攻击力和生命上限+40%"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/616_pithst.png",
    "hidden": true,
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "aurora_guard",
    "charId": "char_488_buildr",
    "name": "青枳",
    "rank": 3,
    "covenants": [
      "hold",
      "swift"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<进入休整期时>使自身及身后一格干员已激活的盟约层数+3",
      "elite": "<进入休整期时>使自身及身后一格干员已激活的盟约层数+6"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/aurora_guard.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_enter",
          "target": {
            "type": "own_and_back_active"
          },
          "amount": {
            "normal": 3,
            "elite": 3
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_enter",
          "target": {
            "type": "own_and_back_active"
          },
          "amount": {
            "normal": 6,
            "elite": 6
          }
        }
      ]
    }
  },
  {
    "id": "4026_vulpis",
    "charId": "char_4026_vulpis",
    "name": "忍冬",
    "rank": 3,
    "covenants": [
      "siracusa",
      "swift"
    ],
    "traitKind": "stack_once",
    "traitText": {
      "normal": "<获得时>自身所属盟约层数+6（无需激活盟约）",
      "elite": "<获得时>自身所属盟约层数+12（无需激活盟约）"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4026_vulpis.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "own",
            "requireActive": false
          },
          "amount": {
            "normal": 6,
            "elite": 6
          }
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "own",
            "requireActive": false
          },
          "amount": {
            "normal": 12,
            "elite": 12
          }
        }
      ]
    }
  },
  {
    "id": "4137_udflow",
    "charId": "char_4137_udflow",
    "name": "深巡",
    "rank": 3,
    "covenants": [
      "aegir",
      "hold"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>部署时【阿戈尔】盟约每叠加20层，使自身及周围四格的干员攻击速度+1，持续30秒",
      "elite": "<战斗中>部署时【阿戈尔】盟约每叠加10层，使自身及周围四格的干员攻击速度+1，持续30秒"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4137_udflow.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "308_swire",
    "charId": "char_308_swire",
    "name": "诗怀雅",
    "rank": 3,
    "covenants": [
      "yan"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<获得时>获得一枚“盟约之币”",
      "elite": "<获得时>获得两枚“盟约之币”"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/308_swire.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4177_brigid",
    "charId": "char_4177_brigid",
    "name": "水灯心",
    "rank": 3,
    "covenants": [
      "victoria",
      "solo",
      "agile"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）",
      "elite": "<战斗中>造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4177_brigid.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "263_skadi",
    "charId": "char_263_skadi",
    "name": "斯卡蒂",
    "rank": 3,
    "covenants": [
      "aegir",
      "assault"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>部署时使已激活的【阿戈尔】层数+4（每场战斗至多叠加8层）",
      "elite": "<战斗中>部署时使已激活的【阿戈尔】层数+8（每场战斗至多叠加16层）"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/263_skadi.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "aegir"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 8,
            "elite": 8
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "aegir"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 8,
            "elite": 8
          },
          "cap": {
            "normal": 16,
            "elite": 16
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ]
    }
  },
  {
    "id": "4224_turdus",
    "charId": "char_4224_turdus",
    "name": "乌啾",
    "rank": 3,
    "covenants": [
      "ursus",
      "aggregate"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<进入休整期时>场上每有一名【乌萨斯】干员，转化1层【乌萨斯】临时层数为固定层数",
      "elite": "<进入休整期时>场上每有一名【乌萨斯】干员，转化2层【乌萨斯】临时层数为固定层数"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4224_turdus.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "423_blemsh",
    "charId": "char_423_blemsh",
    "name": "瑕光",
    "rank": 3,
    "covenants": [
      "kazimierz",
      "assault"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>部署时使自身已激活的盟约层数+3（每场战斗至多叠加9层）",
      "elite": "<战斗中>部署时使自身已激活的盟约层数+6（每场战斗至多叠加18层）"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/423_blemsh.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 3,
            "elite": 3
          },
          "cap": {
            "normal": 9,
            "elite": 9
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 6,
            "elite": 6
          },
          "cap": {
            "normal": 18,
            "elite": 18
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ]
    }
  },
  {
    "id": "4013_kjera",
    "charId": "char_4013_kjera",
    "name": "耶拉",
    "rank": 3,
    "covenants": [
      "kjerag",
      "miracle"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<获得时>获得一件“谢拉格不融冰”",
      "elite": "<获得时>获得两件“谢拉格不融冰”"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4013_kjera.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "355_ethan",
    "charId": "char_355_ethan",
    "name": "伊桑",
    "rank": 3,
    "covenants": [
      "arts",
      "assault"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<售出时>随机获得一名当前人数最多盟约的干员（不高于当前调度中心等级；无法获得自身）",
      "elite": "<售出时>随机获得一名当前人数最多盟约的干员（不高于当前调度中心等级；无法获得自身）"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/355_ethan.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4054_malist",
    "charId": "char_4054_malist",
    "name": "至简",
    "rank": 3,
    "covenants": [
      "sargon"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "购买价格为1",
      "elite": "购买价格为1"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 3
    },
    "avatar": "/avatars/4054_malist.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "180_amgoat",
    "charId": "char_180_amgoat",
    "name": "艾雅法拉",
    "rank": 4,
    "covenants": [
      "leithanien",
      "arts"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>【莱塔尼亚】【奥术】每叠加2层，本干员技力自然回复速度+0.02/秒，攻击力+1%",
      "elite": "<战斗中>【莱塔尼亚】【奥术】每叠加1层，本干员技力自然回复速度+0.02/秒，攻击力+1%"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/180_amgoat.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "291_aglina",
    "charId": "char_291_aglina",
    "name": "安洁莉娜",
    "rank": 4,
    "covenants": [
      "siracusa",
      "miracle"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>本回合每进行过1次刷新，使已激活的【叙拉古】层数+2（每回合至多叠加8层），【奇迹】层数+1（每回合至多叠加4层）",
      "elite": "<休整期结束时>本回合每进行过1次刷新，使已激活的【叙拉古】层数+4（每回合至多叠加16层），【奇迹】层数+2（每回合至多叠加8层）"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/291_aglina.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4072_ironmn",
    "charId": "char_4072_ironmn",
    "name": "白铁",
    "rank": 4,
    "covenants": [
      "victoria",
      "support"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<进入休整期时>使自身携带的装备变为精锐版本",
      "elite": "<进入休整期时>使自身携带的装备变为精锐版本"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/4072_ironmn.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4065_judge",
    "charId": "char_4065_judge",
    "name": "斥罪",
    "rank": 4,
    "covenants": [
      "siracusa",
      "unyielding"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>【叙拉古】【不屈】每叠加3层，本干员攻击力+1%",
      "elite": "<战斗中>【叙拉古】【不屈】每叠加3层，本干员攻击力+2%"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/4065_judge.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4082_qiubai",
    "charId": "char_4082_qiubai",
    "name": "仇白",
    "rank": 4,
    "covenants": [
      "yan",
      "agile"
    ],
    "traitKind": "stack_once",
    "traitText": {
      "normal": "<获得时>【炎】【灵巧】层数+6",
      "elite": "<获得时>【炎】【灵巧】层数+12"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/4082_qiubai.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "yan",
              "agile"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 6,
            "elite": 6
          }
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "yan",
              "agile"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 12,
            "elite": 12
          }
        }
      ]
    }
  },
  {
    "id": "1031_slent2",
    "charId": "char_1031_slent2",
    "name": "淬羽赫默",
    "rank": 4,
    "covenants": [
      "support"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使整备区每名干员已激活的盟约层数+1",
      "elite": "<休整期结束时>使整备区每名干员已激活的盟约层数+2"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/1031_slent2.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "1034_jesca2",
    "charId": "char_1034_jesca2",
    "name": "涤火杰西卡",
    "rank": 4,
    "covenants": [
      "victoria",
      "hold"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>场上每有一名携带装备的干员，使已激活的【维多利亚】【坚守】层数+2",
      "elite": "<休整期结束时>场上每有一名携带装备的干员，使已激活的【维多利亚】【坚守】层数+4"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/1034_jesca2.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "scale": "max_equipped",
          "note": "按最多 8 名携带装备的干员估算"
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "scale": "max_equipped",
          "note": "按最多 8 名携带装备的干员估算"
        }
      ]
    }
  },
  {
    "id": "1023_ghost2",
    "charId": "char_1023_ghost2",
    "name": "归溟幽灵鲨",
    "rank": 4,
    "covenants": [
      "aegir"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>自身被击倒或与替身发生替换时使周围八格的【阿戈尔】干员回复5点技力",
      "elite": "<战斗中>自身被击倒或与替身发生替换时使周围八格的【阿戈尔】干员回复10点技力"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/1023_ghost2.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "mulberry",
    "charId": "char_341_sntlla",
    "name": "寒檀",
    "rank": 4,
    "covenants": [
      "foresight"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时><休整期开始时>使已激活的【远见】层数+3",
      "elite": "<休整期结束时><休整期开始时>使已激活的【远见】层数+6"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/mulberry.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 3,
            "elite": 3
          }
        },
        {
          "trigger": "rest_enter",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 3,
            "elite": 3
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 6,
            "elite": 6
          }
        },
        {
          "trigger": "rest_enter",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 6,
            "elite": 6
          }
        }
      ]
    }
  },
  {
    "id": "4088_hodrer",
    "charId": "char_4088_hodrer",
    "name": "赫德雷",
    "rank": 4,
    "covenants": [
      "assault"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>部署时使已激活的【突袭】层数+4（每回合至多叠加16层）",
      "elite": "<战斗中>部署时使已激活的【突袭】层数+8（每回合至多叠加32层）"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/4088_hodrer.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 16,
            "elite": 16
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 8,
            "elite": 8
          },
          "cap": {
            "normal": 32,
            "elite": 32
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ]
    }
  },
  {
    "id": "188_helage",
    "charId": "char_188_helage",
    "name": "赫拉格",
    "rank": 4,
    "covenants": [
      "ursus",
      "assault"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>部署时使已激活的【乌萨斯】【突袭】层数+4（每场战斗至多叠加12层）",
      "elite": "<战斗中>部署时使已激活的【乌萨斯】【突袭】层数+8（每场战斗至多叠加24层）"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/188_helage.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 12,
            "elite": 12
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 8,
            "elite": 8
          },
          "cap": {
            "normal": 24,
            "elite": 24
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ]
    }
  },
  {
    "id": "4046_ebnhlz",
    "charId": "char_4046_ebnhlz",
    "name": "黑键",
    "rank": 4,
    "covenants": [
      "leithanien"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>攻击范围内每有一名敌人被击倒使已激活的【莱塔尼亚】层数+1（每回合至多叠加14层）",
      "elite": "<战斗中>攻击范围内每有一名敌人被击倒使已激活的【莱塔尼亚】层数+2（每回合至多叠加28层）"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/4046_ebnhlz.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 14,
            "elite": 14
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 28,
            "elite": 28
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "171_bldsk",
    "charId": "char_171_bldsk",
    "name": "华法琳",
    "rank": 4,
    "covenants": [
      "agile",
      "aggregate"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗开始时>使身前一格干员获得特质“<开启技能时>使自身已激活的盟约层数+1（每回合至多叠加7层）”",
      "elite": "<战斗开始时>使身前一格干员获得特质“<开启技能时>使自身已激活的盟约层数+2（每回合至多叠加14层）”"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/171_bldsk.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 7,
            "elite": 7
          },
          "useCap": true,
          "action": "grant_front_skill_stack",
          "grantKey": "warfarin",
          "note": "赋予身前干员的开启技能叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 14,
            "elite": 14
          },
          "useCap": true,
          "action": "grant_front_skill_stack",
          "grantKey": "warfarin",
          "note": "赋予身前干员的开启技能叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "4027_heyak",
    "charId": "char_4027_heyak",
    "name": "霍尔海雅",
    "rank": 4,
    "covenants": [
      "arts",
      "precision"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>每次开启技能时使自身已激活的盟约层数+4（每场战斗至多叠加8层）",
      "elite": "<战斗中>每次开启技能时使自身已激活的盟约层数+8（每场战斗至多叠加16层）"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/4027_heyak.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 8,
            "elite": 8
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 8,
            "elite": 8
          },
          "cap": {
            "normal": 16,
            "elite": 16
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "206_gnosis",
    "charId": "char_206_gnosis",
    "name": "灵知",
    "rank": 4,
    "covenants": [
      "kjerag"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<获得时>获得一次特殊刷新，下次刷新至少出现一名谢拉格干员",
      "elite": "<获得时>获得一次特殊刷新，下次刷新至少出现两名谢拉格干员"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/206_gnosis.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4042_lumen",
    "charId": "char_4042_lumen",
    "name": "流明",
    "rank": 4,
    "covenants": [
      "iberia",
      "aggregate"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗结束时>每有一名存活的我方干员，使已激活的【伊比利亚】【聚合】层数+1",
      "elite": "<战斗结束时>每有一名存活的我方干员，使已激活的【伊比利亚】【聚合】层数+2"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/4042_lumen.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4064_mlynar",
    "charId": "char_4064_mlynar",
    "name": "玛恩纳",
    "rank": 4,
    "covenants": [
      "kazimierz"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>【卡西米尔】每叠加5层，本干员部署后100秒内基础攻击力+10、基础生命上限+50",
      "elite": "<战斗中>【卡西米尔】每叠加5层，本干员部署后100秒内基础攻击力+20、基础生命上限+100"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/4064_mlynar.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "416_zumama",
    "charId": "char_416_zumama",
    "name": "森蚺",
    "rank": 4,
    "covenants": [
      "sargon",
      "unyielding"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>部署时使已激活的【萨尔贡】【不屈】盟约层数+6（每回合至多叠加12层）",
      "elite": "<战斗中>部署时使已激活的【萨尔贡】【不屈】盟约层数+12（每回合至多叠加24层）"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/416_zumama.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 6,
            "elite": 6
          },
          "cap": {
            "normal": 12,
            "elite": 12
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 12,
            "elite": 12
          },
          "cap": {
            "normal": 24,
            "elite": 24
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ]
    }
  },
  {
    "id": "264_f12yin",
    "charId": "char_264_f12yin",
    "name": "山",
    "rank": 4,
    "covenants": [
      "investor"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）",
      "elite": "<战斗中>造成的伤害变为弱点伤害（根据敌人的防御力与法术抗性变换伤害类型）"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/264_f12yin.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "437_mizuki",
    "charId": "char_437_mizuki",
    "name": "水月",
    "rank": 4,
    "covenants": [
      "aegir",
      "agile"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>【阿戈尔】盟约每叠加20层，自身及周围四格干员每次造成伤害时使目标移动速度-1%，持续3秒",
      "elite": "<战斗中>【阿戈尔】盟约每叠加10层，自身及周围四格干员每次造成伤害时使目标移动速度-1%，持续3秒"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/437_mizuki.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4226_veen",
    "charId": "char_4226_veen",
    "name": "维伊",
    "rank": 4,
    "covenants": [
      "ursus"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>【乌萨斯】每叠加2层，本干员攻击速度+1",
      "elite": "<战斗中>【乌萨斯】每叠加1层，本干员攻击速度+1"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/4226_veen.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "400_weedy",
    "charId": "char_400_weedy",
    "name": "温蒂",
    "rank": 4,
    "covenants": [
      "iberia",
      "hold"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "售出价格为3",
      "elite": "售出价格为6"
    },
    "sellPrice": {
      "normal": 3,
      "elite": 6
    },
    "avatar": "/avatars/400_weedy.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "179_cgbird",
    "charId": "char_179_cgbird",
    "name": "夜莺",
    "rank": 4,
    "covenants": [
      "aggregate",
      "assist"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗结束时>每有一名存活的我方干员，使自身已激活的盟约层数+1",
      "elite": "<战斗结束时>每有一名存活的我方干员，使自身已激活的盟约层数+2"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/179_cgbird.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "472_pasngr",
    "charId": "char_472_pasngr",
    "name": "异客",
    "rank": 4,
    "covenants": [
      "sargon",
      "arts"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<进入休整期时>获得1件“盟约之币”或“萨尔贡浓茶”，有小概率发现“拟态物质”",
      "elite": "<进入休整期时>获得2件“盟约之币”或“萨尔贡浓茶”，有小概率发现“拟态物质”"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/472_pasngr.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "2026_yu",
    "charId": "char_2026_yu",
    "name": "余",
    "rank": 4,
    "covenants": [
      "yan"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>周围八格每有一名敌人触发元素损伤爆发使自身已激活的盟约层数+1（每回合至多叠加8层）",
      "elite": "<战斗中>周围八格每有一名敌人触发元素损伤爆发使自身已激活的盟约层数+2（每回合至多叠加16层）"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/2026_yu.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 8,
            "elite": 8
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 16,
            "elite": 16
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "430_fartth",
    "charId": "char_430_fartth",
    "name": "远牙",
    "rank": 4,
    "covenants": [
      "kazimierz",
      "precision"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>攻击范围内每有一名敌人被击倒使攻击范围内及整备区中的干员再部署时间-3秒",
      "elite": "<战斗中>攻击范围内每有一名敌人被击倒使攻击范围内及整备区中的干员再部署时间-6秒"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/430_fartth.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "w",
    "charId": "char_113_cqbw",
    "name": "W",
    "rank": 4,
    "covenants": [
      "swift"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使已激活的【迅捷】层数+12",
      "elite": "<休整期结束时>使已激活的【迅捷】层数+24"
    },
    "sellPrice": {
      "normal": 4,
      "elite": 4
    },
    "avatar": "/avatars/w.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 12,
            "elite": 12
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 24,
            "elite": 24
          }
        }
      ]
    }
  },
  {
    "id": "618_acrbot",
    "charId": "char_618_acrbot",
    "name": "“暴躁铁皮”",
    "rank": 5,
    "covenants": [
      "assist"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>攻击力和生命上限+60%",
      "elite": "<战斗中>攻击力和生命上限+120%"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/618_acrbot.png",
    "hidden": true,
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "002_amiya",
    "charId": "char_002_amiya",
    "name": "阿米娅",
    "rank": 5,
    "covenants": [
      "miracle"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>身前一格干员提升盟约层数时，每次提升的层数额外+1（不受叠层上限影响）",
      "elite": "<战斗中>身前一格干员提升盟约层数时，每次提升的层数额外+2（不受叠层上限影响）"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/002_amiya.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "action": "amplify_front_combat_stack",
          "note": "身前干员每次战斗叠层额外增加，不受上限影响"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "action": "amplify_front_combat_stack",
          "note": "身前干员每次战斗叠层额外增加，不受上限影响"
        }
      ]
    }
  },
  {
    "id": "4009_irene",
    "charId": "char_4009_irene",
    "name": "艾丽妮",
    "rank": 5,
    "covenants": [
      "iberia",
      "solo"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>【伊比利亚】每叠加2层，本干员攻击力+1%",
      "elite": "<战斗中>【伊比利亚】每叠加1层，本干员攻击力+1%"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/4009_irene.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4037_demetr",
    "charId": "char_4037_demetr",
    "name": "贝洛内",
    "rank": 5,
    "covenants": [
      "siracusa",
      "assault"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>【叙拉古】【突袭】每叠加2层，本干员攻击力+1%",
      "elite": "<战斗中>【叙拉古】【突袭】每叠加2层，本干员攻击力+2%"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/4037_demetr.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "1016_agoat2",
    "charId": "char_1016_agoat2",
    "name": "纯烬艾雅法拉",
    "rank": 5,
    "covenants": [
      "aggregate",
      "leithanien",
      "foresight"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>攻击范围内每有一名敌人被击倒使已激活的【莱塔尼亚】【聚合】层数+2（每场战斗至多叠加20层）",
      "elite": "<战斗中>攻击范围内每有一名敌人被击倒使已激活的【莱塔尼亚】【聚合】层数+4（每场战斗至多叠加40层）"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/1016_agoat2.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "leithanien",
              "aggregate"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 20,
            "elite": 20
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "leithanien",
              "aggregate"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 40,
            "elite": 40
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "4244_tocka",
    "charId": "char_4244_tocka",
    "name": "冻河",
    "rank": 5,
    "covenants": [
      "ursus",
      "swift"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>攻击范围内每有一名敌人被击倒使已激活的【乌萨斯】层数+1（每场战斗至多叠加16层），【迅捷】层数+1（每场战斗至多叠加8层）",
      "elite": "<战斗中>攻击范围内每有一名敌人被击倒使已激活的【乌萨斯】层数+2（每场战斗至多叠加32层），【迅捷】层数+2（每场战斗至多叠加16层）"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/4244_tocka.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "ursus"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 16,
            "elite": 16
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        },
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "swift"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 8,
            "elite": 8
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "ursus"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 32,
            "elite": 32
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        },
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "swift"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 16,
            "elite": 16
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "474_glady",
    "charId": "char_474_glady",
    "name": "歌蕾蒂娅",
    "rank": 5,
    "covenants": [
      "aegir"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<进入休整期时>若同一行有3名干员，获得1个幽灵鲨、安哲拉、深巡或斯卡蒂",
      "elite": "<进入休整期时>获得1个幽灵鲨、安哲拉、深巡或斯卡蒂"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/474_glady.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4055_bgsnow",
    "charId": "char_4055_bgsnow",
    "name": "鸿雪",
    "rank": 5,
    "covenants": [
      "sargon",
      "precision"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>每次开启技能时使已激活的【萨尔贡】【精准】层数+4（每回合至多叠加16层）",
      "elite": "<战斗中>每次开启技能时使已激活的【萨尔贡】【精准】层数+8（每回合至多叠加32层）"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/4055_bgsnow.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 16,
            "elite": 16
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 8,
            "elite": 8
          },
          "cap": {
            "normal": 32,
            "elite": 32
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "thorns",
    "charId": "char_293_thorns",
    "name": "棘刺",
    "rank": 5,
    "covenants": [
      "iberia",
      "arts"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使已激活的【伊比利亚】【奥术】叠加等同于场上所有干员售出价格的层数（每回合至多叠加16层）",
      "elite": "<休整期结束时>使已激活的【伊比利亚】【奥术】叠加等同于场上所有干员售出价格2倍的层数（每回合至多叠加32层）"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/thorns.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "scale": "board_sell_sum",
          "cap": {
            "normal": 16,
            "elite": 16
          },
          "useCap": true,
          "note": "休整期结束叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "scale": "board_sell_sum",
          "cap": {
            "normal": 32,
            "elite": 32
          },
          "useCap": true,
          "note": "休整期结束叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "4228_closur",
    "charId": "char_4228_closur",
    "name": "可露希尔",
    "rank": 5,
    "covenants": [
      "investor"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>本回合每获得过一名干员，使已激活的【投资人】层数+2（每回合至多叠加16层）",
      "elite": "<休整期结束时>本回合每获得过一名干员，使已激活的【投资人】层数+4（每回合至多叠加32层）"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/4228_closur.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 16,
            "elite": 16
          },
          "useCap": true,
          "note": "休整期结束叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 32,
            "elite": 32
          },
          "useCap": true,
          "note": "休整期结束叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "322_lmlee",
    "charId": "char_322_lmlee",
    "name": "老鲤",
    "rank": 5,
    "covenants": [
      "investor",
      "yan"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<休整期结束时>使下个休整期额外获得1资金（此特质在整备区也生效）",
      "elite": "<休整期结束时>使下个休整期额外获得2资金（此特质在整备区也生效）"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/322_lmlee.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "1045_svash2",
    "charId": "char_1045_svash2",
    "name": "凛御银灰",
    "rank": 5,
    "covenants": [
      "kjerag",
      "agile",
      "investor"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>自身及身前一格【谢拉格】【灵巧】干员每场战斗的叠层上限+75%",
      "elite": "<战斗中>自身及身前一格【谢拉格】【灵巧】干员每场战斗的叠层上限+150%"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/1045_svash2.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 0,
            "elite": 0
          },
          "capFactor": 0.75,
          "capCovenants": [
            "kjerag",
            "agile"
          ],
          "action": "raise_self_and_front_cap_factor",
          "note": "提高自身及身前谢拉格或灵巧干员的战斗叠层上限"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 0,
            "elite": 0
          },
          "capFactor": 1.5,
          "capCovenants": [
            "kjerag",
            "agile"
          ],
          "action": "raise_self_and_front_cap_factor",
          "note": "提高自身及身前谢拉格或灵巧干员的战斗叠层上限"
        }
      ]
    }
  },
  {
    "id": "358_lisa",
    "charId": "char_358_lisa",
    "name": "铃兰",
    "rank": 5,
    "covenants": [
      "siracusa",
      "aggregate"
    ],
    "traitKind": "special",
    "traitText": {
      "normal": "<进入休整期时>触发身前一格的其他干员的“获得时”类效果",
      "elite": "<进入休整期时>触发身前两格的其他干员的“获得时”类效果"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/358_lisa.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_enter",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 0,
            "elite": 0
          },
          "action": "trigger_front_acquire",
          "range": 1
        }
      ],
      "elite": [
        {
          "trigger": "rest_enter",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 0,
            "elite": 0
          },
          "action": "trigger_front_acquire",
          "range": 2
        }
      ]
    }
  },
  {
    "id": "rosmontis",
    "charId": "char_391_rosmon",
    "name": "迷迭香",
    "rank": 5,
    "covenants": [
      "precision",
      "support"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使已激活的【精准】【助力】层数+10",
      "elite": "<休整期结束时>使已激活的【精准】【助力】层数+20"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/rosmontis.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 10,
            "elite": 10
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 20,
            "elite": 20
          }
        }
      ]
    }
  },
  {
    "id": "1051_headb2",
    "charId": "char_1051_headb2",
    "name": "怒潮凛冬",
    "rank": 5,
    "covenants": [
      "ursus",
      "miracle"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>【乌萨斯】【奇迹】每叠加10层，本干员技力自然回复速度+0.1/秒，攻击力+1%",
      "elite": "<战斗中>【乌萨斯】【奇迹】每叠加10层，本干员技力自然回复速度+0.2/秒，攻击力+2%"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/1051_headb2.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4058_pepe",
    "charId": "char_4058_pepe",
    "name": "佩佩",
    "rank": 5,
    "covenants": [
      "sargon",
      "agile"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>周围八格每有一名敌人或干员进入沉睡或眩晕时使自身及身后一格干员已激活的盟约层数+1（每回合至多叠加9层）",
      "elite": "<战斗中>周围八格每有一名敌人或干员进入沉睡或眩晕时使自身及身后一格干员已激活的盟约层数+2（每回合至多叠加18层）"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/4058_pepe.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 9,
            "elite": 9
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        },
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 9,
            "elite": 9
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 18,
            "elite": 18
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        },
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 18,
            "elite": 18
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "202_demkni",
    "charId": "char_202_demkni",
    "name": "塞雷娅",
    "rank": 5,
    "covenants": [
      "hold",
      "assist"
    ],
    "traitKind": "special",
    "traitText": {
      "normal": "身前一格干员若为“休整期结束时”特质，本干员的特质与其相同",
      "elite": "身前一格干员若为“休整期结束时”特质，本干员的特质与其相同"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/202_demkni.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "1046_sbell2",
    "charId": "char_1046_sbell2",
    "name": "圣聆初雪",
    "rank": 5,
    "covenants": [
      "kjerag",
      "arts"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>攻击范围内每有一名敌人陷入冻结自身回复1点技力，并使已激活的【谢拉格】层数+1（每回合至多叠加24层）",
      "elite": "<战斗中>攻击范围内每有一名敌人冻结自身回复2点技力，并使已激活的【谢拉格】层数+2（每回合至多叠加48层）"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/1046_sbell2.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "kjerag"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 24,
            "elite": 24
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "kjerag"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 48,
            "elite": 48
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "2025_shu",
    "charId": "char_2025_shu",
    "name": "黍",
    "rank": 5,
    "covenants": [
      "yan",
      "foresight"
    ],
    "traitKind": "stack_once",
    "traitText": {
      "normal": "<获得时>【炎】层数+8，【远见】层数+4",
      "elite": "<获得时>【炎】层数+16，【远见】层数+8"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/2025_shu.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "yan"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 8,
            "elite": 8
          }
        },
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "foresight"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 4,
            "elite": 4
          }
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "yan"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 16,
            "elite": 16
          }
        },
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "foresight"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 8,
            "elite": 8
          }
        }
      ]
    }
  },
  {
    "id": "1047_halo2",
    "charId": "char_1047_halo2",
    "name": "溯光星源",
    "rank": 5,
    "covenants": [
      "arts",
      "swift"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>本回合每消耗3资金，使已激活的【奥术】层数+2（每回合至多叠加18层）",
      "elite": "<休整期结束时>本回合每消耗3资金，使已激活的【奥术】层数+4（每回合至多叠加36层）"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/1047_halo2.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4098_vvana",
    "charId": "char_4098_vvana",
    "name": "薇薇安娜",
    "rank": 5,
    "covenants": [
      "leithanien",
      "kazimierz",
      "arts"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>场上其他与自身拥有相同盟约的干员在本回合战斗期的叠层上限+7",
      "elite": "<战斗中>场上其他与自身拥有相同盟约的干员在本回合战斗期的叠层上限+14"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/4098_vvana.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 7,
            "elite": 7
          },
          "action": "raise_shared_covenant_cap",
          "note": "提高同盟约其他干员的战斗叠层上限"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 14,
            "elite": 14
          },
          "action": "raise_shared_covenant_cap",
          "note": "提高同盟约其他干员的战斗叠层上限"
        }
      ]
    }
  },
  {
    "id": "vina",
    "charId": "char_1019_siege2",
    "name": "维娜·维多利亚",
    "rank": 5,
    "covenants": [
      "victoria",
      "miracle"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>场上每有一名不同阶的【维多利亚】干员，使已激活的【维多利亚】【奇迹】层数+2",
      "elite": "<休整期结束时>场上每有一名不同阶的【维多利亚】干员，使已激活的【维多利亚】【奇迹】层数+4"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/vina.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "scale": "unique_rank_victoria"
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "scale": "unique_rank_victoria"
        }
      ]
    }
  },
  {
    "id": "4145_ulpia",
    "charId": "char_4145_ulpia",
    "name": "乌尔比安",
    "rank": 5,
    "covenants": [
      "aegir"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>部署时【阿戈尔】盟约每叠加20层，使自身及周围四格的干员攻击力+1%，持续30秒",
      "elite": "<战斗中>部署时【阿戈尔】盟约每叠加10层，使自身及周围四格的干员攻击力+1%，持续30秒"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/4145_ulpia.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "flametail",
    "charId": "char_420_flamtl",
    "name": "焰尾",
    "rank": 5,
    "covenants": [
      "kazimierz",
      "swift"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>整备区每有一名干员，使已激活的【卡西米尔】层数+2，【迅捷】层数+1",
      "elite": "<休整期结束时>整备区每有一名干员，使已激活的【卡西米尔】层数+4，【迅捷】层数+2"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/flametail.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "covenants",
            "ids": [
              "kazimierz"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "scale": "bench_count"
        },
        {
          "trigger": "rest_end",
          "target": {
            "type": "covenants",
            "ids": [
              "swift"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "scale": "bench_count"
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "covenants",
            "ids": [
              "kazimierz"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "scale": "bench_count"
        },
        {
          "trigger": "rest_end",
          "target": {
            "type": "covenants",
            "ids": [
              "swift"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "scale": "bench_count"
        }
      ]
    }
  },
  {
    "id": "Ebenholz",
    "charId": "char_4010_etlchi",
    "name": "隐德来希",
    "rank": 5,
    "covenants": [
      "agile",
      "unyielding"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使自身已激活的盟约层数+12",
      "elite": "<休整期结束时>使自身已激活的盟约层数+24"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/Ebenholz.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 12,
            "elite": 12
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 24,
            "elite": 24
          }
        }
      ]
    }
  },
  {
    "id": "4179_monstr",
    "charId": "char_4179_monstr",
    "name": "Mon3tr",
    "rank": 5,
    "covenants": [
      "assist"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>周围八格干员每场战斗的叠层上限+30%",
      "elite": "<战斗中>周围八格干员每场战斗的叠层上限+60%"
    },
    "sellPrice": {
      "normal": 5,
      "elite": 5
    },
    "avatar": "/avatars/4179_monstr.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 0,
            "elite": 0
          },
          "capFactor": 0.3,
          "action": "raise_surround_cap_factor",
          "note": "提高周围八格干员的战斗叠层上限"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 0,
            "elite": 0
          },
          "capFactor": 0.6,
          "action": "raise_surround_cap_factor",
          "note": "提高周围八格干员的战斗叠层上限"
        }
      ]
    }
  },
  {
    "id": "1038_whitw2",
    "charId": "char_1038_whitw2",
    "name": "荒芜拉普兰德",
    "rank": 6,
    "covenants": [
      "siracusa",
      "arts"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>每击倒一名敌人使已激活的【叙拉古】层数+2（每场战斗至多叠加20层） （晋升为精锐状态时，使所有【叙拉古】干员获得此效果）",
      "elite": "<战斗中>所有【叙拉古】干员每击倒一名敌人使已激活的【叙拉古】层数+4（每场战斗至多叠加40层）"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/1038_whitw2.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "siracusa"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 20,
            "elite": 20
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": []
    }
  },
  {
    "id": "4230_mcnist",
    "charId": "char_4230_mcnist",
    "name": "机械师",
    "rank": 6,
    "covenants": [
      "assist",
      "hold"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<进入休整期时>若同一行至少有三名干员，获得一名当前人数最多盟约的干员",
      "elite": "<进入休整期时>获得一名当前人数最多盟约的干员"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/4230_mcnist.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4116_blkkgt",
    "charId": "char_4116_blkkgt",
    "name": "锏",
    "rank": 6,
    "covenants": [
      "kazimierz",
      "kjerag",
      "leithanien"
    ],
    "traitKind": "stack_once",
    "traitText": {
      "normal": "<获得时>自身所属盟约层数+8（无需激活盟约）<战斗中>部署时使自身已激活的盟约层数+8（每场战斗至多叠加24层）",
      "elite": "<获得时>自身所属盟约层数+16（无需激活盟约）<战斗中>部署时使自身已激活的盟约层数+16（每场战斗至多叠加48层）"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/4116_blkkgt.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "own",
            "requireActive": false
          },
          "amount": {
            "normal": 8,
            "elite": 8
          }
        },
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 8,
            "elite": 8
          },
          "cap": {
            "normal": 24,
            "elite": 24
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "own",
            "requireActive": false
          },
          "amount": {
            "normal": 16,
            "elite": 16
          }
        },
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 16,
            "elite": 16
          },
          "cap": {
            "normal": 48,
            "elite": 48
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ]
    }
  },
  {
    "id": "1042_phatm2",
    "charId": "char_1042_phatm2",
    "name": "酒神",
    "rank": 6,
    "covenants": [
      "victoria"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<进入休整期时>获得一件随机装备（不高于当前调度中心等级）",
      "elite": "<进入休整期时>获得两件随机装备（不高于当前调度中心等级）"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/1042_phatm2.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4231_clemnt",
    "charId": "char_4231_clemnt",
    "name": "克莱门莎",
    "rank": 6,
    "covenants": [
      "aegir"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗开始时>【阿戈尔】盟约每叠加20层，使场上所有敌人侵蚀损伤冷却恢复速度+1%",
      "elite": "<战斗开始时>【阿戈尔】盟约每叠加10层，使场上所有敌人侵蚀损伤冷却恢复速度+1%"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/4231_clemnt.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4193_lemuen",
    "charId": "char_4193_lemuen",
    "name": "蕾缪安",
    "rank": 6,
    "covenants": [
      "precision",
      "swift"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>【精准】【迅捷】每叠加5层，本干员攻击力+1%",
      "elite": "<战斗中>【精准】【迅捷】每叠加5层，本干员攻击力+2%"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/4193_lemuen.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4133_logos",
    "charId": "char_4133_logos",
    "name": "逻各斯",
    "rank": 6,
    "covenants": [
      "arts",
      "foresight"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<获得时>【奥术】层数+10，【远见】层数+5 <战斗中>【奥术】【远见】每叠加3层，本干员攻击速度+1",
      "elite": "<获得时>【奥术】层数+20，【远见】层数+10 <战斗中>【奥术】【远见】每叠加3层，本干员攻击速度+2"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/4133_logos.png",
    "effects": {
      "normal": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "foresight"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 5,
            "elite": 5
          }
        },
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "arts"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 10,
            "elite": 10
          }
        }
      ],
      "elite": [
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "foresight"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 10,
            "elite": 10
          }
        },
        {
          "trigger": "acquire",
          "target": {
            "type": "covenants",
            "ids": [
              "arts"
            ],
            "requireActive": false
          },
          "amount": {
            "normal": 20,
            "elite": 20
          }
        }
      ]
    }
  },
  {
    "id": "civilight",
    "charId": "char_4134_cetsyr",
    "name": "魔王",
    "rank": 6,
    "covenants": [
      "harmony"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使已激活的核心盟约层数+10",
      "elite": "<休整期结束时>使已激活的核心盟约层数+20"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/civilight.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "active_core"
          },
          "amount": {
            "normal": 10,
            "elite": 10
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "active_core"
          },
          "amount": {
            "normal": 20,
            "elite": 20
          }
        }
      ]
    }
  },
  {
    "id": "249_mlyss",
    "charId": "char_249_mlyss",
    "name": "缪尔赛思",
    "rank": 6,
    "covenants": [
      "assist"
    ],
    "traitKind": "prep",
    "traitText": {
      "normal": "<获得时>获得一个“变形同构体”",
      "elite": "<获得时>获得两个“变形同构体”"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/249_mlyss.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "4146_nymph",
    "charId": "char_4146_nymph",
    "name": "妮芙",
    "rank": 6,
    "covenants": [
      "swift",
      "foresight"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>攻击范围内每有一名敌人陷入恐惧使已激活的【迅捷】层数+4（每回合至多叠加20层）",
      "elite": "<战斗中>攻击范围内每有一名敌人陷入恐惧使已激活的【迅捷】层数+8（每回合至多叠加40层）"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/4146_nymph.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "swift"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 20,
            "elite": 20
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "swift"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 8,
            "elite": 8
          },
          "cap": {
            "normal": 40,
            "elite": 40
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "pallas",
    "charId": "char_485_pallas",
    "name": "帕拉斯",
    "rank": 6,
    "covenants": [
      "agile",
      "support"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使自身以及身前一格干员已激活的盟约层数+9",
      "elite": "<休整期结束时>使自身以及身前一格干员已激活的盟约层数+18"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/pallas.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_and_front_active"
          },
          "amount": {
            "normal": 9,
            "elite": 9
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_and_front_active"
          },
          "amount": {
            "normal": 18,
            "elite": 18
          }
        }
      ]
    }
  },
  {
    "id": "350_surtr",
    "charId": "char_350_surtr",
    "name": "史尔特尔",
    "rank": 6,
    "covenants": [
      "assault",
      "unyielding"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>部署时使已激活的【突袭】【不屈】层数+4（每回合至多叠加16层）",
      "elite": "<战斗中>部署时使已激活的【突袭】【不屈】层数+8（每回合至多叠加32层）"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/350_surtr.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 16,
            "elite": 16
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 8,
            "elite": 8
          },
          "cap": {
            "normal": 32,
            "elite": 32
          },
          "note": "战斗期部署叠层按单次部署估算"
        }
      ]
    }
  },
  {
    "id": "4247_oxi",
    "charId": "char_4247_oxi",
    "name": "塔露拉",
    "rank": 6,
    "covenants": [
      "ursus",
      "arts",
      "assist"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>【乌萨斯】盟约获得强化：击倒单位时叠加的临时层数提升至4层；在场6名不同【乌萨斯】干员时，提升至6层",
      "elite": "<战斗中>【乌萨斯】盟约获得强化：击倒单位时叠加的临时层数提升至6层；在场6名不同【乌萨斯】干员时，提升至8层"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/4247_oxi.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "2015_dusk",
    "charId": "char_2015_dusk",
    "name": "夕",
    "rank": 6,
    "covenants": [
      "yan",
      "arts"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>本回合每获得过一名干员，使已激活的【炎】【奥术】层数+2（每回合至多叠加24层）",
      "elite": "<休整期结束时>本回合每获得过一名干员，使已激活的【炎】【奥术】层数+4（每回合至多叠加48层）"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/2015_dusk.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 24,
            "elite": 24
          },
          "useCap": true,
          "note": "休整期结束叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 48,
            "elite": 48
          },
          "useCap": true,
          "note": "休整期结束叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "4202_haruka",
    "charId": "char_4202_haruka",
    "name": "遥",
    "rank": 6,
    "covenants": [
      "aggregate",
      "miracle"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>攻击范围内每有一名敌人被击倒使已激活的【聚合】【奇迹】层数+1（每回合至多叠加12层）",
      "elite": "<战斗中>攻击范围内每有一名敌人被击倒使已激活的【聚合】【奇迹】层数+2（每回合至多叠加24层）"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/4202_haruka.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 12,
            "elite": 12
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 24,
            "elite": 24
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "1014_nearl2",
    "charId": "char_1014_nearl2",
    "name": "耀骑士临光",
    "rank": 6,
    "covenants": [
      "kazimierz",
      "assault"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>被击倒时召唤整备区最右侧的【卡西米尔】【突袭】干员上场，并使自身及被召唤干员已激活的盟约层数+6（每名干员每回合至多叠加12层）",
      "elite": "<战斗中>被击倒时召唤整备区最右侧的【卡西米尔】【突袭】干员上场，并使自身及被召唤干员已激活的盟约层数+12（每名干员每回合至多叠加24层）"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/1014_nearl2.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 6,
            "elite": 6
          },
          "cap": {
            "normal": 12,
            "elite": 12
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 12,
            "elite": 12
          },
          "cap": {
            "normal": 24,
            "elite": 24
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "thorns2",
    "charId": "char_1039_thorn2",
    "name": "引星棘刺",
    "rank": 6,
    "covenants": [
      "iberia",
      "swift"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<休整期结束时>使已激活的【伊比利亚】【迅捷】层数+16",
      "elite": "<休整期结束时>使已激活的【伊比利亚】【迅捷】层数+32"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/thorns2.png",
    "effects": {
      "normal": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 16,
            "elite": 16
          }
        }
      ],
      "elite": [
        {
          "trigger": "rest_end",
          "target": {
            "type": "own_active"
          },
          "amount": {
            "normal": 32,
            "elite": 32
          }
        }
      ]
    }
  },
  {
    "id": "4204_mantra",
    "charId": "char_4204_mantra",
    "name": "真言",
    "rank": 6,
    "covenants": [
      "sargon"
    ],
    "traitKind": "combat",
    "traitText": {
      "normal": "<战斗中>【萨尔贡】每叠加5层，本干员攻击力+1%",
      "elite": "<战斗中>【萨尔贡】每叠加5层，本干员攻击力+2%"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/4204_mantra.png",
    "effects": {
      "normal": [],
      "elite": []
    }
  },
  {
    "id": "1040_blaze2",
    "charId": "char_1040_blaze2",
    "name": "烛煌",
    "rank": 6,
    "covenants": [
      "yan",
      "victoria",
      "swift"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>攻击范围内每有一名敌人触发元素损伤爆发使已激活的【炎】【维多利亚】层数+1（每回合至多叠加12层）",
      "elite": "<战斗中>攻击范围内每有一名敌人触发元素损伤爆发使已激活的【炎】【维多利亚】层数+2（每回合至多叠加24层）"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/1040_blaze2.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "yan",
              "victoria"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 1,
            "elite": 1
          },
          "cap": {
            "normal": 12,
            "elite": 12
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "yan",
              "victoria"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 24,
            "elite": 24
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  },
  {
    "id": "1012_skadi2",
    "charId": "char_1012_skadi2",
    "name": "浊心斯卡蒂",
    "rank": 6,
    "covenants": [
      "aegir",
      "aggregate"
    ],
    "traitKind": "stack_repeat",
    "traitText": {
      "normal": "<战斗中>攻击范围内每有一名我方干员部署使已激活的【阿戈尔】层数+2（每场战斗至多叠加20层）",
      "elite": "<战斗中>攻击范围内每有一名我方干员部署使已激活的【阿戈尔】层数+4（每场战斗至多叠加40层）"
    },
    "sellPrice": {
      "normal": 6,
      "elite": 6
    },
    "avatar": "/avatars/1012_skadi2.png",
    "effects": {
      "normal": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "aegir"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 2,
            "elite": 2
          },
          "cap": {
            "normal": 20,
            "elite": 20
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ],
      "elite": [
        {
          "trigger": "combat",
          "target": {
            "type": "covenants",
            "ids": [
              "aegir"
            ],
            "requireActive": true
          },
          "amount": {
            "normal": 4,
            "elite": 4
          },
          "cap": {
            "normal": 40,
            "elite": 40
          },
          "useCap": true,
          "note": "战斗期重复叠层按上限估算"
        }
      ]
    }
  }
]

export const OPERATOR_MAP = Object.fromEntries(
  OPERATORS.map((item) => [item.id, item]),
) as Record<string, OperatorDef>
