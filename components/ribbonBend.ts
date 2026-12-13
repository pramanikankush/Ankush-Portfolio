// Inputs are fractions of the hero, measured from the outside edge and the top.
export function ribbonBend(distance: number, height: number) {
  const proximity = 1 - Math.max(0, Math.min(1, distance));
  const offset = Math.max(-1, Math.min(1, height * 2 - 1));
  return (2 + 10 * proximity ** 2) * offset;
}
