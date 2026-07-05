import type { Meta, StoryObj } from '@storybook/angular';
import { action } from '@storybook/addon-actions';
import { UiNumberStepperComponent } from './ui-number-stepper.component';

const meta: Meta<UiNumberStepperComponent> = {
  component: UiNumberStepperComponent,
  title: 'Components/NumberStepper',
  tags: ['autodocs'],
  render: (args) => ({
    props: {
      ...args,
      valueChange: action('valueChange'),
    },
    template: `
      <ui-number-stepper
        [value]="value"
        [min]="min"
        [max]="max"
        [disabled]="disabled"
        (valueChange)="valueChange($event)"
      />
    `,
  }),
};

export default meta;

type Story = StoryObj<UiNumberStepperComponent>;

export const Default: Story = {
  args: { value: 1, min: 1, max: null, disabled: false },
};

export const WithMax: Story = {
  args: { value: 3, min: 1, max: 5, disabled: false },
};

export const Disabled: Story = {
  args: { value: 1, min: 1, max: null, disabled: true },
};
