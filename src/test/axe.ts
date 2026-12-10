import axe from 'axe-core';

/**
 * Runs axe accessibility rules against a rendered container and returns
 * the violations. jsdom cannot compute colors, so color-contrast is off here;
 * check contrast in the browser with the axe DevTools extension instead.
 */
export async function axeViolations(container: Element) {
  const results = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  });
  return results.violations.map((v) => `${v.id}: ${v.help}`);
}
