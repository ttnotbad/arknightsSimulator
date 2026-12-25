# 数据目录

- `covenants.ts`：汇总全部盟约定义。
- `covenants/*.ts`：每个盟约一个文件，只放该盟约的激活规则。
- `operators.ts`：全部干员。每名干员只录入一次，多盟约写在 `covenants` 数组里。当前完整名单由 `pnpm import:operators` 生成。
- `helpers.ts`：编写干员时用的 `op` / `both` / `restEndCovenants`。
- `maps.ts`：战场地图入口。内置简化 3×5，并汇总 `maps.generated.ts`。
- `maps.generated.ts`：终极模拟和规程等级 20 会出现的战场 `#02`–`#06`、`#09`–`#12`，由 `pnpm import:maps` 生成。同一战场的三个场地只换环境，部署格相同，因此每张战场只保留一张。只保留干员部署侧，可部署格、高台、特殊地形和占位装置都写在格子数据里。
- `strategies.ts`：当前接入的叠层策略。
- `guest-operators.ts`：伤害模拟用的自选干员。只有盟约，没有卫戍协议特质。
- `combat.generated.ts`：干员战斗面板、技能和模组，由 `pnpm import:combat` 生成。面板不含模组加成，模组按 1 级和 3 级分别记录。
- `guest-combat.generated.ts`：自选干员战斗面板，由 `pnpm import:guest-combat` 生成。
- `equipment.generated.ts`：卫戍协议战斗装备及进阶形态，由 `pnpm import:combat` 生成。装备时销毁的经济类装备不收录。
- `bosses.generated.ts`：第 14 回合领袖和第 15 回合隐秘核心，由 `pnpm import:combat` 生成。
- `public/avatars/`：干员头像，文件名与干员 `id` 对应。
- `public/icons/`：装备、首领、盟约和模组图标，由 `pnpm import:icons` 下载。

新增干员时，打开 `operators.ts` 补一条。双盟约、三盟约都只写这一条，不要按盟约重复录入。赛季更新后可重新运行 `pnpm import:operators`。

给普通 / 精锐分别填写 `traitText` 与 `effects`。`effects` 会被 `src/engine/stack.ts` 直接消费。

战斗期重复叠层若带 `useCap`，会按 `cap` 计入上限。华法琳、铃兰、阿米娅、薇薇安娜这类赋予特质、触发获得时、额外叠层或修正上限的效果，用 `action` 描述。
