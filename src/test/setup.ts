import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => cleanup());

// jsdom does not fully implement <dialog>. These stand-ins let components
// that use showModal()/close() run in tests. Real browsers ignore this file.
// axe probes <canvas> while checking icon fonts; jsdom has no canvas and logs
// "Not implemented" noise. Returning null is the same answer a browser gives
// when a canvas context is unavailable.
HTMLCanvasElement.prototype.getContext = () => null;

if (typeof HTMLDialogElement !== 'undefined') {
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
}
