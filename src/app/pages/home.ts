import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PORTFOLIO } from '../data/portfolio';
import { CHANNEL_ICONS, PROCESS_ICONS, PROCESS_IMAGES, RETAILERS, TESTIMONIALS } from '../data/site';
import { LangService } from '../i18n/lang.service';
import { CtaBand } from '../shared/blocks';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon, CtaBand],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {
  protected i18n = inject(LangService);
  protected channelIcons = CHANNEL_ICONS;
  protected processIcons = PROCESS_ICONS;
  protected processImages = PROCESS_IMAGES;
  protected retailers = RETAILERS;
  protected testimonials = TESTIMONIALS;
  protected logos = PORTFOLIO.filter((b) => b.logo);

  constructor() {
    effect(() => this.i18n.setTitle(null));
  }
}
