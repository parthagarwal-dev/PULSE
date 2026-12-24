// Inputs and decision examples for the five study plans. Only the RNA example uses measured counts.
const workshopSpecs={
 transcriptomics:{
  files:['Raw gene counts','Run IDs','Cell line & treatment','Eligible gene set','Pathway collection'],
  first:[0,0,0,2,2],
  why:['The count matrix supplies the original observations.','Run IDs link count columns to the sample sheet.','Without treatment and cell line labels there is no paired comparison.','The background defines which genes could have been selected.','A pathway collection supplies the gene sets to compare.']
 },
 epigenomics:{
  files:['Peak counts','Donors & cell types','Coordinates & genome build','Gene annotations','Link evidence'],
  first:[0,0,0,1,2],
  why:['The comparison needs counts for each region.','Donor and cell type labels define the comparison.','Shared intervals identify the same regions in every sample.','Without the matching annotation release, the intervals lack gene context.','A proposed link needs a reason, such as distance or independent contact evidence.']
 },
 genomics:{
  files:['Variant record','Reference genome','Transcript annotations','Tissue context','Regulatory evidence'],
  first:[0,0,1,2,2],
  why:['A variant record supplies the position and alleles.','The genome assembly is needed to verify the reference allele.','Without transcript annotations the variant cannot be placed in transcript context.','The evidence must apply to the tissue being studied.','The proposed gene links need supporting records.']
 },
 singlecell:{
  files:['Cell expression matrix','Donor IDs','Labeled atlas','Study groups','Population definition'],
  first:[0,0,1,2,2],
  why:['The quality review needs counts for each cell.','Each cell must stay linked to its donor throughout filtering.','Without the atlas this workflow cannot assign reference labels to the cells.','The group comparison needs a study group for each donor.','A proportion needs a denominator defined consistently for all donors.']
 },
 multiomics:{
  files:['RNA effects','Protein effects','Gene–protein map','Support criteria','Source records'],
  first:[0,0,0,1,2],
  why:['RNA estimates supply one side of the comparison.','Protein estimates supply the other side of the comparison.','Without a mapping, the two assays cannot be aligned by feature.','The comparison needs a rule for deciding which effects have statistical support.','Original records are needed to trace each finding back to both assays.']
 }
};
function workshopStatus(g,missing){
 const spec=workshopSpecs[g.area];
 return g.steps.map((step,i)=>{
  const needed=spec.first.flatMap((first,j)=>first===i&&missing.has(j)?[j]:[]);
  const upstream=spec.first.some((first,j)=>first<i&&missing.has(j));
  return {needed,upstream,ready:!needed.length&&!upstream}
 })
}
const airPairs=(byRow=false)=>{
 const model=compareAssignments(byRow?'row':'id');
 return [...new Set(airwayRecords.map(x=>x.cell_line))].map(cell=>{
  const pair=model.edges.filter(e=>e.target.cell_line===cell);
  return {cell,values:['untrt','trt'].map(condition=>pair.find(e=>e.target.dex===condition).source)}
 })
};
const guideChoices={
 transcriptomics:[
  {title:'Do the labels still match?',options:['Run ID','Row order']},
  {title:'How does direction change the sign?',options:['Treated − untreated','Untreated − treated']},
  {title:'Which genes belong in the background?',options:['Eligible genes','All known genes'],
   output:['A comparison with eligible genes','An uneven comparison'],
   why:['Use the genes that could enter the selected list and can be matched to this collection. Record the filtering rules.','Genes the assay could never select can distort enrichment. Rebuild the background from the eligible genes.']}
 ],
 epigenomics:[
  {title:'Are we measuring the same regions?',
   intro:'Each peak marks a stretch of DNA. Compare how two cell types line up when you change the regions used for counting.',
   options:['Shared intervals','Separate intervals'],
   output:['Comparable counts for each region','Regions do not line up'],
   why:['Both cell types cover the same stretches of DNA. We can compare their read counts while accounting for donors.','An apparent change could come from moving a boundary. Recount both groups over the same regions first.']},
  {title:'Where do the changed peaks fall?',
   intro:'To find nearby genes, place the peak coordinates on the genome map used for gene annotations. Try switching maps.',
   options:['Same genome build','Different builds'],
   output:['Peaks with gene context','Locations are unreliable'],
   why:['The coordinates share a reference, so we can look for overlaps and keep peaks that fall outside genes.','A position can refer to a different DNA region on another build. Reconcile the coordinates before looking for genes.']},
  {title:'Does the nearest gene explain a peak?',
   intro:'A nearby gene is one possible target. Change the evidence available for a proposed link.',
   options:['Distance only','Distance and contact data'],
   output:['A candidate based on proximity','A candidate with contact evidence'],
   why:['Distance suggests a gene to investigate. A peak can also affect a more distant gene.','A relevant contact record can support a physical link. The link still needs separate evidence of regulation.'],both:true}
 ],
 genomics:[
  {title:'Does the variant match the reference?',
   intro:'A variant names a position and the DNA letter expected there. Change whether that letter matches the reference genome.',
   options:['Letters match','Letters differ'],
   output:['A location we can annotate','The location needs review'],
   why:['Now we can ask which gene transcripts overlap this position on the same genome build.','The record may use a different genome build or strand. Check the source before predicting a consequence.']},
  {title:'Can one variant have several effects?',
   intro:'A gene can have several transcript versions. The same DNA position may play a different role in each one.',
   options:['All relevant transcripts','One transcript only'],
   output:['Predictions for each transcript','A transcript-specific prediction'],
   why:['Keeping each predicted consequence separate makes differences between transcripts visible.','This can answer a question about a particular transcript. Other transcripts may have different consequences.'],both:true},
  {title:'Which gene links are worth following?',
   intro:'An annotated variant may influence a gene elsewhere. Change what counts as support for a potential target.',
   options:['Nearby genes','Tissue-specific evidence'],
   output:['Nearby candidates','Candidate links with evidence'],
   why:['A short distance suggests a candidate. It cannot establish which gene the variant affects.','Independent measurements from the tissue of interest can narrow the list. A supported association still leaves the mechanism open.'],both:true}
 ],
 singlecell:[
  {title:'What happens if we pool all the cells?',
   intro:'People contribute different numbers of cells. Change what happens to donor labels when low-quality cells are removed.',
   options:['Keep donor IDs','Pool without IDs'],
   output:['Reviewed cells by donor','Individual donors are lost'],
   why:['Each remaining cell still belongs to a person. We can now label the cells and calculate a fraction for each donor.','A person with more captured cells can dominate the pool. Without IDs, we cannot recover a fraction for each person.']},
  {title:'What if a cell has no clear match?',
   intro:'A reference atlas helps identify cell types. Explore how ambiguous labels affect the population counts.',
   options:['Flag uncertain cells','Force a label'],
   output:['Labels with uncertainty flags','Uncertain cells look certain'],
   why:['Keep uncertain cells visible and decide consistently how to count them. This preserves the link to each donor.','Forcing a label can inflate a population that resembles the unknown cells. Flag low-confidence assignments for review.']},
  {title:'Whose proportions are we comparing?',
   intro:'To compare groups of people, calculate the fraction of a chosen cell type using the same population definition for every donor.',
   options:['One fraction per donor','One pooled fraction'],
   output:['Fractions to compare across donors','A fraction for the pooled cells'],
   why:['The comparison can now account for variation between people. A change in proportions does not tell us the absolute number of cells.','Pooling answers a different question. It hides differences between donors and gives more weight to people with more cells.']}
 ],
 multiomics:[
  {title:'Do both comparisons run the same way?',
   intro:'RNA and protein tables can reverse the order of the groups being compared. Try changing the direction of the protein comparison.',
   options:['Same direction','Reversed direction'],
   output:['Comparable effect directions','The signs can be misleading'],
   why:['With the same reference group and matched gene and protein IDs, the signs of the effects can be compared.','Switching the reference flips the sign. Align the group order before interpreting disagreement between assays.']},
  {title:'Is a shared direction enough?',
   intro:'Two estimates can point the same way even if one is uncertain. Change how much evidence you require.',
   options:['Support in both assays','Direction alone'],
   output:['Supported and inconclusive pairs','A descriptive direction match'],
   why:['Use the criteria defined for each assay. Keep inconclusive estimates separate from supported matches and disagreements.','Matching signs describe a pattern. They do not establish that both measurements support a change. Require support in each assay to make that claim.']},
  {title:'How do we handle a missing measurement?',
   intro:'Some genes have an RNA result and no matching protein record. Choose how to report those gaps.',
   options:['Report missing separately','Count as disagreement'],
   output:['Matches, differences and gaps','Disagreement is overstated'],
   why:['Each comparison can be traced to its source. A missing partner leaves the direction of change unknown.','A missing protein has no measured direction. Keep those records separate from pairs with opposing effects.']}
 ]
};
function readingDifference(pair,reverse){
 const [a,b]=[pair.values[1-reverse].reads,pair.values[reverse].reads];
 const delta=a-b;
 return {delta,calculation:a+' − '+b+' = '+(delta<0?'−':'')+Math.abs(delta)}
}

// Each item follows the same order as studyGuides[area].steps. A handoff can
// require additional data and does not imply automatic execution in HEART.
const planContext={
 transcriptomics:{
  title:'Treatment response',assay:'Bulk RNA-seq',
  aim:'Compare treated and untreated samples from the same cell lines, then look for pathways enriched among the genes that change.',
  inputs:['Raw gene counts and a sample sheet with run IDs, cell lines and treatments.','Original counts, matched sample labels and the treatment comparison.','A selected gene list, eligible background genes and a pathway collection.']},
 epigenomics:{
  title:'Accessible regions',assay:'ATAC-seq',
  aim:'Compare the same DNA regions in two cell types, then use their locations and other evidence to identify candidate genes.',
  inputs:['Read counts for shared genomic intervals, donor IDs and cell types.','Peak coordinates from the comparison and gene annotations on the same genome build.','Annotated peaks and evidence linking regions to genes in the relevant cells.']},
 genomics:{
  title:'Variant effects',assay:'Genomics',
  aim:'Check a variant against the reference genome, identify affected transcripts and assess the evidence for each candidate gene.',
  inputs:['A variant file with positions and alleles, plus the reference genome.','Checked variants and transcript annotations on the same genome build.','Annotated variants and regulatory evidence from a relevant tissue.']},
 singlecell:{
  title:'Cell populations',assay:'Single-cell RNA-seq',
  aim:'Estimate the share of each immune cell type in each donor, then compare donors across study groups.',
  inputs:['A cell-by-gene expression matrix with a donor ID for every cell.','Cells that passed quality checks, their donor IDs and a labeled reference atlas.','Cell labels, donor IDs, group assignments and the population used as the denominator.']},
 multiomics:{
  title:'RNA and protein',assay:'Multiomics',
  aim:'Compare RNA and protein changes for the same groups. Trace apparent agreement or disagreement back to both measurements.',
  inputs:['RNA and protein effect tables, group definitions and a gene-to-protein mapping.','Paired effects for the same contrast and a threshold for each assay.','Classified features, the original assay results and their annotations.']}
};
const unmarked=g=>new Set(workshopSpecs[g.area].files.keys());
function planText(g,missing=unmarked(g)){
 const spec=workshopSpecs[g.area],ctx=planContext[g.area];
 const text=['# '+g.question,'PULSE workflow template · '+ctx.assay,
  ctx.aim,'Unit of analysis — '+g.unit,
  '## Input checklist\n'+spec.files.map((file,i)=>
    '- ['+(missing.has(i)?' ':'x')+'] '+file+' (first used in step '+(spec.first[i]+1)+')').join('\n'),
  ...g.steps.map(([id,title,method,out,check],i)=>{
   const op=byId(id);
   const loc=locationIndex[id].filter(([role])=>['Executor','Verifier','Statistical model'].includes(role));
   return ['## '+(i+1)+'. '+title+' · '+op.title+' ('+id+')',
    'Input — '+ctx.inputs[i],'Method — '+method,'Expected output — '+out,
    '- [ ] '+check,...loc.map(([role,path,n])=>role+' — '+path+(n?'#L'+n:''))].join('\n\n')
  }),
  '## Reporting\n'+g.take,
  '## Record when running the study\n- Dataset accession and version\n- Sample groups and exclusion criteria\n- Software versions and code revision\n- Model, thresholds and reference data\n- Results and independent checks',
  'This is a study plan. Checkmarks reflect the inputs you selected. PULSE has not inspected your files or run the analyses.'];
 return text.join('\n\n')+'\n'
}
function studyExport(g,missing){
 return new Blob([planText(g,missing)],{type:'text/markdown;charset=utf-8'})
}
let currentDownload;
function releasePlan(){
 if(currentDownload)URL.revokeObjectURL(currentDownload);
 currentDownload=null;
}
function updatePlanDownload(g,missing){
 releasePlan();
 currentDownload=URL.createObjectURL(studyExport(g,missing));
 all('[data-plan]').forEach(a=>a.href=currentDownload)
}
function choiceButtons(lesson,value){
 return `<div class="wpSwitch" role="group" aria-label="${esc(lesson.title)}">${lesson.options.map((label,i)=>
 `<button data-compare="${i}" aria-pressed="${i===value}" aria-controls="wpObservation">${esc(label)}</button>`).join('')}</div>`
}
function exampleReadout(at,value){
 if(at===0){
  const m=compareAssignments(value?'row':'id');
  const first=m.edges[0];
  return `<div class="wpMatches ${value?'unsafe':''}">
   <div class="wpTiles" aria-hidden="true">${m.edges.map(e=>`<span class="${e.ok?'kept':'shifted'}">${icon(e.ok?'check':'close',20)}</span>`).join('')}</div>
   <strong>${m.correct} of ${m.edges.length} sample IDs match</strong>
   <p>${value?`Matching by row assigns ${first.source.reads} reads to ${first.target.run} instead of ${first.source.run}. In total, ${m.changed} treatment labels change.`:`All counts keep their original treatment labels. For example, ${first.source.reads} reads stay with ${first.source.run}, an untreated sample.`}</p></div>`
 }
 const pairs=airPairs(),data=pairs.map(pair=>({...pair,...readingDifference(pair,value)}));
 const [x,y]=value?['Untreated','Treated']:['Treated','Untreated'];
 return `<table class="wpPairs" aria-label="Raw read counts for ${esc(airwayRecords[0].gene)}"><thead><tr><th scope="col">Cell line</th><th scope="col">${x}</th><th scope="col">${y}</th><th scope="col"><span class="wpLong">Difference</span><span class="wpShort" aria-label="Difference">Δ</span></th></tr></thead>
 <tbody>${data.map(({cell,values,delta})=>`<tr><th scope="row">${cell}</th><td>${values[1-value].reads}</td><td>${values[value].reads}</td><td><strong>${delta>0?'+':delta<0?'−':''}${Math.abs(delta)}</strong></td></tr>`).join('')}</tbody></table>
 <p>${x} minus ${y.toLowerCase()}. A raw count difference alone cannot establish a treatment effect.</p>`
}
function observation(g,i,value){
 const lesson=guideChoices[g.area][i];
 if(g.area==='transcriptomics'&&i<2)return exampleReadout(i,value);
 const problem=value===1&&!lesson.both;
 return `<div class="wpConsequence ${problem?'unsafe':''}"><strong>${esc(lesson.output[value])}</strong>
 <p>${esc(lesson.why[value])}</p></div>`
}
function decisionFigure(g,i,value){
 const lesson=guideChoices[g.area][i],rna=g.area==='transcriptomics'&&i<2;
 const intro=rna?(i===0?'We sorted the sample sheet by treatment and kept the counts in their original order. Switch methods to see which labels change.':'Compare raw counts for one gene in four paired cell lines. Reverse the order to see what changes.'):lesson.intro;
 return `<aside class="wpExample" aria-label="${rna?'Airway data example':'Study design decision'}">
 <div class="wpKicker">${rna?'Airway dataset · RNA-seq':'Study design'}</div>
 <h3>${esc(lesson.title)}</h3>
 ${intro?`<p>${esc(intro)}</p>`:''}
 ${choiceButtons(lesson,value)}
 <div role="status" aria-atomic="true" id="wpObservation">${observation(g,i,value)}</div>
 ${rna?`<a class="inline wpStudyLink" href="#evidence?view=example${!i&&value?'&match=row':''}">Inspect the data and code</a>`:''}
 </aside>`
}
function guidePrimitive(op,pr){
 if(!pr){
  const file=locationIndex[op.id].find(([role])=>role==='Executor');
  return `<b>Analysis component</b><p>This analysis runs through its own executor. The catalog has no separate primitive link for it.</p>
   ${file?`<code>${esc(file[1])}</code>`:''}`
 }
 return `<div class="wpLinked">${art(pr)}${miniLink(pr.id)}</div>
 <p>${esc(pr.desc)}</p>
 <a class="inline awMap" href="#connections/${op.id}?primitive=${pr.id}">${glyph('router',17)} See where this step is used</a>`
}
function stageMarkup(g,i,v=0){
 const [id,verb,method,output,check]=g.steps[i],op=byId(id);
 const linked=partners(op);
 const row=(key,stage,title,body)=>`<div class="wpRole"><i>${glyph(key,19)}</i><div><span>${stage}</span>
  ${title?`<strong>${title}</strong>`:''}${body}</div></div>`;
 return `<div class="wpStep" data-panel="${i}">
  <div class="wpStepsText">
   ${row('question','Planner',esc(verb),`<p><b>Needs</b> · ${esc(planContext[g.area].inputs[i])}</p>`)}
   ${row('router','Router · Analysis',miniLink(op.id),`<p>${esc(method)}</p>`)}
   ${row('cube',linked.length?'Reusable primitive':'Implementation','',`
    ${linked.length>1?`<label class="wpPick"><span>Explore ${linked.length} linked steps</span>
     <select data-wp-pr aria-label="Choose a primitive for ${esc(op.title)}">${linked.map((pr,k)=>`<option value="${k}">${esc(pr.title)}</option>`).join('')}</select></label>`:''}
    <div data-wp-info aria-live="polite">${guidePrimitive(op,linked[0])}</div>`)}
   ${row('shield','Verifier','',`<p>${esc(check)}</p>`)}
   ${row('input','Expected output','',`<p>${esc(output)}</p>`)}
  </div>
  ${decisionFigure(g,i,v)}
 </div>
 <div class="wpBase">
 <div class="wpLinks"><span>${glyph('branch',18)} Study plan · No analysis run</span></div>
 ${i<2?`<button type="button" class="btn outline" data-move="${i+1}">Next · ${esc(g.steps[i+1][1])}</button>`:'<button type="button" class="btn outline" data-ready>Check my inputs</button>'}
 </div>
 ${sourcePanel(op)}`
}
function checkProgress(g,missing){
 const states=workshopStatus(g,missing),first=states.findIndex(x=>!x.ready);
 if(first===-1)return 'You marked every input as available. Verify the actual files and study design before running the analyses.';
 if(missing.size===workshopSpecs[g.area].files.length)return 'Choose the inputs you have. Download or copy the plan to keep your selections.';
 const next=states[first].needed[0],spec=workshopSpecs[g.area];
 return `Step ${first+1} needs “${spec.files[next]}”. ${spec.why[next]}`
}
function planChecklist(g,missing){
 const spec=workshopSpecs[g.area];
 return `<details class="wpChecklist" id="planChecklist">
 <summary>${glyph('input',21)} Input checklist <span id="checkedInputs">${spec.files.length-missing.size} of ${spec.files.length} selected</span>${icon('down',18)}</summary>
 <div class="wpFields">${spec.files.map((f,i)=>`<label><input type="checkbox" data-file-index="${i}" ${missing.has(i)?'':'checked'}><span>${esc(f)}</span></label>`).join('')}</div>
 <p id="readyNote" role="status">${esc(checkProgress(g,missing))}</p>
 <div class="wpExports"><a class="btn primary" data-plan download="PULSE-${g.area}-plan.md">${icon('download',17)} Download plan</a>
 <button class="inline" id="copyStudy">${icon('copy',16)} Copy plan</button></div></details>`
}
function workflowLink(t){
 const example=t.id===mapDefault||['SP064','SP068'].includes(t.id)?
  `<a class="inline wpJump" href="#workflows/airway?analysis=${t.id==='SP068'?'SP068':'SP064'}&stage=primitive">${glyph('branch',17)} Trace a sample in the RNA-seq example</a>`:'';
 if(t.links)return example;
 return example+studyGuides.flatMap(g=>{
  const index=g.steps.findIndex(([id])=>id===t.id);
  if(index<0)return [];
  return [`<a class="inline wpJump" href="#workflows/${g.area}?step=${index+1}">${glyph('branch',17)} ${esc(planContext[g.area].title)} workflow · Step ${index+1} of 3</a>`]
 }).join('')
}
const selectedPlanInputs=new Map();
function workflows(id,p=new URLSearchParams()){
 const live=!id||id==='airway';
 const g=live?null:(studyGuides.find(x=>x.area===id)||studyGuides[0]);
 const evidenceLink='<a class="wpTestLink" href="#evidence">'+glyph('review',19)+' What has PULSE tested?</a>';
 const rail=`
 <div class="wpRail">
 <div class="wpKicker">Run an example</div>
 <div class="wpQuestions awShortcut"><a href="#workflows/airway" ${live?'aria-current="page"':''}>
  ${icon('transcriptomics',23)}<span><b>Airway RNA-seq</b><small>8 samples · 4 pairs</small></span></a></div>
 <div class="wpKicker">Study plans</div>
 <div class="wpQuestions" role="navigation" aria-label="Study plans">
 ${studyGuides.map(t=>`<a href="#workflows/${t.area}" ${t===g?'aria-current="page"':''}>
  ${icon(t.area,23)}<span><b>${esc(planContext[t.area].title)}</b><small>${esc(planContext[t.area].assay)}</small></span></a>`).join('')}</div>
 ${evidenceLink}</div>`;
 const picker=`<label class="wpSelect"><span class="sr">Choose a workflow</span>${icon(g?.area||'transcriptomics',20)}
 <select id="wpSelect"><option value="airway" ${live?'selected':''}>Run · Airway RNA-seq</option>
 <optgroup label="Study plans">${studyGuides.map(t=>`<option value="${t.area}" ${t===g?'selected':''}>${esc(planContext[t.area].title)} · ${esc(planContext[t.area].assay)}</option>`).join('')}</optgroup></select>${icon('down',18)}</label>`;
 function mount(label,contents){
  main.innerHTML=bookHead('Workflows','See how a question leads to an analysis, which steps it uses and how the results are checked.')+`
  <div class="wrap wpPage${live?' awLive':''}">${live?'':rail}
   <section class="wpMain" aria-label="${esc(label)} workflow">${picker}${contents}
   <div class="wpFooter">${evidenceLink}</div></section>
  </div>`;
  const nav=$('#wpSelect');
  nav.onchange=()=>location.hash='workflows/'+nav.value;
 }
 if(live){
  mount('Airway RNA-seq',airwayView.intro());
  airwayView.start($('#airwayRun'),p);
  return
 }
 const ctx=planContext[g.area];
 if(!selectedPlanInputs.has(g.area))selectedPlanInputs.set(g.area,unmarked(g));
 const missing=selectedPlanInputs.get(g.area);
 let pos=['1','2','3'].includes(p.get('step'))?Number(p.get('step'))-1:0;
 const selected=[0,0,0];
 mount(ctx.title,`
 <div class="wpTitle"><h2>${esc(g.question)}</h2>
 <a class="btn primary" data-plan download="PULSE-${g.area}-plan.md">${icon('download',18)} Download plan</a></div>
 <p class="wpAim">${esc(ctx.aim)}</p>
 <div class="wpBoard" id="stepBoard">
 <div class="wpTabs" role="group" aria-label="Explore each step">${g.steps.map(([op,verb],i)=>`<button type="button" data-plan-step="${i}" aria-controls="studyStage" aria-pressed="${i===pos}"><span>${i+1}</span>${esc(verb)}</button>`).join('')}</div>
 <section id="studyStage" aria-label="${esc(g.steps[pos][1])}">${stageMarkup(g,pos)}</section>
 </div>
 <div class="wpReport"><h3>What to report</h3><p>${esc(g.take)}</p>
 ${g.area==='singlecell'?'<a class="inline" href="#evidence?view=singlecell">See the software check for differential abundance</a>':''}</div>
 ${planChecklist(g,missing)}
 <div class="wpFooter"><p>This guide is a study plan. To run a worked example, try <a class="inline" href="#workflows/airway">Airway RNA-seq</a>.</p></div>`);
 const board=$('#stepBoard');
 if(!board?.isConnected)return;
 updatePlanDownload(g,missing);
 board.onchange=e=>{
  if(!e.target.matches('[data-wp-pr]'))return;
  const op=byId(g.steps[pos][0]);
  board.querySelector('[data-wp-info]').innerHTML=guidePrimitive(op,partners(op)[Number(e.target.value)]);
 };
 board.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.hasAttribute('data-compare')){
   const v=Number(b.dataset.compare);
   selected[pos]=v;
   all('[data-compare]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
   $('#wpObservation').innerHTML=observation(g,pos,v);
   if(pos===0&&$('.wpStudyLink'))$('.wpStudyLink').href='#evidence?view=example'+(v?'&match=row':'');
   return
  }
  if(b.hasAttribute('data-ready')){
   const checklist=$('#planChecklist');
   checklist.open=true;
   checklist.querySelector('summary').focus({preventScroll:true});
   checklist.scrollIntoView({block:'nearest'});return
  }
  const to=b.dataset.planStep??b.dataset.move;
  if(to===undefined)return;
  pos=Number(to);
  const tabs=all('[data-plan-step]');
  tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===pos)));
  const screen=$('#studyStage');
  screen.setAttribute('aria-label',g.steps[pos][1]);screen.innerHTML=stageMarkup(g,pos,selected[pos]);
  history.replaceState(history.state,'','#workflows/'+g.area+'?step='+(pos+1));
  if(b.hasAttribute('data-move')){
   tabs[pos].focus({preventScroll:true});
   if(board.getBoundingClientRect().top<0)board.scrollIntoView({block:'start'})
  }
 };
 $('#planChecklist').onchange=e=>{
  if(!e.target.matches('[data-file-index]'))return;
  const i=Number(e.target.dataset.fileIndex);
  if(e.target.checked)missing.delete(i);else missing.add(i);
  $('#checkedInputs').textContent=(spec.files.length-missing.size)+' of '+spec.files.length+' selected';
  $('#readyNote').textContent=checkProgress(g,missing);
  updatePlanDownload(g,missing);
 };
 $('#copyStudy').onclick=()=>copyText(planText(g,missing),'Study plan copied');
}
