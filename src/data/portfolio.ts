export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: 'personal' | 'product' | 'event' | 'family';
  description: string;
  images: string[];
  story?: string;
  date: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    slug: 'corporate-headshots-jakarta',
    title: 'Corporate Headshots - Jakarta',
    category: 'personal',
    description: 'Professional headshots for corporate executives in modern office settings.',
    images: [
      '/images/portfolio/corporate-1.jpg',
      '/images/portfolio/corporate-2.jpg',
      '/images/portfolio/corporate-3.jpg',
    ],
    story: 'Captured in a sleek Jakarta office, these headshots reflect the professional confidence of our clients.',
    date: '2024-01-15',
  },
  {
    id: '2',
    slug: 'product-photography-fashion',
    title: 'Fashion Product Photography',
    category: 'product',
    description: 'High-quality product shots for an emerging fashion brand.',
    images: [
      '/images/portfolio/fashion-1.jpg',
      '/images/portfolio/fashion-2.jpg',
      '/images/portfolio/fashion-3.jpg',
    ],
    story: 'Showcasing the latest fashion trends with clean, professional product photography.',
    date: '2024-02-20',
  },
  {
    id: '3',
    slug: 'wedding-ceremony-bali',
    title: 'Wedding Ceremony - Bali',
    category: 'event',
    description: 'Beautiful wedding ceremony captured at a stunning Bali venue.',
    images: [
      '/images/portfolio/wedding-1.jpg',
      '/images/portfolio/wedding-2.jpg',
      '/images/portfolio/wedding-3.jpg',
    ],
    story: 'A magical day filled with love, captured against the backdrop of Bali\'s natural beauty.',
    date: '2024-03-10',
  },
  {
    id: '4',
    slug: 'family-portraits-jakarta',
    title: 'Family Portraits - Jakarta',
    category: 'family',
    description: 'Heartwarming family portraits in urban Jakarta settings.',
    images: [
      '/images/portfolio/family-1.jpg',
      '/images/portfolio/family-2.jpg',
      '/images/portfolio/family-3.jpg',
    ],
    story: 'Celebrating family bonds with candid and posed shots in the heart of Jakarta.',
    date: '2024-04-05',
  },
];

export const getPortfolioByCategory = (category: string) => {
  return portfolioItems.filter(item => item.category === category);
};

export const getPortfolioBySlug = (slug: string) => {
  return portfolioItems.find(item => item.slug === slug);
};