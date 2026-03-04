import type { Meta, StoryObj } from '@storybook/angular';
import { UiCardComponent } from './ui-card.component';

const meta: Meta<UiCardComponent> = {
  component: UiCardComponent,
  title: 'Components/Card',
  tags: ['autodocs'],
  argTypes: {
    clickable: { control: 'boolean' },
  },
  render: (args) => ({
    props: args,
    template: `
      <ui-card [clickable]="clickable">
        <h2>Card title</h2>
        <p>Card body content goes here. You can project any content into the card.</p>
      </ui-card>
    `,
  }),
};

export default meta;

type Story = StoryObj<UiCardComponent>;

export const Default: Story = {
  args: {
    clickable: false,
  },
};

export const Clickable: Story = {
  args: {
    clickable: true,
  },
};
