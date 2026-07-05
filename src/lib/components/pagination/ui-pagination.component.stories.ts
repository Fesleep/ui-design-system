import type { Meta, StoryObj } from '@storybook/angular';
import { action } from '@storybook/addon-actions';
import { UiPaginationComponent } from './ui-pagination.component';

const meta: Meta<UiPaginationComponent> = {
  component: UiPaginationComponent,
  title: 'Components/Pagination',
  tags: ['autodocs'],
  render: (args) => ({
    props: {
      ...args,
      pageChange: action('pageChange'),
    },
    template: `
      <ui-pagination
        [page]="page"
        [pageSize]="pageSize"
        [total]="total"
        (pageChange)="pageChange($event)"
      />
    `,
  }),
};

export default meta;

type Story = StoryObj<UiPaginationComponent>;

export const Default: Story = {
  args: { page: 1, pageSize: 20, total: 87 },
};

export const MiddlePage: Story = {
  args: { page: 3, pageSize: 20, total: 87 },
};

export const LastPage: Story = {
  args: { page: 5, pageSize: 20, total: 87 },
};
