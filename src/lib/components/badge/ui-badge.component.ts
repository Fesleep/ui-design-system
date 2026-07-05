import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

type UiBadgeVariant = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';

@Component({
  selector: 'ui-badge',
  standalone: true,
  templateUrl: './ui-badge.component.html',
  styleUrls: ['./ui-badge.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.ui-badge]': 'true',
    '[class.ui-badge--neutral]': "variant === 'neutral'",
    '[class.ui-badge--accent]': "variant === 'accent'",
    '[class.ui-badge--success]': "variant === 'success'",
    '[class.ui-badge--warning]': "variant === 'warning'",
    '[class.ui-badge--danger]': "variant === 'danger'",
  },
})
export class UiBadgeComponent {
  @Input() variant: UiBadgeVariant = 'neutral';
}
