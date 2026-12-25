import { Checkbox, Empty, Flex, InputNumber, Select, Typography } from 'antd'
import { COVENANT_MAP, OPERATOR_MAP, STRATEGIES } from '@/data'
import { simulateNextTurn } from '@/engine'
import { getUnitCovenants } from '@/engine/board'
import { useLineupStore } from '@/store/lineup'
import type { CovenantId, StrategyId } from '@/types/domain'

function unitLabel(uid: string, operatorId: string, elite: string, zone: string) {
  const operator = OPERATOR_MAP[operatorId]
  const eliteText = elite === 'elite' ? ' · 精锐' : ''
  const zoneText = zone === 'bench' ? ' · 整备区' : ''
  return `${operator?.name ?? uid}${eliteText}${zoneText}`
}

export function ReportPanel() {
  const units = useLineupStore((state) => state.units)
  const stacks = useLineupStore((state) => state.stacks)
  const setStack = useLineupStore((state) => state.setStack)
  const strategyId = useLineupStore((state) => state.strategyId)
  const shopLevel = useLineupStore((state) => state.shopLevel)
  const round = useLineupStore((state) => state.round)
  const strategyTargetUid = useLineupStore((state) => state.strategyTargetUid)
  const downedUids = useLineupStore((state) => state.downedUids)
  const setStrategyId = useLineupStore((state) => state.setStrategyId)
  const setShopLevel = useLineupStore((state) => state.setShopLevel)
  const setRound = useLineupStore((state) => state.setRound)
  const setStrategyTargetUid = useLineupStore((state) => state.setStrategyTargetUid)
  const setDownedUids = useLineupStore((state) => state.setDownedUids)

  const report = simulateNextTurn(units, stacks, {
    strategyId,
    shopLevel,
    round,
    strategyTargetUid,
    downedUids,
  })
  const gainedEntries = Object.entries(report.gained).filter(([, amount]) => amount)
  const visibleSnapshots = report.snapshots.filter((item) => item.uniqueCount > 0 || item.stacks > 0)
  const boardUnits = units.filter((unit) => unit.zone === 'board')
  const aegirUnits = boardUnits.filter((unit) => getUnitCovenants(unit).includes('aegir'))
  const targetOptions = units.map((unit) => ({
    value: unit.uid,
    label: unitLabel(unit.uid, unit.operatorId, unit.elite, unit.zone),
  }))

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-panel">
      <header className="shrink-0 border-b border-line px-4 py-3">
        <Typography.Title level={5} style={{ margin: 0, color: '#f0d9a0' }}>
          盟约与下一回合叠层
        </Typography.Title>
        <Typography.Paragraph type="secondary" style={{ margin: '4px 0 0' }}>
          战斗期叠层按可达到的上限计入。维多利亚、炎、伊比利亚的休整期结束叠层按最大层数估算。
        </Typography.Paragraph>
      </header>

      <div className="min-h-0 flex-1 space-y-4 overflow-auto overscroll-contain p-4">
        <div>
          <Typography.Text type="secondary">策略</Typography.Text>
          <Flex vertical gap={8} style={{ marginTop: 8 }}>
            <Select
              allowClear
              placeholder="不使用策略"
              value={strategyId ?? undefined}
              onChange={(value) => setStrategyId((value as StrategyId | undefined) ?? null)}
              options={STRATEGIES.map((item) => ({
                value: item.id,
                label: `${item.leader}【${item.name}】`,
              }))}
            />
            {strategyId === 'warfarin' ? (
              <Flex align="center" gap={8}>
                <Typography.Text type="secondary">调度中心</Typography.Text>
                <InputNumber
                  min={1}
                  max={6}
                  value={shopLevel}
                  onChange={(value) => setShopLevel(Number(value) || 1)}
                  size="small"
                />
              </Flex>
            ) : null}
            {strategyId === 'jianlei' ? (
              <Flex vertical gap={8}>
                <Flex align="center" gap={8}>
                  <Typography.Text type="secondary">当前回合</Typography.Text>
                  <InputNumber
                    min={1}
                    max={20}
                    value={round}
                    onChange={(value) => setRound(Number(value) || 1)}
                    size="small"
                  />
                </Flex>
                <Select
                  allowClear
                  placeholder="选择干员"
                  value={strategyTargetUid ?? undefined}
                  onChange={(value) => setStrategyTargetUid(value ?? null)}
                  options={targetOptions}
                />
              </Flex>
            ) : null}
            {strategyId === 'sussurro' ? (
              <Select
                allowClear
                placeholder="选择干员"
                value={strategyTargetUid ?? undefined}
                onChange={(value) => setStrategyTargetUid(value ?? null)}
                options={targetOptions}
              />
            ) : null}
            {strategyId === 'clementia' ? (
              aegirUnits.length === 0 ? (
                <Typography.Text type="secondary">场上没有阿戈尔干员。</Typography.Text>
              ) : (
                <Checkbox.Group
                  value={downedUids}
                  onChange={(value) => setDownedUids(value as string[])}
                  options={aegirUnits.map((unit) => ({
                    value: unit.uid,
                    label: unitLabel(unit.uid, unit.operatorId, unit.elite, unit.zone),
                  }))}
                />
              )
            ) : null}
          </Flex>
        </div>

        <div>
          <Typography.Text type="secondary">当前盟约</Typography.Text>
          <Flex vertical gap={6} style={{ marginTop: 8 }}>
            {visibleSnapshots.map((item) => (
              <Flex
                key={item.id}
                align="center"
                gap={8}
                style={{ background: '#1d2029', borderRadius: 8, padding: '6px 8px' }}
              >
                <Typography.Text style={{ color: item.activated ? '#7dcea0' : undefined }}>
                  {item.name}
                </Typography.Text>
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                  {item.uniqueCount}/{item.activateCount}
                  {item.upgraded ? ' · 进阶' : ''}
                </Typography.Text>
                <InputNumber
                  min={0}
                  value={item.stacks}
                  onChange={(value) => setStack(item.id, Number(value) || 0)}
                  style={{ marginLeft: 'auto', width: 72 }}
                  size="small"
                />
              </Flex>
            ))}
            {visibleSnapshots.length === 0 ? (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="部署干员后会显示激活进度。" />
            ) : null}
          </Flex>
        </div>

        <div>
          <Typography.Text type="secondary">下一回合预计叠层</Typography.Text>
          {gainedEntries.length === 0 ? (
            <Typography.Paragraph type="secondary" style={{ marginTop: 8 }}>
              当前阵容在已建模规则下不会新增层数。
            </Typography.Paragraph>
          ) : (
            <Flex vertical gap={6} style={{ marginTop: 8 }}>
              {gainedEntries.map(([id, amount]) => (
                <Flex
                  key={id}
                  align="center"
                  justify="space-between"
                  style={{ background: '#1d2029', borderRadius: 8, padding: '6px 8px' }}
                >
                  <Typography.Text>{COVENANT_MAP[id as CovenantId].name}</Typography.Text>
                  <Typography.Text style={{ color: '#f0d9a0' }}>
                    +{amount} → {report.nextStacks[id as CovenantId] ?? 0}
                  </Typography.Text>
                </Flex>
              ))}
            </Flex>
          )}
        </div>

        <div>
          <Typography.Text type="secondary">结算明细</Typography.Text>
          <Flex vertical gap={4} style={{ marginTop: 8 }}>
            {report.deltas.map((delta, index) => (
              <Typography.Text key={`${delta.source}-${delta.covenantId}-${index}`} type="secondary" style={{ fontSize: 12 }}>
                {delta.source} · {COVENANT_MAP[delta.covenantId].name} +{delta.amount}
              </Typography.Text>
            ))}
          </Flex>
        </div>

        {/* <Flex vertical gap={4}>
          {report.notes.map((note) => (
            <Typography.Text key={note} type="secondary" style={{ fontSize: 11, lineHeight: 1.6 }}>
              {note}
            </Typography.Text>
          ))}
        </Flex> */}
      </div>
    </section>
  )
}
