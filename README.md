# BlueOcean.ai 企業網站

企業 AI 顧問公司網站，以 Next.js 15、React 19 與 Tailwind CSS 4 建置。

## 技術棧

- Next.js 15（App Router、Server Components、Turbopack）
- React 19
- Tailwind CSS 4
- Motion（Framer Motion 後繼版本）
- Lucide 圖示
- next/font（Manrope + Noto Sans TC）

## 開發

```bash
npm install
npm run dev
```

瀏覽 http://localhost:3000。

## 建置與部署

```bash
npm run build
npm start
```

專案可直接部署至 Vercel。記得於 `src/lib/site.ts` 更新正式網域、聯絡資料與社交連結。

## 專案結構

- `src/app/`：所有頁面（首頁、關於、解決方案、行業、案例、知識中心、工作坊、定價、FAQ、聯絡、預約、法律頁）
- `src/components/`：共用元件（導覽列、頁尾、表單、動效、CTA）
- `src/lib/data/`：內容資料（解決方案、行業、案例、文章、FAQ、客戶評價），日後可遷移至 Sanity CMS
- `public/images/`：網站圖像資產

## SEO

已內建：每頁獨立 title 與 meta description、canonical URL、Open Graph、JSON-LD（Organization、Service、Article、FAQPage）、sitemap.xml 與 robots.txt。
