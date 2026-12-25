import { useState, type DragEvent } from 'react'
import { Button, Card, Flex, Segmented, Select, Typography } from 'antd'
import { COVENANT_MAP, COVENANTS, OPERATOR_MAP, getBattleMap, getMapCell } from '@/data'
import { readDragPayload, setDragPayload } from '@/dnd'
import { deployLimitOf, getUnitCovenants, unitAt, unitFacing } from '@/engine/board'
import { useLineupStore } from '@/store/lineup'
import type { CovenantId, Facing, MapCell, TerrainKind, UnitInstance } from '@/types/domain'

const FACING_LABEL: Record<Facing, string> = {
  left: '左',
  right: '右',
  up: '上',
  down: '下',
}

const FACING_ARROW: Record<Facing, string> = {
  left: '←',
  right: '→',
  up: '↑',
  down: '↓',
}

const TERRAIN_LABEL: Record<TerrainKind, string> = {
  originium: '源石',
  mire: '沼泽',
  stealth: '隐匿',
  optimize: '优化',
  smog: '烟雾',
  deepsea: '深水',
}

const TERRAIN_COLOR: Record<TerrainKind, string> = {
  originium: '#5a3a22',
  mire: '#24382c',
  stealth: '#243044',
  optimize: '#2a3348',
  smog: '#2c3140',
  deepsea: '#1b3344',
}

function cellBackground(cell: MapCell | undefined, dropping: boolean): string {
  if (dropping) return '#2a2418'
  if (!cell) return '#0c0d10'
  if (cell.terrain) return TERRAIN_COLOR[cell.terrain]
  if (cell.kind === 'highland') return '#3a3120'
  if (cell.kind === 'ground') return '#1c2433'
  if (cell.kind === 'device') return '#3a2222'
  if (cell.kind === 'floor' || cell.kind === 'start' || cell.kind === 'end' || cell.kind === 'teleport') {
    return '#151922'
  }
  if (cell.kind === 'bench' || cell.kind === 'equip') return '#141820'
  return '#0b0c10'
}

function cellBorder(cell: MapCell | undefined, dropping: boolean): string {
  if (dropping) return '1px dashed #d7b56d'
  if (cell?.kind === 'highland') return '1px dashed #d7b56d'
  if (cell?.kind === 'ground') return '1px dashed #7b879c'
  if (cell?.kind === 'device') return '1px solid #c46b6b'
  if (cell?.kind === 'floor' || cell?.kind === 'start' || cell?.kind === 'end' || cell?.kind === 'teleport') {
    return '1px solid #2a3140'
  }
  return '1px solid transparent'
}

function UnitCard({ unit }: { unit: UnitInstance }) {
  const operator = OPERATOR_MAP[unit.operatorId]
  const selectedUid = useLineupStore((state) => state.selectedUid)
  const select = useLineupStore((state) => state.select)
  const selected = selectedUid === unit.uid
  const covenants = getUnitCovenants(unit)
  const facing = unitFacing(unit)

  return (
    <Card
      size="small"
      draggable
      onDragStart={(event) => {
        setDragPayload(event.dataTransfer, { kind: 'unit', uid: unit.uid })
        select(unit.uid)
      }}
      onDragOver={(event) => {
        event.preventDefault()
        event.dataTransfer.dropEffect = 'move'
      }}
      onClick={() => select(unit.uid)}
      styles={{ body: { padding: 6, height: '100%', cursor: 'grab' } }}
      style={{
        height: '100%',
        borderColor: selected ? '#d7b56d' : undefined,
        background: selected ? '#2a2418' : undefined,
      }}
    >
      <Flex align="center" gap={6} style={{ height: '100%' }}>
        <img
          src={operator.avatar}
          alt=""
          className="h-9 w-9 shrink-0 rounded bg-ink object-cover"
        />
        <div className="min-w-0 flex-1">
          <Flex align="center" justify="space-between" gap={4}>
            <Typography.Text strong ellipsis>
              {operator.name}
            </Typography.Text>
            <Typography.Text style={{ color: '#d7b56d', fontSize: 10, flexShrink: 0 }}>
              {unit.elite === 'elite' ? '精锐' : '普通'} {FACING_ARROW[facing]}
            </Typography.Text>
          </Flex>
          <Typography.Text type="secondary" ellipsis style={{ fontSize: 11 }}>
            {covenants
              .map((id) => (id === unit.extraCovenant ? `${COVENANT_MAP[id].name}*` : COVENANT_MAP[id].name))
              .join(' / ')}
          </Typography.Text>
        </div>
      </Flex>
    </Card>
  )
}

export function BoardPanel() {
  const mapId = useLineupStore((state) => state.mapId)
  const units = useLineupStore((state) => state.units)
  const selectedUid = useLineupStore((state) => state.selectedUid)
  const placeFromPool = useLineupStore((state) => state.placeFromPool)
  const moveUnit = useLineupStore((state) => state.moveUnit)
  const addOperator = useLineupStore((state) => state.addOperator)
  const undeploy = useLineupStore((state) => state.undeploy)
  const remove = useLineupStore((state) => state.remove)
  const toggleElite = useLineupStore((state) => state.toggleElite)
  const setFacing = useLineupStore((state) => state.setFacing)
  const setExtraCovenant = useLineupStore((state) => state.setExtraCovenant)
  const selected = units.find((unit) => unit.uid === selectedUid)
  const selectedOperator = selected ? OPERATOR_MAP[selected.operatorId] : undefined
  const moveUnitToCell = (row: number, col: number) => {
    if (selected?.zone === 'bench') {
      moveUnit(selected.uid, row, col)
    }
  }
  const bench = units.filter((unit) => unit.zone === 'bench')
  const deployedCount = units.filter((unit) => unit.zone === 'board').length
  const map = getBattleMap(mapId)
  const [dropKey, setDropKey] = useState<string | null>(null)

  const allowDrop = (event: DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }

  const dropOnCell = (event: DragEvent, row: number, col: number) => {
    event.preventDefault()
    setDropKey(null)
    const payload = readDragPayload(event.dataTransfer)
    if (!payload) return
    if (payload.kind === 'pool') {
      placeFromPool(payload.operatorId, row, col)
      return
    }
    moveUnit(payload.uid, row, col)
  }

  const dropOnBench = (event: DragEvent) => {
    event.preventDefault()
    setDropKey(null)
    const payload = readDragPayload(event.dataTransfer)
    if (!payload) return
    if (payload.kind === 'pool') {
      addOperator(payload.operatorId)
      return
    }
    undeploy(payload.uid)
  }

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-panel">
      <header className="flex shrink-0 items-center justify-between border-b border-line px-4 py-3">
        <div>
          <Typography.Title level={5} style={{ margin: 0, color: '#f0d9a0' }}>
            阵容
          </Typography.Title>
          <Typography.Paragraph type="secondary" style={{ margin: '4px 0 0' }}>
            {map.name} · {map.rows}×{map.cols}
            {map.tags?.length ? ` · ${map.tags.join(' / ')}` : ''}
            。部署 {deployedCount}/{deployLimitOf(map)}。身前为朝向方向的格子。拖动干员到可部署格子，或先选中整备区干员再点格子部署。
          </Typography.Paragraph>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-auto overscroll-contain p-4">
        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${map.cols}, minmax(8.5rem, 1fr))`,
          }}
        >
          {Array.from({ length: map.rows * map.cols }, (_, index) => {
            const row = Math.floor(index / map.cols)
            const col = index % map.cols
            const cell = getMapCell(map, row, col)
            const deployable = cell?.kind === 'ground' || cell?.kind === 'highland'
            const unit = unitAt(units, row, col)
            const key = `${row}-${col}`
            const dropping = dropKey === key
            return (
              <div
                key={key}
                title={
                  cell
                    ? `${row + 1}-${col + 1}${cell.kind === 'highland' ? ' 高台' : ''}${cell.terrain ? ` ${TERRAIN_LABEL[cell.terrain]}` : ''
                    }${cell.device ? ` ${cell.device}` : ''}`
                    : undefined
                }
                onDragOver={(event) => {
                  if (!deployable) return
                  allowDrop(event)
                  setDropKey(key)
                }}
                onDragLeave={() => setDropKey((current) => (current === key ? null : current))}
                onDrop={(event) => {
                  if (!deployable) return
                  dropOnCell(event, row, col)
                }}
                onClick={() => {
                  if (!deployable || unit) return
                  moveUnitToCell(row, col)
                }}
                className="h-[4.5rem] rounded-md p-1"
                style={{
                  background: cellBackground(cell, dropping),
                  border: cellBorder(cell, dropping),
                }}
              >
                {unit ? (
                  <UnitCard unit={unit} />
                ) : deployable ? (
                  <Flex align="center" justify="center" style={{ height: '100%' }}>
                    <Typography.Text type="secondary" style={{ fontSize: 11, opacity: 0.85 }}>
                      {cell?.kind === 'highland' ? '高' : `${row + 1}-${col + 1}`}
                    </Typography.Text>
                  </Flex>
                ) : cell?.device ? (
                  <Flex align="center" justify="center" style={{ height: '100%' }}>
                    <Typography.Text type="secondary" style={{ fontSize: 11, opacity: 0.7 }}>
                      {cell.device.slice(0, 2)}
                    </Typography.Text>
                  </Flex>
                ) : null}
              </div>
            )
          })}
        </div>

        <Typography.Text type="secondary" style={{ display: 'block', marginTop: 16, fontSize: 12 }}>
          整备区
        </Typography.Text>
        <div
          className={`mt-2 grid gap-2 rounded-md p-1 ${dropKey === 'bench' ? 'bg-[#2a2418]' : ''
            }`}
          onDragOver={(event) => {
            allowDrop(event)
            setDropKey('bench')
          }}
          onDragLeave={() => setDropKey((current) => (current === 'bench' ? null : current))}
          onDrop={dropOnBench}
          style={{ gridTemplateColumns: `repeat(${Math.min(map.benchSize, 5)}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: map.benchSize }, (_, index) => {
            const unit = bench[index]
            return (
              <div key={index} className="h-[4.5rem] rounded-md border border-dashed border-line bg-ink/60 p-1">
                {unit ? <UnitCard unit={unit} /> : null}
              </div>
            )
          })}
        </div>

        {selected && selectedOperator ? (
          <Flex vertical gap={12} style={{ marginTop: 16 }}>
            <Flex wrap gap={8}>
              {selected.zone === 'board' ? (
                <Button onClick={() => undeploy(selected.uid)}>撤回整备区</Button>
              ) : null}
              <Button onClick={() => toggleElite(selected.uid)}>切换精锐</Button>
              <Button danger onClick={() => remove(selected.uid)}>
                移除
              </Button>
            </Flex>

            {selected.zone === 'board' ? (
              <div>
                <Typography.Text type="secondary">朝向</Typography.Text>
                <div style={{ marginTop: 6 }}>
                  <Segmented
                    value={unitFacing(selected)}
                    onChange={(value) => setFacing(selected.uid, value as Facing)}
                    options={(Object.keys(FACING_LABEL) as Facing[]).map((facing) => ({
                      value: facing,
                      label: `${FACING_ARROW[facing]} ${FACING_LABEL[facing]}`,
                    }))}
                  />
                </div>
              </div>
            ) : null}

            <div>
              <Typography.Text type="secondary">盟约转职</Typography.Text>
              <Select
                value={selected.extraCovenant ?? ''}
                onChange={(value) =>
                  setExtraCovenant(selected.uid, value ? (value as CovenantId) : null)
                }
                style={{ display: 'block', marginTop: 6, width: 200 }}
                options={[
                  { value: '', label: '未转职' },
                  ...COVENANTS.filter((covenant) => !selectedOperator.covenants.includes(covenant.id)).map(
                    (covenant) => ({
                      value: covenant.id,
                      label: covenant.name,
                    }),
                  ),
                ]}
              />
            </div>

            <div>
              <Typography.Text type="secondary">特质</Typography.Text>
              <Typography.Paragraph style={{ margin: '6px 0 0' }}>
                {selectedOperator.traitText[selected.elite]}
              </Typography.Paragraph>
            </div>
          </Flex>
        ) : (
          <Typography.Paragraph type="secondary" style={{ marginTop: 16 }}>
            从左侧拖到战场格子部署，也可先点进整备区再拖上去。选中后可改朝向、转职、切精锐或移除。
          </Typography.Paragraph>
        )}
      </div>
    </section>
  )
}
