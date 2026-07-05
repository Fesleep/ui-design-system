import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

type UiToastVariant = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';

@Component({
  selector: 'ui-toast',
  standalone: true,
  templateUrl: './ui-toast.component.html',
  styleUrls: ['./ui-toast.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiToastComponent {
  @Input() variant: UiToastVariant = 'neutral';
  @Input() message = '';
  @Input() visible = false;

  @Output() dismissed = new EventEmitter<void>();

  onDismiss(): void {
    this.dismissed.emit();
  }
}
