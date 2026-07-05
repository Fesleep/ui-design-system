import type { Meta, StoryObj } from '@storybook/angular';
import { UiSpinnerComponent } from './ui-spinner.component';

const meta: Meta<UiSpinnerComponent> = {
  component: UiSpinnerComponent,
  title: 'Components/Spinner',
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
  render: (args) => ({
    props: { ...args },
    template: `<ui-spinner [size]="size" [label]="label" />`,
  }),
};

export default meta;

type Story = StoryObj<UiSpinnerComponent>;

export const Default: Story = {
  args: { size: 'md', label: 'Loading' },
};

export const Small: Story = {
  args: { size: 'sm', label: 'Loading' },
};

export const Large: Story = {
  args: { size: 'lg', label: 'Loading' },
};
