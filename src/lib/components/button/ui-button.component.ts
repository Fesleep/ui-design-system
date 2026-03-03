import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

type UiButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type UiButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'ui-button',
  standalone: true,
  templateUrl: './ui-button.component.html',
  styleUrls: ['./ui-button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.ui-button]': 'true',
    '[class.ui-button--primary]': "variant === 'primary'",
    '[class.ui-button--secondary]': "variant === 'secondary'",
    '[class.ui-button--outline]': "variant === 'outline'",
    '[class.ui-button--ghost]': "variant === 'ghost'",
    '[class.ui-button--sm]': "size === 'sm'",
    '[class.ui-button--md]': "size === 'md'",
    '[class.ui-button--lg]': "size === 'lg'",
    '[class.ui-button--loading]': 'loading',
    '[attr.aria-busy]': 'loading ? true : null',
  },
})
export class UiButtonComponent {
  @Input() variant: UiButtonVariant = 'primary';
  @Input() size: UiButtonSize = 'md';
  @Input() loading = false;
  @Input() disabled = false;

  @Output() pressed = new EventEmitter<MouseEvent>();

  onClick(event: MouseEvent): void {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    this.pressed.emit(event);
  }
}

