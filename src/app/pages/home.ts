import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MONO_LOGOS, logoSize } from '../data/logos';
import { PORTFOLIO } from '../data/portfolio';
import { CHANNEL_ICONS, PROCESS_ICONS, PROCESS_IMAGES, RETAILERS, TESTIMONIALS } from '../data/site';
import { LangService } from '../i18n/lang.service';
import { CtaBand } from '../shared/blocks';
import { Icon } from '../shared/icon';

interface BandLogo {
  name: string;
  slug: string | null;
  src: string;
  w: number;
  h: number;
}

/** Marcas que figuran en colher.com.bo pero no tienen ficha en el portafolio (no están en el catálogo de la API). */
const OTHER_BRANDS: [string, string][] = [
  ['Genomma Lab', 'brands/Genomma-Lab.png'],
  ['Asepxia', 'brands/Asepxia.png'],
  ['Cicatricure', 'brands/Cicatricure.png'],
  ['Goicoechea', 'brands/Goicochea.png'],
  ['Hidraderm', 'brands/Hidraderm.png'],
  ['Moskitoff', 'brands/Moskitoff.png'],
  ['Siluet 40', 'brands/Siluet40.png'],
  ['Sunless', 'brands/Sunless.png'],
  ['Teatrical', 'brands/Teatrical.png'],
  ['Tío Nacho', 'brands/Tio-Nacho.png'],
];

function toBand(name: string, slug: string | null, logo: string): BandLogo[] {
  const m = MONO_LOGOS[logo];
  return m ? [{ name, slug, src: m.src, ...logoSize(m) }] : [];
}

/** Fila 1: marcas del portafolio (con enlace a su ficha). Fila 2: el resto. */
function buildLogoRows(): BandLogo[][] {
  const own = PORTFOLIO.flatMap((b) => (b.logo ? toBand(b.name, b.slug, b.logo) : []));
  const other = OTHER_BRANDS.flatMap(([n, l]) => toBand(n, null, l));
  return [own, other].filter((r) => r.length);
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon, CtaBand],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {
  protected i18n = inject(LangService);
  protected channelIcons = CHANNEL_ICONS;
  protected processIcons = PROCESS_ICONS;
  protected processImages = PROCESS_IMAGES;
  protected retailers = RETAILERS;
  protected testimonials = TESTIMONIALS;
  protected logoRows = buildLogoRows();

  constructor() {
    effect(() => this.i18n.setTitle(null));
  }
}
