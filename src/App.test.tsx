import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';
import { __resetDbForTests } from './storage/db';

describe('App', () => {
  beforeEach(() => {
    __resetDbForTests();
    indexedDB.deleteDatabase('imp-memo');
  });

  it('creates a note and shows it in the editor', async () => {
    render(<App />);
    fireEvent.click(screen.getByLabelText('New note'));
    const editor = await screen.findByPlaceholderText(/@Entity/);
    fireEvent.change(editor, { target: { value: '@FlyingArms\n@@Game\n#fps' } });
    await waitFor(() => {
      expect((editor as HTMLTextAreaElement).value).toContain('@FlyingArms');
    });
  });
});
