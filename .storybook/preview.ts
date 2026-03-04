import type { Preview } from '@storybook/angular';

// Theme is included via storybook-host build styles in angular.json

const preview: Preview = {
  parameters: {
    layout: 'centered',
  },
};

export default preview;
