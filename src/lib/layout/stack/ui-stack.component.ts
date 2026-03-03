import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';

type UiStackDirection = 'row' | 'column';
type UiStackAlign = 'start' | 'center' | 'end' | 'stretch';
type UiStackJustify = 'start' | 'center' | 'end' | 'between' | 'around';

@Component({
  selector: 'ui-stack',
  standalone: true,
  template: `<ng-content></ng-content>`,
  styleUrls: ['./ui-stack.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiStackComponent {
  @Input() direction: UiStackDirection = 'column';
  @Input() gap: 'sm' | 'md' | 'lg' = 'md';
  @Input() align: UiStackAlign = 'stretch';
  @Input() justify: UiStackJustify = 'start';

  @HostBinding('class')
  get hostClasses(): string {
    return [
      'ui-stack',
      `ui-stack--${this.direction}`,
      `ui-stack--gap-${this.gap}`,
      `ui-stack--align-${this.align}`,
      `ui-stack--justify-${this.justify}`,
    ].join(' ');
  }
}

