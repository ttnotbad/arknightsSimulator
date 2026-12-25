import { useMemo, useState, type ReactNode } from 'react'
import { Checkbox, Flex, InputNumber, Select, Switch, Table, Typography } from 'antd'
import {
  BOSSES,
  BOSS_MAP,
  COMBAT_OPERATOR_MAP,
  COVENANT_MAP,
  DAMAGE_OPERATOR_MAP,
  EQUIPMENT_MAP,
  EQUIPMENTS,
  GUEST_OPERATOR_MAP,
  GUEST_OPERATORS,
  OPERATORS,
} from '@/data'
import { DAMAGE_COVENANT_IDS, simulateSkillDamage } from '@/engine'
import { equipSlotCount, resolveEquipment } from '@/engine/loadout'
import type { CovenantCombatInput, CovenantId, DamageType, EliteState, SimDifficulty } from '@/types/domain'

const DAMAGE_LABEL: Record<DamageType, string> = {
  phys: '物理',
  arts: '法术',
  true: '真实',
  heal: '治疗',
}

const MODULE_LABEL: Record<string, string> = {
  'lor-x': 'X',
  'lor-y': 'Y',
  'lor-d': 'D',
}

function moduleLabel(typeIcon: string, name: string) {
  const tag = MODULE_LABEL[typeIcon] ?? typeIcon.split('-').at(-1)?.toUpperCase() ?? ''
  return tag ? `${tag} · ${name}` : name
}

function GameIcon({
  src,
  alt,
  size = 24,
  round = false,
}: {
  src?: string
  alt: string
  size?: number
  round?: boolean
}) {
  if (!src) return null
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`game-icon${round ? ' game-icon-round' : ''}`}
    />
  )
}

function OptionLabel({ icon, text, round = false }: { icon?: string; text: ReactNode; round?: boolean }) {
  return (
    <Flex align="center" gap={8} className="min-w-0">
      <GameIcon src={icon} alt="" size={24} round={round} />
      <span className="truncate">{text}</span>
    </Flex>
  )
}

function defaultCovenants(operatorId: string): Partial<Record<CovenantId, CovenantCombatInput>> {
  const operator = DAMAGE_OPERATOR_MAP[operatorId]
  const next: Partial<Record<CovenantId, CovenantCombatInput>> = {}
  for (const id of DAMAGE_COVENANT_IDS) {
    next[id] = {
      activated: Boolean(operator?.covenants.includes(id)),
      upgraded: false,
      stacks: 0,
    }
  }
  return next
}

function defaultModuleId(operatorId: string, elite: EliteState) {
  if (elite !== 'elite') return null
  return COMBAT_OPERATOR_MAP[operatorId]?.defaultModuleId ?? null
}

function resizeEquipmentSlots(current: Array<string | null>, count: number) {
  const next = current.slice(0, count)
  while (next.length < count) next.push(null)
  return next
}

export function DamagePanel() {
  const [operatorId, setOperatorId] = useState('thorns')
  const [elite, setElite] = useState<EliteState>('elite')
  const combat = COMBAT_OPERATOR_MAP[operatorId]
  const skills = combat?.skills[elite] ?? []
  const [skillId, setSkillId] = useState(skills[combat?.defaultSkillIndex ?? 0]?.id ?? skills[0]?.id ?? '')
  const [moduleId, setModuleId] = useState<string | null>(defaultModuleId('thorns', 'elite'))
  const [equipmentIds, setEquipmentIds] = useState<Array<string | null>>([null, null])
  const [covenants, setCovenants] = useState(() => defaultCovenants('thorns'))
  const [enemyDef, setEnemyDef] = useState(0)
  const [enemyRes, setEnemyRes] = useState(0)
  const [durationOverride, setDurationOverride] = useState<number | null>(null)
  const [enemyCold, setEnemyCold] = useState(false)
  const [kazimierzDeploys, setKazimierzDeploys] = useState(0)
  const [harmony, setHarmony] = useState(false)
  const [bossId, setBossId] = useState<string | null>(null)
  const [difficulty, setDifficulty] = useState<SimDifficulty>('abyss')
  const [bossReduced, setBossReduced] = useState(false)
  const [bossBlocked, setBossBlocked] = useState(false)
  const [farHit, setFarHit] = useState(false)
  const [guestRank, setGuestRank] = useState<5 | 6>(6)

  const skill = skills.find((item) => item.id === skillId) ?? skills[0]
  const operator = DAMAGE_OPERATOR_MAP[operatorId]
  const guest = GUEST_OPERATOR_MAP[operatorId]
  const selectedMod = combat?.modules.find((item) => item.id === moduleId)
  const moduleLevel = guest ? (guestRank === 6 ? 3 : 1) : combat?.moduleLevel === 3 ? 3 : 1
  const moduleBonus = selectedMod?.levels[moduleLevel] ?? selectedMod?.levels[1]
  const slotCount = equipSlotCount(operatorId, elite)
  const resolvedEquips = resolveEquipment(equipmentIds)
  const boss = bossId ? BOSS_MAP[bossId] : undefined

  const report = skill
    ? simulateSkillDamage({
      operatorId,
      elite,
      skillId: skill.id,
      covenants,
      enemyDef,
      enemyRes,
      durationOverride: durationOverride ?? undefined,
      moduleId,
      equipmentIds,
      enemyCold,
      kazimierzDeploys,
      harmony,
      bossId,
      bossReduced,
      bossBlocked,
      farHit,
      guestRank: guest ? guestRank : undefined,
    })
    : null

  const equipmentOptions = useMemo(
    () => [
      {
        label: '普通装备',
        options: EQUIPMENTS.filter((item) => !item.golden).map((item) => ({
          value: item.id,
          label: item.name,
        })),
      },
      {
        label: '进阶装备',
        options: EQUIPMENTS.filter((item) => item.golden).map((item) => ({
          value: item.id,
          label: item.name,
        })),
      },
    ],
    [],
  )

  const changeOperator = (nextId: string) => {
    const nextCombat = COMBAT_OPERATOR_MAP[nextId]
    const nextSkills = nextCombat?.skills[elite] ?? []
    const owned = DAMAGE_OPERATOR_MAP[nextId]?.covenants ?? []
    setOperatorId(nextId)
    setGuestRank(6)
    setSkillId(nextSkills[nextCombat?.defaultSkillIndex ?? 0]?.id ?? nextSkills[0]?.id ?? '')
    setModuleId(defaultModuleId(nextId, elite))
    setEquipmentIds((current) => resizeEquipmentSlots(current, equipSlotCount(nextId, elite)))
    setCovenants((current) => {
      const next: Partial<Record<CovenantId, CovenantCombatInput>> = {}
      for (const id of DAMAGE_COVENANT_IDS) {
        const stacks = current[id]?.stacks ?? 0
        next[id] = {
          activated: owned.includes(id) || stacks > 0,
          upgraded: current[id]?.upgraded ?? false,
          stacks,
        }
      }
      return next
    })
  }

  const changeElite = (checked: boolean) => {
    const nextElite: EliteState = checked ? 'elite' : 'normal'
    const nextSkills = combat?.skills[nextElite] ?? []
    setElite(nextElite)
    setSkillId(nextSkills[combat?.defaultSkillIndex ?? 0]?.id ?? nextSkills[0]?.id ?? '')
    setModuleId(defaultModuleId(operatorId, nextElite))
    setEquipmentIds((current) => resizeEquipmentSlots(current, equipSlotCount(operatorId, nextElite)))
  }

  const changeBoss = (nextId: string | null) => {
    setBossId(nextId)
    setBossReduced(false)
    setBossBlocked(false)
    const nextBoss = nextId ? BOSS_MAP[nextId] : undefined
    if (nextBoss) {
      setEnemyDef(nextBoss.def)
      setEnemyRes(nextBoss.res)
    }
  }

  const patchCovenant = (id: CovenantId, patch: Partial<CovenantCombatInput>) => {
    setCovenants((current) => ({
      ...current,
      [id]: { activated: false, upgraded: false, stacks: 0, ...current[id], ...patch },
    }))
  }

  const patchEquip = (index: number, value: string | null) => {
    setEquipmentIds((current) => {
      const next = resizeEquipmentSlots(current, slotCount)
      next[index] = value
      return next
    })
  }

  return (
    <div className="grid h-full min-h-0 gap-4 overflow-auto lg:grid-cols-[360px_360px_minmax(0,1fr)] lg:overflow-hidden">
      <section className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-panel">
        <header className="shrink-0 border-b border-line px-4 py-3">
          <Typography.Title level={5} style={{ margin: 0, color: '#f0d9a0' }}>
            伤害条件
          </Typography.Title>
          <Typography.Paragraph type="secondary" style={{ margin: '4px 0 0', fontSize: 12 }}>
            终极模拟 / 规程等级 20。精锐 6 阶用 3 级模组，其余精锐用 1 级模组。
          </Typography.Paragraph>
        </header>
        <div className="min-h-0 flex-1 space-y-4 overflow-auto p-4">
          <div className="flex items-center gap-3 rounded-lg bg-panel-2 p-3">
            <GameIcon src={operator?.avatar} alt={operator?.name ?? ''} size={56} round />
            <div className="min-w-0 flex-1">
              <Typography.Text strong style={{ color: '#f0d9a0' }}>
                {operator?.name}
              </Typography.Text>
              <Typography.Paragraph type="secondary" style={{ margin: '2px 0 0', fontSize: 12 }}>
                {guest ? guestRank : operator?.rank}阶 · {elite === 'elite' ? '精锐' : '普通'}
                {skill ? ` · ${skill.name}` : ''}
              </Typography.Paragraph>
            </div>
          </div>

          <div>
            <Typography.Text type="secondary">干员</Typography.Text>
            <Select
              showSearch
              optionFilterProp="label"
              value={operatorId}
              onChange={changeOperator}
              style={{ display: 'block', marginTop: 6, width: '100%' }}
              options={[
                {
                  label: '赛季干员',
                  options: OPERATORS.map((item) => ({
                    value: item.id,
                    label: `${item.name} · ${item.rank}阶`,
                  })),
                },
                {
                  label: '自选干员',
                  options: GUEST_OPERATORS.map((item) => ({
                    value: item.id,
                    label: `${item.name} · 自选`,
                  })),
                },
              ]}
              optionRender={(option) => (
                <OptionLabel
                  icon={DAMAGE_OPERATOR_MAP[String(option.value)]?.avatar}
                  text={option.label}
                  round
                />
              )}
              labelRender={(props) => (
                <OptionLabel
                  icon={DAMAGE_OPERATOR_MAP[String(props.value)]?.avatar}
                  text={props.label}
                  round
                />
              )}
            />
          </div>

          {guest ? (
            <div>
              <Typography.Text type="secondary">自选阶级</Typography.Text>
              <Select
                value={guestRank}
                onChange={(value) => setGuestRank(value)}
                style={{ display: 'block', marginTop: 6, width: '100%' }}
                options={[
                  { value: 5, label: '5 阶 · 精锐模组 1 级' },
                  { value: 6, label: '6 阶 · 精锐模组 3 级' },
                ]}
              />
            </div>
          ) : null}

          <Flex align="center" justify="space-between">
            <Typography.Text type="secondary">精锐</Typography.Text>
            <Switch checked={elite === 'elite'} onChange={changeElite} />
          </Flex>

          {elite === 'elite' && (combat?.modules.length ?? 0) > 0 ? (
            <div>
              <Typography.Text type="secondary">
                模组 · {guest ? guestRank : operator?.rank}阶精锐按 {moduleLevel} 级计算
              </Typography.Text>
              <Select
                allowClear
                placeholder="不携带模组"
                value={moduleId ?? undefined}
                onChange={(value) => setModuleId(value ?? null)}
                style={{ display: 'block', marginTop: 6, width: '100%' }}
                options={combat?.modules.map((item) => ({
                  value: item.id,
                  label: moduleLabel(item.typeIcon, item.name),
                }))}
                optionRender={(option) => {
                  const mod = combat?.modules.find((item) => item.id === option.value)
                  return (
                    <OptionLabel
                      icon={mod ? `/icons/module/${mod.typeIcon.toLowerCase()}.png` : undefined}
                      text={option.label}
                    />
                  )
                }}
                labelRender={(props) => (
                  <OptionLabel
                    icon={selectedMod ? `/icons/module/${selectedMod.typeIcon.toLowerCase()}.png` : undefined}
                    text={props.label}
                  />
                )}
              />
              {moduleBonus ? (
                <Typography.Paragraph type="secondary" style={{ margin: '8px 0 0', fontSize: 12 }}>
                  {moduleBonus.descriptions.join('；')}
                </Typography.Paragraph>
              ) : null}
            </div>
          ) : null}

          <div>
            <Typography.Text type="secondary">携带技能</Typography.Text>
            <Select
              value={skill?.id}
              onChange={setSkillId}
              style={{ display: 'block', marginTop: 6, width: '100%' }}
              options={skills.map((item) => ({
                value: item.id,
                label: item.name,
              }))}
            />
            {skill ? (
              <Typography.Paragraph type="secondary" style={{ margin: '8px 0 0', fontSize: 12 }}>
                {skill.description}
              </Typography.Paragraph>
            ) : null}
          </div>

          <div>
            <Typography.Text type="secondary">
              装备 · 最多 {slotCount} 件，相同普通装备合并为进阶
            </Typography.Text>
            <Flex vertical gap={8} style={{ marginTop: 6 }}>
              {Array.from({ length: slotCount }, (_, index) => {
                const selected = equipmentIds[index] ? EQUIPMENT_MAP[equipmentIds[index]!] : undefined
                return (
                  <Select
                    key={index}
                    allowClear
                    showSearch
                    optionFilterProp="label"
                    placeholder={`装备槽 ${index + 1}`}
                    value={equipmentIds[index] ?? undefined}
                    onChange={(value) => patchEquip(index, value ?? null)}
                    options={equipmentOptions}
                    optionRender={(option) => (
                      <OptionLabel
                        icon={EQUIPMENT_MAP[String(option.value)]?.icon}
                        text={option.label}
                      />
                    )}
                    labelRender={(props) => (
                      <OptionLabel icon={selected?.icon} text={props.label} />
                    )}
                  />
                )
              })}
            </Flex>
          </div>

          <div>
            <Typography.Text type="secondary">首领</Typography.Text>
            <Select
              allowClear
              showSearch
              optionFilterProp="label"
              placeholder="手动填写防御和法抗"
              value={bossId ?? undefined}
              onChange={(value) => changeBoss(value ?? null)}
              style={{ display: 'block', marginTop: 6, width: '100%' }}
              options={[
                {
                  label: '第 14 回合领袖',
                  options: BOSSES.filter((item) => !item.hidden).map((item) => ({
                    value: item.id,
                    label: item.name,
                  })),
                },
                {
                  label: '第 15 回合隐秘核心',
                  options: BOSSES.filter((item) => item.hidden).map((item) => ({
                    value: item.id,
                    label: item.name,
                  })),
                },
              ]}
              optionRender={(option) => (
                <OptionLabel icon={BOSS_MAP[String(option.value)]?.icon} text={option.label} />
              )}
              labelRender={(props) => <OptionLabel icon={boss?.icon} text={props.label} />}
            />
            <Select
              value={difficulty}
              onChange={setDifficulty}
              style={{ display: 'block', marginTop: 8, width: '100%' }}
              options={[
                { value: 'abyss', label: '终极模拟' },
                { value: 'single20', label: '规程等级 20' },
              ]}
            />
            {boss ? (
              <Flex align="center" gap={10} className="mt-2 rounded-lg bg-panel-2 p-2">
                <GameIcon src={boss.icon} alt={boss.name} size={48} />
                <Typography.Paragraph type="secondary" style={{ margin: 0, fontSize: 12 }}>
                  生命 {boss.hp[difficulty].toLocaleString('zh-CN')} · 攻击 {boss.atk} · 防御 {boss.def} · 法抗 {boss.res}
                </Typography.Paragraph>
              </Flex>
            ) : null}
          </div>

          <Flex gap={8}>
            <div className="flex-1">
              <Typography.Text type="secondary">敌人防御</Typography.Text>
              <InputNumber
                min={0}
                value={enemyDef}
                onChange={(value) => setEnemyDef(Number(value) || 0)}
                style={{ display: 'block', marginTop: 6, width: '100%' }}
              />
            </div>
            <div className="flex-1">
              <Typography.Text type="secondary">敌人法抗</Typography.Text>
              <InputNumber
                min={0}
                value={enemyRes}
                onChange={(value) => setEnemyRes(Number(value) || 0)}
                style={{ display: 'block', marginTop: 6, width: '100%' }}
              />
            </div>
          </Flex>

          {(skill?.infinite || skill?.skillType === 'PASSIVE') && (
            <div>
              <Typography.Text type="secondary">模拟时长（秒）</Typography.Text>
              <InputNumber
                min={1}
                value={durationOverride ?? 30}
                onChange={(value) => setDurationOverride(Number(value) || 30)}
                style={{ display: 'block', marginTop: 6, width: '100%' }}
              />
            </div>
          )}

          <Flex vertical gap={8}>
            {boss?.reduced ? (
              <Checkbox checked={bossReduced} onChange={(event) => setBossReduced(event.target.checked)}>
                {boss.reduced.label}
              </Checkbox>
            ) : null}
            {boss?.blockedReduced ? (
              <Checkbox
                checked={bossBlocked}
                onChange={(event) => {
                  setBossBlocked(event.target.checked)
                  if (event.target.checked) setBossReduced(true)
                }}
              >
                矩兽已被阻挡
              </Checkbox>
            ) : null}
            <Checkbox checked={enemyCold} onChange={(event) => setEnemyCold(event.target.checked)}>
              敌人处于寒冷或冻结
            </Checkbox>
            <Checkbox checked={harmony} onChange={(event) => setHarmony(event.target.checked)}>
              调和生效，享受已激活核心盟约
            </Checkbox>
            <Checkbox checked={farHit} onChange={(event) => setFarHit(event.target.checked)}>
              攻击距离 3 格及以上
            </Checkbox>
          </Flex>

          <div>
            <Typography.Text type="secondary">卡西米尔部署次数</Typography.Text>
            <InputNumber
              min={0}
              value={kazimierzDeploys}
              onChange={(value) => setKazimierzDeploys(Number(value) || 0)}
              style={{ display: 'block', marginTop: 6, width: '100%' }}
            />
          </div>
        </div>
      </section>

      <section className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-panel">
        <header className="shrink-0 border-b border-line px-4 py-3">
          <Flex align="center" justify="space-between" gap={8}>
            <Typography.Title level={5} style={{ margin: 0, color: '#f0d9a0' }}>
              盟约层数
            </Typography.Title>
          </Flex>
        </header>
        <div className="min-h-0 flex-1 space-y-2 overflow-auto p-3">
          {DAMAGE_COVENANT_IDS.map((id) => {
            const state = covenants[id] ?? { activated: false, upgraded: false, stacks: 0 }
            const covenant = COVENANT_MAP[id]
            return (
              <Flex
                key={id}
                align="center"
                gap={8}
                className="rounded-lg bg-panel-2 px-2 py-1.5"
                wrap={false}
              >
                <GameIcon src={covenant.icon} alt={covenant.name} size={36} />
                <Checkbox
                  checked={state.activated}
                  onChange={(event) => patchCovenant(id, { activated: event.target.checked })}
                  style={{ whiteSpace: 'nowrap' }}
                >
                  {covenant.name}
                </Checkbox>
                {covenant.upgradeCount ? (
                  <Checkbox
                    checked={state.upgraded}
                    onChange={(event) => patchCovenant(id, { upgraded: event.target.checked })}
                    style={{ whiteSpace: 'nowrap' }}
                  >
                    进阶
                  </Checkbox>
                ) : null}
                <InputNumber
                  min={0}
                  value={state.stacks}
                  onChange={(value) => patchCovenant(id, { stacks: Number(value) || 0 })}
                  style={{ marginLeft: 'auto', width: 68 }}
                  size="small"
                />
              </Flex>
            )
          })}
        </div>
      </section>

      <section className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-panel">
        <header className="shrink-0 border-b border-line px-4 py-3">
          <Flex align="center" gap={12}>
            <GameIcon src={operator?.avatar} alt={operator?.name ?? ''} size={40} round />
            <div className="min-w-0 flex-1">
              <Typography.Title level={5} style={{ margin: 0, color: '#f0d9a0' }}>
                技能期间逐次伤害
              </Typography.Title>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                {operator?.name}
                {skill ? ` · ${skill.name}` : ''}
                {boss ? ` · ${boss.name}` : ''}
              </Typography.Text>
            </div>
            <Flex align="center" gap={6}>
              {resolvedEquips.map((item) => (
                <GameIcon key={item.id} src={item.icon} alt={item.name} size={32} />
              ))}
              {boss ? <GameIcon src={boss.icon} alt={boss.name} size={40} /> : null}
            </Flex>
          </Flex>
        </header>
        <div className="min-h-0 flex-1 overflow-auto p-4">
          {report ? (
            <>
              <Flex wrap gap={16} style={{ marginBottom: 16 }}>
                <Typography.Text>基础攻击 {report.baseAtk}</Typography.Text>
                <Typography.Text>最终攻击 {report.finalAtk}</Typography.Text>
                <Typography.Text>攻速 {report.attackSpeed}</Typography.Text>
                <Typography.Text>间隔 {report.interval}s</Typography.Text>
                <Typography.Text>持续 {report.duration}s</Typography.Text>
                {report.dotTotal ? (
                  <Typography.Text>持续伤 {report.dotTotal}</Typography.Text>
                ) : null}
                <Typography.Text style={{ color: '#f0d9a0' }}>合计 {report.total}</Typography.Text>
              </Flex>
              <Table
                size="small"
                pagination={false}
                rowKey="index"
                dataSource={report.hits}
                columns={[
                  { title: '次序', dataIndex: 'index', width: 64 },
                  { title: '时间', dataIndex: 'time', render: (value: number) => `${value}s` },
                  { title: '倍率', dataIndex: 'scale', render: (value: number) => `${Math.round(value * 100)}%` },
                  {
                    title: '类型',
                    dataIndex: 'damageType',
                    render: (value: DamageType) => DAMAGE_LABEL[value],
                  },
                  { title: '原始', dataIndex: 'raw' },
                  { title: '结算', dataIndex: 'dealt' },
                  {
                    title: '附加',
                    dataIndex: 'extras',
                    render: (extras: { label: string; dealt: number }[] | undefined) =>
                      extras?.length ? extras.map((item) => `${item.label} ${item.dealt}`).join('，') : '—',
                  },
                  {
                    title: '持续伤',
                    dataIndex: 'dot',
                    render: (value: number | undefined) => (value ? value : '—'),
                  },
                ]}
              />
              <Flex vertical gap={4} style={{ marginTop: 16 }}>
                {report.notes.map((note) => (
                  <Typography.Text key={note} type="secondary" style={{ fontSize: 12 }}>
                    {note}
                  </Typography.Text>
                ))}
              </Flex>
            </>
          ) : (
            <Typography.Text type="secondary">请选择干员和技能。</Typography.Text>
          )}
        </div>
      </section>
    </div>
  )
}
