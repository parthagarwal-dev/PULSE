// PULSE reads audited links from the HEART registry and implementation source.
const mapIcon='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M6.5 12h2c4.5 0 1-7 6-7h2M6.5 12h10m-10 0h2c4.5 0 1 7 6 7h2"/><circle cx="4" cy="12" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="19" cy="12" r="2.5"/><circle cx="19" cy="19" r="2.5"/></svg>';
function testNote(t){
 const item=evidence.primitives[t.id];
 if(item.rejected)return `<p class="reject">Rejection case <code>${esc(item.rejected)}</code></p>`;
 if(item.shadow.length)return '<p>Comparison only for '+item.shadow.join(', ')+'.</p>';
 if(!Object.keys(item.checks).length)return '';
 return `<details class="proof"><summary>View input checks ${icon('down',16)}</summary>${Object.entries(item.checks).map(([id,x])=>`<div><b>${id} · ${esc(byId(id).title)}</b><p>Inputs</p><div class="chips">${x.inputs.map(k=>`<code>${esc(k)}</code>`).join('')}</div>${x.evidence.length?`<p>Additional evidence</p><div class="chips">${x.evidence.map(k=>`<code>${esc(k)}</code>`).join('')}</div>`:''}<p>${x.neg} negative controls · Input rules only</p></div>`).join('')}</details>`
}
let mapResize;
const mapDefault='transcriptomics.sample_feature_alignment_v1';
const codeLink=(step,analysis)=>step.links[analysis.id].includes('worker');
const typeCount=(n,s,plural=s+'s')=>n+' '+(n===1?s:plural);
function connections(id,params){
 mapResize?.disconnect();
 const ids=t=>t.links?profiles(t):partners(t);
 const allSteps=primitives.filter(linkCount);
 const allAnalyses=catalog.filter(linkCount);
 const starting=byId(id);
 if(starting&&!linkCount(starting)){
  main.innerHTML=bookHead('Reuse map','Find where a step is used or which steps support an analysis.')+`<section class="wrap recordPage"><h2>${esc(starting.title)}</h2><p>No documented connections for this entry yet.</p><div class="caseLinks">${miniLink(starting.id,'View entry')} <a class="inline" href="#connections">Explore the map</a></div></section>`;
  return
 }
 const reverse=!!starting&&!starting.links;
 const records=reverse?allAnalyses:allSteps;
 const selected=records.includes(starting)?starting:byId(reverse?'SP018':mapDefault);
 const name=reverse?'analysis':'primitive';
 const other=reverse?'primitive':'analysis';
 const views={
  all:[reverse?'All mapped analyses':'All mapped steps',()=>true],
  shared:[reverse?'Multiple steps':'Multiple analyses',t=>linkCount(t)>1],
  single:[reverse?'One step':'One analysis',t=>linkCount(t)===1],
  ...Object.fromEntries(Object.entries(labels).filter(([k])=>k!=='all').map(([k,v])=>[k,[v,x=>isArea(x,k)]]))
 };
 const requested=params.get('view');
 const scope=Object.hasOwn(views,requested)&&views[requested][1](selected)?requested:'all';
 const recordsFor=k=>records.filter(views[k][1]).sort((a,b)=>a.title.localeCompare(b.title));
 const validRecords=recordsFor(scope),targets=ids(selected);
 const via=x=>reverse?codeLink(x,selected):codeLink(selected,x);
 targets.sort((a,b)=>a.title.localeCompare(b.title));
 const numVia=targets.filter(via).length,numReg=targets.length-numVia;
 const active=targets.find(o=>o.id===params.get(other))||targets.find(x=>x.id==='SP064'||x.id===mapDefault)||targets[0];
 const previewSize=6, expandable=targets.length>previewSize;
 let first=Math.floor(targets.indexOf(active)/previewSize)*previewSize;
 const url=(t,target,filter='all')=>{
  const p=new URLSearchParams();
  if(target)p.set(t.links?'analysis':'primitive',target.id);
  if(filter!=='all')p.set('view',filter);
  return '#connections/'+t.id+(p.size?'?'+p:'')
 };
 const counter=useLabel(selected);
 const mode=(rev,txt)=>`<a data-start="${rev?'analysis':'primitive'}" href="${rev===reverse?url(selected,active,scope):url(active,selected)}" ${rev===reverse?'aria-current="true"':''}>${txt}</a>`;
 main.dataset.route=location.hash;
 main.innerHTML=bookHead('Reuse map',reverse?'Building an analysis? Find the steps it can use and see where else they appear.':'Changing a step? Find the analyses that may need another check.')+`
 <section class="wrap atlas" aria-label="Explore connections">
 <div class="pickRow">
 <div class="direction" role="group" aria-label="Start the map from">${mode(false,'By primitive')}${mode(true,'By analysis')}</div>
 <label class="pick mapChoice"><span class="sr">Choose a connected ${name}</span>${mapIcon}<select id="mapPick">
 ${validRecords.map(t=>`<option value="${t.id}" ${t===selected?'selected':''}>${esc(t.title)}${reverse?' · '+t.id:''}</option>`).join('')}</select>${icon('down',18)}</label>
 <label class="pick mapFilter"><span class="sr">Filter available ${reverse?'analyses':'primitives'}</span>${icon('tune',18)}<select id="linkPick">${Object.entries(views).map(([key,[label]])=>{
 const count=recordsFor(key).length;
 return count?`<option value="${key}" ${scope===key?'selected':''}>${label} (${count})</option>`:''
 }).join('')}</select>${icon('down',18)}</label>
 </div>
 <div class="mapReading"><div><strong>${reverse?'Which steps can this analysis use?':'Where is this step used?'}</strong>
 <p>Each line connects a step to an analysis that can use it. Select a connection to find the code and see what to retest.</p></div>
 <a class="inline" data-tool="${selected.id}" href="${sectionPath(selected,'uses')}">${icon('search',17)} Search connections</a></div>
 <div class="mapSplit">
 <section class="network ${targets.length>6?'many':''}" aria-label="Connections for ${esc(selected.title)}">
 <div class="mapLabel">${mapIcon} ${reverse?'Analysis':'Primitive'}<span></span>${counter}</div>
 <div class="wiring">
 <svg class="wires" aria-hidden="true"></svg>
 <article class="origin ${area(selected)}"><div class="plate"><canvas data-illustration="${selected.id}" width="880" height="264" aria-hidden="true"></canvas></div>
 <div class="originText"><div class="category">${icon(area(selected),16)}${labels[area(selected)]}</div>
 <h2>${esc(selected.title)}</h2><p>${esc(selected.desc)}</p>
 <a class="inline" data-tool="${selected.id}" href="${entryPath(selected)}">View ${name}</a></div></article>
 <div class="targets" role="group" aria-label="Select ${reverse?'a primitive':'an analysis'}">${targets.map((x,i)=>`<button ${i<first||i>=first+previewSize?'hidden':''} data-via="plain" data-branch="${x.id}" aria-pressed="${active===x}" aria-controls="mapDetail">${art(x)}<span>${esc(x.title)}<small class="branchInfo">${area(x)===area(selected)?'':labels[area(x)]}</small></span></button>`).join('')}</div></div>
 ${expandable?`<div class="turnPages mapPages"><button type="button" id="mapPrevious">Previous</button><span id="branchRange" aria-live="polite"></span><button type="button" id="mapNext">Next</button></div>`:''}
 <details class="tech mapTech" id="mapTech"><summary>Technical details ${icon('down',17)}</summary>
 <div class="key">${numReg?`<span class="reg">${numReg} direct</span>`:''}${numVia?`<span class="code">${numVia} via parent route</span>`:''}</div>
 <p>A solid line marks a direct reference. A dashed line traces the step through a parent route. Both are source references.</p>
 <div id="sourceReason"></div></details>
 </section>
 <aside class="inspector" id="mapDetail" aria-label="Selected connection" tabindex="-1"></aside></div>
 <div class="sr" role="status" id="mapStatus"></div>
 <div class="mapFoot"><p>The map includes ${allSteps.length} of ${primitives.length} steps and ${allAnalyses.length} of ${catalog.length} analyses with documented links. Some steps are optional. For the order of a study, open <a class="inline" href="#workflows">Workflows</a>.</p><div><a class="inline" href="#primitives">All 213 primitives</a><a class="inline" href="#tools">All 86 analyses</a><a class="inline" href="#docs/source">Find the code</a></div></div></section>`;
 paint($('.origin canvas'));
 const origin=$('.origin'),wires=$('.wires'),buttons=all('[data-branch]');
 function draw(){
  if(!wires.isConnected||!wires.clientWidth)return;
  const box=wires.getBoundingClientRect(),card=origin.getBoundingClientRect();
  const x=card.right-box.left,y=card.top+card.height/2-box.top;
  wires.innerHTML=buttons.filter(b=>!b.hidden).map(b=>{
   const rect=b.getBoundingClientRect(),end=rect.left-box.left,mid=rect.top+rect.height/2-box.top;
   const bend=(end-x)*.55,on=b.getAttribute('aria-pressed')==='true',code=b.dataset.via==='code';
   const color=code?'#08756b':on?'#6246d4':'#9385c9';
   return `<g stroke="${color}" fill="none"><path stroke-width="${on?3:2}" d="M ${x} ${y} C ${x+bend} ${y}, ${end-bend} ${mid}, ${end} ${mid}" ${code?'stroke-dasharray="7 5"':''}/><circle cx="${end-4}" cy="${mid}" r="3.5" fill="${on?color:'white'}" stroke-width="1.7"/></g>`;
  }).join('')+`<circle cx="${x+2}" cy="${y}" r="5" fill="#6049d5" stroke="white" stroke-width="1.5"/>`
 }
 function inspect(x,changed,scroll=true){
  const step=reverse?x:selected,op=reverse?selected:x,check=evidence.primitives[step.id].checks[op.id];
  const originText=via(x)?'Via parent route':'Direct';
  const relation=step.links[op.id];
  const reason=via(x)?'This analysis links to a parent route that names the step. See the route reference under Find in source.':relation.includes('optional')?'The registry lists this step as optional.':relation.some(k=>['required','required_by_routes'].includes(k))?'The registry lists this step as required.':relation.includes('preferred')?'The registry lists this as a preferred step.':'The HEART registry connects this step to the analysis.';
  const box=$('#mapDetail');
  const useCount=linkCount(x);
  const pivotLabel=reverse?typeCount(useCount,'analysis','analyses'):typeCount(useCount,'step');
  $('#sourceReason').innerHTML=`<p><strong>${esc(x.title)} · ${originText}</strong></p><p>${reason}</p>
  <p><code>${esc(step.id)}</code> · <code>${op.id}</code></p>
  ${check?`<p>${check.neg} invalid-input checks are recorded. Scientific performance requires a separate review.</p>`:''}`;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.branch===x.id)));
  const otherTab=$('[data-start="'+other+'"]');
  otherTab.href=url(x,selected);
  const why=step.id===mapDefault?({
   SP064:'Matching IDs keeps each count column with the right sample, even when the sample sheet is sorted by treatment.',
   SP068:'A sample’s expression measurements must stay attached to its traits when estimating associations.',
   SP065:'The validation table needs the same sample labels as the source measurements.',
   SP066:'Matching feature IDs keeps the selected gene list consistent with the enrichment input.',
   SP067:'Consistent feature IDs let multiple resources compare the same gene set.',
   SP059:'Consistent feature IDs connect expression results to the intended pathway records.'
  })[op.id]:'';
  box.innerHTML=`<div class="insTop">${tag(x)}<small>${reverse?'Primitive':'Analysis'}</small></div>
   <button class="inline backBranches" type="button">Back to connections</button><h2>${esc(x.title)}</h2><p>${esc(x.desc)}</p>
   <div class="useReason"><strong>${why?'Why this step matters':'Research question'}</strong><p>${esc(why||op.example)}</p></div>
   <div class="insActions"><a class="btn primary" data-tool="${x.id}" href="${entryPath(x)}">View ${other}</a><a class="inline" href="#contribute/${step.id}?analysis=${op.id}">Contribute</a></div>
   ${step.id===mapDefault&&["SP064","SP068"].includes(op.id)?`<a class="caseJump" href="#workflows/airway?analysis=${op.id}&stage=primitive">${glyph("input",17)} Try this step on eight RNA samples</a>`:""}
   ${branchWhere(step,op)}
   <details class="fold"><summary>Inputs for this analysis ${icon('down',16)}</summary>${analysisInputs(op)}</details>
   ${mapImpact(step)}
   <a class="flowReuse" href="${url(x,selected)}">${mapIcon} See ${pivotLabel} ${reverse?'using this step':'in this analysis'}</a>`;
  mountLocations(box);
  box.querySelector('.backBranches').onclick=()=>{
   buttons.find(b=>b.getAttribute('aria-pressed')==='true')?.focus({preventScroll:true});
   $('.targets').scrollIntoView({block:'start'})
  };
  if(changed){
   history.replaceState(null,'',url(selected,x,scope));main.dataset.route=location.hash;
   $('#mapStatus').textContent=x.title+'. Details updated.';
   if(scroll&&matchMedia('(max-width:1010px)').matches){box.focus({preventScroll:true});box.scrollIntoView({block:'start'})}
  }
  draw()
 }
 buttons.forEach(b=>b.onclick=()=>inspect(byId(b.dataset.branch),true));
 if(expandable){
  const prev=$('#mapPrevious'),next=$('#mapNext');
  const turn=(amount)=>{
   first=Math.max(0,Math.min(first+amount*previewSize,Math.floor((targets.length-1)/previewSize)*previewSize));
   prev.disabled=first===0;next.disabled=first+previewSize>=targets.length;
   $('#branchRange').textContent=`${first+1}–${Math.min(first+previewSize,targets.length)} of ${targets.length}`;
   buttons.forEach((b,i)=>b.hidden=i<first||i>=first+previewSize);
   if(amount){
    inspect(targets[first],true,false);
    buttons[first].focus({preventScroll:true});
    $('.targets').scrollIntoView({block:'nearest'});
   }
  };
  prev.onclick=()=>turn(-1);next.onclick=()=>turn(1);turn(0)
 }
 const tech=$('#mapTech');
 tech.ontoggle=()=>{
  buttons.forEach((button,i)=>{
   const x=targets[i];
   button.dataset.via=tech.open?(via(x)?'code':'direct'):'plain';
   button.querySelector('.branchInfo').innerHTML=tech.open?`<i aria-hidden="true"></i>${via(x)?'Via parent route':'Direct'}`:(area(x)===area(selected)?'':labels[area(x)])
  });draw()
 };
 inspect(active,false);
 if(window.ResizeObserver){
  mapResize=new ResizeObserver(draw);
  for(const el of [$('.wiring'),origin,...buttons])mapResize.observe(el)
 }
 function jump(next,filter,focus){
  history.pushState(null,'',url(next,null,filter));
  connections(next.id,new URLSearchParams({view:filter}));
  $(focus).focus({preventScroll:true});
  $('#mapStatus').textContent=next.title+' selected. '+typeCount(linkCount(next),other,reverse?'primitives':'analyses')+'.';
 }
 $('#mapPick').onchange=e=>jump(byId(e.target.value),scope,'#mapPick');
 $('#linkPick').onchange=e=>{
  const k=e.target.value,subset=recordsFor(k);
  jump(subset.includes(selected)?selected:subset[0],k,'#linkPick')
 };
}

