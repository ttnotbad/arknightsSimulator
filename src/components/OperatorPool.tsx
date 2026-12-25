import { useMemo, useState } from 'react'
import { Card, Flex, Input, Select, Tag, Typography } from 'antd'
import { COVENANT_MAP, OPERATORS } from '@/data'
import { setDragPayload } from '@/dnd'
import { useLineupStore } from '@/store/lineup'
import type { Rank } from '@/types/domain'

const RANKS: Array<Rank | 'all'> = ['all', 1, 2, 3, 4, 5, 6]

export function OperatorPool() {
  const addOperator = useLineupStore((state) => state.addOperator)
  const [query, setQuery] = useState('')
  const [rank, setRank] = useState<Rank | 'all'>('all')

  const list = useMemo(() => {
    return OPERATORS.filter((operator) => {
      const matchRank = rank === 'all' || operator.rank === rank
      const matchQuery =
        operator.name.includes(query) ||
        operator.covenants.some((id) => COVENANT_MAP[id].name.includes(query))
      return matchRank && matchQuery
    })
  }, [query, rank])

  return (
    <section className="flex max-h-[70vh] min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-panel lg:h-full lg:max-h-none">
      <header className="shrink-0 border-b border-line px-4 py-3">
        <Typography.Title level={5} style={{ margin: 0, color: '#f0d9a0' }}>
          干员池
        </Typography.Title>
        <Typography.Paragraph type="secondary" style={{ margin: '4px 0 12px' }}>
          共 {OPERATORS.length} 名。拖到战场格子部署，点击则加入整备区。
        </Typography.Paragraph>
        <Flex gap={8}>
          <Input
            allowClear
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索干员或盟约"
          />
          <Select
            value={rank}
            onChange={setRank}
            style={{ width: 88 }}
            options={RANKS.map((item) => ({
              value: item,
              label: item === 'all' ? '全部' : `${item}阶`,
            }))}
          />
        </Flex>
      </header>
      <div className="min-h-0 flex-1 space-y-2 overflow-auto overscroll-contain p-3">
        {list.map((operator) => (
          <Card
            key={operator.id}
            size="small"
            hoverable
            draggable
            onDragStart={(event) => {
              setDragPayload(event.dataTransfer, { kind: 'pool', operatorId: operator.id })
            }}
            onClick={() => addOperator(operator.id)}
            styles={{ body: { padding: 10, cursor: 'grab' } }}
          >
            <Flex align="start" gap={8}>
              <img
                src={operator.avatar}
                alt=""
                className="h-11 w-11 shrink-0 rounded-md bg-ink object-cover"
              />
              <div className="min-w-0 flex-1">
                <Flex align="center" justify="space-between" gap={8}>
                  <Typography.Text strong ellipsis>
                    {operator.name}
                  </Typography.Text>
                  <Typography.Text style={{ color: '#d7b56d', flexShrink: 0 }}>
                    {operator.rank}阶
                  </Typography.Text>
                </Flex>
                <Flex wrap gap={4} style={{ marginTop: 6 }}>
                  {operator.hidden ? <Tag color="gold">隐藏</Tag> : null}
                  {operator.covenants.map((id) => (
                    <Tag key={id}>{COVENANT_MAP[id].name}</Tag>
                  ))}
                </Flex>
              </div>
            </Flex>
            <Typography.Paragraph
              type="secondary"
              ellipsis={{ rows: 2 }}
              style={{ margin: '8px 0 0', fontSize: 12 }}
            >
              {operator.traitText.normal}
            </Typography.Paragraph>
          </Card>
        ))}
      </div>
    </section>
  )
}
