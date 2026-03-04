import type { Meta, StoryObj } from '@storybook/angular';
import { action } from '@storybook/addon-actions';
import { UiInputComponent } from './ui-input.component';

const meta: Meta<UiInputComponent> = {
  component: UiInputComponent,
  title: 'Components/Input',
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number'],
    },
  },
  render: (args) => ({
    props: {
      ...args,
      valueChange: action('valueChange'),
    },
    template: `
      <ui-input
        [label]="label"
        [placeholder]="placeholder"
        [type]="type"
        [disabled]="disabled"
        [error]="error"
        [hint]="hint"
        [value]="value"
        (valueChange)="valueChange($event)"
      />
    `,
  }),
};

export default meta;

type Story = StoryObj<UiInputComponent>;

export const Default: Story = {
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    type: 'text',
    disabled: false,
    error: null,
    hint: null,
    value: '',
  },
};

export const Email: Story = {
  args: {
    ...Default.args,
    label: 'Email',
    placeholder: 'you@example.com',
    type: 'email',
  },
};

export const WithError: Story = {
  args: {
    ...Default.args,
    label: 'Name',
    placeholder: 'Your name',
    error: 'This field is required',
    value: '',
  },
};

export const WithHint: Story = {
  args: {
    ...Default.args,
    label: 'Description',
    placeholder: 'Enter text',
    hint: 'Optional helper text',
    value: '',
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    label: 'Disabled',
    placeholder: 'Disabled input',
    disabled: true,
    value: '',
  },
};
