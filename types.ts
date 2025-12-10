export type PageView = 'home' | 'portfolio' | 'weddings' | 'corporate' | 'about' | 'contact';

export interface NavItem {
  label: string;
  view: PageView;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface Package {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
  cta: string;
}