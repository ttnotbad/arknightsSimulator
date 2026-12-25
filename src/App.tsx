import { useState } from 'react'
import { Button, Flex, Select, Tabs, Typography } from 'antd'
import { BoardPanel } from '@/components/BoardPanel'
import { DamagePanel } from '@/components/DamagePanel'
import { OperatorPool } from '@/components/OperatorPool'
import { ReportPanel } from '@/components/ReportPanel'
import { MAPS } from '@/data'
import { useLineupStore } from '@/store/lineup'

export default function App() {
  const mapId = useLineupStore((state) => state.mapId)
  const setMapId = useLineupStore((state) => state.setMapId)
  const reset = useLineupStore((state) => state.reset)
  const [tab, setTab] = useState('stack')

  return (
    <div className="flex min-h-svh flex-col lg:h-svh lg:overflow-hidden">
      <header className="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
        <div>
          <Typography.Text className="text-xs tracking-[0.2em] text-gold">ARKNIGHTS</Typography.Text>
          <Typography.Title level={3} style={{ margin: 0, color: '#f0d9a0' }}>
            Arknights 卫戍协议模拟器
          </Typography.Title>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            终极模拟 / 规程等级 20
          </Typography.Text>
        </div>
        <Flex align="center" gap={8}>
          <Tabs
            activeKey={tab}
            onChange={setTab}
            tabBarStyle={{ margin: 0 }}
            items={[
              { key: 'stack', label: '叠层模拟' },
              { key: 'damage', label: '伤害模拟' },
            ]}
          />
          <Flex align="center" gap={8} className={tab === 'stack' ? undefined : 'invisible pointer-events-none'}>
            <Select
              value={mapId}
              onChange={setMapId}
              style={{ minWidth: 168 }}
              popupMatchSelectWidth={220}
              options={MAPS.map((map) => ({
                value: map.id,
                label: map.name,
              }))}
            />
            <Button onClick={reset}>清空</Button>
          </Flex>
        </Flex>
      </header>

      <main
        className={`grid min-h-0 flex-1 gap-4 overflow-hidden p-4 lg:grid-cols-[300px_minmax(0,1fr)_360px] ${tab === 'stack' ? '' : 'hidden'
          }`}
      >
        <OperatorPool />
        <BoardPanel />
        <ReportPanel />
      </main>
      <main className={`min-h-0 flex-1 overflow-hidden p-4 ${tab === 'damage' ? '' : 'hidden'}`}>
        <DamagePanel />
      </main>
    </div>
  )
}
