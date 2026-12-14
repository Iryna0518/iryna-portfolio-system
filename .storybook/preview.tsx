import { definePreview } from '@storybook/nextjs-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { fontVariables } from '../src/app/fonts';
import '../src/app/globals.css';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  globalTypes: {
    theme: {
      description: 'Світла чи темна тема',
      toolbar: { title: 'Тема', items: [{ value: 'light', title: 'Світла' }, { value: 'dark', title: 'Темна' }], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, context) => {
      document.documentElement.dataset.theme = context.globals.theme;
      return (
        <div className={`${fontVariables} bg-canvas p-4 font-sans text-ink`}>
          <Story />
        </div>
      );
    },
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});
