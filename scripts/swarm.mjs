import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const phases=[
[['facts','Reconcile official sources and blockers in docs/FACTS.md. Return dated evidence and owners.'],['lead','Update docs/PLAN.md with routes, contracts, open questions and checks. Reconcile with brief.']],
[['designer','Finalize docs/DESIGN.md with all states, breakpoints and measured contrast.'],['language','Write docs/LANGUAGE.md with proposed EN/SI/TA keys, draft labels, fallback and review gaps.'],['builder','Scaffold Astro, TypeScript and Tailwind in root. Own package files, config, public/ and src/. Build Home and shared shell. Run npm run build.']],
[['builder','Implement doctor directory and appointment flow in src/ using the mock handler. Build and report.'],['builder','Implement packages, comparison and requests in src/. Build and report.'],['builder','Finish remaining localized routes and data validation in src/. Build and report.']],
[['tester','Run docs/TEST_REPORT.md matrix on frozen revision. Write tests/ and docs/TEST_REPORT.md only.'],['reviewer','Read-only independent review of frozen revision. Return file and line findings to lead for docs/REVIEW.md.'],['language','Audit rendered translations on frozen revision. Return gaps to lead without editing.'],['facts','Audit rendered claims against register. Return mismatches to lead without editing.']],
[['builder','Update README.md with verified setup, editing, rollback, test commands and placeholders. Preserve workflow guide. Run npm run build.'],['lead','Reconcile evidence and remaining hospital decisions in docs/PROGRESS.md. Deliver private demo handover only.']]
];
const state='workflow.json';
const roles=[...new Set(phases.flat().map(t=>t[0]))];
const read=p=>fs.readFileSync(p,'utf8');
function check(){
 for(const role of roles){
 const body=read('.github/agents/'+role+'.agent.md');
 if(!body.startsWith('---\nname: '+role+'\n')||!body.includes('\n---\n')) throw Error(role);
 }
 for(const p of ['AGENTS.md','README.md',...['PROJECT_BRIEF','PLAN','DESIGN','FACTS','PROGRESS','TEST_REPORT','REVIEW'].map(x=>'docs/'+x+'.md')])if(!read(p).trim())throw Error(p);
 console.log(roles.length+' profiles, '+phases.length+' phases, required files present. No website tests executed.');
}
const [cmd='status',n,revision,decision]=process.argv.slice(2);
const log=JSON.parse(read(state));
if(!Array.isArray(log)||log.length>5||log.some((x,i)=>x.phase!==i+1||!x.revision||!x.date))throw Error('Invalid decision history');
let p=log.length+1;
if(cmd==='check')check();
else if(cmd==='approve'){
 if(p>5||String(p)!==n||!revision||decision!=='I-APPROVE')throw Error('Human only: approve <current phase> <reviewed-revision> I-APPROVE');
 check();
 log.push({phase:p,revision,date:new Date().toISOString()});
 fs.writeFileSync(state,JSON.stringify(log,null,2)+'\n');
 console.log('Recorded phase '+p+'. No deployment.'); 
}else if(['status','tickets'].includes(cmd)){
 console.log(p>5?'Private handover complete. Launch remains blocked.':'Current phase '+p+' of 5. Human approval required after evidence review.');
 if(p<=5)for(const [i,[role,task]] of phases[p-1].entries()){
 console.log('\n'+p+'.'+(i+1)+' • '+role+' • '+task);
 if(cmd==='tickets')console.log(read('.github/agents/'+role+'.agent.md')+'\nRead AGENTS.md, docs/{PROJECT_BRIEF,PLAN,DESIGN,FACTS,PROGRESS}.md and available language notes. Ticket scope overrides general write permissions. No phase approvals. Return status, revision, changed files, evidence, blockers and next owner to lead.');
 }
}else throw Error('Use check, status, tickets or approve');
