import { Product, Category } from '../types/types';
export const CATEGORIES: Category[] = [
  { id: '1', name: { uz: 'Yotoqxona', ru: 'Спальня', en: 'Bedroom' }, slug: 'bedroom', image: 'https://images.unsplash.com/photo-15056919388895-1758d7feb511?auto=format&fit=crop&q=80&w=800' },
  { id: '2', name: { uz: 'Mehmonxona', ru: 'Гостиная', en: 'Living Room' }, slug: 'living-room', image: 'https://images.unsplash.com/photo-1583847268964-b28dc2f51ac9?auto=format&fit=crop&q=80&w=800' },
  { id: '3', name: { uz: 'Ofis', ru: 'Офис', en: 'Office' }, slug: 'office', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800' },
  { id: '4', name: { uz: 'Oshxona', ru: 'Кухня', en: 'Kitchen' }, slug: 'kitchen', image: 'https://images.unsplash.com/photo-1556911223-e2552026354a?auto=format&fit=crop&q=80&w=800' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: { uz: 'Velvet Soft Divan', ru: 'Диван Velvet Soft', en: 'Velvet Soft Sofa' },
    category: 'living-room',
    price: 5200000,
    description: {
      uz: 'Premium sifatli baxmal mato va ergonomik shakl. Dam olish uchun ideal tanlov.',
      ru: 'Бархатная ткань премиум-качества и эргономичная форма. Идеальный выбор для отдыха.',
      en: 'Premium velvet fabric and ergonomic shape. The ideal choice for relaxation.'
    },
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000', 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1000'],
    dimensions: '240x100x85 cm',
    material: { uz: 'Baxmal (Velvet)', ru: 'Бархат', en: 'Velvet' },
    style: 'modern',
    color: 'Emerald',
    assembly: 'none',
    inStock: true,
    rating: 4.9,
    reviewsCount: 24
  },
  {
    id: 'p2',
    name: { uz: 'Eman Krovati "Grand"', ru: 'Кровать из дуба "Grand"', en: 'Oak Bed "Grand"' },
    category: 'bedroom',
    price: 14500000,
    description: {
      uz: 'Tabiiy emandan ishlangan, mustahkam va hashamatli yotoq.',
      ru: 'Крепкая и роскошная кровать из натурального дуба.',
      en: 'Sturdy and luxurious bed made of natural oak.'
    },
    images: ['https://images.unsplash.com/photo-1505693415918-9f3560a97573?auto=format&fit=crop&q=80&w=1000'],
    dimensions: '210x190x120 cm',
    material: { uz: 'Eman (Oak)', ru: 'Дуб', en: 'Oak' },
    style: 'classic',
    color: 'Natural Oak',
    assembly: 'full',
    inStock: true,
    rating: 4.8,
    reviewsCount: 15
  },
  {
    id: 'p6',
    name: { uz: 'Yong‘oq (Walnut) Ovqat Stoli', ru: 'Обеденный стол из Ореха', en: 'Walnut Dining Table' },
    category: 'kitchen',
    price: 12400000,
    description: {
      uz: 'Sifatli yong‘oq yog‘ochidan ishlangan eksklyuziv stol.',
      ru: 'Эксклюзивный стол из высококачественного ореха.',
      en: 'Exclusive table made of high-quality walnut wood.'
    },
    images: ['https://images.unsplash.com/photo-1530018607912-eff2df114fbe?auto=format&fit=crop&q=80&w=1000'],
    dimensions: '200x100x75 cm',
    material: { uz: 'Yong‘oq (Walnut)', ru: 'Орех', en: 'Walnut' },
    style: 'modern',
    color: 'Deep Walnut',
    assembly: 'partial',
    inStock: true,
    rating: 4.9,
    reviewsCount: 8
  },
  {
    id: 'p3',
    name: { uz: 'Loft Ish Stoli', ru: 'Рабочий стол в стиле Лофт', en: 'Loft Office Desk' },
    category: 'office',
    price: 2100000,
    description: {
      uz: 'Metal karkas va tabiiy yog‘och usti. Minimalist va zamonaviy.',
      ru: 'Металлический каркас и столешница из натурального дерева.',
      en: 'Metal frame and natural wood top. Minimalist and modern.'
    },
    images: ['https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=1000'],
    dimensions: '150x75x75 cm',
    material: { uz: 'Metal', ru: 'Металл', en: 'Metal' },
    style: 'loft',
    color: 'Industrial Gray',
    assembly: 'partial',
    inStock: true,
    rating: 4.7,
    reviewsCount: 42
  },
  {
    id: 'p7',
    name: { uz: 'Metal Kutubxona Javoni', ru: 'Металлическая книжная полка', en: 'Metal Bookcase' },
    category: 'office',
    price: 3450000,
    description: {
      uz: 'Mustahkam metal konstruktsiya va keng javonlar.',
      ru: 'Прочная металлическая конструкция и просторные полки.',
      en: 'Sturdy metal construction and spacious shelves.'
    },
    images: ['https://images.unsplash.com/photo-1594620302200-9a7622d4a13f?auto=format&fit=crop&q=80&w=1000'],
    dimensions: '100x40x180 cm',
    material: { uz: 'Metal', ru: 'Металл', en: 'Metal' },
    style: 'minimalism',
    color: 'Black',
    assembly: 'full',
    inStock: true,
    rating: 4.6,
    reviewsCount: 19
  },
  {
    id: 'p4',
    name: { uz: 'Mramor Oshxona Stoli', ru: 'Кухонный стол из Мрамора', en: 'Marble Kitchen Table' },
    category: 'kitchen',
    price: 9800000,
    description: {
      uz: 'Haqiqiy mramor va oltin rangdagi oyoqlar. Hashamat ramzi.',
      ru: 'Настоящий мрамор и золотистые ножки. Символ роскоши.',
      en: 'Genuine marble and golden legs. A symbol of luxury.'
    },
    images: ['https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=1000'],
    dimensions: '180x90x76 cm',
    material: { uz: 'Mramor', ru: 'Мрамор', en: 'Marble' },
    style: 'modern',
    color: 'White/Gold',
    assembly: 'full',
    inStock: true,
    rating: 5.0,
    reviewsCount: 10
  },
  {
    id: 'p5',
    name: { uz: 'Ergonomik Kreslo "Zen"', ru: 'Эргономичное кресло "Zen"', en: 'Ergonomic Chair "Zen"' },
    category: 'office',
    price: 3200000,
    description: {
      uz: 'Uzoq vaqt ishlash uchun mo‘ljallangan eng qulay kreslo.',
      ru: 'Самое удобное кресло, предназначенное для длительной работы.',
      en: 'The most comfortable chair designed for long hours of work.'
    },
    images: ['https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&q=80&w=1000'],
    dimensions: 'Standard',
    material: { uz: 'Setka mato', ru: 'Сетчатая ткань', en: 'Mesh' },
    style: 'minimalism',
    color: 'Black',
    assembly: 'partial',
    inStock: true,
    rating: 4.9,
    reviewsCount: 120
  }
];
