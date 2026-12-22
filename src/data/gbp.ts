// Google Business Profile › Rendimiento (consultado el 22 dic 2026; datos diarios hasta el 20 dic).
// Columnas: [interacciones, clics en carta, llamadas, reservas, cómo llegar, clics al sitio]
import type { BrandId } from './brands';
export interface Gbp {
  nov: number[]; nov20: number[]; dec20: number[];
  viewsNov: number; viewsDec: number; searchNov: number;
  yoyInt: number; yoyViews: number; // nov 2026 vs nov 2025, según Google
  posts: number; postsMore?: boolean; // publicaciones visibles de noviembre y diciembre
}
/** Moak's no aparece: su perfil en la cuenta figura como "Duplicado" y no carga estadísticas. */
export const GBP: Partial<Record<BrandId, Gbp>> = {
  '3eleven': { nov: [2451, 705, 89, 7, 691, 959], nov20: [1776, 532, 60, 5, 507, 672], dec20: [1652, 381, 51, 5, 613, 602], viewsNov: 120000, viewsDec: 80909, searchNov: 63411, yoyInt: -49.5, yoyViews: -57.1, posts: 1 },
  rj: { nov: [3339, 790, 160, 33, 1409, 947], nov20: [2412, 563, 85, 20, 1035, 709], dec20: [1955, 378, 106, 31, 902, 538], viewsNov: 103000, viewsDec: 69051, searchNov: 64110, yoyInt: -19.0, yoyViews: -51.3, posts: 2 },
  chets: { nov: [2430, 818, 90, 18, 626, 878], nov20: [1803, 600, 63, 7, 472, 661], dec20: [1518, 424, 56, 26, 444, 568], viewsNov: 82120, viewsDec: 53136, searchNov: 50054, yoyInt: -28.6, yoyViews: -32.5, posts: 20, postsMore: true },
  liams: { nov: [3796, 988, 299, 71, 1068, 1370], nov20: [2736, 727, 196, 33, 803, 977], dec20: [2311, 511, 190, 69, 734, 807], viewsNov: 60504, viewsDec: 42829, searchNov: 32676, yoyInt: 36.7, yoyViews: 11.8, posts: 5 },
  mas: { nov: [694, 150, 31, 0, 286, 227], nov20: [534, 128, 22, 0, 220, 164], dec20: [409, 69, 8, 0, 204, 128], viewsNov: 34604, viewsDec: 21835, searchNov: 20604, yoyInt: -9.6, yoyViews: -6.1, posts: 5 },
};
const all = Object.values(GBP);
const col = (k: 'nov' | 'nov20' | 'dec20', i: number) => all.reduce((s, g) => s + g[k][i], 0);
export const GT = {
  nov20: [0, 1, 2, 3, 4, 5].map(i => col('nov20', i)), dec20: [0, 1, 2, 3, 4, 5].map(i => col('dec20', i)),
  viewsNov: all.reduce((s, g) => s + g.viewsNov, 0), viewsDec: all.reduce((s, g) => s + g.viewsDec, 0),
  searchNov: all.reduce((s, g) => s + g.searchNov, 0), posts: all.reduce((s, g) => s + g.posts, 0),
};
export const change = (a: number, b: number) => ((b - a) / a) * 100;
