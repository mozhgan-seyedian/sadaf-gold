/**
 * برش یک آرایه به صفحه‌ها
 *   const { items, page, totalPages, total } = paginate(list, 2, 8);
 */
export function paginate(list, page = 1, perPage = 10) {
  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const current = Math.min(Math.max(1, Math.floor(Number(page)) || 1), totalPages);
  const start = (current - 1) * perPage;
  return { items: list.slice(start, start + perPage), page: current, totalPages, total };
}
 
/**
 * شماره‌های قابل نمایش با «…» برای صفحه‌های زیاد
 *   getPageRange(5, 10)  ⟵  [1, '…', 4, 5, 6, '…', 10]
 */
export function getPageRange(current, total, siblings = 1) {
  const pages = [1];
  const start = Math.max(2, current - siblings);
  const end = Math.min(total - 1, current + siblings);
  if (start > 2) pages.push('…');
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push('…');
  if (total > 1) pages.push(total);
  return pages;
}
 