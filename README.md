# Nawinna Medicare • private website development kit

This is a working set of agent instructions, planning documents and a local ticket generator. The hospital site has yet to be built. No API keys, model calls, server or paid services are needed to read the kit. The CLI prints assignments and records decisions locally. Your coding assistant or team executes them.

## Start
1. Extract the ZIP and open the folder containing AGENTS.md in your coding editor. Keep .github/agents (hidden on macOS). Use a recent Node.js, tested with Node 24. Run these from this folder.

       node scripts/swarm.mjs check
       node scripts/swarm.mjs status
       node scripts/swarm.mjs tickets

2. In a custom-agent editor such as VS Code with Copilot, select lead if available. For Antigravity or any editor without profile discovery, paste the following into the coordinator chat.

> Act as the lead in .github/agents/lead.agent.md. Read AGENTS.md and README.md. Run node scripts/swarm.mjs status and tickets. Execute only the current phase in order. Delegate each non-lead ticket with its full text and the same project folder if supported. Otherwise give me the ticket for a separate chat. Review the supplied drafts against evidence. Save progress, report blockers, then pause for my decision. Never approve, publish, contact patients or send data.

3. For manual use, paste each numbered ticket including its profile into a fresh chat with folder access. Return its report to lead. In phase 4 use the same frozen revision for all four checks. Run one builder at a time. See docs/PROGRESS.md to resume.
4. Review files and test evidence personally. Record your decision in docs/PROGRESS.md. Only if satisfied, run the example below replacing REVISION with the reviewed commit ID or draft label and 1 with the current phase. Repeat status and tickets for the next phase.

       node scripts/swarm.mjs approve 1 REVISION I-APPROVE

The local file workflow.json tracks the next phase. This is a manual record, not access control or proof of approval. Keep one coordinator. Do not feed approval commands to an agent. If rejected, stay in that phase, fix and rerun. Reopen prior work by documenting the reason and archiving the history in version control before a human shortens the array to the last still-approved phase.

## Quality gates
1. Accept scope, evidence gaps, route list, data rules and tests.
2. Accept proposed language coverage and design, actual Home build, 360px layout and keyboard evidence.
3. Accept all pages, mock flow and successful build. Never accept fabricated hospital data.
4. Require independent reports on the same revision. Resolve must-fix findings and run missing checks. Keep unverified live integrations disabled and explicitly marked as outstanding for launch.
5. Confirm clean setup, editing guide, rollback, latest build and remaining approvals. Handover is private.

For a defect, send builder “Fix [ID] at [file:line] on [revision]. Reproduce [steps]. Change only [paths]. Expected [result]. Run npm run build and return evidence.” Send the resulting revision to the original checker. Repeat all affected checks. Escalate after three failed rounds. An agent cannot close its own finding.

## Outstanding placeholders
[PLACEHOLDER] Email, official tagline/accreditations, news/updates notices, social media profiles, authorized logo and photographs, brand colour, doctor roster and times, package contents and prices, payment URL, appointment recipient, approved translations, insurance terms and privacy notice. Confirm main and emergency lines, OPD vs emergency street entrance and each department’s hours. See docs/FACTS.md. No live deployment, real patient records or credentials. The companion HTML is a planning illustration and is outside the website source.
