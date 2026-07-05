import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

type UiSpinnerSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'ui-spinner',
  standalone: true,
  templateUrl: './ui-spinner.component.html',
  styleUrls: ['./ui-spinner.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.ui-spinner]': 'true',
    '[class.ui-spinner--sm]': "size === 'sm'",
    '[class.ui-spinner--md]': "size === 'md'",
    '[class.ui-spinner--lg]': "size === 'lg'",
    role: 'status',
    '[attr.aria-label]': 'label',
  },
})
export class UiSpinnerComponent {
  @Input() size: UiSpinnerSize = 'md';
  @Input() label = 'Loading';
}
