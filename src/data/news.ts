export interface NewsItem {
  id: string;
  date: string;
  category: { zh: string; en: string };
  title: { zh: string; en: string };
  excerpt: { zh: string; en: string };
}

export const news: NewsItem[] = [
  {
    id: "2026-may-day",
    date: "2026-04-29",
    category: { zh: "公司公告", en: "Announcement" },
    title: {
      zh: "讯记科技 2026 年五一劳动节放假安排",
      en: "Comark 2026 Labor Day Holiday Schedule",
    },
    excerpt: {
      zh: "值此五一国际劳动节之际，讯记科技衷心感谢您一直以来的支持与厚爱。根据《国务院办公厅关于 2026 年部分节假日安排的通知》，现将放假安排通知如下……",
      en: "Thank you for your continued support. According to the State Council holiday schedule for 2026, please find our Labor Day holiday arrangements below……",
    },
  },
  {
    id: "2026-qingming",
    date: "2026-04-02",
    category: { zh: "公司公告", en: "Announcement" },
    title: {
      zh: "讯记科技 2026 年清明放假安排",
      en: "Comark 2026 Qingming Festival Holiday Schedule",
    },
    excerpt: {
      zh: "尊敬的客户：根据国务院办公厅关于 2026 年部分节假日安排的通知，讯记科技清明假期安排如下，敬请知悉……",
      en: "Dear customers: According to the State Council 2026 holiday schedule, please find our Qingming Festival arrangements below……",
    },
  },
  {
    id: "2026-spring-festival",
    date: "2026-02-04",
    category: { zh: "公司公告", en: "Announcement" },
    title: {
      zh: "讯记科技 2026 年春节放假安排",
      en: "Comark 2026 Spring Festival Holiday Schedule",
    },
    excerpt: {
      zh: "值此新春佳节来临之际，讯记科技衷心感谢您一直以来的支持与厚爱。现将春节放假安排通知如下……",
      en: "As the Spring Festival approaches, thank you for your support. Please find our holiday schedule below……",
    },
  },
  {
    id: "2026-new-year",
    date: "2025-12-31",
    category: { zh: "公司公告", en: "Announcement" },
    title: {
      zh: "讯记科技 2026 年元旦放假安排",
      en: "Comark 2026 New Year Holiday Schedule",
    },
    excerpt: {
      zh: "尊敬的客户：元旦佳节将至，讯记科技祝您新年快乐！现将元旦假期安排通知如下……",
      en: "Dear customers: Wishing you a Happy New Year! Please find our New Year holiday arrangements below……",
    },
  },
];
