const lessonID=mapDefault;
const miniLink=(id,title)=>`<a class="inline" data-tool="${id}" href="${entryPath(byId(id))}">${esc(title||byId(id).title)}</a>`;
const glyph=(key,size=21)=>{
 const vector={
 code:'M8 6l-6 6 6 6m8-12 6 6-6 6M14.5 3l-5 18',
 question:'M5 19l-2 2 1-6a9 9 0 1 1 5 5L5 19M9.5 9a2.5 2.5 0 1 1 4 2c-1 .7-1.5 1-1.5 2.2M12 16v.1',
 router:'M3 12h5q4 0 4-4t4-4h5m-13 8q4 0 4 4t4 4h5M4 9v6M20 2v4m0 12v4',
 input:'M3 4h18v16H3zM4 9h16M4 14h16M10 5v14',
 cube:'M12 2L2.8 7v10L12 22l9.2-5V7zM3 7l9 5 9-5M12 12v10M7 4.7l9 5',
 shield:'M12 2l8 3v7q0 6-8 10-8-4-8-10V5zM8 12l3 3 5-6',
 replay:'M3 10a9 9 0 1 1 2 8m-2-14v6h6M12 7v5l3 2',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
 upload:'M3 14v6h18v-6M12 3v12m-5-7 5-5 5 5',
 review:'M14 14l7 7M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
 branch:'M6 7v10m12-10v3q0 4-5 4h-3q-4 0-4 3M8.5 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M20.5 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M8.5 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0'
 };
 return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="${vector[key]}"/></svg>`
};
const sourceRepo=pagesRepo(pulseSettings.heartRepo);
const validRepository=root=>!!root&&/^https:\/\/github\.com\/[A-Za-z0-9-]+\/[\w.-]+$/i.test(root)&&!/^https:\/\/github\.com\/example\//i.test(root);
const fileLocationNote=root=>validRepository(root)?
 'Open a file on GitHub or copy its location. Line numbers refer to the indexed snapshot.' :
 'GitHub preview · Select a file to see its example link. The repository is not connected yet.';
function githubFile(root,path,line){
 const base=validRepository(root)?root+'/blob/HEAD/':illustrativeRepo+'/blob/main/';
 return base+path.split('/').map(encodeURIComponent).join('/')+(line?'#L'+line:'')
}
function sourceLink(path,line,root=sourceRepo){
 const example=!validRepository(root),where=path+(line?':'+line:'');
 const url=githubFile(root,path,line);
 return `<a class="sourceLink" href="${esc(url)}" data-fullpath="${esc(path)}" data-at="${line||''}" target="_blank" rel="noopener noreferrer" ${example?'data-example aria-expanded="false"':''} title="${example?'Preview GitHub link':'Open on GitHub'}">
 <span class="sourceBadge">${repoMark} ${example?'GitHub preview':'Open on GitHub'}</span>
 <code>${esc(where).replaceAll('/','/<wbr>')}</code></a>`
}
function sourcePanel(t){
 const rows=locationIndex[t.id];
 if(!rows)return '';
 return `<details class="srcPanel" data-loc="${t.id}"><summary>${glyph('code')} Find in source ${icon('down',16)}</summary>
 <div class="srcInfo"><p class="sourceWhere" data-sourcecontext>${fileLocationNote(sourceRepo)}</p>
 ${rows.map(([label,path,num],i)=>`<div class="srcLine"><div><b>${esc(label)}</b><div data-file="${i}">${sourceLink(path,num)}</div></div><button type="button" class="icon" data-pathcopy="${i}" title="Copy location" aria-label="Copy ${esc(label)} location">${icon('copy',17)}</button></div>`).join('')}
 ${rows.length===1?'<p>This entry identifies the definition. No separate executable file is listed.</p>':rows[1][0]==='Input mapping'?'<p>This file checks inputs. Open a linked analysis to find its executor and independent verifier.</p>':''}
 <a class="inline" href="#docs/source">How to open this code</a></div></details>`
}
document.addEventListener('toggle',e=>{
 const panel=e.target;
 if(panel.matches?.('[data-loc]')&&panel.open)mountLocations(panel)
},true);
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-urlcopy]');
 if(btn){copyText(btn.dataset.urlcopy,'Example link copied');return}
 const a=e.target.closest('a[data-example]');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(a.getAttribute('aria-expanded')==='true'){
  a.nextElementSibling?.remove();a.setAttribute('aria-expanded','false');return
 }
 a.setAttribute('aria-expanded','true');
 a.insertAdjacentHTML('afterend',`<div class="urlBox"><b>Example destination</b><code>${esc(a.href)}</code><button type="button" class="inline" data-urlcopy="${esc(a.href)}">${icon('copy',16)} Copy example URL</button></div>`)
});
document.addEventListener('click',async e=>{
 const btn=e.target.closest('[data-pathcopy]');
 if(!btn)return;
 const [,p,n]=locationIndex[btn.closest('[data-loc]').dataset.loc][btn.dataset.pathcopy];
 await copyText(p+(n?':'+n:''),'Location copied');
});

const stages=[
 ['question','Planner','Interpret the question','Use several phrasings of the same question. Confirm the planner asks for clarification when key details are missing.'],
 ['router','Router','Select the analysis','Confirm that equivalent questions select the same permitted analysis.'],
 ['input','ToolFace','Match inputs','Check that sample identifiers, columns and units match the source records.'],
 ['cube','Executor','Run the primitive','Run the method on the cited data in isolation, then through each affected HEART workflow. Record the command, revision and run IDs.'],
 ['shield','Verifier','Check the result','Compare the output with an independent calculation from the original data. Document discrepancies.'],
 ['replay','Recovery','Handle failures','Check that a missing input stops the run or prompts clarification. A retry must preserve the question.'],
 ['lock','Global gate','Decide on release','Record whether the evidence supports release. A code merge alone cannot authorize a scientific answer.']
];
function mapImpact(step){
 const used=profiles(step),count=used.length;
 const tip=step.id===mapDefault?'Sort the sample sheet by treatment. Check that each count stays with the same sample.':sourceNote(step);
 return `<details class="impact"><summary>${glyph('replay',18)} What should I retest? ${icon('down',16)}</summary>
 <p>${esc(tip)}</p><p>Check ${count===1?'the linked analysis':`these ${count} linked analyses`} after changing <strong>${esc(step.title)}</strong>. Confirm which ones use the step for your inputs.</p>
 <div class="impactLinks"><a class="inline" href="${sectionPath(step,'uses')}">Browse ${typeCount(count,'analysis','analyses')}</a></div>
 <button type="button" class="inline" data-copytests="${step.id}">Copy test checklist</button></details>`
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-copytests]');if(!b)return;
 const t=byId(b.dataset.copytests);
 copyText([t.title+' · '+t.id,b.closest('details').querySelector('p').textContent,...profiles(t).map(a=>'[ ] '+a.id+' · '+a.title+' — '+a.example),'Check the input mapping, compare with an independent result and include a failing example.'].join('\n'),'Test checklist copied')
});
function bookHead(title,sub){
 return `<section class="hero interior world"><div class="wrap"><h1>${title}</h1><p>${sub}</p></div></section>`
}

function stageList(){
 return `<dl class="stageList">${stages.map(([g,n,l,help])=>`<dt>${n}</dt><dd>${help}</dd>`).join('')}</dl>`
}
function docs(id){
 const topics=[
 ['library','How do steps, analyses and workflows fit together?',`<p>A primitive does one reusable job. An analysis combines steps to answer one question. A workflow connects analyses to address a broader research goal.</p>
 <div class="docChain">${[['cube','Primitive','Match sample IDs',entryPath(byId(mapDefault))],['input','Analysis','Compare gene expression','#tool/SP064'],['branch','Workflow','From counts to pathways','#workflows/transcriptomics']].map(([g,n,txt,url])=>`<a href="${url}"><span>${glyph(g,24)}</span><strong>${n}</strong>${txt}</a>`).join('')}</div>`],
 ['map','When should I use the reuse map?',`<p>Use the map to plan a change or find a step you can reuse. Choose <strong>View map</strong> beside a step count in a card or popup. Each line connects one step to an analysis that can use it. Some steps are optional. The lines do not show the order of a workflow.</p>
 <div class="entryExamples"><a href="#connections/${mapDefault}?analysis=SP064"><b>I’m changing a step</b><span>Find the six analyses that use sample alignment. Choose “What should I retest?” to copy the list.</span></a>
 <a href="#connections/SP064?primitive=${mapDefault}"><b>I’m building an analysis</b><span>See which steps support differential expression. Pick one to find its code and other uses.</span></a></div>`],
 ['research','How do I use a workflow, and what has PULSE tested?',`<p>In <a class="inline" href="#workflows/airway">Airway RNA-seq</a>, switch between two research questions. The planner identifies the goal and the router selects the matching analysis. Both use the same primitive to match counts with sample IDs.</p>
 <p>Select <strong>Primitive</strong> and choose a column to trace one count. In <strong>Verifier</strong>, try matching by row order. The check blocks the mismatch. Fix it using run IDs to see paired differences or the aligned treatment table. The example uses fixed questions and runs in your browser.</p>
 <p>For your own project, choose one of the five study plans. Inspect the methods, check off your inputs and download the plan to use in your research environment.</p>
 <p><a class="inline" href="#evidence">What PULSE has tested</a> shows the scope and limits of two checks. You can repeat the RNA sample check using public records or inspect the comparison of single-cell output files. Neither check establishes a biological finding.</p>`],
 ['review','How do I contribute and track a primitive?',`<p>Use <a class="inline" href="#contribute">Contribute</a> to link runnable code to an analysis, name the public data you used and give the expected result. You can check the draft before sharing it.</p>
 <div class="docChain">${[['upload','Prepare','Code and public data'],['branch','Share','Issue or pull request'],['shield','Review','Checks and feedback']].map(([g,n,txt])=>`<div><span>${glyph(g,24)}</span><strong>${n}</strong>${txt}</div>`).join('')}</div>
 <p>On GitHub, create the issue or add your draft to a pull request. Keep its link to track feedback. Anyone with access to the repository can read it. A maintainer can request changes, reproduce the result and record which HEART checks passed.</p>
 <div class="caseLinks"><a class="inline" href="#submissions">Track contributions</a><a class="inline" href="${kitURL}" download>Download a working example</a></div>`],
 ['source','Where is the code for a specific entry?',`<p>In the <a class="inline" href="#connections">reuse map</a>, select a connection. Under <b>Find in source</b>, select a file to preview its GitHub address or copy its location for your editor. Expand the files to locate the analysis and its verifier. The same links appear under <b>Find in source</b> in each popup. In the full entry, choose <b>Source code</b>. Definitions, input checks and executors have different roles. A definition alone does not establish that a primitive runs independently.</p>
 <div class="sourcePair">${[mapDefault,'SP064'].map(k=>`<article><h3>${miniLink(k)}</h3>${sourcePanel(byId(k))}</article>`).join('')}</div><div id="repoGuide"></div>`],
 ['heart','How does HEART check an analysis?',`<p>Select a stage to see what maintainers test. Maintainers should run the full sequence in HEART and record the evidence in the pull request before integration.</p>
 <div class="rail" role="group" aria-label="HEART stages">${stages.map(([g,n],i)=>`<button type="button" aria-controls="explainStep" aria-pressed="${i===0}" data-stage="${i}"><span>${glyph(g,23)}</span>${n}</button>`).join('')}</div><div id="explainStep" aria-live="polite"></div>`]
 ];
 const selected=topics.some(row=>row[0]===id)?id:'';
 main.innerHTML=bookHead('How to use PULSE','Find a reusable step, follow an analysis or share a method with the research community.')+`<div class="wrap guideBook shortGuide">
 <div class="qaList">${topics.map(([key,label,body])=>`<details class="faq fold" data-doc="${key}" ${selected===key?'open':''}><summary>${label} ${icon('down',20)}</summary><div>${body}</div></details>`).join('')}</div>
 <div class="underGuide"><span>Have a working method to share?</span><a class="btn primary" href="#contribute">${icon('plus',17)} Contribute a primitive</a></div>
 </div>`;
 const show=i=>{
  const [g,n,label,help]=stages[i];
  all('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.stage===i)));
  $('#explainStep').innerHTML=`<strong>${label}</strong><p>${help}</p>`
 };
 all('[data-stage]').forEach(b=>b.onclick=()=>show(+b.dataset.stage));show(0);
 all('[data-doc]').forEach(d=>d.ontoggle=()=>{
  if(!d.open){if(!$('.qaList details[open]'))history.replaceState(null,'','#docs');return}
  all('[data-doc]').forEach(t=>{if(t!==d)t.open=false});
  history.replaceState(null,'','#docs/'+d.dataset.doc);
 });
 if(selected)requestAnimationFrame(()=>$('.qaList details[open]')?.scrollIntoView({block:'start'}));
 $('#repoGuide').innerHTML=sourceRepo?`<a class="inline" href="${esc(sourceRepo)}" target="_blank" rel="noopener noreferrer">HEART repository</a>`:'<p>File links are examples until the maintainer connects the HEART source repository. You can still copy each indexed path.</p>';
}
