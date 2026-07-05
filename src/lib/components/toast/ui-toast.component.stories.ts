import type { Meta, StoryObj } from '@storybook/angular';
import { action } from '@storybook/addon-actions';
import { UiToastComponent } from './ui-toast.component';

const meta: Meta<UiToastComponent> = {
  component: UiToastComponent,
  title: 'Components/Toast',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['neutral', 'accent', 'success', 'warning', 'danger'],
    },
  },
  render: (args) => ({
    props: {
      ...args,
      dismissed: action('dismissed'),
    },
    template: `
      <ui-toast
        [variant]="variant"
        [message]="message"
        [visible]="visible"
        (dismissed)="dismissed()"
      />
    `,
  }),
};

export default meta;

type Story = StoryObj<UiToastComponent>;

export const Success: Story = {
  args: { variant: 'success', message: 'Order placed successfully', visible: true },
};

export const Danger: Story = {
  args: { variant: 'danger', message: 'Could not complete checkout', visible: true },
};

export const Warning: Story = {
  args: { variant: 'warning', message: 'Stock is running low', visible: true },
};
