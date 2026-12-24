// Full-page library entries. Each section has a stable URL.
const sectionPath=(t,tab)=>entryPath(t)+(tab==='overview'?'':'?tab='+tab);
const entryTabs=(t,count)=>[
 ['overview','Overview'],['uses',(t.links?'Analyses':'Primitives')+' ('+count+')'],
 ['source','Source code'],['technical','Technical details']
];
function entryOverview(t,related){
 const prompt=t.links?(related.find(x=>x.id==='SP064')||related[0]):t;
 const inputs=t.links&&prompt?evidence.primitives[t.id].checks[prompt.id]?.inputs:[];
 const own=t.links;
 return `<div class="overviewGrid">
 <section>
 <span class="sectionLabel">${own?'Reusable step':'Example request'}</span>
 <h2>${own?'What does this step do?':esc(t.example)}</h2>
 ${own?`<p>${esc(t.desc)}</p>`:`<h3>What you need</h3>${analysisInputs(t)}<h3>Unit of analysis</h3><p>${esc(t.unit)}</p>`}
 ${own&&prompt?`<h3>Example use</h3><p>${miniLink(prompt.id)}</p><p>${esc(prompt.example)}</p>
 ${inputs?.length?`<h3>Inputs for this example</h3>${roleList(inputs)}`:''}`:''}
 ${workflowLink(t)}
 </section><aside class="crossLink">
 <span class="sectionLabel">${mapIcon} Reuse map</span>
 ${related.length?`<h2>${own?'Where is this step used?':'Which steps can I reuse?'}</h2>
 <p>${own?`Review ${related.length===1?'the linked analysis':'the '+related.length+' linked analyses'} before changing this step. Select a connection to find its source and the checks to repeat.`:`Explore ${typeCount(related.length,'reusable step')} linked to this analysis. The steps used in a run depend on the inputs.`}</p>
 <a class="btn primary" href="#connections/${t.id}">${own?'See affected analyses':'Explore the steps'}</a>`:
 `<h2>${own?'Know an analysis that uses this step?':'Know a step this analysis uses?'}</h2><p>The current map has no documented connection for this entry. You can still inspect its source files.</p><a class="inline" href="${sectionPath(t,'source')}">View source locations</a>`}
 </aside></div>`
}
function entryTechnical(t){
 const scope=t.state==='COMPONENT_VERIFIED_HOLD'?'Component checked':t.state?'Reference required':'Outside this review';
 return `<section class="entrySpec"><h2>Technical details</h2>
 ${t.links?`<code>${esc(t.id)}</code><p class="detailLabel">Original category</p><p>${family[t.f]}</p>
 ${t.roles.length?`<h3>Registered input roles</h3>${roleList(t.roles)}`:''}
 <h3>${explain(t)[0]}</h3><p>${explain(t)[1]}</p>${testNote(t)}
 <p class="detailLabel">Audit status</p><code>${esc(t.status)}</code>`:
 `<p class="detailLabel">Source category</p><p>${family[t.f]}</p><p class="detailLabel">Operation ID</p><code>${esc(t.operation)}</code>
 <p class="detailLabel">Registered route</p><code>${esc(t.route)}</code>
 <p class="detailLabel">Independent verifier</p><code>${esc(t.verifier)}</code>
 <p class="detailLabel">Component review · ${scope}</p><p>${t.check?esc(t.check[0].toUpperCase()+t.check.slice(1)):'This component falls outside the original review panel.'}</p>`}
 <p>Research preview · Execution is on hold.</p>
 <details class="fold"><summary>How the connections were identified ${icon('down',16)}</summary>${sourceDetails(t)}</details></section>`
}
function listUses(t,items){
 if(!items.length)return `<h2>No connections listed yet</h2><p>The catalog has no documented ${t.links?'analyses for this primitive':'primitives for this analysis'}. You can still <a class="inline" href="${sectionPath(t,'source')}">inspect the code</a>.</p>`;
 const title=t.links?'Analyses that use this step':'Steps linked to this analysis';
 return `<div class="relHead"><div><h2>${title}</h2><p>${t.links?'Open an analysis to see its question and inputs.':'Some steps are alternatives. Choose a primitive to see where else it is used.'}</p></div><a class="inline" href="#connections/${t.id}">${mapIcon} Open reuse map</a></div>
 <div class="relTools"><label>${icon('search',19)}<input id="relFind" type="search" placeholder="Search connections" aria-label="Search connections"></label>
 <span id="relRange" role="status"></span></div>
 <div id="relGrid"></div><div id="relPages" class="turnPages"></div>`
}
function mountUses(t,items,p){
 const input=$('#relFind');
 let start=0;
 input.value=p.get('find')||'';
 const update=(newPage,save=true)=>{
  const q=normalize(input.value);
  const rows=items.filter(x=>normalize([x.title,x.desc,labels[area(x)],x.id].join(' ')).includes(q));
  start=Math.max(0,Math.min(Math.max(0,Math.ceil(rows.length/6)-1),parseInt(newPage,10)||0))*6;
  $('#relGrid').innerHTML=rows.slice(start,start+6).map(x=>`<a class="relRow" href="${entryPath(x)}" data-tool="${x.id}">${art(x)}<div><strong>${esc(x.title)}</strong><span>${esc(labels[area(x)])}${x.links?'':' · '+x.id}</span></div></a>`).join('')||'<p>No matches. Try another name or clear the search.</p>';
  $('#relRange').textContent=rows.length?`${start+1}–${Math.min(start+6,rows.length)} of ${rows.length}`:'0 matches';
  $('#relPages').innerHTML=rows.length>6?`<button type="button" data-relpage="-1" ${start?'':'disabled'}>Previous</button><span>Page ${start/6+1} of ${Math.ceil(rows.length/6)}</span><button type="button" data-relpage="1" ${start+6<rows.length?'':'disabled'}>Next</button>`:'';
  all('[data-relpage]').forEach(btn=>btn.onclick=()=>{
   const dir=Number(btn.dataset.relpage);update(start/6+dir);
   $('#relGrid a')?.focus({preventScroll:true});$('#relFind').scrollIntoView({block:'nearest'})
  });
  if(save){
   const params=new URLSearchParams({tab:'uses'});
   if(input.value)params.set('find',input.value);
   if(start)params.set('page',String(start/6+1));
   history.replaceState(history.state,'',entryPath(t)+'?'+params)
  }
 };
 input.oninput=()=>update(0);
 update(Number(p.get('page'))-1,false);
}
function renderRecord(t,p=new URLSearchParams()){
 const own=!!t.links,related=(own?profiles(t):partners(t)).sort((x,y)=>x.title.localeCompare(y.title));
 const tabs=entryTabs(t,related.length);
 const tab=tabs.find(([k])=>k===p.get('tab'))?.[0]||'overview';
 const home=own?'primitives':'tools';
 const nav=history.state?.returnHash;
 const back=nav&&/^#[-\w./?&=%+]*$/.test(nav)?nav:'#'+home;
 const title=back.startsWith('#submissions')?'Contributions':back.startsWith('#connections')?'Reuse map':(back.startsWith('#research')||back.startsWith('#evidence'))?'Evidence':back.startsWith('#workflows')?'Workflows':back.startsWith('#docs')?'Docs':back.startsWith('#saved')?'Saved items':back.startsWith('#tool/')||back.startsWith('#primitive/')?'Previous entry':back.startsWith('#tools')?'Analyses':'Primitives';
 document.title=t.title+' · PULSE';
 main.innerHTML=`<article class="wrap recordPage">
 <div class="recordNav"><a class="inline" id="returnIndex" href="${esc(back)}">Back to ${title.toLowerCase()}</a><div class="recActions">${saveBtn(t)}<button class="inline" data-copy="${t.id}">${icon('link',17)} Copy link</button>
 <a class="btn primary" href="#contribute/${t.id}">Contribute</a></div></div>
 <div class="recLead"><div class="recArt">${art(t)}</div><div>
 <div class="recType">${tag(t)} ${own?'Primitive':'Analysis · '+t.id}</div>
 <h1>${esc(t.title)}</h1>${own?'':`<p>${esc(t.desc)}</p>`}</div></div>
 <div role="navigation" class="recTabs" aria-label="Entry sections">${tabs.map(([k,n])=>`<a href="${sectionPath(t,k)}" data-record-tab="${k}" ${tab===k?'aria-current="page"':''}>${n}</a>`).join('')}</div>
 <div class="recPanel">${tab==='uses'?listUses(t,related):tab==='source'?`<h2>Source code</h2>${sourcePanel(t).replace('<details ','<details open ')}`:tab==='technical'?entryTechnical(t):entryOverview(t,related)}</div>
 </article>`;
 if(tab==='uses'&&related.length)mountUses(t,related,p);
 all('[data-record-tab]').forEach(b=>b.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();history.replaceState(history.state,'',b.hash);
  renderRecord(t,new URLSearchParams(location.hash.split('?')[1]||''));
  const item=$('.recTabs [aria-current]');
  item.focus({preventScroll:true});item.scrollIntoView({block:'nearest'})
 });
 if(nav&&back===nav)$('#returnIndex').onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();history.back()
 };
}
