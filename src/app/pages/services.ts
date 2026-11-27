import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { LangService } from '../i18n/lang.service';
import { CtaBand, PageHero } from '../shared/blocks';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-services',
  imports: [PageHero, CtaBand, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().services;
    <app-page-hero [kicker]="t.kicker" [title]="t.title" [lead]="t.lead" />

    <section class="section">
      <div class="container list">
        @for (s of t.items; track s.title; let i = $index) {
          <article class="svc" [class.flip]="i % 2 === 1">
            <figure><img [src]="s.image" [alt]="s.title" width="410" height="460" loading="lazy" /></figure>
            <div class="body">
              <span class="n tabular" [style.color]="arcs[i]">{{ (i + 1).toString().padStart(2, '0') }}</span>
              <h2>{{ s.title }}</h2>
              <p>{{ s.text }}</p>
              <ul>
                @for (p of s.points; track p) {
                  <li><app-icon name="check" [size]="18" [stroke]="2.4" /> {{ p }}</li>
                }
              </ul>
            </div>
          </article>
        }
      </div>
    </section>

    <section class="section primary">
      <div class="container bpa">
        <img src="img/certificado-bpa.jpg" alt="Certificado de Buenas Prácticas de Almacenamiento" width="454" height="625" loading="lazy" />
        <div>
          <img class="seal" src="img/sello-bpa.png" alt="" width="80" height="80" />
          <h2>{{ t.bpaTitle }}</h2>
          <p>{{ t.bpaText }}</p>
        </div>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    .list { display: grid; gap: clamp(40px, 6vw, 80px); }
    .svc { display: grid; grid-template-columns: .8fr 1.2fr; gap: clamp(24px, 5vw, 64px); align-items: center; }
    .svc.flip figure { order: 2; }
    @media (max-width: 800px) { .svc { grid-template-columns: 1fr; } .svc.flip figure { order: 0; } }
    figure { margin: 0; border-radius: var(--radius-lg); overflow: hidden; aspect-ratio: 410 / 460; max-height: 460px; }
    figure img { width: 100%; height: 100%; object-fit: cover; }
    .body { display: grid; gap: 14px; }
    .n { font: 600 14px var(--mono); }
    h2 { font-size: clamp(26px, 3vw, 36px); }
    .body > p { font-size: 17px; color: var(--text-2); }
    ul { list-style: none; margin: 6px 0 0; padding: 0; display: grid; gap: 10px; }
    li { display: flex; gap: 10px; align-items: flex-start; font-weight: 600; color: var(--heading); }
    li app-icon { color: var(--arc-green); margin-top: 2px; }
    .bpa { display: grid; grid-template-columns: 280px 1fr; gap: 48px; align-items: center; }
    @media (max-width: 760px) { .bpa { grid-template-columns: 1fr; } .bpa > img { max-width: 240px; } }
    .bpa > img { border-radius: var(--radius); box-shadow: var(--shadow); }
    .bpa div { display: grid; gap: 14px; }
    .seal { width: 80px; height: 80px; }
    .bpa h2 { font-size: clamp(26px, 3vw, 36px); }
    .bpa p { font-size: 18px; max-width: 52ch; }
  `,
})
export class ServicesPage {
  protected i18n = inject(LangService);
  protected arcs = ['var(--arc-green)', 'var(--blue)', 'var(--blue)', 'var(--arc-red)'];
  constructor() {
    effect(() => this.i18n.setTitle(this.i18n.t().nav.services));
  }
}
