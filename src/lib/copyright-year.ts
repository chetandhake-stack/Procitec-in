import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";

// git archive records the commit time on its files. Repacked sources can set
// SOURCE_DATE_EPOCH explicitly if their original timestamps were lost.
const epoch = existsSync(".git")
  ? execFileSync("git", ["show", "-s", "--format=%ct", "HEAD"], { encoding: "utf8" }).trim()
  : process.env.SOURCE_DATE_EPOCH ?? String(Math.floor(statSync("package.json").mtimeMs / 1000));
const date = new Date(Number(epoch) * 1000);
if (!/^\d+$/.test(epoch) || !Number.isFinite(date.getTime())) {
  throw new Error("Expected a Unix timestamp for the build date.");
}
export const copyrightYear = date.getUTCFullYear();
