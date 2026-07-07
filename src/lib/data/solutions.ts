import {
  Compass,
  Workflow,
  Users,
  TrendingUp,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

export type Solution = {
  slug: string;
  name: string;
  nameEn: string;
  icon: LucideIcon;
  summary: string;
  problem: string;
  approach: string[];
  deliverables: string[];
  outcomes: { value: string; label: string }[];
  image: string;
  imageAlt: string;
};

export const solutions: Solution[] = [
  {
    slug: "ai-consulting",
    name: "AI 顧問",
    nameEn: "AI Consulting",
    icon: Compass,
    summary: "從業務目標出發，制定可落地的 AI 轉型藍圖，而非為用 AI 而用 AI。",
    problem:
      "許多企業知道要導入 AI，卻不知道從哪裡開始：工具太多、方向不明、擔心投資無法回本。管理層需要的是一套與業務目標掛鉤的 AI 策略，而不是零散的工具試驗。",
    approach: [
      "AI Discovery 工作會議：盤點業務流程、痛點與數據現況",
      "機會評估：以投資回報與可行性排序 AI 應用場景",
      "轉型藍圖：制定 90 日、6 個月、12 個月的分階段路線圖",
      "供應商中立選型與洽商：比較方案、審閱條款、談判報價與驗收標準",
      "落地陪跑：與內部團隊共同執行，確保方案真正被使用",
    ],
    deliverables: [
      "AI 成熟度評估報告",
      "AI 應用場景優先級矩陣",
      "分階段轉型路線圖",
      "工具選型建議書",
      "季度成效檢討會議",
    ],
    outcomes: [
      { value: "90 日", label: "首個 AI 應用上線" },
      { value: "3 至 5 個", label: "經驗證的高回報場景" },
    ],
    image: "/images/consulting-meeting.png",
    imageAlt: "BlueOcean.ai 顧問於會議室向企業管理層講解 AI 轉型策略",
  },
  {
    slug: "automation",
    name: "業務自動化",
    nameEn: "Business Automation",
    icon: Workflow,
    summary: "把重複性的人手流程交給自動化系統，讓團隊專注於高價值工作。",
    problem:
      "報價、跟單、資料輸入、報表整理，這些每日重複的工作消耗了團隊大量時間。人手處理不但慢，還容易出錯，而且無法隨業務增長而擴展。",
    approach: [
      "流程盤點：找出耗時最多、最容易出錯的人手流程",
      "自動化設計：以工作流程工具串接現有系統與資料",
      "AI 輔助：在文件處理、分類、回覆等環節加入 AI 判斷",
      "分階段上線：由單一流程開始，逐步擴展至整個部門",
      "監測與優化：建立儀表板追蹤自動化成效",
    ],
    deliverables: [
      "流程自動化藍圖",
      "已上線的自動化工作流程",
      "例外處理與人工覆核機制",
      "24/7 異常監測與即時告警機制",
      "自動化成效儀表板",
      "內部團隊操作培訓",
    ],
    outcomes: [
      { value: "-80%", label: "重複人手工作" },
      { value: "+68%", label: "流程處理效率" },
    ],
    image: "/images/dashboard-closeup.png",
    imageAlt: "自動化工作流程儀表板顯示流程處理數據",
  },
  {
    slug: "crm",
    name: "CRM 策略",
    nameEn: "CRM Strategy",
    icon: Users,
    summary: "建立以客戶旅程為核心的 CRM 系統，不再流失任何一個商機。",
    problem:
      "查詢散落在 WhatsApp、電郵與電話之間，沒有人知道哪些客戶正在等回覆、哪些商機已經冷卻。沒有系統化的跟進，等於把生意讓給競爭對手。",
    approach: [
      "客戶旅程設計：由首次查詢到成交與續約的完整路徑",
      "CRM 選型與建置：依團隊規模與行業挑選合適平台",
      "銷售管道設計：定義階段、負責人與跟進節奏",
      "AI 跟進輔助：自動提醒、草擬回覆、商機評分",
      "團隊導入：確保前線同事真正使用系統",
    ],
    deliverables: [
      "客戶旅程地圖",
      "已建置的 CRM 系統",
      "銷售管道與自動跟進流程",
      "管理層銷售儀表板",
      "前線團隊使用培訓",
    ],
    outcomes: [
      { value: "+35%", label: "查詢轉化率" },
      { value: "100%", label: "商機獲系統化跟進" },
    ],
    image: "/images/professional-services.png",
    imageAlt: "兩位專業服務顧問於辦公室檢視客戶管理系統",
  },
  {
    slug: "digital-marketing",
    name: "數碼營銷增長",
    nameEn: "Digital Marketing",
    icon: TrendingUp,
    summary: "以數據與 AI 驅動內容、SEO 與廣告，建立可持續的獲客引擎。",
    problem:
      "廣告成本越來越高，內容產出追不上需求，而且沒有數據告訴你哪些渠道真正帶來生意。營銷需要一套以轉化為目標的系統，而非零散的推廣活動。",
    approach: [
      "增長診斷：分析現有渠道、內容與轉化數據",
      "內容引擎：以 AI 輔助規模化產出高質素內容",
      "SEO 策略：針對高商業意圖關鍵字建立長期流量",
      "廣告優化：以轉化數據持續調整投放組合",
      "歸因分析：建立由點擊到成交的完整追蹤",
    ],
    deliverables: [
      "數碼營銷增長策略",
      "內容日曆與 AI 內容工作流程",
      "SEO 技術與內容優化",
      "廣告帳戶架構與投放管理",
      "營銷成效儀表板",
    ],
    outcomes: [
      { value: "+42%", label: "合資格商機增長" },
      { value: "-31%", label: "單次獲客成本" },
      { value: "3.5x", label: "平均投放回報率" },
    ],
    image: "/images/sme-retail.png",
    imageAlt: "零售企業負責人使用平板電腦檢視營銷數據",
  },
  {
    slug: "training",
    name: "企業 AI 培訓",
    nameEn: "Corporate AI Training",
    icon: GraduationCap,
    summary: "讓團隊由「聽過 AI」變成「每日用 AI」，把能力留在企業內部。",
    problem:
      "買了工具不代表團隊會用。沒有系統化培訓，AI 導入往往停留在少數同事的個人試驗，無法轉化為整個組織的生產力。",
    approach: [
      "需求評估：按部門與職能設計培訓內容",
      "實戰工作坊：以企業自身的真實場景做練習",
      "Prompt 與工作流程庫：沉淀可重用的內部知識",
      "AI 大使計劃：培養內部種子成員持續推動",
      "成效追蹤：以使用率與效率指標量度培訓成果",
    ],
    deliverables: [
      "客製化培訓課程",
      "半日至兩日實戰工作坊",
      "內部 Prompt 與流程手冊",
      "AI 使用政策與指引建議",
      "培訓成效報告",
    ],
    outcomes: [
      { value: "92%", label: "學員課後持續使用 AI" },
      { value: "6.5 小時", label: "平均每人每週節省" },
    ],
    image: "/images/training-workshop.png",
    imageAlt: "BlueOcean.ai 導師於研討室主持企業 AI 實戰工作坊",
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
