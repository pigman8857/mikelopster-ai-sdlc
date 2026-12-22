import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const hook = fileURLToPath(new URL("../.claude/hooks/block-dangerous.mjs", import.meta.url));
const run = (command) =>
  spawnSync("node", [hook], { input: JSON.stringify({ tool_input: { command } }), encoding: "utf8" });

const blocked = [
  "rm -rf dist",
  "rm -fr dist",
  "rm -r -f dist",
  "rm dist -Rf",
  "rm --recursive --force dist",
  "cd /tmp && sudo /bin/rm -rf x",
  "find . -name x | xargs rm -rf",
  "find . -exec rm -rf {} +",
  "# don't\nrm -rf x",
  "rm \\\n -rf x",
  "npm test 2>&1; rm -rf x",
  'bash -c "rm -rf x"',
  'echo "$(rm -rf x)"',
  "bash <<EOF\nrm -rf x\nEOF",
  "cat <<EOF && rm -rf x\nhi\nEOF",
  "cat <<EOF\nhi\nEOF\nrm -rf x",
  "git push --force",
  "git push origin main -f",
  "git push -uf origin main",
  "git push --force-with-lease",
  "git push origin +main",
  "git -C /repo push --force",
];

const allowed = [
  "rm file.txt",
  "rm -f file.txt",
  "rm -r dir",
  "rm -r a; ls -f",
  "git push -u origin feat/force-fix",
  "git push && rm -f x",
  "git fetch --force",
  "git commit -m 'block rm -rf and git push --force'",
  "git commit -m \"$(cat <<'EOF'\ndon't run\nrm -rf x\ngit push --force\nEOF\n)\"",
  "grep -rf patterns.txt .",
  "npm run format",
];

for (const c of blocked)
  test(`blocks ${JSON.stringify(c)}`, () => {
    const r = run(c);
    assert.equal(r.status, 2, r.stderr);
    assert.match(r.stderr, /^Blocked:/);
  });
for (const c of allowed)
  test(`allows ${JSON.stringify(c)}`, () => {
    const r = run(c);
    assert.equal(r.status, 0, r.stderr);
  });
