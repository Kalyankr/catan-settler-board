export type Resource =
  "forest" | "pasture" | "fields" | "hills" | "mountains" | "desert";
export type GameMode = "standard" | "extension";
export type Tile = {
  id: number;
  x: number;
  y: number;
  resource: Resource;
  number: number | null;
};
export const resources: {
  id: Resource;
  name: string;
  material: string;
  color: string;
}[] = [
  { id: "forest", name: "Forest", material: "Lumber", color: "#35624b" },
  { id: "pasture", name: "Pasture", material: "Wool", color: "#96ad65" },
  { id: "fields", name: "Fields", material: "Grain", color: "#e4b75b" },
  { id: "hills", name: "Hills", material: "Brick", color: "#bc765b" },
  { id: "mountains", name: "Mountains", material: "Ore", color: "#879395" },
  { id: "desert", name: "Desert", material: "No resource", color: "#dbc696" },
];
export function shuffled<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function adjacent(a: Tile, b: Tile) {
  return Math.hypot(a.x - b.x, a.y - b.y) < 101;
}
export function generateBoard(mode: GameMode, balanced = true): Tile[] {
  const extension = mode === "extension";
  const rows = extension ? [3, 4, 5, 6, 5, 4, 3] : [3, 4, 5, 4, 3];
  const counts = extension ? [6, 6, 6, 5, 5, 2] : [4, 4, 4, 3, 3, 1];
  const bag = shuffled(
    resources.flatMap((r, i) => Array<Resource>(counts[i]).fill(r.id)),
  );
  const tiles: Tile[] = [];
  rows.forEach((length, row) => {
    for (let col = 0; col < length; col++)
      tiles.push({
        id: tiles.length,
        x: (col - (length - 1) / 2) * 96,
        y: row * 83.14,
        resource: bag[tiles.length],
        number: null,
      });
  });
  const tokens = [
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    ...(extension ? [2, 3, 4, 5, 6, 8, 9, 10, 11, 12] : []),
  ];
  const productive = shuffled(tiles.filter((t) => t.resource !== "desert"));
  if (!balanced) {
    const numbers = shuffled(tokens);
    productive.forEach((t, i) => (t.number = numbers[i]));
    return tiles;
  }
  const redCount = tokens.filter((n) => n === 6 || n === 8).length;
  const chosen: Tile[] = [];
  function choose(start: number): boolean {
    if (chosen.length === redCount) return true;
    for (
      let i = start;
      i <= productive.length - (redCount - chosen.length);
      i++
    ) {
      if (chosen.every((t) => !adjacent(t, productive[i]))) {
        chosen.push(productive[i]);
        if (choose(i + 1)) return true;
        chosen.pop();
      }
    }
    return false;
  }
  if (!choose(0))
    throw new Error("Could not find a balanced layout. Please generate again.");
  const reds = shuffled(tokens.filter((n) => n === 6 || n === 8));
  const rest = shuffled(tokens.filter((n) => n !== 6 && n !== 8));
  chosen.forEach((tile, i) => (tile.number = reds[i]));
  productive
    .filter((t) => !chosen.includes(t))
    .forEach((tile, i) => (tile.number = rest[i]));
  return tiles;
}
export function probabilityPips(number: number) {
  return 6 - Math.abs(7 - number);
}
