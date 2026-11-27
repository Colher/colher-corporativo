import { ChangeDetectionStrategy, Component, effect, inject, input } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LangService } from '../i18n/lang.service';
import { FaqList, PageHero, useFakeSubmit } from '../shared/blocks';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-clients',
  imports: [ReactiveFormsModule, PageHero, FaqList, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().clients;
    @let c = i18n.t().common;
    <app-page-hero [kicker]="t.kicker" [title]="t.title" [lead]="t.lead" />

    <section class="section">
      <div class="container two">
        <ul class="benefits">
          @for (b of t.benefits; track b.title; let i = $index) {
            <li>
              <span class="bi"><app-icon [name]="icons[i]" [size]="22" /></span>
              <div>
                <h3>{{ b.title }}</h3>
                <p>{{ b.text }}</p>
              </div>
            </li>
          }
        </ul>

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
                <div class="field full">
                  <label for="cl-type">{{ t.businessType }}</label>
                  <select id="cl-type" formControlName="type">
                    <option value="" disabled>—</option>
                    @for (o of t.businessTypes; track o) { <option [value]="o">{{ o }}</option> }
                  </select>
                  @if (bad(form.controls.type)) { <span class="err">{{ c.required }}</span> }
                </div>
                <div class="field">
                  <label for="cl-bn">{{ t.businessName }}</label>
                  <input id="cl-bn" formControlName="business" autocomplete="organization" />
                  @if (bad(form.controls.business)) { <span class="err">{{ c.required }}</span> }
                </div>
                <div class="field">
                  <label for="cl-nit">{{ t.nit }}</label>
                  <input id="cl-nit" formControlName="nit" inputmode="numeric" />
                </div>
                <div class="field">
                  <label for="cl-city">{{ t.city }}</label>
                  <select id="cl-city" formControlName="city">
                    @for (o of t.cities; track o) { <option [value]="o">{{ o }}</option> }
                  </select>
                </div>
                <div class="field">
                  <label for="cl-zone">{{ t.zone }}</label>
                  <input id="cl-zone" formControlName="zone" />
                </div>
                <div class="field">
                  <label for="cl-name">{{ t.contactName }}</label>
                  <input id="cl-name" formControlName="name" autocomplete="name" />
                  @if (bad(form.controls.name)) { <span class="err">{{ c.required }}</span> }
                </div>
                <div class="field">
                  <label for="cl-ph">{{ t.phone }}</label>
                  <input id="cl-ph" type="tel" formControlName="phone" autocomplete="tel" />
                  @if (bad(form.controls.phone)) { <span class="err">{{ c.required }}</span> }
                </div>
                <div class="field full">
                  <label for="cl-em">{{ t.email }}</label>
                  <input id="cl-em" type="email" formControlName="email" autocomplete="email" />
                  @if (bad(form.controls.email)) { <span class="err">{{ c.invalidEmail }}</span> }
                </div>
                <div class="field full">
                  <label for="cl-int">{{ t.interest }}</label>
                  <input id="cl-int" formControlName="interest" [placeholder]="t.interestPh" />
                </div>
              </div>
              <p class="demo-note"><app-icon name="info" [size]="16" /> {{ c.demoNote }}</p>
              <button type="submit" class="btn btn-action send" [disabled]="fake.sending()">{{ c.send }} <app-icon name="arrow" [size]="18" /></button>
            </form>
          }
        </div>
      </div>
    </section>

    <section class="section tint">
      <div class="container narrow">
        <div class="head"><h2>{{ c.faqTitle }}</h2></div>
        <app-faq [items]="t.faq" />
      </div>
    </section>
  `,
  styles: `
    .two { display: grid; grid-template-columns: .9fr 1.1fr; gap: 48px; align-items: start; }
    @media (max-width: 900px) { .two { grid-template-columns: 1fr; } }
    .benefits { list-style: none; margin: 0; padding: 0; display: grid; gap: 22px; }
    .benefits li { display: grid; grid-template-columns: 48px 1fr; gap: 16px; }
    .bi { width: 48px; height: 48px; border-radius: 12px; background: var(--primary); color: var(--on-primary); display: grid; place-items: center; }
    .benefits h3 { font-size: 18px; }
    .benefits p { color: var(--text-2); margin-top: 4px; }
    .form-card { background: #fff; border: 1.5px solid var(--border); border-radius: var(--radius-lg); padding: clamp(20px, 3vw, 32px); box-shadow: var(--shadow); }
    .form-card h2 { font-size: 26px; margin-bottom: 20px; }
    .demo-note { margin-top: 16px; }
    .send { margin-top: 18px; width: 100%; }
    .narrow { max-width: 860px; }
  `,
})
export class ClientsPage {
  /** ?marca= viene desde "Solicitar lista de precios" en la ficha de marca. */
  readonly marca = input<string>();
  protected i18n = inject(LangService);
  private fb = inject(FormBuilder).nonNullable;
  protected icons = ['chart', 'truck', 'store', 'shield'];
  protected fake = useFakeSubmit();

  protected form = this.fb.group({
    type: ['', Validators.required],
    business: ['', Validators.required],
    nit: [''],
    city: ['Santa Cruz'],
    zone: [''],
    name: ['', Validators.required],
    phone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    interest: [''],
  });

  constructor() {
    effect(() => this.i18n.setTitle(this.i18n.t().nav.clients));
    effect(() => {
      const m = this.marca();
      if (m && !this.form.controls.interest.dirty) this.form.controls.interest.setValue(m);
    });
  }

  protected bad(c: AbstractControl): boolean {
    return c.invalid && c.touched;
  }

  protected async submit(): Promise<void> {
    if (this.form.invalid) return this.form.markAllAsTouched();
    await this.fake.submit();
  }
}
