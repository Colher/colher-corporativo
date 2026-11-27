import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { COMPANY } from '../data/site';
import { LangService } from '../i18n/lang.service';
import { CtaBand, PageHero } from '../shared/blocks';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-about',
  imports: [PageHero, CtaBand, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().about;
    <app-page-hero [kicker]="t.kicker" [title]="t.title" [lead]="t.lead" />

    <section class="section">
      <div class="container intro">
        <div class="txt">
          @for (p of t.body; track $index) { <p>{{ p }}</p> }
        </div>
        <img src="img/Compromiso-01-web.jpg" alt="" width="600" height="900" loading="lazy" />
      </div>
    </section>

    <section class="section tint">
      <div class="container">
        <div class="head"><h2>{{ t.missionTitle }}</h2></div>
        <ul class="mission">
          @for (m of t.mission; track m.title; let i = $index) {
            <li>
              <span class="mi"><app-icon [name]="missionIcons[i]" [size]="24" /></span>
              <h3>{{ m.title }}</h3>
              <p>{{ m.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="team">
      <img src="img/Equipo-02-web.jpg" alt="Equipo de Colher" width="1536" height="735" loading="lazy" />
      <div class="container values">
        <h2>{{ t.valuesTitle }}</h2>
        <ul>
          @for (v of t.values; track v) { <li>{{ v }}</li> }
        </ul>
      </div>
    </section>

    <section class="section primary">
      <div class="container bpa">
        <img src="img/sello-bpa.png" alt="Sello de Buenas Prácticas de Almacenamiento" width="120" height="120" />
        <div>
          <h2>{{ t.bpaTitle }}</h2>
          <p>{{ t.bpaText }}</p>
        </div>
      </div>
    </section>

    <section class="section" id="trabaja">
      <div class="container jobs">
        <div>
          <h2>{{ t.jobsTitle }}</h2>
          <p>{{ t.jobsText }}</p>
        </div>
        <div class="mail">
          <app-icon name="mail" [size]="22" />
          <span class="sel">{{ company.jobsEmail }}</span>
          <a class="btn btn-action sm" [href]="'mailto:' + company.jobsEmail">{{ i18n.t().footer.email }} <app-icon name="arrow" [size]="16" /></a>
        </div>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    .intro { display: grid; grid-template-columns: 1.3fr .7fr; gap: 48px; align-items: center; }
    @media (max-width: 800px) { .intro { grid-template-columns: 1fr; } .intro img { max-height: 320px; } }
    .txt { display: grid; gap: 18px; font-size: 18px; color: var(--text); max-width: 62ch; }
    .intro img { border-radius: var(--radius-lg); width: 100%; height: 460px; object-fit: cover; }
    .mission { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
    @media (max-width: 860px) { .mission { grid-template-columns: 1fr; } }
    .mission li { background: #fff; border-radius: var(--radius-lg); padding: 26px; display: grid; gap: 10px; align-content: start; }
    .mi { width: 52px; height: 52px; border-radius: 14px; background: var(--primary); color: var(--on-primary); display: grid; place-items: center; }
    .mission h3 { font-size: 19px; }
    .mission p { color: var(--text-2); }
    .team > img { width: 100%; height: clamp(280px, 38vw, 520px); object-fit: cover; }
    .values { padding-block: 32px; display: flex; gap: 24px; align-items: center; flex-wrap: wrap; }
    .values h2 { font-size: 24px; }
    .values ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
    .values li { background: var(--ice-50); border-radius: 999px; padding: 8px 16px; font-weight: 700; color: var(--heading); }
    .bpa { display: flex; gap: 32px; align-items: center; flex-wrap: wrap; }
    .bpa img { width: 120px; height: 120px; }
    .bpa div { display: grid; gap: 10px; max-width: 60ch; }
    .bpa h2 { font-size: clamp(24px, 3vw, 34px); }
    .bpa p { font-size: 18px; }
    .jobs { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; }
    .jobs h2 { font-size: clamp(24px, 3vw, 34px); }
    .jobs p { color: var(--text-2); margin-top: 8px; max-width: 56ch; font-size: 17px; }
    .mail { display: flex; align-items: center; gap: 12px; background: var(--ice-50); border-radius: 12px; padding: 10px 10px 10px 16px; color: var(--blue); flex-wrap: wrap; }
    .mail span { font-weight: 700; color: var(--heading); }
    .sel { user-select: all; }
    .sm { height: 38px; padding: 0 14px; font-size: 14px; }
  `,
})
export class AboutPage {
  protected i18n = inject(LangService);
  protected company = COMPANY;
  protected missionIcons = ['award', 'store', 'users'];

  constructor() {
    effect(() => this.i18n.setTitle(this.i18n.t().nav.about));
  }
}
