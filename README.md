# MediSight AI — 智慧醫療診斷後台


## 功能亮點

| 功能 | 說明 |
|---|---|
| **AI 診斷分析** | 串接 Claude API，分析醫療影像描述，輸出結構化診斷建議 |
| **即時儀表板** | KPI 卡片、病患流量圖、科別佔比、即時警報 |
| **病患管理** | 搜尋篩選、狀態標籤、風險評分條、點擊進入詳情 |
| **多維度雷達圖** | AI 多病變信心指數視覺化 |
| **生命體徵趨勢** | 心率、血壓、血氧折線圖 |
| **角色權限** | Zustand persist 登入狀態，支援 doctor/nurse/admin |
| **Dark Mode** | 全黑深色系設計，CSS variables 主題架構 |

## 技術棧

- **Framework**: Next.js 14 (App Router + Server Components)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + CSS Variables
- **State**: Zustand (+ persist middleware)
- **Charts**: Recharts
- **AI**: Anthropic Claude API (`claude-opus-4-6`)
- **Fonts**: Syne + DM Sans + DM Mono (Google Fonts)
- **Icons**: Lucide React
- **Toast**: React Hot Toast
