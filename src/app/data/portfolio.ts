import data from './portfolio.json';

export interface PortfolioProduct {
  name: string;
  category: string;
  image: string;
  registry: string | null;
}

export interface PortfolioBrand {
  name: string;
  slug: string;
  logo: string | null;
  categories: string[];
  products: PortfolioProduct[];
}

/** Portafolio generado por scripts/sync-portfolio.mjs (sin precios ni stock). */
export const PORTFOLIO: PortfolioBrand[] = (data as { brands: PortfolioBrand[] }).brands;

export const brandBySlug = (slug: string) => PORTFOLIO.find((b) => b.slug === slug);
