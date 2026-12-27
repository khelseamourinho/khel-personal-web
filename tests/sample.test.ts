import { describe, expect, it } from "vitest";
import * as fc from "fast-check";

describe("test setup", () => {
  it("runs a unit test", () => {
    expect(1 + 1).toBe(2);
  });

  it("runs a fast-check property: string concatenation length", () => {
    fc.assert(
      fc.property(fc.string(), fc.string(), (a, b) => {
        expect((a + b).length).toBe(a.length + b.length);
      }),
    );
  });
});
