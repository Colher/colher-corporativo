import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { COMPANY } from '../data/site';
import { LangService } from '../i18n/lang.service';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.scrolled]': 'scrolled()',
    '(window:scroll)': 'onScroll()',
    '(document:keydown.escape)': 'open.set(false)',
  },
  template: `
    @let t = i18n.t();
    <header class="bar">
      <div class="container inner">
        <a routerLink="/" class="logo" aria-label="Colher, inicio">
          <img [src]="company.logoWhite" alt="Colher" width="132" height="48" />
        </a>

        <nav class="links" aria-label="Principal">
          @for (l of links(); track l.url) {
            <a [routerLink]="l.url" routerLinkActive="on">{{ l.label }}</a>
          }
        </nav>

        <div class="right">
          <div class="langs" role="group" aria-label="Idioma">
            @for (l of i18n.langs; track l.code) {
              <button type="button" [attr.aria-pressed]="i18n.lang() === l.code" (click)="i18n.set(l.code)">{{ l.label }}</button>
            }
          </div>
          <a routerLink="/proveedores" class="btn btn-action cta">{{ t.nav.cta }}</a>
          <button type="button" class="burger" (click)="open.set(true)" [attr.aria-label]="t.nav.menu">
            <app-icon name="menu" [size]="26" />
          </button>
        </div>
      </div>
    </header>

    @if (open()) {
      <div class="scrim" (click)="open.set(false)"></div>
      <aside class="drawer" aria-label="Menú">
        <div class="d-head">
          <img [src]="company.logoWhite" alt="Colher" width="110" height="40" />
          <button type="button" (click)="open.set(false)" [attr.aria-label]="t.nav.close"><app-icon name="close" /></button>
        </div>
        <nav>
          @for (l of links(); track l.url) {
            <a [routerLink]="l.url" routerLinkActive="on">{{ l.label }} <app-icon name="arrow" [size]="18" /></a>
          }
        </nav>
        <a routerLink="/proveedores" class="btn btn-action">{{ t.nav.cta }}</a>
        <div class="langs big" role="group" aria-label="Idioma">
          @for (l of i18n.langs; track l.code) {
            <button type="button" [attr.aria-pressed]="i18n.lang() === l.code" (click)="i18n.set(l.code)">{{ l.label }}</button>
          }
        </div>
      </aside>
    }
  `,
  styles: `
    :host { display: block; position: sticky; top: 0; z-index: 50; }
    .bar { background: var(--primary); color: var(--on-primary); transition: box-shadow .2s; }
    :host(.scrolled) .bar { box-shadow: 0 6px 24px -12px rgba(20, 38, 63, .45); }
    .inner { display: flex; align-items: center; gap: 28px; height: 76px; }
    .logo img { height: 46px; width: auto; }
    .links { display: flex; gap: 4px; margin-left: 8px; }
    .links a { padding: 8px 12px; border-radius: 8px; font-weight: 600; font-size: 15px; }
    .links a:hover { background: rgba(255,255,255,.35); }
    .links a.on { background: rgba(255,255,255,.55); }
    .right { display: flex; align-items: center; gap: 14px; margin-left: auto; }
    .langs { display: inline-flex; border: 1.5px solid rgba(20, 38, 63, .25); border-radius: 8px; overflow: hidden; }
    .langs button { border: 0; background: transparent; color: var(--on-primary); font: 600 12.5px var(--mono); padding: 6px 9px; }
    .langs button[aria-pressed="true"] { background: var(--on-primary); color: var(--primary); }
    .cta { height: 44px; padding: 0 18px; font-size: 14px; }
    .burger { display: none; border: 0; background: none; color: var(--on-primary); padding: 4px; }
    @media (max-width: 1080px) {
      .links { display: none; }
      .burger { display: inline-flex; }
    }
    @media (max-width: 640px) {
      .right .langs, .right .cta { display: none; }
      .inner { height: 64px; }
      .logo img { height: 38px; }
    }
    .scrim { position: fixed; inset: 0; background: rgba(20, 38, 63, .45); z-index: 90; }
    .drawer {
      position: fixed; top: 0; right: 0; bottom: 0; width: min(340px, 88vw); z-index: 91;
      background: var(--primary); color: var(--on-primary); padding: 18px 22px;
      padding-top: calc(18px + env(safe-area-inset-top, 0px));
      display: flex; flex-direction: column; gap: 20px; animation: in .25s;
    }
    @keyframes in { from { transform: translateX(100%); } }
    .d-head { display: flex; justify-content: space-between; align-items: center; }
    .d-head img { height: 38px; width: auto; }
    .d-head button { border: 0; background: none; color: var(--on-primary); }
    .drawer nav { display: grid; }
    .drawer nav a { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; font: 600 19px var(--display); border-bottom: 1px solid rgba(20, 38, 63, .15); }
    .drawer nav a.on { color: var(--navy); }
    .langs.big { align-self: flex-start; }
    .langs.big button { padding: 8px 14px; font-size: 14px; }
  `,
})
export class Header {
  protected i18n = inject(LangService);
  protected company = COMPANY;
  protected open = signal(false);
  protected scrolled = signal(false);

  protected links = () => {
    const n = this.i18n.t().nav;
    return [
      { url: '/servicios', label: n.services },
      { url: '/canales', label: n.channels },
      { url: '/marcas', label: n.brands },
      { url: '/clientes', label: n.clients },
      { url: '/nosotros', label: n.about },
      { url: '/contacto', label: n.contact },
    ];
  };

  constructor() {
    inject(Router)
      .events.pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.open.set(false));
  }

  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 8);
  }
}
