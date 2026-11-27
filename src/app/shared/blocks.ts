import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Faq } from '../i18n/content.types';
import { LangService } from '../i18n/lang.service';
import { Icon } from './icon';

/** Encabezado de las páginas internas, sobre el color primario, con los tres arcos del logo. */
@Component({
  selector: 'app-page-hero',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="ph">
      <svg class="arcs" viewBox="0 0 300 300" aria-hidden="true">
        <path d="M70 280 C 20 200, 30 90, 120 30" fill="none" stroke="#0f8a3c" stroke-width="20" stroke-linecap="round" />
        <path d="M120 260 C 80 190, 90 100, 170 50" fill="none" stroke="#f5b800" stroke-width="20" stroke-linecap="round" />
        <path d="M170 240 C 140 180, 150 110, 220 70" fill="none" stroke="#d7192d" stroke-width="20" stroke-linecap="round" />
      </svg>
      <div class="container inner">
        <span class="kicker">{{ kicker() }}</span>
        <h1>{{ title() }}</h1>
        @if (lead()) {
          <p>{{ lead() }}</p>
        }
        <ng-content />
      </div>
    </section>
  `,
  styles: `
    .ph { position: relative; overflow: hidden; background: var(--primary); color: var(--on-primary); padding-block: clamp(48px, 7vw, 88px); }
    .arcs { position: absolute; right: -40px; bottom: -70px; width: min(360px, 55vw); opacity: .35; pointer-events: none; }
    .inner { position: relative; display: grid; gap: 14px; max-width: var(--container); }
    .kicker { color: var(--on-primary); opacity: .75; }
    h1 { color: var(--on-primary); font-size: clamp(32px, 4.6vw, 54px); font-weight: 800; max-width: 20ch; letter-spacing: -.02em; }
    p { font-size: 18px; max-width: 60ch; }
  `,
})
export class PageHero {
  readonly kicker = input.required<string>();
  readonly title = input.required<string>();
  readonly lead = input<string>('');
}

/** Lista de preguntas frecuentes (acordeón accesible con <details>). */
@Component({
  selector: 'app-faq',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="faq">
      @for (f of items(); track f.q; let i = $index) {
        <details [open]="i === 0">
          <summary>{{ f.q }} <app-icon name="plus" [size]="20" /></summary>
          <p>{{ f.a }}</p>
        </details>
      }
    </div>
  `,
  styles: `
    .faq { display: grid; border-top: 1px solid var(--border); }
    details { border-bottom: 1px solid var(--border); }
    summary { list-style: none; display: flex; justify-content: space-between; gap: 16px; align-items: center; padding: 20px 0; cursor: pointer; font: 600 17px var(--display); color: var(--heading); }
    summary::-webkit-details-marker { display: none; }
    summary app-icon { color: var(--blue); transition: transform .2s; }
    details[open] summary app-icon { transform: rotate(45deg); }
    p { padding-bottom: 20px; color: var(--text-2); max-width: 70ch; }
  `,
})
export class FaqList {
  readonly items = input.required<Faq[]>();
}

/** Franja de cierre: invita a las marcas a presentarse. */
@Component({
  selector: 'app-cta-band',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t();
    <section class="band">
      <div class="container inner">
        <div>
          <h2>{{ t.home.ctaBandTitle }}</h2>
          <p>{{ t.home.ctaBandText }}</p>
        </div>
        <div class="acts">
          <a routerLink="/proveedores" class="btn btn-action">{{ t.home.ctaBrand }} <app-icon name="arrow" [size]="18" /></a>
          <a routerLink="/contacto" class="btn btn-white">{{ t.nav.contact }}</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .band { background: var(--ice); padding-block: clamp(44px, 6vw, 72px); }
    .inner { display: flex; align-items: center; justify-content: space-between; gap: 28px; flex-wrap: wrap; }
    h2 { font-size: clamp(26px, 3.2vw, 38px); font-weight: 800; }
    p { margin-top: 8px; color: var(--text-2); font-size: 17px; max-width: 52ch; }
    .acts { display: flex; gap: 12px; flex-wrap: wrap; }
  `,
})
export class CtaBand {
  protected i18n = inject(LangService);
}

/** Paso a paso numerado: el orden es información real (un proceso). */
@Component({
  selector: 'app-steps',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="steps">
      @for (s of items(); track s.title; let i = $index) {
        <li>
          <span class="n tabular">{{ (i + 1).toString().padStart(2, '0') }}</span>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </li>
      }
    </ol>
  `,
  styles: `
    .steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 0; }
    li { padding: 22px 22px 0 0; border-top: 3px solid var(--ice); display: grid; gap: 8px; align-content: start; }
    li:first-child { border-top-color: var(--arc-green); }
    li:nth-child(3) { border-top-color: var(--arc-yellow); }
    li:last-child { border-top-color: var(--arc-red); }
    .n { font: 500 13px var(--mono); color: var(--blue); }
    h3 { font-size: 18px; }
    p { color: var(--text-2); font-size: 15px; }
    @media (max-width: 620px) { li { padding-right: 0; padding-bottom: 18px; } }
  `,
})
export class Steps {
  readonly items = input.required<{ title: string; text: string }[]>();
}

/** Indicador de envío simulado de formularios. */
export function useFakeSubmit() {
  const sending = signal(false);
  const done = signal(false);
  const submit = async () => {
    sending.set(true);
    await new Promise((r) => setTimeout(r, 900));
    sending.set(false);
    done.set(true);
  };
  return { sending, done, submit };
}
