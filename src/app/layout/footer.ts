import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY } from '../data/site';
import { LangService } from '../i18n/lang.service';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t();
    <footer>
      <div class="container grid">
        <div class="brand">
          <img [src]="c.logoWhite" alt="Colher" width="132" height="48" />
          <p>{{ t.footer.tagline }}</p>
          <div class="social">
            @for (s of c.social; track s.url) {
              <a [href]="s.url" target="_blank" rel="noopener" [attr.aria-label]="s.name"><app-icon [name]="s.icon" [size]="20" /></a>
            }
          </div>
        </div>

        <div>
          <h4>{{ t.footer.explore }}</h4>
          <ul>
            <li><a routerLink="/servicios">{{ t.nav.services }}</a></li>
            <li><a routerLink="/canales">{{ t.nav.channels }}</a></li>
            <li><a routerLink="/marcas">{{ t.nav.brands }}</a></li>
            <li><a routerLink="/clientes">{{ t.nav.clients }}</a></li>
          </ul>
        </div>

        <div>
          <h4>{{ t.footer.company }}</h4>
          <ul>
            <li><a routerLink="/nosotros">{{ t.nav.about }}</a></li>
            <li><a routerLink="/proveedores">{{ t.nav.cta }}</a></li>
            <li><a routerLink="/nosotros" fragment="trabaja">{{ t.footer.jobs }}</a></li>
            <li><a routerLink="/contacto">{{ t.nav.contact }}</a></li>
          </ul>
        </div>

        <div>
          <h4>{{ t.footer.contact }}</h4>
          <ul class="contact">
            <li><app-icon name="phone" [size]="18" /><a [href]="c.phoneHref">{{ c.phone }}</a></li>
            <li><app-icon name="mail" [size]="18" /><span class="sel">{{ c.email }}</span></li>
            <li><app-icon name="pin" [size]="18" /><span>@for (l of c.addressLines; track l) { {{ l }}<br /> }</span></li>
          </ul>
        </div>
      </div>

      <div class="bottom">
        <div class="container row">
          <span>© {{ year }} {{ c.legalName }}. {{ t.footer.rights }}</span>
          <a class="shop" [href]="c.shopUrl" target="_blank" rel="noopener">
            {{ t.footer.shop }} <small>· {{ t.footer.shopNote }}</small> <app-icon name="external" [size]="14" />
          </a>
        </div>
      </div>
    </footer>
  `,
  styles: `
    footer { background: var(--primary); color: var(--on-primary); }
    .grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1.4fr; gap: 36px; padding-block: 56px 40px; }
    @media (max-width: 900px) { .grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 520px) { .grid { grid-template-columns: 1fr; } }
    .brand img { height: 48px; width: auto; }
    .brand p { margin: 14px 0 18px; max-width: 30ch; font-weight: 600; }
    .social { display: flex; gap: 10px; }
    .social a { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.45); }
    .social a:hover { background: var(--blue); color: #fff; }
    h4 { color: var(--on-primary); font: 500 12px var(--mono); letter-spacing: .12em; text-transform: uppercase; margin-bottom: 14px; opacity: .75; }
    ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; font-weight: 600; font-size: 15px; }
    ul a:hover { color: var(--navy); text-decoration: underline; }
    .contact li { display: grid; grid-template-columns: 18px 1fr; gap: 10px; font-weight: 500; }
    .sel { user-select: all; }
    .bottom { border-top: 1px solid rgba(20, 38, 63, .15); font-size: 13.5px; }
    .row { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; padding-block: 18px; padding-bottom: calc(18px + env(safe-area-inset-bottom, 0px)); }
    .shop { display: inline-flex; align-items: center; gap: 6px; font-weight: 700; padding: 6px 12px; border-radius: 8px; background: rgba(255,255,255,.45); }
    .shop small { font-weight: 500; opacity: .75; }
    .shop:hover { background: #fff; }
  `,
})
export class Footer {
  protected i18n = inject(LangService);
  protected c = COMPANY;
  protected year = new Date().getFullYear();
}
