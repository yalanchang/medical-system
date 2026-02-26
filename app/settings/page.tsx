import AppShell from '@/components/layout/AppShell'
import { Panel, PanelHeader, PanelBody } from '@/components/ui/Panel'

const SETTINGS_SECTIONS = [
  {
    title: 'AI 模型設定',
    items: [
      { label: 'AI 模型版本', value: 'claude-opus-4-6', type: 'text' },
      { label: 'Demo 模式', value: true, type: 'toggle', desc: '使用 Mock 資料，不消耗 API 額度' },
      { label: '診斷信心門檻', value: '60%', type: 'text', desc: '低於此值的發現將被標記為低可信度' },
    ],
  },
  {
    title: '通知設定',
    items: [
      { label: '危急警報推播', value: true, type: 'toggle' },
      { label: '警報音效', value: false, type: 'toggle' },
      { label: '警報冷卻時間', value: '5 分鐘', type: 'text' },
    ],
  },
  {
    title: '系統資訊',
    items: [
      { label: '版本', value: 'v1.0.0', type: 'readonly' },
      { label: '資料庫', value: 'PostgreSQL 15', type: 'readonly' },
      { label: '最後更新', value: '2025-02-26', type: 'readonly' },
    ],
  },
]

export default function SettingsPage() {
  return (
    <AppShell title="系統設定">
      <div className="flex flex-col gap-5 max-w-2xl">
        {SETTINGS_SECTIONS.map((section) => (
          <Panel key={section.title}>
            <PanelHeader title={section.title} />
            <PanelBody padding={false}>
              {section.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between px-5 py-4 border-b"
                  style={{ borderColor: 'var(--border)' }}>
                  <div>
                    <div className="text-[13px] font-medium">{item.label}</div>
                    {'desc' in item && item.desc && (
                      <div className="text-[12px] mt-[2px]" style={{ color: 'var(--text-muted)' }}>
                        {item.desc}
                      </div>
                    )}
                  </div>
                  {item.type === 'toggle' ? (
                    <div className="w-10 h-[22px] rounded-full relative cursor-pointer"
                      style={{ background: item.value ? 'var(--accent)' : 'var(--surface2)', border: '1px solid var(--border-bright)', transition: 'background 0.2s' }}>
                      <div className="absolute top-[3px] w-4 h-4 rounded-full transition-all"
                        style={{
                          background: 'white',
                          left: item.value ? '22px' : '3px',
                        }} />
                    </div>
                  ) : (
                    <span className="font-mono text-[12px]"
                      style={{ color: item.type === 'readonly' ? 'var(--text-muted)' : 'var(--text)' }}>
                      {String(item.value)}
                    </span>
                  )}
                </div>
              ))}
            </PanelBody>
          </Panel>
        ))}
      </div>
    </AppShell>
  )
}
