import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { COMPANY } from '../data/site';
import { LangService } from '../i18n/lang.service';
import { PageHero, useFakeSubmit } from '../shared/blocks';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RouterLink, PageHero, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().contact;
    @let c = i18n.t().common;
    <app-page-hero [kicker]="t.kicker" [title]="t.title" [lead]="t.lead" />

    <section class="section">
      <div class="container two">
        <aside class="office">
          <h2>{{ t.officeTitle }}</h2>
          <ul>
            <li><app-icon name="pin" /><div>@for (l of co.addressLines; track l) { <span>{{ l }}</span> }<a [href]="co.mapsUrl" target="_blank" rel="noopener" class="link-arrow">Google Maps <app-icon name="external" [size]="14" /></a></div></li>
            <li><app-icon name="phone" /><div><small>{{ i18n.t().footer.phone }}</small><a [href]="co.phoneHref" class="big">{{ co.phone }}</a></div></li>
            <li><app-icon name="mail" /><div><small>{{ i18n.t().footer.email }}</small><span class="big sel">{{ co.email }}</span></div></li>
          </ul>
          <div class="shortcuts">
            <a routerLink="/proveedores" class="btn btn-action">{{ i18n.t().nav.cta }}</a>
            <a routerLink="/clientes" class="btn btn-white">{{ i18n.t().clients.formTitle }}</a>
          </div>
        </aside>

        <div class="form-card">
          @if (fake.done()) {
            <div class="success">
              <span class="ok"><app-icon name="check" [size]="32" [stroke]="2.6" /></span>
              <h3>{{ t.successTitle }}</h3>
              <p>{{ t.successText }}</p>
            </div>
          } @else {
            <h2>{{ t.formTitle }}</h2>
            <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
              <div class="form-grid">
                <div class="field">
                  <label for="ct-name">{{ t.name }}</label>
                  <input id="ct-name" formControlName="name" autocomplete="name" />
                  @if (bad(form.controls.name)) { <span class="err">{{ c.required }}</span> }
                </div>
                <div class="field">
                  <label for="ct-co">{{ t.company }}</label>
                  <input id="ct-co" formControlName="company" autocomplete="organization" />
                </div>
                <div class="field">
                  <label for="ct-em">{{ t.email }}</label>
                  <input id="ct-em" type="email" formControlName="email" autocomplete="email" />
                  @if (bad(form.controls.email)) { <span class="err">{{ c.invalidEmail }}</span> }
                </div>
                <div class="field">
                  <label for="ct-ph">{{ t.phone }}</label>
                  <input id="ct-ph" type="tel" formControlName="phone" autocomplete="tel" />
                </div>
                <div class="field full">
                  <label for="ct-topic">{{ t.topic }}</label>
                  <select id="ct-topic" formControlName="topic">
                    <option value="" disabled>—</option>
                    @for (o of t.topics; track o) { <option [value]="o">{{ o }}</option> }
                  </select>
                  @if (bad(form.controls.topic)) { <span class="err">{{ c.required }}</span> }
                </div>
                <div class="field full">
                  <label for="ct-msg">{{ t.message }}</label>
                  <textarea id="ct-msg" formControlName="message" rows="5"></textarea>
                  @if (bad(form.controls.message)) { <span class="err">{{ c.required }}</span> }
                </div>
              </div>
              <p class="demo-note"><app-icon name="info" [size]="16" /> {{ c.demoNote }}</p>
              <button type="submit" class="btn btn-action send" [disabled]="fake.sending()">{{ c.send }} <app-icon name="arrow" [size]="18" /></button>
            </form>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .two { display: grid; grid-template-columns: .85fr 1.15fr; gap: 48px; align-items: start; }
    @media (max-width: 900px) { .two { grid-template-columns: 1fr; } }
    .office { display: grid; gap: 22px; }
    .office h2 { font-size: 26px; }
    .office ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 22px; }
    .office li { display: grid; grid-template-columns: 24px 1fr; gap: 14px; color: var(--blue); }
    .office li div { display: grid; gap: 2px; color: var(--text); }
    .office small { font: 500 12px var(--mono); letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
    .big { font: 700 20px var(--display); color: var(--heading); }
    .sel { user-select: all; }
    .office .link-arrow { margin-top: 6px; font-size: 14px; }
    .shortcuts { display: flex; gap: 10px; flex-wrap: wrap; }
    .form-card { background: #fff; border: 1.5px solid var(--border); border-radius: var(--radius-lg); padding: clamp(20px, 3vw, 32px); box-shadow: var(--shadow); }
    .form-card h2 { font-size: 26px; margin-bottom: 20px; }
    .demo-note { margin-top: 16px; }
    .send { margin-top: 18px; width: 100%; }
  `,
})
export class ContactPage {
  protected i18n = inject(LangService);
  protected co = COMPANY;
  private fb = inject(FormBuilder).nonNullable;
  protected fake = useFakeSubmit();

  protected form = this.fb.group({
    name: ['', Validators.required],
    company: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    topic: ['', Validators.required],
    message: ['', Validators.required],
  });

  constructor() {
    effect(() => this.i18n.setTitle(this.i18n.t().nav.contact));
  }

  protected bad(c: AbstractControl): boolean {
    return c.invalid && c.touched;
  }

  protected async submit(): Promise<void> {
    if (this.form.invalid) return this.form.markAllAsTouched();
    await this.fake.submit();
  }
}
