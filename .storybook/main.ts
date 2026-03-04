import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  framework: {
    name: '@storybook/angular',
    options: {},
  },
  stories: ['../src/lib/**/*.stories.@(ts|js)'],
  addons: ['@storybook/addon-essentials', '@storybook/blocks'],
};

export default config;
