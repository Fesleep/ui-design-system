import type { Meta, StoryObj } from '@storybook/angular';
import { UiBadgeComponent } from './ui-badge.component';

type BadgeArgs = UiBadgeComponent & { label?: string };

const meta: Meta<BadgeArgs> = {
  component: UiBadgeComponent,
  title: 'Components/Badge',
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
      label: (args as Record<string, unknown>)['label'] ?? 'Badge',
    },
    template: `
      <ui-badge [variant]="variant">{{ label }}</ui-badge>
    `,
  }),
};

export default meta;

type Story = StoryObj<BadgeArgs>;

export const Neutral: Story = {
  args: { variant: 'neutral', label: 'Created' },
};

export const Accent: Story = {
  args: { variant: 'accent', label: 'Paid' },
};

export const Success: Story = {
  args: { variant: 'success', label: 'Delivered' },
};

export const Warning: Story = {
  args: { variant: 'warning', label: 'Shipped' },
};

export const Danger: Story = {
  args: { variant: 'danger', label: 'Cancelled' },
};
