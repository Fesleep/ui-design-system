import type { Meta, StoryObj } from '@storybook/angular';
import { action } from '@storybook/addon-actions';
import { UiButtonComponent } from './ui-button.component';

type ButtonArgs = UiButtonComponent & { label?: string };

const meta: Meta<ButtonArgs> = {
  component: UiButtonComponent,
  title: 'Components/Button',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
  render: (args) => ({
    props: {
      ...args,
      label: (args as Record<string, unknown>)['label'] ?? 'Button',
      onPressed: action('pressed'),
    },
    template: `
      <ui-button
        [variant]="variant"
        [size]="size"
        [loading]="loading"
        [disabled]="disabled"
        (pressed)="onPressed($event)"
      >
        {{ label }}
      </ui-button>
    `,
  }),
};

export default meta;

type Story = StoryObj<ButtonArgs>;

export const Default: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
    label: 'Button',
  },
};

export const Primary: Story = {
  args: { ...Default.args, variant: 'primary', label: 'Primary' },
};

export const Secondary: Story = {
  args: { ...Default.args, variant: 'secondary', label: 'Secondary' },
};

export const Outline: Story = {
  args: { ...Default.args, variant: 'outline', label: 'Outline' },
};

export const Ghost: Story = {
  args: { ...Default.args, variant: 'ghost', label: 'Ghost' },
};

export const SizeSm: Story = {
  args: { ...Default.args, size: 'sm', label: 'Small' },
};

export const SizeLg: Story = {
  args: { ...Default.args, size: 'lg', label: 'Large' },
};

export const Loading: Story = {
  args: { ...Default.args, loading: true, label: 'Loading' },
};

export const Disabled: Story = {
  args: { ...Default.args, disabled: true, label: 'Disabled' },
};
