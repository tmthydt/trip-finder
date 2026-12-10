import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Modal } from './Modal';
import { axeViolations } from '../../test/axe';

describe('Modal', () => {
  it('is labelled by its title when open', () => {
    render(
      <Modal open title="Trip details" onClose={() => {}}>
        Body
      </Modal>,
    );
    expect(screen.getByRole('dialog', { name: 'Trip details' })).toBeInTheDocument();
  });

  it('calls onClose when the close button is clicked', async () => {
    const onClose = vi.fn();
    render(
      <Modal open title="Trip details" onClose={onClose}>
        Body
      </Modal>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onClose on Escape (the dialog cancel event)', () => {
    const onClose = vi.fn();
    render(
      <Modal open title="Trip details" onClose={onClose}>
        Body
      </Modal>,
    );
    fireEvent(screen.getByRole('dialog'), new Event('cancel', { cancelable: true }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('has no detectable accessibility violations', async () => {
    const { container } = render(
      <Modal open title="Trip details" onClose={() => {}}>
        <p>Body</p>
      </Modal>,
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});
