import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const styles = readFileSync(new URL("./styles.css", import.meta.url), "utf8");

describe("renderer typography styles", () => {
  it("disables WebKit text autosizing so diff code keeps the configured size", () => {
    expect(styles).toMatch(/-webkit-text-size-adjust:\s*100%/);
    expect(styles).toMatch(/(?:^|\s)text-size-adjust:\s*100%/);
  });
});
