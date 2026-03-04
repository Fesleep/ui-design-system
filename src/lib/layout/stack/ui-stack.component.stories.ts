import type { Meta, StoryObj } from '@storybook/angular';
import { UiStackComponent } from './ui-stack.component';

const meta: Meta<UiStackComponent> = {
  component: UiStackComponent,
  title: 'Layout/Stack',
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'select',
      options: ['row', 'column'],
    },
    gap: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end', 'stretch'],
    },
    justify: {
      control: 'select',
      options: ['start', 'center', 'end', 'between', 'around'],
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <ui-stack
        [direction]="direction"
        [gap]="gap"
        [align]="align"
        [justify]="justify"
      >
        <div style="padding: 0.5rem; background: var(--ui-color-bg-subtle); border-radius: 4px;">Item 1</div>
        <div style="padding: 0.5rem; background: var(--ui-color-bg-subtle); border-radius: 4px;">Item 2</div>
        <div style="padding: 0.5rem; background: var(--ui-color-bg-subtle); border-radius: 4px;">Item 3</div>
      </ui-stack>
    `,
  }),
};

export default meta;

type Story = StoryObj<UiStackComponent>;

export const Column: Story = {
  args: {
    direction: 'column',
    gap: 'md',
    align: 'stretch',
    justify: 'start',
  },
};

export const Row: Story = {
  args: {
    direction: 'row',
    gap: 'md',
    align: 'center',
    justify: 'start',
  },
};

export const RowBetween: Story = {
  args: {
    direction: 'row',
    gap: 'md',
    align: 'center',
    justify: 'between',
  },
};

export const Gaps: Story = {
  args: {
    direction: 'row',
    gap: 'lg',
    align: 'center',
    justify: 'around',
  },
};
