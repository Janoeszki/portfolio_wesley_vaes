import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FOOTER_BADGE, FOOTER_LINKS } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  readonly footerLinks = FOOTER_LINKS;
  readonly footerBadge = FOOTER_BADGE;
}
