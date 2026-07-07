import {
  School,
  Store,
  Scale,
  ShoppingBag,
  HeartPulse,
  HandHeart,
  Factory,
  Rocket,
  type LucideIcon,
} from "lucide-react";

export type Industry = {
  slug: string;
  name: string;
  icon: LucideIcon;
  pain: string;
  play: string;
};

export const industries: Industry[] = [
  {
    slug: "education",
    name: "教育機構",
    icon: School,
    pain: "行政工作繁重，教師時間被文書與家長溝通佔據。",
    play: "以 AI 輔助行政流程、家校溝通與教學資源製作，把時間還給教學。",
  },
  {
    slug: "sme",
    name: "中小企業",
    icon: Store,
    pain: "人手短缺，老闆事事親力親為，難以擴展。",
    play: "以自動化與 CRM 建立可複製的營運系統，讓生意不再依賴個人。",
  },
  {
    slug: "professional-services",
    name: "專業服務",
    icon: Scale,
    pain: "計時收費模式下，非收費工時直接侵蝕利潤。",
    play: "以 AI 處理文件草擬、研究與行政工作，提升每位專業人員的產出。",
  },
  {
    slug: "retail",
    name: "零售",
    icon: ShoppingBag,
    pain: "線上線下數據割裂，會員經營停留在積分層面。",
    play: "整合客戶數據，以 AI 驅動個人化推廣與補貨預測。",
  },
  {
    slug: "healthcare",
    name: "醫療保健",
    icon: HeartPulse,
    pain: "預約、覆診提醒與查詢回覆消耗大量前台人手。",
    play: "以合規的自動化流程處理預約與跟進，讓團隊專注病人服務。",
  },
  {
    slug: "ngo",
    name: "非牟利機構",
    icon: HandHeart,
    pain: "資源有限，籌款、義工管理與匯報工作全靠人手。",
    play: "以低成本自動化與 CRM 管理捐款者關係，提升籌款效率。",
  },
  {
    slug: "manufacturing",
    name: "製造業",
    icon: Factory,
    pain: "報價流程慢、訂單資料人手輸入，錯漏影響交期。",
    play: "自動化報價與訂單流程，以數據儀表板掌握生產與銷售全局。",
  },
  {
    slug: "startup",
    name: "初創企業",
    icon: Rocket,
    pain: "團隊小、增長壓力大，每個人都要一當十。",
    play: "從第一日建立 AI 原生的營運與增長系統，以小團隊做大規模。",
  },
];
