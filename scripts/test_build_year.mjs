import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import test from "node:test";

test("the footer keeps the commit year when the build clock crosses New Year", {
  skip: !existsSync(".git"),
}, async (t) => {
  const epoch = Number(execFileSync("git", ["show", "-s", "--format=%ct", "HEAD"], { encoding: "utf8" }));
  const expected = new Date(epoch * 1000).getUTCFullYear();
  t.mock.timers.enable({ apis: ["Date"], now: Date.UTC(expected + 1, 0, 1) });
  const { copyrightYear } = await import("../src/lib/copyright-year.ts");
  assert.equal(copyrightYear, expected);
});
