import { test } from "node:test";
import assert from "node:assert/strict";
import { generateBoard, adjacent } from "./game.ts";
for (const mode of ["standard", "extension"]) {
  test(`${mode}: valid resource and token counts over 200 generated boards`, () => {
    for (let iteration = 0; iteration < 200; iteration++) {
      const tiles = generateBoard(mode);
      assert.equal(tiles.length, mode === "standard" ? 19 : 30);
      const expected =
        mode === "standard"
          ? {
              forest: 4,
              pasture: 4,
              fields: 4,
              hills: 3,
              mountains: 3,
              desert: 1,
            }
          : {
              forest: 6,
              pasture: 6,
              fields: 6,
              hills: 5,
              mountains: 5,
              desert: 2,
            };
      for (const [resource, count] of Object.entries(expected))
        assert.equal(
          tiles.filter((t) => t.resource === resource).length,
          count,
        );
      const numbers = tiles
        .filter((t) => t.number !== null)
        .map((t) => t.number)
        .sort((a, b) => a - b);
      const expectedNumbers = [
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
        ...(mode === "extension" ? [2, 3, 4, 5, 6, 8, 9, 10, 11, 12] : []),
      ].sort((a, b) => a - b);
      assert.deepEqual(numbers, expectedNumbers);
      assert.ok(
        tiles
          .filter((t) => t.resource === "desert")
          .every((t) => t.number === null),
      );
      const reds = tiles.filter((t) => t.number === 6 || t.number === 8);
      for (let i = 0; i < reds.length; i++)
        for (let j = i + 1; j < reds.length; j++)
          assert.ok(!adjacent(reds[i], reds[j]));
      assert.equal(
        new Set(tiles.map((t) => `${t.x},${t.y}`)).size,
        tiles.length,
      );
    }
  });
  test(`${mode}: unrestricted generation retains every number token`, () => {
    const tiles = generateBoard(mode, false);
    assert.equal(
      tiles.filter((t) => t.number !== null).length,
      mode === "standard" ? 18 : 28,
    );
  });
}
test("consecutive boards have different terrain and tokens", () =>
  assert.notDeepEqual(generateBoard("standard"), generateBoard("standard")));
