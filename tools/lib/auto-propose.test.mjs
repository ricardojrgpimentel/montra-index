import assert from "node:assert/strict";
import test from "node:test";
import { MAX_OPEN, PER_RUN, proposable, proposedBranches, selectForProposal, wasProposed } from "./auto-propose.mjs";
import { proposalBranch } from "./proposals.mjs";

const row = (repo, extra = {}) => ({
  repo, verdict: "candidata", inspectionStatus: "verified", play: { present: false },
  packageName: "org.example1.app", reasons: [], ...extra,
});

test("only verified apps outside Play with nothing to decide are proposed", () => {
  assert.equal(proposable(row("a/b")), true);
  assert.equal(proposable(row("a/b", { play: { present: true } })), false);
  assert.equal(proposable(row("a/b", { play: { present: null } })), false);
  assert.equal(proposable(row("a/b", { play: null })), false);
  assert.equal(proposable(row("a/b", { inspectionStatus: undefined })), false);
  assert.equal(proposable(row("a/b", { reasons: ["2 variantes"] })), false);
  assert.equal(proposable(row("a/b", { prerelease: true })), false);
  assert.equal(proposable(row("a/b", { packageName: "com.lib.sample.debug" })), false);
});

test("the number of drafts is limited per run and by what is waiting for review", () => {
  const rows = Array.from({ length: 10 }, (_, i) => row(`a/app${i}`));
  assert.equal(selectForProposal(rows, { openCount: 0 }).length, PER_RUN);
  assert.equal(selectForProposal(rows, { openCount: MAX_OPEN - 1 }).length, 1);
  assert.deepEqual(selectForProposal(rows, { openCount: MAX_OPEN }), []);
  assert.deepEqual(selectForProposal([], { openCount: 0, turn: 4 }), []);
});

test("rotation reaches every candidate, so one that always fails cannot block the rest", () => {
  const rows = Array.from({ length: 7 }, (_, i) => row(`a/app${i}`));
  const seen = new Set();
  for (let turn = 0; turn < 7; turn++) {
    const chosen = selectForProposal(rows, { openCount: 0, turn });
    assert.equal(new Set(chosen).size, chosen.length);
    chosen.forEach((repo) => seen.add(repo));
  }
  assert.equal(seen.size, rows.length);
});

test("closed proposals are remembered, and other branches are ignored", async () => {
  const pages = [
    Array.from({ length: 100 }, () => ({ head: { ref: "dependabot/x" } })),
    [{ head: { ref: proposalBranch("Owner/App") } }],
  ];
  const calls = [];
  const branches = await proposedBranches(async (url) => { calls.push(url); return pages[calls.length - 1]; }, "me/catalogue");
  assert.equal(calls.length, 2);
  assert.equal(branches.size, 1);
  assert.equal(wasProposed("owner/app", branches), true);
  assert.equal(wasProposed("owner/other", branches), false);
  assert.equal(wasProposed("-invalid/repo", branches), false);
});
