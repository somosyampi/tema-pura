// As páginas ao redor da atual, com a primeira e a última sempre à vista; 0 marca um salto.
export function pageWindow(page: number, pages: number) {
  const near = [...new Set([1, page - 1, page, page + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b)
  return near.flatMap((n, index) => (index > 0 && n - near[index - 1] > 1 ? [0, n] : [n]))
}
