import type { Preview } from '@storybook/nextjs-vite'
import { jersey25, jetBrainsMono } from '../src/app/fonts';
import '../src/app/globals.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className={`${jersey25.variable} ${jetBrainsMono.variable}`}>
        <Story />
      </div>
    ),
  ],
};

export default preview;
