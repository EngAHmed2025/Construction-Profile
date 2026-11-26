// Document scans from the company profile. These pages are shared by both views.
export const credentialDocuments = [
  { page: 60, name: 'خطاب أمانة محافظة جدة' },
  { page: 63, name: 'اعتمادات المياه الوطنية ومحاضر الاستلام' },
  { page: 64, name: 'خطاب اعتماد مخطط اليحيى', image: 'page-64-yahya' },
  { page: 65, name: 'إقرار شركة المياه الوطنية' },
  { page: 66, name: 'اتفاقية هيئة الاتصالات والفضاء والتقنية' },
].map((doc) => ({ ...doc, image: doc.image ?? `page-${doc.page}` }));
