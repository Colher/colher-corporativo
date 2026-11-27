import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MONO_LOGOS } from '../data/logos';
import { PORTFOLIO, brandBySlug } from '../data/portfolio';

/** Logo blanco recortado al contenido, para centrarlo bien sobre el fondo azul. */
const mono = (logo?: string | null) => (logo && MONO_LOGOS[logo]?.src) || logo || '';
import { LangService } from '../i18n/lang.service';
import { CtaBand, PageHero } from '../shared/blocks';
import { Icon } from '../shared/icon';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

@Component({
  selector: 'app-brands',
  imports: [RouterLink, PageHero, CtaBand, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().brands;
    <app-page-hero [kicker]="t.kicker" [title]="t.title" [lead]="t.lead" />

    <section class="section">
      <div class="container">
        <div class="bar">
          <label class="search">
            <app-icon name="search" [size]="20" />
            <span class="sr">{{ t.search }}</span>
            <input type="search" [placeholder]="t.search" [value]="q()" (input)="q.set($any($event.target).value)" />
          </label>
          <span class="count tabular">{{ list().length }} / {{ total }}</span>
        </div>

        @if (list().length) {
          <ul class="grid">
            @for (b of list(); track b.slug) {
              <li>
                <a [routerLink]="['/marcas', b.slug]">
                  <span class="logo">
                    @if (b.logo) {
                      <img [src]="mono(b.logo)" [alt]="b.name" width="300" height="300" loading="lazy" />
                    } @else {
                      <b>{{ b.name }}</b>
                    }
                  </span>
                  <span class="meta">
                    <strong>{{ b.name }}</strong>
                    <small class="tabular">{{ b.products.length }} {{ i18n.t().common.products }}</small>
                  </span>
                </a>
              </li>
            }
          </ul>
        } @else {
          <p class="empty">{{ t.noResults }}</p>
        }
      </div>
    </section>

    <section class="section tint">
      <div class="container countries">
        <h2><app-icon name="globe" [size]="28" /> {{ t.countriesTitle }}</h2>
        <ul>
          @for (c of t.countries; track c) { <li>{{ c }}</li> }
        </ul>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    .bar { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; flex-wrap: wrap; }
    .search { flex: 1; min-width: 220px; max-width: 420px; display: flex; align-items: center; gap: 10px; border: 1.5px solid var(--border); border-radius: 12px; padding: 0 14px; color: var(--muted); }
    .search:focus-within { border-color: var(--blue); }
    .search input { border: 0; outline: none; height: 48px; flex: 1; min-width: 0; color: var(--text); background: transparent; }
    .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
    .count { font: 500 13px var(--mono); color: var(--muted); }
    .grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
    .grid a { display: grid; border: 1.5px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; transition: transform .2s, box-shadow .2s; }
    .grid a:hover { transform: translateY(-3px); box-shadow: var(--shadow); }
    .logo { aspect-ratio: 1.5; background: var(--blue); display: grid; place-items: center; overflow: hidden; }
    .logo img { width: 72%; height: 62%; object-fit: contain; }
    .logo b { color: #fff; font: 800 20px var(--display); text-transform: uppercase; letter-spacing: .04em; text-align: center; padding: 0 10px; }
    .meta { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; padding: 14px 16px; }
    .meta strong { font-family: var(--display); color: var(--heading); }
    .meta small { font: 500 12px var(--mono); color: var(--muted); white-space: nowrap; }
    .empty { color: var(--text-2); padding: 24px 0; }
    .countries { display: grid; gap: 20px; }
    .countries h2 { display: flex; align-items: center; gap: 10px; font-size: clamp(24px, 3vw, 32px); }
    .countries h2 app-icon { color: var(--blue); }
    .countries ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; }
    .countries li { background: #fff; border: 1.5px solid var(--border); border-radius: 999px; padding: 8px 16px; font-weight: 700; color: var(--heading); }
  `,
})
export class BrandsPage {
  protected i18n = inject(LangService);
  protected q = signal('');
  protected total = PORTFOLIO.length;
  protected mono = mono;
  protected list = computed(() => {
    const q = norm(this.q().trim());
    return q ? PORTFOLIO.filter((b) => norm(b.name).includes(q)) : PORTFOLIO;
  });
  constructor() {
    effect(() => this.i18n.setTitle(this.i18n.t().nav.brands));
  }
}

@Component({
  selector: 'app-brand-detail',
  imports: [RouterLink, CtaBand, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().brands;
    @if (brand(); as b) {
      <section class="bh">
        <div class="container inner">
          <a routerLink="/marcas" class="back"><app-icon name="arrow-left" [size]="18" /> {{ t.backToBrands }}</a>
          <div class="row">
            <span class="logo">
              @if (b.logo) {
                <img [src]="mono(b.logo)" [alt]="b.name" width="300" height="300" />
              } @else {
                <b>{{ b.name }}</b>
              }
            </span>
            <div class="info">
              <h1>{{ b.name }}</h1>
              <dl>
                <div><dt>{{ t.productsLabel }}</dt><dd class="tabular">{{ b.products.length }}</dd></div>
                <div><dt>{{ t.categoriesLabel }}</dt><dd>{{ b.categories.join(' · ') }}</dd></div>
              </dl>
              <a routerLink="/clientes" [queryParams]="{ marca: b.name }" class="btn btn-action">{{ t.requestPrices }} <app-icon name="arrow" [size]="18" /></a>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <p class="note"><app-icon name="info" [size]="18" /> {{ t.noPricesNote }}</p>
          <ul class="prods">
            @for (p of b.products; track p.name + p.image) {
              <li>
                <span class="pimg"><img [src]="p.image" [alt]="p.name" width="240" height="240" loading="lazy" /></span>
                <strong>{{ p.name }}</strong>
                @if (p.category) { <span class="cat">{{ p.category }}</span> }
                @if (p.registry) { <span class="reg">{{ t.registryLabel }}: {{ p.registry }}</span> }
              </li>
            }
          </ul>
        </div>
      </section>
      <app-cta-band />
    } @else {
      <section class="section">
        <div class="container nf">
          <h1>{{ i18n.t().notFound.title }}</h1>
          <a routerLink="/marcas" class="btn btn-action">{{ t.backToBrands }}</a>
        </div>
      </section>
    }
  `,
  styles: `
    .bh { background: var(--primary); color: var(--on-primary); padding-block: 32px 48px; }
    .inner { display: grid; gap: 24px; }
    .back { display: inline-flex; align-items: center; gap: 6px; font-weight: 700; justify-self: start; }
    .back:hover { text-decoration: underline; }
    .row { display: grid; grid-template-columns: 260px 1fr; gap: 36px; align-items: center; }
    @media (max-width: 700px) { .row { grid-template-columns: 1fr; } .logo { max-width: 260px; } }
    .logo { aspect-ratio: 1.3; background: var(--blue); border-radius: var(--radius-lg); display: grid; place-items: center; overflow: hidden; }
    .logo img { width: 72%; height: 62%; object-fit: contain; }
    .logo b { color: #fff; font: 800 26px var(--display); text-transform: uppercase; text-align: center; padding: 0 12px; }
    .info { display: grid; gap: 18px; }
    h1 { color: var(--on-primary); font-size: clamp(34px, 5vw, 56px); font-weight: 800; }
    dl { margin: 0; display: grid; gap: 8px; }
    dl div { display: grid; grid-template-columns: 120px 1fr; gap: 12px; }
    dt { font: 500 12px var(--mono); letter-spacing: .08em; text-transform: uppercase; opacity: .75; padding-top: 3px; }
    dd { margin: 0; font-weight: 600; }
    .info .btn { justify-self: start; }
    .note { display: flex; gap: 8px; align-items: center; color: var(--text-2); background: var(--ice-50); border-radius: 10px; padding: 12px 14px; margin-bottom: 24px; }
    .prods { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; }
    .prods li { display: grid; gap: 6px; align-content: start; border: 1.5px solid var(--border); border-radius: var(--radius); padding: 12px; min-width: 0; }
    .pimg { aspect-ratio: 1; display: grid; place-items: center; background: #fff; overflow: hidden; }
    .pimg img { width: 100%; height: 100%; object-fit: contain; }
    .prods strong { font-size: 14px; line-height: 1.35; color: var(--heading); }
    .cat { font-size: 12.5px; color: var(--blue); font-weight: 600; }
    .reg { font: 500 11px var(--mono); color: var(--muted); }
    .nf { display: grid; gap: 18px; justify-items: start; }
  `,
})
export class BrandDetailPage {
  readonly slug = input.required<string>();
  protected i18n = inject(LangService);
  protected brand = computed(() => brandBySlug(this.slug()));
  protected mono = mono;
  constructor() {
    effect(() => this.i18n.setTitle(this.brand()?.name ?? this.i18n.t().nav.brands));
  }
}
