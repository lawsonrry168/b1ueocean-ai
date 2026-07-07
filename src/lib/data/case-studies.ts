export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string[];
  results: { value: string; label: string }[];
  quote?: { text: string; author: string; role: string };
  image: string;
  imageAlt: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "professional-services-crm",
    client: "本地會計師事務所",
    industry: "專業服務",
    title: "以 CRM 與自動跟進，三個月內查詢轉化率提升 35%",
    summary:
      "一間約 40 人的會計師事務所，查詢散落於電郵與 WhatsApp，合夥人無法掌握商機狀態。我們為其建立 CRM 與自動跟進系統。",
    challenge:
      "事務所每月收到過百個新查詢，但由不同合夥人各自跟進，沒有統一紀錄。查詢平均要兩至三日才獲回覆，旺季更常有商機被遺漏，管理層完全看不到銷售管道的全貌。",
    solution: [
      "設計由查詢到委聘的標準客戶旅程，統一各合夥人的跟進流程",
      "建置 CRM 系統，整合網站表格、電郵與 WhatsApp 查詢來源",
      "設定自動回覆與跟進提醒，確保每個查詢於四小時內獲首次回應",
      "以 AI 草擬報價與跟進電郵初稿，由同事覆核後發出",
      "為管理層建立每週銷售管道儀表板",
    ],
    results: [
      { value: "+35%", label: "查詢轉化率" },
      { value: "4 小時內", label: "首次回應時間（原為 2 至 3 日）" },
      { value: "0", label: "被遺漏的商機" },
    ],
    quote: {
      text: "以前旺季總有查詢石沉大海，現在每個商機的狀態一目了然，同事跟進也有系統可依。",
      author: "陳德賢",
      role: "執行合夥人",
    },
    image: "/images/professional-services.png",
    imageAlt: "會計師事務所合夥人檢視 CRM 銷售管道",
  },
  {
    slug: "retail-automation",
    client: "連鎖零售品牌",
    industry: "零售",
    title: "自動化訂單與客服流程，減少 80% 重複人手工作",
    summary:
      "一個擁有六間門市與網店的零售品牌，後勤團隊被訂單核對與客服查詢淹沒。我們以自動化流程重整其營運。",
    challenge:
      "網店與門市系統各自獨立，每日需人手核對訂單、更新庫存並回覆大量重複查詢。後勤團隊長期加班，訂單錯漏亦影響客戶體驗與評價。",
    solution: [
      "串接網店、POS 與倉存系統，自動同步訂單與庫存",
      "以 AI 客服助手處理常見查詢，複雜個案自動轉交真人",
      "自動化退換貨流程，由申請、審批到物流通知一氣呵成",
      "建立每日營運儀表板，即時追蹤銷售、庫存與客服指標",
    ],
    results: [
      { value: "-80%", label: "重複人手工作" },
      { value: "+68%", label: "客服回覆效率" },
      { value: "每週 45 小時", label: "後勤團隊節省時數" },
    ],
    quote: {
      text: "團隊終於不用再花整天核對訂單，可以專注做真正影響生意的事。",
      author: "梁曉彤",
      role: "營運總監",
    },
    image: "/images/sme-retail.png",
    imageAlt: "零售品牌負責人於門市檢視自動化營運數據",
  },
  {
    slug: "education-ai-adoption",
    client: "直資中學",
    industry: "教育",
    title: "全校 AI 培訓與行政自動化，教師每週節省 6.5 小時",
    summary:
      "一間直資中學希望在確保學術誠信的前提下導入 AI。我們為教職員設計分層培訓，並自動化重複的行政流程。",
    challenge:
      "教師對 AI 態度兩極：有人擔心學術誠信，有人已私下使用但欠缺指引。行政團隊則被通告、報表與家長溝通等重複工作佔據大量時間。",
    solution: [
      "與校方共同制定全校 AI 使用政策與學術誠信指引",
      "分層培訓：管理層策略工作坊、教師教學應用、行政實務班",
      "自動化通告發佈、家長回條統計與例行報表",
      "建立校內 Prompt 資源庫，沉淀教案設計與評估範本",
    ],
    results: [
      { value: "6.5 小時", label: "教師平均每週節省" },
      { value: "92%", label: "教職員課後持續使用 AI" },
      { value: "3 星期", label: "完成全校政策與培訓" },
    ],
    quote: {
      text: "培訓不是講理論，而是用我們學校自己的場景做練習，同事第二天就能用得上。",
      author: "何俊霖校長",
      role: "校長",
    },
    image: "/images/education-sector.png",
    imageAlt: "校長與行政主任討論校內 AI 應用方案",
  },
  {
    slug: "sme-lead-growth",
    client: "工程顧問公司",
    industry: "中小企業",
    title: "數碼營銷與 AI 內容引擎，合資格商機增長 42%",
    summary:
      "一間 20 人的工程顧問公司過度依賴轉介客源。我們為其建立以 SEO 與內容驅動的獲客系統。",
    challenge:
      "公司九成生意來自舊客轉介，增長完全被動。網站多年未更新，搜尋引擎上幾乎沒有曝光，市場團隊只有一人，無力持續產出內容。",
    solution: [
      "重整網站結構與服務頁，針對高商業意圖關鍵字優化",
      "建立 AI 輔助內容工作流程，每月穩定產出行業深度文章",
      "設置查詢表格與 CRM 串接，自動分派與跟進商機",
      "建立由瀏覽到成交的完整轉化追蹤",
    ],
    results: [
      { value: "+42%", label: "合資格商機" },
      { value: "3.2 倍", label: "自然搜尋流量" },
      { value: "-31%", label: "單次獲客成本" },
    ],
    image: "/images/hero-executive.png",
    imageAlt: "工程顧問公司管理層檢視營銷增長數據",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
