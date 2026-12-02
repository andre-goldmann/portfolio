import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, test } from 'vitest';
import { Example } from './index';

test('the page renders the mute button example without throwing', async () => {
  const environment = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
  environment.IS_REACT_ACT_ENVIRONMENT = true;

  const container = document.createElement('div');
  document.body.append(container);

  let root: ReturnType<typeof createRoot> | undefined;
  try {
    await act(async () => {
      root = createRoot(container);
      root.render(<Example />);
    });

    const button = container.querySelector('button');
    expect(button?.textContent).toBe('Mute');
    expect(button?.getAttribute('aria-pressed')).toBe('false');

    await act(async () => {
      button?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    expect(button?.getAttribute('aria-pressed')).toBe('true');
  } finally {
    await act(async () => {
      root?.unmount();
    });
    container.remove();
  }
});
