import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'ui-number-stepper',
  standalone: true,
  templateUrl: './ui-number-stepper.component.html',
  styleUrls: ['./ui-number-stepper.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'ui-number-stepper' },
})
export class UiNumberStepperComponent {
  @Input() value = 1;
  @Input() min = 1;
  @Input() max: number | null = null;
  @Input() disabled = false;

  @Output() valueChange = new EventEmitter<number>();

  decrement(): void {
    if (this.disabled || this.value <= this.min) {
      return;
    }
    this.valueChange.emit(this.value - 1);
  }

  increment(): void {
    if (this.disabled || (this.max !== null && this.value >= this.max)) {
      return;
    }
    this.valueChange.emit(this.value + 1);
  }
}
