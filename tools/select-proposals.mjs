#!/usr/bin/env node
// Choose the discovered apps that get a draft pull request in this run.
// Reads the discovery report; writes `repositories` to the step output.
import fs from "node:fs/promises";
import { log } from "./lib/util.mjs";
import { githubApi, githubToken } from "./lib/github.mjs";
import { MAX_OPEN, proposable, proposedBranches, selectForProposal } from "./lib/auto-propose.mjs";

const reportPath = process.argv[2];
if (!reportPath) throw new Error("Uso: node tools/select-proposals.mjs discovery-report.json");
const report = JSON.parse(await fs.readFile(reportPath, "utf8"));
await githubToken();

const open = await proposedBranches(githubApi, process.env.GITHUB_REPOSITORY, { state: "open" });
const chosen = selectForProposal(report.candidates, {
  openCount: open.size,
  turn: Number(process.env.GITHUB_RUN_NUMBER) || 0,
});

const eligible = report.candidates.filter(proposable).length;
const line = open.size >= MAX_OPEN
  ? `${open.size} propostas à espera de revisão (o máximo é ${MAX_OPEN}); não se abrem mais até haver decisões.`
  : chosen.length
    ? `A propor ${chosen.length} de ${eligible} candidatas sem pontos por decidir: ${chosen.join(", ")}.`
    : "Nenhuma candidata nova passou a inspeção sem pontos por decidir.";
log.info(line);
if (process.env.GITHUB_STEP_SUMMARY) {
  await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, `\n## Propostas automáticas\n\n${line}\n`);
}
if (process.env.GITHUB_OUTPUT) {
  await fs.appendFile(process.env.GITHUB_OUTPUT, `repositories=${chosen.join(",")}\n`);
}
