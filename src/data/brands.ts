// Marcas, reputación y artículos. Para un nuevo reporte se edita este archivo y se corre `npm run datos`.
// Imágenes: cambiar la URL (o poner un archivo en /public y usar su ruta).
const pop = (site: string, id: string, w = 1400) => `https://popmenucloud.com/cdn-cgi/image/width=${w},height=${w},format=auto,fit=scale-down/${site}/${id}`;
const chets = (id: string, w?: number) => pop('ihuawbng', id, w);
const liams = (id: string, w?: number) => pop('ilmazrxt', id, w);
const E = 'https://3elevendallas.com/wp-content/uploads/';
const R = 'https://rjmexicancuisine.com/wp-content/uploads/';

export type L = { es: string; en: string };
export type BrandId = '3eleven' | 'rj' | 'chets' | 'liams' | 'moaks' | 'mas';

export interface Brand {
  id: BrandId; name: string; short: string; accent: string; logo: string; photo: string; site: string; address: string;
  rating: number; reviews: number; dist: number[]; // 5★..1★
  sample: { n: number; stars: number[]; replied: number }; // stars 1★..5★
  dims: Record<Dim, [number, number]>; // menciones [en 4-5★, en 1-3★]
  quote: { text: string; who: string };
  insight: L; strength: L; opportunity: L;
}
export type Dim = 'food' | 'service' | 'ambience' | 'facility' | 'value' | 'overall';

const d = (food: [number, number], service: [number, number], ambience: [number, number], facility: [number, number], value: [number, number], overall: [number, number]) => ({ food, service, ambience, facility, value, overall });
export const maps = (b: Brand) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.name + ' ' + b.address)}`;

export const BRANDS: Brand[] = [
  { id: '3eleven', name: '3Eleven Dallas', short: '3Eleven', accent: '#C9A45C', site: 'https://3elevendallas.com', address: '311 N Market St #100, Dallas, TX 75202',
    logo: E + '2026/07/logo-3-eleven-combinado.png', photo: E + '2026/09/DSC_4685-compressed-scaled.webp',
    rating: 4.8, reviews: 5690, dist: [4992, 361, 126, 84, 127], sample: { n: 33, stars: [0, 0, 1, 2, 30], replied: 31 },
    dims: d([17, 1], [16, 0], [7, 0], [0, 0], [1, 0], [19, 0]),
    quote: { text: 'Excellent service, good drinks, and great happy hour specials!', who: 'Erinn F.' },
    insight: { es: 'El Short de postre disparó el alcance. Repetir el formato de antojo.', en: 'The dessert Short drove reach. Repeat the craving-style format.' },
    strength: { es: 'Atención personalizada', en: 'Personal service' }, opportunity: { es: 'Disponibilidad de la carta (vino)', en: 'Menu availability (wine)' } },
  { id: 'rj', name: 'RJ Mexican Cuisine', short: 'RJ', accent: '#E2553D', site: 'https://rjmexicancuisine.com', address: '1701 N Market St #102, Dallas, TX 75202',
    logo: R + '2026/06/logo-rjmexicancuisine-blanco.svg', photo: R + '2026/06/Fajitas-56.webp',
    rating: 4.8, reviews: 12211, dist: [10768, 656, 295, 166, 326], sample: { n: 236, stars: [7, 4, 5, 18, 202], replied: 220 },
    dims: d([105, 12], [99, 6], [25, 2], [6, 3], [2, 4], [111, 6]),
    quote: { text: 'Camilla and Daisy took care of our group.', who: 'Ashley J.' },
    insight: { es: 'El canal mejor repartido. Las bebidas lideran en video.', en: 'The most evenly spread channel. Drinks lead on video.' },
    strength: { es: 'Servicio y comida auténtica', en: 'Service and authentic food' }, opportunity: { es: 'Relación calidad-precio', en: 'Value for money' } },
  { id: 'chets', name: "Chet's Dallas", short: "Chet's", accent: '#3FA77A', site: 'https://www.chetsdallas.com', address: '208 N Market St, Dallas, TX 75202',
    logo: chets('fa593880-d24a-4190-b395-567d06837f03.png', 500), photo: chets('05f1af18-1d4e-4935-91d3-d955bbe7b08e.jpg'),
    rating: 4.8, reviews: 3098, dist: [2765, 176, 47, 34, 76], sample: { n: 46, stars: [2, 0, 1, 6, 37], replied: 43 },
    dims: d([20, 1], [18, 2], [10, 0], [2, 1], [3, 0], [28, 1]),
    quote: { text: 'Best spot to get a drink downtown. Friendly staff.', who: 'Matt T.' },
    insight: { es: 'Un Short concentra casi todas las vistas. Falta repartir el alcance.', en: 'One Short holds almost all views. Reach needs to spread.' },
    strength: { es: 'Ambiente y atención', en: 'Atmosphere and hospitality' }, opportunity: { es: 'Entregas a domicilio y teléfono', en: 'Delivery and phone response' } },
  { id: 'liams', name: "The Liam's Steakhouse", short: "Liam's", accent: '#B9848C', site: 'https://www.theliamssteakhouse.com', address: '1713 N Market St, Dallas, TX 75202',
    logo: liams('b7b8ada3-92ef-4a86-b1bb-cafe117f0a72.png', 500), photo: liams('d8449aa8-6f21-4363-ac0d-502c7d0e1312.jpg'),
    rating: 4.7, reviews: 2118, dist: [1845, 95, 48, 34, 96], sample: { n: 138, stars: [7, 2, 1, 3, 125], replied: 125 },
    dims: d([68, 6], [67, 5], [16, 2], [0, 0], [1, 3], [78, 5]),
    quote: { text: 'Ivan and Anna were awesome. Food was great!', who: 'Trevor S.' },
    insight: { es: 'El único con datos que crece en Google frente a 2025. Falta alcance en video.', en: 'The only measured Google profile up on 2025. Video reach lags.' },
    strength: { es: 'Equipo de servicio destacado', en: 'Standout service team' }, opportunity: { es: 'Consistencia acorde al precio', en: 'Consistency that matches price' } },
  { id: 'moaks', name: "Moak's Family Texas BBQ", short: "Moak's", accent: '#D9822B', site: 'https://moakstexasbbq.com', address: '302 N Market St, Dallas, TX 75202',
    logo: 'https://static-content.owner.com/funnel/images/6a7a7fb9-2bbb-4179-b242-e2ac6b6a3597', photo: 'https://static-content.owner.com/a8efb8a3-9b96-4115-b87b-8dc3be612728.png',
    rating: 4.8, reviews: 4210, dist: [3615, 376, 78, 60, 81], sample: { n: 187, stars: [7, 7, 5, 18, 150], replied: 12 },
    dims: d([98, 12], [39, 4], [13, 1], [2, 2], [5, 1], [71, 4]),
    quote: { text: 'Best we tried in Dallas and we tried a bunch!', who: 'Jennifer M.' },
    insight: { es: 'Resolver el perfil duplicado y responder reseñas.', en: 'Fix the duplicate profile and reply to reviews.' },
    strength: { es: 'Sabor y brisket', en: 'Flavor and brisket' }, opportunity: { es: 'Temperatura y porciones; responder', en: 'Temperature and portions; replies' } },
  { id: 'mas', name: 'Más Street Tacos', short: 'Más', accent: '#E8B931', site: 'https://getmastacos.com', address: '1722 N Market St, Dallas, TX 75202',
    logo: 'https://static-content.owner.com/funnel/images/29219c72-df6f-499f-a515-757a0bc4b7f9', photo: 'https://static-content.owner.com/643e0000-a723-4752-9094-565fd83a9282.png',
    rating: 4.6, reviews: 728, dist: [627, 33, 16, 15, 37], sample: { n: 32, stars: [4, 2, 1, 1, 24], replied: 26 },
    dims: d([18, 4], [10, 2], [0, 1], [1, 0], [1, 0], [11, 1]),
    quote: { text: 'Great place with excellent tacos.', who: 'amazingamanda725' },
    insight: { es: 'Base pequeña. Publicar sin pausas y sumar reseñas.', en: 'Small base. Publish steadily and grow reviews.' },
    strength: { es: 'Tacos y birria', en: 'Tacos and birria' }, opportunity: { es: 'Trato al cliente y pedidos completos', en: 'Staff attitude and order accuracy' } },
];
export const brand = (id: BrandId) => BRANDS.find(b => b.id === id)!;

export type Cat = 'seasonal' | 'gastronomy' | 'events' | 'seo' | 'identity' | 'promo';
export interface Article { brand: BrandId; date: string; title: string; url: string; cat: Cat; img: string; kw?: string }
const a = (b: BrandId, date: string, cat: Cat, title: string, url: string, img: string, kw?: string): Article => ({ brand: b, date, cat, title, url, img, kw });
const E3 = (s: string) => `https://3elevendallas.com/${s}/`;
const RB = (s: string) => `https://rjmexicancuisine.com/blog/${s}/`;
const CP = (s: string) => `https://www.chetsdallas.com/posts/${s}`;
const LP = (s: string) => `https://www.theliamssteakhouse.com/posts/${s}`;

export const ARTICLES: Article[] = [
  a('3eleven', '2026-11-06', 'events', 'The Office Holiday Party Downtown Dallas Teams Actually Enjoy', E3('office-holiday-party-downtown-dallas-checklist'), E + '2026/11/two-glasses-of-sparkling-wine-with-gold-ribbon-and-a-bottle-1024x682.webp', 'office holiday party downtown Dallas'),
  a('3eleven', '2026-11-12', 'seo', 'Farm-to-Table Restaurant Dallas Guide', E3('farm-to-table-restaurant-dallas-west-end'), E + '2026/11/smiling-chef-adding-a-final-garnish-to-a-fresh-colorful-plat-1024x655.webp', 'farm-to-table restaurant Dallas'),
  a('3eleven', '2026-11-26', 'gastronomy', 'Happy Hour West End Dallas: 10 Classic Cocktails', E3('happy-hour-west-end-dallas-classic-cocktails'), E + '2026/11/friends-ordering-classic-cocktails-from-a-bartender-at-a-res-1024x682.webp', 'happy hour West End Dallas'),
  a('3eleven', '2026-12-21', 'gastronomy', 'Texas Winter Produce: 7 Ingredients', E3('texas-winter-produce-farm-to-table-dallas'), E + '2026/12/basket-of-fresh-winter-vegetables-with-carrots-beets-onions-1024x682.webp', 'Texas winter produce'),
  a('3eleven', '2026-12-22', 'seasonal', "New Year's Eve downtown Dallas: a checklist", E3('new-years-eve-downtown-dallas-checklist'), E + '2026/12/downtown-dallas-skyline-lit-up-at-night-and-reflected-in-the-1024x678.webp', "New Year's Eve downtown Dallas"),
  a('rj', '2026-11-11', 'seasonal', "What is a posada? Mexico's Christmas tradition", RB('what-is-a-posada-mexican-christmas-dallas'), R + '2026/11/red-poinsettias-in-front-of-soft-christmas-lights-a-classic-1024x682.webp', 'what is a posada'),
  a('rj', '2026-11-12', 'events', 'Holiday party catering Dallas', RB('holiday-party-catering-dallas-drop-off-pick-up-full-service'), R + '2026/11/platter-of-crispy-flautas-with-salsa-lettuce-and-tomato-on-a-1024x576.webp', 'holiday party catering Dallas'),
  a('rj', '2026-11-19', 'seasonal', 'Thanksgiving week downtown Dallas', RB('thanksgiving-week-downtown-dallas-mexican-lunch-dinner-family'), R + '2026/11/downtown-dallas-skyline-lit-up-at-night-and-reflected-in-the-1024x678.webp', 'Thanksgiving week downtown Dallas'),
  a('rj', '2026-11-26', 'gastronomy', 'Margarita flavors explained', RB('margarita-flavors-downtown-dallas'), R + '2026/11/three-margaritas-two-red-and-one-lime-on-a-colorful-mexican-1024x682.webp', 'margarita flavors'),
  a('rj', '2026-12-03', 'seasonal', 'How to throw a posada party in Dallas', RB('how-to-throw-a-posada-party-dallas'), R + '2026/12/glowing-mexican-star-lanterns-hanging-at-night-a-festive-pos-1024x682.webp', 'how to throw a posada'),
  a('rj', '2026-12-10', 'seasonal', 'Day of the Virgin of Guadalupe', RB('day-of-the-virgin-of-guadalupe-december-12-dallas'), R + '2026/12/statue-of-the-virgin-of-guadalupe-with-a-turquoise-cloak-and-1024x682.webp', 'Day of the Virgin of Guadalupe'),
  a('rj', '2026-12-21', 'seasonal', 'Tamales at Christmas', RB('tamales-at-christmas-mexican-tradition-dallas'), R + '2026/12/tamales-at-christmas-husk-wrapped-tamales-on-a-red-plate-wit-1024x576.webp', 'tamales at Christmas'),
  a('rj', '2026-12-22', 'events', 'Mexican food for a group', RB('mexican-food-for-a-group-fajitas-enchiladas-tacos-dallas'), R + '2026/12/mexican-food-for-a-group-shrimp-fajitas-with-peppers-and-oni-1024x682.webp', 'Mexican food for a group'),
  a('chets', '2026-11-11', 'gastronomy', 'What is boxty? The Irish potato pancake', CP('what-is-boxty-the-irish-potato-pancake-behind-chets-crispy-boxty-tots'), chets('9ffebc78-164d-4f79-adaa-2849c7d73d7b.jpg', 900)),
  a('chets', '2026-12-11', 'seasonal', 'Irish Christmas traditions', CP('irish-christmas-traditions-from-candles-in-the-window-to-little-christmas'), chets('454f8ea4-a7d3-4ec3-a101-b0a7a5e87d02.jpg', 900)),
  a('chets', '2026-12-22', 'identity', 'Irish pub traditions explained', CP('irish-pub-traditions-explained-rounds-toasts-and-what-slainte-means'), chets('9137a36b-0b05-4506-9bbf-916e6a12bd72.jpg', 900)),
  a('liams', '2026-11-11', 'seo', 'Halal Steakhouse Dallas', LP('halal-steakhouse-dallas-what-a-halal-menu-means-for-a-fine-dining-dinner'), liams('04819783-72ba-49c9-bd02-b31a84a9dae7.jpg', 900)),
  a('liams', '2026-12-11', 'seasonal', 'Holiday Dinner Date Dallas', LP('holiday-dinner-date-dallas-how-to-plan-a-december-steak-night'), liams('670c05a9-9c0b-47e3-b44d-a0f6cdd99374.jpg', 900)),
  a('liams', '2026-12-22', 'gastronomy', 'Rack of Lamb vs Steak', LP('rack-of-lamb-vs-steak-how-to-choose-your-holiday-main-course'), liams('fcd56fe9-dca8-413d-9cae-278c59a709da.jpg', 900)),
];
export const BANNERS = [
  { brand: '3eleven' as BrandId, img: E + '2026/11/3Eleven-banner-holidays-2026-compressed.webp' },
  { brand: 'rj' as BrandId, img: R + '2026/11/Banner-web_End-Year_RJ-compressed.webp' },
];
