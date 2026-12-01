export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
}

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Pizza de la huerta',
    category: 'Pizza',
    price: 38000,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
    badge: 'Más pedido',
  },
  {
    id: 'p2',
    title: 'Bowl verde mediterráneo',
    category: 'Saludable',
    price: 29000,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500',
    badge: 'Envío gratis',
  },
  {
    id: 'p3',
    title: 'Hamburguesa Trufada',
    category: 'Hamburguesas',
    price: 34000,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
    badge: 'Oferta',
  },
  {
    id: 'p4',
    title: 'Sushi Roll Salmón (10 bocados)',
    category: 'Japonés',
    price: 42000,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500',
  },
  {
    id: 'p5',
    title: 'Ramen Tonkotsu Especial',
    category: 'Japonés',
    price: 32000,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500',
  },
  {
    id: 'p6',
    title: 'Tacos Al Pastor (3 unidades)',
    category: 'Postres',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=500',
  },
];