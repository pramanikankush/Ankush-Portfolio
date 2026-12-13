import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { ribbonBend } from './ribbonBend.ts';

test('the ribbon rests at the center and follows the pointer vertically', () => {
  assert.equal(ribbonBend(0.5, 0.5), 0);
  assert.ok(ribbonBend(0.2, 0.1) < 0);
  assert.ok(ribbonBend(0.2, 0.9) > 0);
});

test('the nearer wing bends more and leaving the hero cannot overextend it', () => {
  const edge = ribbonBend(0, 1);
  assert.ok(edge > ribbonBend(1, 1));
  assert.equal(ribbonBend(-0.2, 1.2), edge);
  assert.equal(ribbonBend(-0.2, -0.2), -edge);
});
