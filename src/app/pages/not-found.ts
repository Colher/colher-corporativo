import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../i18n/lang.service';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let t = i18n.t().notFound;
    <section class="section">
      <div class="container nf">
        <span class="code tabular">404</span>
        <h1>{{ t.title }}</h1>
        <p>{{ t.text }}</p>
        <a routerLink="/" class="btn btn-action"><app-icon name="arrow-left" [size]="18" /> {{ t.home }}</a>
      </div>
    </section>
  `,
  styles: `
    .nf { display: grid; gap: 14px; justify-items: start; min-height: 40vh; align-content: center; }
    .code { font: 800 96px var(--display); color: var(--primary); line-height: 1; }
    h1 { font-size: clamp(28px, 4vw, 44px); }
    p { color: var(--text-2); font-size: 17px; }
  `,
})
export class NotFoundPage {
  protected i18n = inject(LangService);
  constructor() {
    effect(() => this.i18n.setTitle(this.i18n.t().notFound.title));
  }
}
