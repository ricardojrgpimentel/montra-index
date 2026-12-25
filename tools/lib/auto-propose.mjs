// Which discovered apps become draft pull requests without anyone asking.
//
// The automation stops at the draft: a store signs what it publishes, and "passed an
// inspection" is not "someone vouched for it". Discovery has already met a candidate
// whose package name was random letters.
import { proposalBranch } from "./proposals.mjs";

/** Per run. Three reviews are a coffee; twenty are a backlog nobody opens. */
export const PER_RUN = 3;

/** Drafts waiting for review. At the ceiling, discovery reports and proposes nothing. */
export const MAX_OPEN = 6;

const PREFIX = "proposals/";

/** Head branches of every proposal ever opened, whatever its state. */
export async function proposedBranches(api, catalogue, { state = "all" } = {}) {
  if (!catalogue) return new Set(); // a local run has no catalogue repository to ask
  const branches = new Set();
  for (let page = 1; ; page++) {
    const pulls = await api(`/repos/${catalogue}/pulls?state=${state}&per_page=100&page=${page}`);
    for (const pull of pulls) {
      if (pull.head?.ref?.startsWith(PREFIX)) branches.add(pull.head.ref);
    }
    if (pulls.length < 100) return branches;
  }
}

export function wasProposed(repo, branches) {
  if (!branches.size) return false;
  try {
    return branches.has(proposalBranch(repo));
  } catch {
    return false; // a name the proposal tools refuse was never proposed by them
  }
}

/** Verified, outside the Play Store, and with nothing left for a person to choose. */
export function proposable(row) {
  return row.verdict === "candidata" &&
    row.inspectionStatus === "verified" &&
    row.play?.present === false &&
    !row.prerelease &&
    !row.onlyDebugBuilds &&
    !(row.reasons?.length) &&
    !/\.(debug|sample|example)(\.|$)/i.test(row.packageName ?? "");
}

/**
 * `turn` moves the starting point on every run. A candidate that always fails
 * preparation (say, a licence needing manual review) leaves no pull request behind,
 * so without rotation it would hold its place in the queue forever.
 */
export function selectForProposal(rows, { openCount, turn = 0 }) {
  const slots = Math.max(0, Math.min(PER_RUN, MAX_OPEN - openCount));
  const eligible = rows.filter(proposable).map((row) => row.repo);
  if (!slots || !eligible.length) return [];
  const start = (turn * PER_RUN) % eligible.length;
  return [...eligible.slice(start), ...eligible.slice(0, start)].slice(0, slots);
}
