export type Testimonial = {
  text: string;
  author: string;
  role: string;
  company: string;
  image: string;
  imageAlt?: string;
};

export const testimonials: Testimonial[] = [
  {
    text: "以前旺季總有查詢石沉大海，現在每個商機的狀態一目了然，同事跟進也有系統可依。",
    author: "陳德賢",
    role: "執行合夥人",
    company: "會計師事務所",
    image: "/images/testimonial-1.png",
  },
  {
    text: "團隊終於不用再花整天核對訂單，可以專注做真正影響生意的事。回望最大的成本，其實是太遲開始。",
    author: "梁曉彤",
    role: "營運總監",
    company: "連鎖零售品牌",
    image: "/images/testimonial-2.png",
  },
  {
    text: "培訓不是講理論，而是用我們學校自己的場景做練習，同事第二天就能用得上。",
    author: "何俊霖",
    role: "校長",
    company: "直資中學",
    image: "/images/testimonial-3.png",
  },
  {
    text: "三家 AI 廠商各自推方案，我們無從判斷。他們幫我們排好用例優先次序，還在合約談下用量彈性條款，八星期試點就驗證了客服自動化能節省四成工時。",
    author: "周凱盈",
    role: "數碼轉型主管",
    company: "零售集團",
    image: "/images/office-workspace.png",
    imageAlt: "零售集團的開放式辦公空間",
  },
];
