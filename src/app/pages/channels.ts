import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CHANNEL_ICONS, RETAILERS } from '../data/site';
import { LangService } from '../i18n/lang.service';
import { CtaBand, PageHero } from '../shared/blocks';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-channels',
  imports: [RouterLink, PageHero, CtaBand, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().channels;
    <app-page-hero [kicker]="t.kicker" [title]="t.title" [lead]="t.lead" />

    <section class="section">
      <div class="container">
        <ul class="chs">
          @for (c of t.items; track c.tag; let i = $index) {
            <li>
              <span class="ci"><app-icon [name]="icons[i]" [size]="26" /></span>
              <div>
                <span class="tag">{{ c.tag }}</span>
                <h2>{{ c.title }}</h2>
                <p>{{ c.text }}</p>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="section tint">
      <div class="container two">
        <div class="cov">
          <h2>{{ t.coverageTitle }}</h2>
          <p>{{ t.coverageText }}</p>
          <svg viewBox="0 0 300 230" role="img" aria-label="Mapa esquemático de Bolivia con el centro de distribución en Santa Cruz">
            <path d="M70 20 L150 12 L205 40 L250 70 L282 112 L268 160 L230 180 L208 210 L150 204 L120 172 L92 182 L66 150 L50 108 L40 62 Z" fill="#cfdce9" stroke="#9db9d8" stroke-width="2" />
            <g stroke="#5281af" stroke-width="1.5" stroke-dasharray="3 4" fill="none">
              <path d="M190 140 L80 118" /><path d="M190 140 L118 140" /><path d="M190 140 L150 196" /><path d="M190 140 L170 50" /><path d="M190 140 L105 175" /><path d="M190 140 L95 95" /><path d="M190 140 L215 190" />
            </g>
            <g fill="#5281af">
              <circle cx="80" cy="118" r="4.5" /><circle cx="118" cy="140" r="4.5" /><circle cx="150" cy="196" r="4.5" /><circle cx="170" cy="50" r="4.5" /><circle cx="105" cy="175" r="4.5" /><circle cx="95" cy="95" r="4.5" /><circle cx="215" cy="190" r="4.5" />
            </g>
            <circle cx="190" cy="140" r="11" fill="#0c2e60" /><circle cx="190" cy="140" r="19" fill="none" stroke="#f5b800" stroke-width="2.5" />
            <text x="160" y="172" font-size="12" font-weight="700" fill="#1d3150" font-family="Manrope, sans-serif">Santa Cruz</text>
            <text x="56" y="112" font-size="10" fill="#55627a" font-family="Manrope, sans-serif">La Paz</text>
            <text x="98" y="134" font-size="10" fill="#55627a" font-family="Manrope, sans-serif">Cochabamba</text>
          </svg>
        </div>
        <div class="ps">
          <span class="psi"><app-icon name="chart" [size]="28" /></span>
          <h2>{{ t.perfectStoreTitle }}</h2>
          <p>{{ t.perfectStoreText }}</p>
          <h3>{{ t.retailersTitle }}</h3>
          <ul class="ret">
            @for (r of retailers; track r) { <li>{{ r }}</li> }
          </ul>
          <a routerLink="/clientes" class="btn btn-action">{{ i18n.t().clients.formTitle }} <app-icon name="arrow" [size]="18" /></a>
        </div>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    .chs { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 40px; }
    @media (max-width: 800px) { .chs { grid-template-columns: 1fr; } }
    .chs li { display: grid; grid-template-columns: 56px 1fr; gap: 18px; padding: 26px 0; border-bottom: 1px solid var(--border); }
    .ci { width: 56px; height: 56px; border-radius: 14px; background: var(--primary); color: var(--on-primary); display: grid; place-items: center; }
    .tag { font: 500 12px var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--blue); }
    .chs h2 { font-size: 21px; margin: 4px 0 6px; }
    .chs p { color: var(--text-2); }
    .two { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
    @media (max-width: 860px) { .two { grid-template-columns: 1fr; } }
    .cov, .ps { display: grid; gap: 14px; }
    .cov h2, .ps h2 { font-size: clamp(24px, 2.8vw, 32px); }
    .cov p, .ps p { color: var(--text-2); font-size: 17px; }
    .cov svg { width: 100%; max-width: 460px; height: auto; margin-top: 8px; }
    .psi { width: 56px; height: 56px; border-radius: 14px; background: #fff; color: var(--blue); display: grid; place-items: center; }
    .ps h3 { font: 500 12px var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--muted); margin-top: 12px; }
    .ret { list-style: none; margin: 0 0 10px; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
    .ret li { background: #fff; border: 1.5px solid var(--border); border-radius: 999px; padding: 6px 14px; font-weight: 700; color: var(--heading); }
    .ps .btn { justify-self: start; }
  `,
})
export class ChannelsPage {
  protected i18n = inject(LangService);
  protected icons = CHANNEL_ICONS;
  protected retailers = RETAILERS;
  constructor() {
    effect(() => this.i18n.setTitle(this.i18n.t().nav.channels));
  }
}
