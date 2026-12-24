const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const dlgEvents={};const modalObj={dataset:{},addEventListener(name,cb){dlgEvents[name]=cb},open:true,querySelector(){return {focus(){}}}};
const docActions=[];
const mainMock={dataset:{}},doc={querySelector(q){return q==="#main"?mainMock:modalObj},querySelectorAll(){return []},addEventListener(k,f){if(k==='click')docActions.push(f)},body:{classList:{add(){}}}};
const ctx={dlgEvents,history:{state:null},document:doc,window:{addEventListener(){}},console,assert,TextEncoder,Blob,URLSearchParams,URL};
// Exercise placeholder links independently of any public URLs configured by maintainers.
const code=['catalog','primitives','illustrations','evidence','atlas','suggest','airway','locations','guidebook','branches','fieldwork','library-view','studies','airway-run/compute','airway-run/view','study-plans','app'].map(file=>fs.readFileSync('docs/'+file+'.js','utf8').replace("counts();render();window.addEventListener('hashchange',render)",'')).join(';\n');
const tests=`
const items=[...primitives,...catalog];
assert.equal(catalog.filter(t=>isArea(t,'singlecell')).length,27);
assert.equal(primitives.filter(t=>isArea(t,'singlecell')).length,14);
assert.equal(primitives.length,213);assert.equal(catalog.length,86)
assert.equal(primitives.filter(t=>linkCount(t)).length,165)
assert.equal(catalog.filter(t=>linkCount(t)).length,60)
assert.equal(primitives.filter(t=>linkCount(t)>1).length,27)
assert.equal(useLabel(byId(mapDefault)),'Used across 6 analyses')
for(const t of items){
 assert.equal(t,byId(t.id));
 assert.equal(t.links?profiles(t).length:partners(t).length,linkCount(t))
 let c=card(t);assert(c.includes(useLabel(t)))
 renderRecord(t);
 let dialog=main.innerHTML;
 assert(dialog.includes('Technical details'));assert(dialog.includes('Source code'));assert(dialog.includes('Overview'));
 assert(dialog.includes('data-record-tab="uses"'));
 assert(!dialog.includes('undefined'),t.id);
 renderRecord(t,new URLSearchParams('tab=source'));
 const source=main.innerHTML;
 assert(source.includes('Find in source'));assert(source.includes(locationIndex[t.id][0][1]));
 assert(source.includes('data-loc="'+t.id+'"'));
 assert(!source.includes('undefined'));
 renderRecord(t,new URLSearchParams('tab=technical'));
 assert(main.innerHTML.includes('Technical details'));
 assert(!main.innerHTML.includes('undefined'),t.id);
 const list=listUses(t,t.links?profiles(t):partners(t));
 assert(list.includes(linkCount(t)?'relFind':'No connections'));
 const peek=previewMarkup(t);
 assert(peek.includes('id="toolTitle"')&&peek.includes('aria-label="Close details"'));
 assert(peek.includes('Find in source')&&peek.includes(locationIndex[t.id][0][1]));
 assert(peek.includes('Technical details')&&peek.includes('#contribute/'+t.id));
 assert(!peek.includes('class="relation"')&&!peek.includes('undefined'),t.id);
 if(linkCount(t)){
   for(const html of [peek,c])assert(html.includes('View map')&&html.includes('#connections/'+t.id)&&html.includes(useLabel(t)));
   assert(peek.includes(sectionPath(t,'uses')));
   assert(peek.indexOf('View map')<peek.indexOf('Find in source'));
 }else assert(!peek.includes('View map'));
 const visible=dialog;
 assert(!(/registry|worker code|found in code|source traced|no recorded link|planner evidence/i).test((visible+c).replace(/<[^>]*>/g," ")),t.id);
 if(t.links) {
  assert(dialog.includes('#contribute/'+t.id))
  for(const a of profiles(t))assert(partners(a).includes(t))
 }
}
assert(previewMarkup(byId('SP064')).includes('11 reusable steps'));
assert.equal(studyGuides.length,5);
for(const g of studyGuides) {
  workflows(g.area);
  assert.equal((main.innerHTML.match(/data-plan-step=/g)||[]).length,3);
  assert(!main.innerHTML.includes('undefined'));
  assert(main.innerHTML.includes('#evidence')&&main.innerHTML.includes('Download plan'));
  assert(planText(g).includes('PULSE workflow template'));
  assert(!/doi.org|published finding|original study|cite this study|et al[.]/i.test(main.innerHTML+planText(g)));
  const plan=planText(g);
  for(const [i,[op,verb,method,out,check]] of g.steps.entries()){
    workflows(g.area,new URLSearchParams('step='+(i+1)));
    assert(main.innerHTML.includes('data-panel="'+i+'"'));
    assert(main.innerHTML.includes('data-loc="'+op+'"'));
    assert(plan.includes(op));assert(plan.includes(locationIndex[op][3][1]),op);
    for(const txt of [method,out,check,planContext[g.area].inputs[i]]){assert(main.innerHTML.includes(esc(txt)),txt);assert(plan.includes(txt))}
    if(linkCount(byId(op)))assert(main.innerHTML.includes('#connections/'+op));
    const addr='#workflows/'+g.area+'?step='+(i+1);
    assert(previewMarkup(byId(op)).includes(addr));
    assert(entryOverview(byId(op),partners(byId(op))).includes(addr));
  }
}
let links=0;
for(const t of primitives)for(const op of profiles(t)){
  const html=branchWhere(t,op);
  for(const [,path,num] of [...locationIndex[t.id],...locationIndex[op.id]]) {
    assert(html.includes('data-copywhere="'+path+(num?':'+num:'')+'"'));
  }
  assert(!html.includes('undefined'));
  assert.equal(branchIndex[t.id][op.id][2],codeLink(t,op));
  links++;
}
assert.equal(links,225);
assert(planText(studyGuides[0]).includes('first_five_base.R#L546'));
research();
assert(main.innerHTML.includes('28 of 28 tables matched'));
assert(main.innerHTML.includes('single-cell-comparison.csv'));
assert(!main.innerHTML.includes('undefined'));
assert(!main.innerHTML.includes('SRR1039508'));
research(new URLSearchParams('view=example'));
assert(main.innerHTML.includes('1047'));
assert(main.innerHTML.includes(airwayStudy.doi));
assert(main.innerHTML.includes('Data source'));
assert(!main.innerHTML.includes('undefined'));
const idResult=compareAssignments('id'),rowResult=compareAssignments('row');
assert.equal(idResult.correct,8);
assert.equal(idResult.changed,0);
assert.equal(rowResult.correct,0);
assert.equal(rowResult.changed,4);
for(const e of idResult.edges)assert.equal(e.target.run,e.source.run);
for(const e of rowResult.edges)assert.equal(e.i,e.j);
console.log('Checked 299 records, 225 connections, five workflow plans and both sample matching methods.')
`;
vm.runInNewContext(code+'\n'+tests,ctx)

const ledger=fs.readFileSync('docs/single-cell-comparison.csv','utf8').trim().split(String.fromCharCode(10)).slice(1);
assert.equal(ledger.length,28);
const ids=new Set();
for(const line of ledger){
 const [id,name,a,b]=line.split(',');
 assert.equal(a,b);assert.match(a,/^[a-f0-9]{64}$/);
 assert(!ids.has(id+name));ids.add(id+name)
}
for(const [id,n] of vm.runInNewContext("comparisonGroups.flatMap(s=>s.rows)",ctx))assert.equal(ledger.filter(row=>row.startsWith(id+',')).length,n);
console.log('Verified all 28 paired table checksums against the chart.');
const els=new Map();
doc.querySelector=q=>{
 if(q==='#main')return mainMock;
 if(!els.has(q))els.set(q,{dataset:{},hidden:true,scrollLeft:0,style:{},addEventListener(){},setAttribute(){},classList:{add(){},toggle(){},remove(){}}});
 return els.get(q);
};
ctx.window.matchMedia=()=>({matches:false});
ctx.matchMedia=ctx.window.matchMedia;
vm.runInNewContext(`
page='primitives';filter='singlecell';explore();
assert(main.innerHTML.includes('id="catalogInfo"'));
assert($('#areaInfo').innerHTML.includes('View all 27 Single-cell analyses'));
explainCatalog();assert.equal($('#catalogInfo').hidden,false);
explainCatalog();assert.equal($('#catalogInfo').hidden,true);
page='tools';explore();
assert($('#areaInfo').innerHTML.includes('View all 14 Single-cell primitives'));
console.log('Checked both Single-cell library counts and inline help.');
let tested=0;
const focusButton={focus:()=>{tested++}};
const url='https://example.test/#tools?modality=singlecell';
globalThis.location={href:url,hash:'#tools?modality=singlecell'};
history.pushState=(state,_,h)=>{history.state=state;location.hash=h;location.href='https://example.test/'+h};
history.back=()=>{location.href=url;location.hash='#tools?modality=singlecell';history.state=null;render()};
modal.open=false;
modal.close=()=>{modal.open=false};
modal.showModal=()=>{modal.open=true};
document.body.classList.remove=()=>{};
for(const t of items){
 previewEntry(t,{isConnected:true,focus:focusButton.focus});
 assert(modal.open);
 assert(location.hash===entryPath(t));
 returnToPage();
 assert(!modal.open&&location.href===url);
}
assert.equal(tested,299);
const originCard={isConnected:true,focus(){}};
previewEntry(byId('SP064'),originCard);
dlgEvents.cancel({preventDefault(){}});
assert(!modal.open && location.href===url);
const realRender=render;
let pageSwitch=0;
render=()=>{pageSwitch++};
history.replaceState=(state,_,h)=>{history.state=state;location.hash=h;location.href='https://example.test/'+h};
for(const [path,wide] of [['#connections/SP064',false],['#tool/SP064?tab=uses',true]]){
 previewEntry(byId('SP064'),originCard);
 const a={hash:path,href:'https://example.test/'+path,hasAttribute:()=>wide};
 dlgEvents.click({preventDefault(){},target:{closest:key=>key==='a'?a:null}});
 assert(!modal.open && location.hash===path);
 location.href=url;location.hash='#tools?modality=singlecell';
}
assert.equal(pageSwitch,2);
render=realRender;
console.log('Checked preview open, close and focus restoration for all 299 entries.');
`,ctx);

// Match source pointers, regardless of whether a remote is configured.
vm.runInNewContext(`
let locations=0, linePositions=0;
const artwork=new Set(),fileNames=new Set();
for (const t of items) {
 const popup=previewMarkup(t);
 const list=locationIndex[t.id];
 assert.equal((popup.match(/class="sourceLink"/g)||[]).length,list.length);
 assert(popup.includes('GitHub preview'));
 for(const [,path,line] of list){
  const url='https://github.com/example/PULSE/blob/main/'+path+(line?'#L'+line:'');
  assert(popup.includes('href="'+url+'"'),t.id+' '+url);
  const root='https://github.com/lab/project';
  const html=sourceLink(path,line,root);
  assert(html.includes(root+'/blob/HEAD/'+path+(line?'#L'+line:'')));
  assert(!html.includes('data-example'));
  assert(!html.includes('undefined'));
  locations++;if(line)linePositions++;
  fileNames.add(path)
 }
 const motif=motifName(t,area(t));
 assert(littleMotifs[motif]);artwork.add(motif);
 assert(art(t).includes('data-motif="'+motif+'"'));
 assert(!art(t).includes('undefined'));
}
assert.equal(locations,843);assert.equal(linePositions,733);
assert(!validRepository('https://github.com/example/PULSE'));
assert(!validRepository('https://github.com/lab/x?redirect'));
assert(!validRepository('https://github.com.evil/lab/test'));
console.log('Verified '+locations+' example and live GitHub destinations ('+fileNames.size+' different files), '+linePositions+' line anchors and '+artwork.size+' art motifs.');
for(const g of studyGuides){
 const spec=workshopSpecs[g.area];
 assert.equal(spec.files.length,5);
 for(let mask=0;mask<32;mask++){
  const missing=new Set(spec.files.map((_,i)=>i).filter(i=>mask&(1<<i)));
  const report=workshopStatus(g,missing);
  const plan=planText(g,missing);
  assert(!plan.includes('undefined'));
  const exported=studyExport(g,missing);
  assert.equal(exported.type,'text/markdown;charset=utf-8');
  assert.equal(exported.size,new TextEncoder().encode(plan).length);
  const checklist=planChecklist(g,missing);
  assert(!checklist.includes('undefined'));
  assert.equal((checklist.match(/ checked/g)||[]).length,spec.files.length-missing.size);
  assert(checklist.includes(esc(checkProgress(g,missing))));
  for(let i=0;i<spec.files.length;i++){
   assert(plan.includes('- ['+(missing.has(i)?' ':'x')+'] '+spec.files[i]));
  }
  for(let i=0;i<3;i++){
   const mustStop=[...missing].some(j=>spec.first[j]<=i);
   assert.equal(report[i].ready,!mustStop);
  }
 }
 for(const [i,choice] of guideChoices[g.area].entries()){
  for(const v of [0,1]){
   const html=stageMarkup(g,i,v);
   assert(!html.includes('undefined'));
   assert(html.includes('data-compare="'+v+'" aria-pressed="true"'));
   assert(html.includes(esc(choice.options[v])));
   if(choice.why)assert(html.includes(esc(choice.why[v])));
   assert(html.includes('data-tool="'+g.steps[i][0]+'"'));
   assert(html.includes(i===2?'data-ready':'data-move="'+(i+1)+'"'));
  }
  assert.notEqual(observation(g,i,0),observation(g,i,1));
 }
}
console.log('Verified 15 step links, 30 interactive choices and exports for 160 checklist combinations.');
assert.equal(airPairs().length,4);
assert.equal(airPairs()[0].values.map(x=>x.reads).join(','),'679,448');
assert.equal(airPairs(true)[0].values.map(x=>x.reads).join(','),'1138,679');
for(const pair of airPairs()){
 const d=readingDifference(pair,0).delta;
 assert.equal(d,pair.values[1].reads-pair.values[0].reads);
 assert.equal(d,-readingDifference(pair,1).delta);
}
assert(exampleReadout(0,0).includes('8 of 8 sample IDs match'));
assert(exampleReadout(0,1).includes('4 treatment labels change'));
assert(exampleReadout(1,1).includes('+231'));
assert(exampleReadout(1,0).includes('−231'));
research(new URLSearchParams('view=singlecell'));
assert(main.innerHTML.indexOf('28 of 28')<main.innerHTML.indexOf('8 of 8'));
research(new URLSearchParams('view=example&match=row'));
assert(main.innerHTML.includes('data-method="row" aria-pressed="true"'));
console.log('Verified 4 count pairs in both directions, evidence ordering and the sorting example.');
`,ctx);
const resources=fs.readFileSync('docs/scenes.css','utf8').match(/art\/scenes\/[\w-]+\.webp/g);
assert.equal(new Set(resources).size,13);
for(const file of resources)assert(fs.statSync('docs/'+file).size>1000);
const demoHandler=docActions.find(fn=>fn.toString().includes('data-example'));
let prevented=false,expanded=false,panel=null;
const previewLink={
 href:'https://github.com/example/PULSE/blob/main/domains/transcriptomics/primitives/first_five_base.R#L546',
 closest(k){return k==='a[data-example]'?this:null},
 getAttribute(){return String(expanded)},setAttribute(k,v){expanded=v==='true'},
 insertAdjacentHTML(k,h){panel=h},
 nextElementSibling:{remove(){panel=null}}
};
const demoClick={target:previewLink,preventDefault(){prevented=true}};
demoHandler(demoClick);assert(prevented&&expanded&&panel.includes(previewLink.href));
assert(panel.includes('Copy example URL'));
demoHandler(demoClick);assert(!expanded&&panel===null);
console.log('Checked inline example link opening and closing, including the model file at line 546.');
// Exercise the canvas renderers against the Canvas 2D drawing API.
const brush={createLinearGradient:()=>({addColorStop(){}})};
for(const k of ['lineTo','moveTo','beginPath','stroke','arc','fill','save','restore','ellipse','translate','rotate','setLineDash','fillRect','strokeRect','setTransform','bezierCurveTo']){
 brush[k]=(...args)=>{for(const v of args)if(typeof v==='number'&&!Number.isFinite(v))throw Error('Nonfinite point in '+k)};
}
ctx.testCanvas={width:880,height:264,getContext:()=>brush};
vm.runInNewContext('for(const t of items)drawMotif(testCanvas,t,area(t))',ctx);
console.log('Exercised the drawings for all 299 catalog entries.');
// The browser example must contain exactly the published data shipped with check.py.
const readRows=(name)=>fs.readFileSync('qa/airway/'+name,'utf8').trim().split('\n').map(t=>t.split('\t'));
const [keys,...sheet]=readRows('samples.tsv');
const [[, ...runs],[gene, ...counts]]=readRows('counts.tsv');
const records=vm.runInNewContext('airwayRecords',ctx);
assert.equal(records.length,8);
assert.equal(records.length,runs.length);
for(const [i,r] of records.entries()){
 assert.equal(r.gene,gene);
 assert.equal(r.run,runs[i]);
 assert.equal(r.reads,Number(counts[i]));
 const row=sheet.find(s=>s[0]===r.run);
 keys.forEach((k,j)=>assert.equal(r[k],row[j]));
}
console.log('Matched the eight browser records to the count matrix and sample sheet.');

(async()=>{
 for(const guide of vm.runInNewContext('studyGuides',ctx)){
  ctx.currentArea=guide;
  for(let i=0;i<32;i++){
   ctx.exportMask=i;
   const [blob,summary]=vm.runInNewContext('(()=>{const flags=new Set([0,1,2,3,4].filter(i=>exportMask&(1<<i)));return [studyExport(currentArea,flags),planText(currentArea,flags)]})()',ctx);
   assert.equal(await blob.text(),summary)
  }
 }
 console.log('Decoded all 160 Markdown files and checked the full text.')
})().catch(e=>{console.error(e);process.exitCode=1});

(async()=>{
  ctx.crypto=globalThis.crypto;
  const view=vm.runInNewContext('airwayView',ctx);
  const engine=vm.runInNewContext('AirwayRun',ctx);
  const dataset=await engine.load(name=>fs.readFileSync('docs/airway-run/'+name,'utf8'));
  for(const [i,goal] of view.goals.entries()){
    const {op,pr}=view.route(goal);
    assert.equal(op.id,['SP064','SP068'][i]);
    assert.equal(op.route,['rna_bulk_counts_de','rna_coexpression_wgcna'][i]);
    assert.equal(pr.id,'transcriptomics.sample_feature_alignment_v1');
    assert.equal(pr.links[op.id][0],'required');
    for(const feature of dataset.data.matrix){
      const attempt=view.calculate(dataset,goal,feature.gene,true);
      assert(attempt.blocked);
      assert.equal(attempt.wrong.length,8);
      assert.equal(attempt.flipped.length,4);
      assert.equal(attempt.result,null);
      assert.throws(()=>view.exportRun(attempt,dataset.ref),/Fix sample assignments/);
      const valid=view.calculate(dataset,goal,feature.gene);
      assert.equal(valid.result.stage,i===0?3:1);
      assert.equal(valid.join.filter(r=>r.correct).length,8);
      const csv=view.exportRun(valid,dataset.ref);
      if(!i)assert.equal(csv,engine.csv(engine.run(dataset,feature.gene),dataset.ref));
      else{
        assert.equal(csv.trim().split('\n').length,9);
        assert(csv.includes('1,SRR1039508,GSM1275862,N61311,Untreated'));
        assert(!csv.includes('cpm'));
      }
    }
  }
  assert.throws(()=>view.route({...view.goals[0],id:'SP068'}),/No unique/);
  vm.runInNewContext(`for(const g of studyGuides)for(const [i,[id]] of g.steps.entries()){
    const op=byId(id),html=stageMarkup(g,i);
    for(const role of ['Planner','Router','Verifier','Expected output'])assert(html.includes(role));
    for(const pr of partners(op)){
      const card=guidePrimitive(op,pr);
      assert(card.includes('data-tool="'+pr.id+'"'));
      assert(card.includes('#connections/'+op.id+'?primitive='+pr.id));
    }
    if(!partners(op).length)assert(html.includes('own executor'));
  }`,ctx);
  console.log('Verified both routes, 12 valid runs and exports, 12 blocked joins, and the primitive links on all 15 plan steps.');
})().catch(error=>{console.error(error);process.exitCode=1});

// Verify URL selection and draft generation without making a GitHub request.
{
  const settings={window:{}};
  vm.runInNewContext(fs.readFileSync('docs/config.js','utf8'),settings);
  const opts=settings.window.PULSE_SETTINGS;
  const {pagesRepo,pagesProject,githubDraft}=vm.runInNewContext('({pagesRepo,pagesProject,githubDraft})',ctx);
  for(const k of ['siteRepo','heartRepo'])if(opts[k])assert(pagesRepo(opts[k]),'Invalid '+k);
  if(opts.discordInvite)assert(/^https:\/\/(?:discord\.gg\/|discord\.com\/invite\/)[A-Za-z0-9_-]+$/.test(opts.discordInvite));
  const repo='https://github.com/lab/PULSE';
  assert.equal(pagesProject('lab.github.io','/PULSE/'),repo);
  assert.equal(pagesProject('lab.github.io','/PULSE/index.html'),repo);
  assert.equal(pagesProject('lab.github.io','/'),'https://github.com/lab/lab.github.io');
  assert.equal(pagesProject('localhost','/PULSE/'),'');
  assert.equal(pagesProject('lab.github.io.other','/PULSE/'),'');
  for(const bad of [repo+'/..',repo+'?foo','https://github.com.evil/lab/test','https://github.com/lab/..'])assert.equal(pagesRepo(bad),'');
  const data={name:'Match samples & counts',analysis:'SP064',link:repo+'/tree/main/qa/airway',dataset:'10.18129/B9.bioc.airway',description:'Run python3 check.py and expect 8/8 matches.'};
  const draft=githubDraft(data,repo);
  assert(draft.prefilled);
  const u=new URL(draft.href);
  assert.equal(u.origin+u.pathname,repo+'/issues/new');
  assert.equal(u.searchParams.get('title'),draft.title);
  assert.equal(u.searchParams.get('body'),draft.body);
  assert.equal(draft.body.split('- [ ] ').length,8);
  assert(draft.body.includes('Differential expression (SP064)'));
  assert.equal(githubDraft(data,'').href,'');
  assert.equal(githubDraft({...data,description:'A'.repeat(2100)},repo).href,repo+'/issues/new');
  assert.throws(()=>githubDraft({...data,link:'https://github.com.evil/lab/test'},repo));
  assert.throws(()=>githubDraft({...data,link:repo+'?token=foo'},repo));
  assert.throws(()=>githubDraft({...data,analysis:'unlisted'},repo));
  console.log('Verified Pages paths, settings, issue title, seven reviewer checks and Markdown fallback.');
}
