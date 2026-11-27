import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, afterNextRender, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Content, Lang } from './content.types';
import { en } from './en';
import { es } from './es';
import { pt } from './pt';

const DICT: Record<Lang, Content> = { es, en, pt };
const KEY = 'colher.lang';

/**
 * Idioma del sitio. El HTML se prerenderiza en español (SEO principal: Bolivia).
 * En el navegador se recuerda la elección del visitante, o se usa el idioma del navegador
 * si es inglés o portugués (proveedores de Brasil, Argentina, EE. UU., etc.).
 */
@Injectable({ providedIn: 'root' })
export class LangService {
  private doc = inject(DOCUMENT);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private title = inject(Title);
  private meta = inject(Meta);

  readonly langs: { code: Lang; label: string }[] = [
    { code: 'es', label: 'ES' },
    { code: 'en', label: 'EN' },
    { code: 'pt', label: 'PT' },
  ];
  readonly lang = signal<Lang>('es');
  readonly t = computed(() => DICT[this.lang()]);

  constructor() {
    effect(() => {
      const l = this.lang();
      this.doc.documentElement.lang = l === 'es' ? 'es-BO' : l === 'pt' ? 'pt-BR' : 'en';
      this.meta.updateTag({ name: 'description', content: DICT[l].meta.description });
    });
    // Después de hidratar, aplica la preferencia del visitante (así no hay desajuste con el HTML prerenderizado)
    afterNextRender(() => {
      const saved = this.read();
      if (saved) return this.lang.set(saved);
      const nav = (navigator.language || '').slice(0, 2);
      if (nav === 'pt' || nav === 'en') this.lang.set(nav);
    });
  }

  set(l: Lang): void {
    this.lang.set(l);
    if (this.isBrowser) {
      try {
        localStorage.setItem(KEY, l);
      } catch {
        /* sin almacenamiento: solo dura la sesión */
      }
    }
  }

  /** Título de pestaña: "Sección | Colher" o el título general en la portada. */
  setTitle(section: string | null): void {
    this.title.setTitle(section ? `${section} | Colher` : this.t().meta.title);
  }

  private read(): Lang | null {
    try {
      const v = localStorage.getItem(KEY);
      return v === 'es' || v === 'en' || v === 'pt' ? v : null;
    } catch {
      return null;
    }
  }
}
