import type { Meta, StoryObj } from '@storybook/angular';
import { action } from '@storybook/addon-actions';
import { UiModalComponent } from './ui-modal.component';

type ModalArgs = UiModalComponent & { body?: string };

const meta: Meta<ModalArgs> = {
  component: UiModalComponent,
  title: 'Components/Modal',
  tags: ['autodocs'],
  render: (args) => ({
    props: {
      ...args,
      body: (args as Record<string, unknown>)['body'] ?? 'Are you sure you want to proceed?',
      onClosed: action('closed'),
    },
    template: `
      <ui-modal [open]="open" [title]="title" (closed)="onClosed()">
        {{ body }}
        <div uiModalFooter>
          <button type="button" (click)="onClosed()">Cancel</button>
          <button type="button" (click)="onClosed()">Confirm</button>
        </div>
      </ui-modal>
    `,
  }),
};

export default meta;

type Story = StoryObj<ModalArgs>;

export const Default: Story = {
  args: {
    open: true,
    title: 'Cancel order',
    body: 'This action cannot be undone.',
  },
};

export const Closed: Story = {
  args: {
    open: false,
    title: 'Cancel order',
  },
};
