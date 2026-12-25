/** "2 parts to go" / "1 part to go": what's left of a concept's parts before its quick check opens. */
export function partsToGo(left: number) {
  return `${left} ${left === 1 ? "part" : "parts"} to go`;
}
