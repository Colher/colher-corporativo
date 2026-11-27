import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LangService } from '../i18n/lang.service';
import { FaqList, PageHero, Steps, useFakeSubmit } from '../shared/blocks';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-suppliers',
  imports: [ReactiveFormsModule, RouterLink, PageHero, Steps, FaqList, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().suppliers;
    @let c = i18n.t().common;
    <app-page-hero [kicker]="t.kicker" [title]="t.title" [lead]="t.lead">
      <a [routerLink]="[]" fragment="presenta" class="btn btn-action go">{{ t.formTitle }} <app-icon name="arrow" [size]="18" /></a>
    </app-page-hero>

    <section class="section">
      <div class="container">
        <div class="head"><h2>{{ t.whyTitle }}</h2></div>
        <ul class="why">
          @for (w of t.why; track w.title; let i = $index) {
            <li>
              <span class="wi"><app-icon [name]="whyIcons[i]" [size]="24" /></span>
              <h3>{{ w.title }}</h3>
              <p>{{ w.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="section tint">
      <div class="container">
        <div class="head"><h2>{{ t.journeyTitle }}</h2></div>
        <app-steps [items]="t.journey" />
      </div>
    </section>

    <section class="section" id="presenta">
      <div class="container two">
        <div class="side">
          <div class="head">
            <h2>{{ t.formTitle }}</h2>
            <p>{{ t.formLead }}</p>
          </div>
          <img src="img/Exhibicion-02-web.jpg" alt="" width="600" height="900" loading="lazy" />
        </div>

        <div class="form-card">
          @if (fake.done()) {
            <div class="success">
              <span class="ok"><app-icon name="check" [size]="32" [stroke]="2.6" /></span>
              <h3>{{ t.successTitle }}</h3>
              <p>{{ t.successText }}</p>
            </div>
          } @else {
            <ol class="stepper" aria-label="Pasos">
              @for (s of t.steps; track s; let i = $index) {
                <li [class.on]="step() === i" [class.done]="step() > i"><span class="tabular">{{ i + 1 }}</span> {{ s }}</li>
              }
            </ol>

            <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
              @switch (step()) {
                @case (0) {
                  <div class="form-grid" formGroupName="company">
                    <div class="field full">
                      <label for="sp-co">{{ t.company }}</label>
                      <input id="sp-co" formControlName="name" autocomplete="organization" />
                      @if (bad(form.get('company.name')!)) { <span class="err">{{ c.required }}</span> }
                    </div>
                    <div class="field">
                      <label for="sp-ct">{{ t.country }}</label>
                      <select id="sp-ct" formControlName="country">
                        <option value="" disabled>—</option>
                        @for (o of t.countries; track o) { <option [value]="o">{{ o }}</option> }
                      </select>
                      @if (bad(form.get('company.country')!)) { <span class="err">{{ c.required }}</span> }
                    </div>
                    <div class="field">
                      <label for="sp-web">{{ t.website }}</label>
                      <input id="sp-web" formControlName="website" type="url" placeholder="https://" autocomplete="url" />
                    </div>
                  </div>
                }
                @case (1) {
                  <div class="form-grid" formGroupName="product">
                    <div class="field">
                      <label for="sp-cat">{{ t.category }}</label>
                      <select id="sp-cat" formControlName="category">
                        <option value="" disabled>—</option>
                        @for (o of t.categories; track o) { <option [value]="o">{{ o }}</option> }
                      </select>
                      @if (bad(form.get('product.category')!)) { <span class="err">{{ c.required }}</span> }
                    </div>
                    <div class="field">
                      <label for="sp-reg">{{ t.registry }}</label>
                      <select id="sp-reg" formControlName="registry">
                        @for (o of t.registryOptions; track o) { <option [value]="o">{{ o }}</option> }
                      </select>
                    </div>
                    <div class="field full">
                      <label for="sp-line">{{ t.productLine }}</label>
                      <input id="sp-line" formControlName="line" [placeholder]="t.productLinePh" />
                      @if (bad(form.get('product.line')!)) { <span class="err">{{ c.required }}</span> }
                    </div>
                    <div class="field full">
                      <label for="sp-pr">{{ t.presence }}</label>
                      <input id="sp-pr" formControlName="presence" [placeholder]="t.presencePh" />
                    </div>
                  </div>
                }
                @case (2) {
                  <div class="form-grid" formGroupName="contact">
                    <div class="field">
                      <label for="sp-nm">{{ t.name }}</label>
                      <input id="sp-nm" formControlName="name" autocomplete="name" />
                      @if (bad(form.get('contact.name')!)) { <span class="err">{{ c.required }}</span> }
                    </div>
                    <div class="field">
                      <label for="sp-rl">{{ t.role }}</label>
                      <input id="sp-rl" formControlName="role" autocomplete="organization-title" />
                    </div>
                    <div class="field">
                      <label for="sp-em">{{ t.email }}</label>
                      <input id="sp-em" type="email" formControlName="email" autocomplete="email" />
                      @if (bad(form.get('contact.email')!)) { <span class="err">{{ c.invalidEmail }}</span> }
                    </div>
                    <div class="field">
                      <label for="sp-ph">{{ t.phone }}</label>
                      <input id="sp-ph" type="tel" formControlName="phone" autocomplete="tel" />
                    </div>
                    <div class="field full">
                      <label for="sp-msg">{{ t.message }}</label>
                      <textarea id="sp-msg" formControlName="message" rows="3"></textarea>
                    </div>
                  </div>
                  <p class="demo-note"><app-icon name="info" [size]="16" /> {{ c.demoNote }}</p>
                }
              }

              <div class="nav">
                @if (step() > 0) {
                  <button type="button" class="btn btn-white" (click)="step.set(step() - 1)"><app-icon name="arrow-left" [size]="18" /> {{ c.back }}</button>
                }
                @if (step() < 2) {
                  <button type="button" class="btn btn-action" (click)="next()">{{ c.next }} <app-icon name="arrow" [size]="18" /></button>
                } @else {
                  <button type="submit" class="btn btn-action" [disabled]="fake.sending()">{{ c.send }}</button>
                }
              </div>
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
    .go { margin-top: 10px; justify-self: start; }
    .why { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; }
    @media (max-width: 1000px) { .why { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 560px) { .why { grid-template-columns: 1fr; } }
    .why li { display: grid; gap: 10px; align-content: start; }
    .wi { width: 52px; height: 52px; border-radius: 14px; background: var(--ice-50); color: var(--blue); display: grid; place-items: center; }
    .why h3 { font-size: 18px; }
    .why p { color: var(--text-2); font-size: 15px; }
    .two { display: grid; grid-template-columns: .8fr 1.2fr; gap: 48px; align-items: start; }
    @media (max-width: 900px) { .two { grid-template-columns: 1fr; } .side img { display: none; } }
    .side img { border-radius: var(--radius-lg); height: 380px; width: 100%; object-fit: cover; }
    .form-card { background: #fff; border: 1.5px solid var(--border); border-radius: var(--radius-lg); padding: clamp(20px, 3vw, 32px); box-shadow: var(--shadow); }
    .stepper { list-style: none; margin: 0 0 24px; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .stepper li { border-top: 4px solid var(--ice); padding-top: 10px; font-weight: 600; font-size: 14px; color: var(--muted); display: flex; gap: 8px; align-items: center; }
    .stepper li span { font: 500 12px var(--mono); }
    .stepper li.on { border-color: var(--blue); color: var(--heading); }
    .stepper li.done { border-color: var(--arc-green); color: var(--heading); }
    .demo-note { margin-top: 16px; }
    .nav { display: flex; justify-content: flex-end; gap: 10px; margin-top: 22px; flex-wrap: wrap; }
    .narrow { max-width: 860px; }
  `,
})
export class SuppliersPage {
  protected i18n = inject(LangService);
  private fb = inject(FormBuilder).nonNullable;
  protected whyIcons = ['truck', 'chart', 'shield', 'award'];
  protected step = signal(0);
  protected fake = useFakeSubmit();

  protected form = this.fb.group({
    company: this.fb.group({
      name: ['', Validators.required],
      country: ['', Validators.required],
      website: [''],
    }),
    product: this.fb.group({
      category: ['', Validators.required],
      registry: [''],
      line: ['', Validators.required],
      presence: [''],
    }),
    contact: this.fb.group({
      name: ['', Validators.required],
      role: [''],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      message: [''],
    }),
  });

  private groups = ['company', 'product', 'contact'] as const;

  constructor() {
    effect(() => this.i18n.setTitle(this.i18n.t().nav.cta));
    effect(() => {
      // valor por defecto de "registro sanitario" en el idioma actual
      const first = this.i18n.t().suppliers.registryOptions[0];
      const ctl = this.form.controls.product.controls.registry;
      if (!ctl.dirty) ctl.setValue(first);
    });
  }

  protected bad(c: AbstractControl): boolean {
    return c.invalid && c.touched;
  }

  protected next(): void {
    const g = this.form.get(this.groups[this.step()])!;
    if (g.invalid) return g.markAllAsTouched();
    this.step.update((s) => s + 1);
  }

  protected async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const firstBad = this.groups.findIndex((k) => this.form.get(k)!.invalid);
      if (firstBad >= 0) this.step.set(firstBad);
      return;
    }
    await this.fake.submit();
  }
}
