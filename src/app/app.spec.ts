import { en } from './i18n/en';
import { es } from './i18n/es';
import { pt } from './i18n/pt';
import { PORTFOLIO } from './data/portfolio';

describe('Contenido', () => {
  it('los tres idiomas tienen las mismas listas', () => {
    for (const t of [en, pt]) {
      expect(t.home.stats.length).toBe(es.home.stats.length);
      expect(t.home.process.length).toBe(es.home.process.length);
      expect(t.channels.items.length).toBe(es.channels.items.length);
      expect(t.services.items.length).toBe(es.services.items.length);
      expect(t.brands.countries.length).toBe(12);
    }
  });

  it('el portafolio no expone precios ni stock', () => {
    expect(PORTFOLIO.length).toBeGreaterThan(0);
    const json = JSON.stringify(PORTFOLIO);
    expect(json).not.toMatch(/"price"|"stock"|"listPrice"/);
  });
});
