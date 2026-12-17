import type { Preview } from '@storybook/web-components-vite';
import '../src/kit/fonts.css';
import '../src/kit/tokens.css';
import '../src/kit/base.css';
import '../src/kit/print.css';

// Accessibility is checked for every story and a violation fails the test. No story file may change it.
const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
  },
};

export default preview;
