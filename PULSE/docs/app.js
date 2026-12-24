"use strict";
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const paths={
 discord:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M4.1 4.6Q6.4 3.5 9 3l.7 1.5q2.3-.3 4.6 0L15 3q2.6.5 4.9 1.6 3.7 5.6 3.6 13-2.6 2-6.1 3.1l-1.3-2.1 2.4-1.2-.6-.5q-5.9 2.7-11.8 0l-.6.5 2.4 1.2-1.3 2.1Q3.1 19.6.5 17.6q-.1-7.4 3.6-13ZM6.3 12.4a2 2.35 0 1 0 4 0 2 2.35 0 1 0-4 0Zm7.4 0a2 2.35 0 1 0 4 0 2 2.35 0 1 0-4 0Z"/>',
 bookmark:'<path d="M6 20.5V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2v15.5L12 16l-6 4.5Z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 close:'<path d="m6 6 12 12m0-12L6 18"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.7"/><path d="m16.2 16.2 5.1 5.1"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 layers:'<path d="m3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5M3 16l9 5 9-5"/>',
 input:'<path d="M4 7V4a1 1 0 0 1 1-1h10l5 5v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3M14 3v6h6M2 12h10m-4-4 4 4-4 4"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4c0-1-1-1-2-1H5Q3 3 3 5v8q0 2 2 2"/>',
 link:'<path d="m9.5 14.5 5-5M8 11l-2.5 2.5a4 4 0 0 0 5.7 5.7l2.5-2.5M16 13l2.5-2.5a4 4 0 0 0-5.7-5.7L10.3 7"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
 sort:'<path d="M3 6h18M3 12h13M3 18h8"/>',
};
const icon=(key,size=20)=>`<svg class="svg ${key}" width="${size}" height="${size}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</svg>`;
all('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i));
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const family={genomics:'Genomics',transcriptomics:'Transcriptomics',singlecell:'Single-cell',multiomics:'Multiomics'};
const labels={all:'All modalities',genomics:'Genomics',epigenomics:'Epigenomics',transcriptomics:'Transcriptomics',singlecell:'Single-cell',multiomics:'Multiomics'};
const epigenomics=new Set(['SP001','SP002','SP013','SP014','SP025','SP051']);
const epiExtras=new Set(["r_archr_chromatin", "r_chromatin_motifmatchr_jaspar", "r_seurat_signac_multiome", "grn.map_promoter_peak_to_target_v2", "regulatory.compute_chromatin_support_v2", "regulatory.link_chromatin_contact_v2", "regulatory.link_peak_gene_v2", "regulatory.link_enhancer_gene_v2"]);
for(const t of primitives){
 const audit=evidence.primitives[t.id];
 t.originalStatus=t.status;
 t.status=audit.status;
 for (const id of audit.worker)t.links[id]=['worker']
}
const isEpi=t=>t.links?(epiExtras.has(t.id)||Object.keys(t.links).some(id=>epigenomics.has(id))):epigenomics.has(t.id);
const area=t=>isEpi(t)?'epigenomics':t.f;
const isArea=(t,f)=>f==='all'||(f==='epigenomics'?isEpi(t):t.f===f);
function epiKeywords(t){
 if(!isEpi(t))return '';
 const signals=[t.id,...Object.keys(t.links||{})];
 const accessibility=signals.some(id=>['SP001','SP002','SP025','SP051','r_archr_chromatin','r_seurat_signac_multiome'].includes(id));
 const peak=signals.some(id=>['SP001','SP002','SP013','SP014','SP025','SP051','regulatory.link_peak_gene_v2','grn.map_promoter_peak_to_target_v2'].includes(id));
 return 'epigenomics epigenetic chromatin '+(peak?'peak peaks ':'')+(accessibility?'atac atacseq atac seq ':'')+(t.f==='singlecell'?'scatac scatacseq single cell multiome':'')
}
const featured=['variant.annotate_vep_v2','chromatin.aggregate_peak_gene_links_v2','py_cross_dataset_label_transfer','rna.bulk_counts_deseq2_v1','multiomics.supplied_multiassay_directional_consensus_v1','grn.infer_genie3_v2','transcriptomics.sample_feature_alignment_v1','chromatin.diff_access_deseq2_v2','py_trajectory_pseudotime','multiomics.matched_measurement_association_v1','genomics.allele_harmonizer_v2','chromatin.load_peaks_v2'];
const order=t=>featured.includes(t.id)?featured.indexOf(t.id):featured.length;
const linkCount=t=>t.links?Object.keys(t.links).length:primitives.filter(i=>Object.hasOwn(i.links,t.id)).length;
const states={
 TYPED_INPUT_ADAPTER_QUALIFICATION:['Input mapping checked','Only the input rules were checked. This does not establish performance on research data.'],
 IMPLEMENTED_CPU_QUALIFICATION:['Shared function tested','Limited software checks only. A full analysis on real data requires separate verification.'],
 python_package_set:['Python dependencies','A set of Python packages that supports research software. Check versions before reuse.'],
 r_package_set:['R dependencies','A set of R packages that supports research software. Check versions before reuse.'],
 EXECUTABLE_VERIFIED_PRODUCTION:['Implementation recorded','The registry lists a verified implementation. Execution and release remain on hold in this preview.'],
 EXECUTABLE_VERIFIED_G2_CANDIDATE:['Candidate implementation','The registry records checks for a candidate implementation. They apply to that version only.'],
 EXECUTABLE_RESOURCE_GATED_G2_CANDIDATE:['Reference data required','This candidate needs a compatible reference resource before it can run.'],
 CURRENT_G1_FOUNDATION_IMPLEMENTED:['Implementation recorded','The registry identifies an implementation for this shared step. Its suitability depends on the analysis.'],
 EXECUTABLE_OPTIONAL_BACKEND_CANDIDATE:['Optional implementation','The registry lists this as an alternative method for a compatible environment.'],
 EXECUTABLE_SHADOW_ONLY:['Comparison only','This version is intended for comparison during development. It cannot supply the final result.'],
 EXECUTABLE_VALIDATION_ONLY:['Validation only','This step checks the work of another step. It cannot supply the final result.']
};
const explain=t=>states[t.status]||['Status unspecified','The registry gives no implementation status for this entry. Check the source before relying on it.'];
const facets={all:'All entries',linked:'With analyses',shared:'Used in multiple analyses',unlinked:'Without a map',mapping:'Input mapping checked',code:'Shared function tested'};
const matchesFacet=t=>facet==='all'||(facet==='mapping'&&t.status==='TYPED_INPUT_ADAPTER_QUALIFICATION')||(facet==='code'&&t.status==='IMPLEMENTED_CPU_QUALIFICATION')||(facet==='linked'&&linkCount(t)>0)||(facet==='shared'&&linkCount(t)>1)||(facet==='unlinked'&&!linkCount(t));
let facet='all';
const aboutLabel={primitives:'How to read a primitive',tools:'How to read an analysis',saved:'How to read saved items'};
const extraIcons={
 all:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 genomics:'<path d="M4 2c-1 6 4 10 8 10s9 4 8 10M2 4c6-1 10 4 10 8s4 9 10 8M7 8l2-2m6 12 3-3M4 5l1-1m14 16 1-1" transform="translate(0 24) scale(1 -1)"/>',
 epigenomics:'<path d="M2 20h20M3 16h18M6 16V9m6 7V5m6 11v-4"/><circle cx="6" cy="7" r="2"/><circle cx="12" cy="3" r="1.75"/><circle cx="18" cy="10" r="2"/>',
 transcriptomics:'<path d="M3 11v3m3.6-7v10m3.6-14v18m3.6-13v8m3.6-11v14m3.6-9v4"/>',
 singlecell:'<circle cx="8" cy="8" r="5"/><circle cx="16.8" cy="15.4" r="5.2"/><circle cx="5.9" cy="17.9" r="2.8"/><circle cx="18" cy="5.2" r="2.3"/><circle cx="8" cy="8" r="1"/><circle cx="16.8" cy="15.4" r="1.4"/>',
 multiomics:paths.layers,
 tune:'<path d="M3 7h9m4 0h5M3 17h5m4 0h9"/><circle cx="14" cy="7" r="2.25"/><circle cx="10" cy="17" r="2.25"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.25"/>',
 book:'<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zm9 1v14"/>'
};
Object.assign(paths,extraIcons);

const byId=id=>catalog.find(t=>t.id===id)||primitives.find(t=>t.id===id);
const main=$('#main');
let saved=new Set(),layout='grid',sort='Featured',page='tools',q='',filter='all',limit=12,toastTimer,temporary=false;
try {
 saved=new Set(JSON.parse(localStorage.getItem('heart.saved')||'[]').filter(byId));
 if(localStorage.getItem('heart.view')==='list')layout='list';
} catch {temporary=true}
function counts(){$('#saveCount').textContent=saved.size||''}
function notify(message){
 const t=$('.toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>t.classList.remove('show'),2300)
}
const art=t=>motifIcon(t);
const tag=t=>`<span class="tag ${area(t)}">${icon(area(t),17)}${labels[area(t)]}</span>`;
const ninputs=t=>t.inputs.length+Number(!!t.options.length);
const inputsText=t=>ninputs(t)+' input'+(ninputs(t)==1?'':'s');
function saveBtn(t){
 const yes=saved.has(t.id);
 return `<button class="icon mark" aria-label="${yes?'Unsave':'Save'} ${esc(t.title)}" title="${yes?'Remove from saved':'Save item'}" aria-pressed="${yes}" data-save="${t.id}">${icon('bookmark',22)}</button>`
}
function toggleSaved(id){
 const t=byId(id);if(!t)return;
 if(saved.has(id))saved.delete(id);else saved.add(id);
 try{localStorage.setItem('heart.saved',JSON.stringify([...saved]))}catch{temporary=true}
 counts();const focused=document.activeElement;
 all(`[data-save="${id}"]`).forEach(b=>{let p=b.parentElement;b.outerHTML=saveBtn(t);if(b===focused)p.querySelector('[data-save]').focus({preventScroll:true})});
 notify((saved.has(id)?'Saved '+(temporary?'in this tab':'in this browser'):'Removed from saved'));
 if(page==='saved')results()
}
function normalize(text){
 return text.toLowerCase().replace(/single[\s-]?cell/g,'singlecell').replace(/multi[\s-]?omics/g,'multiomics').replace(/rna[\s-]?seq(?:uencing)?/g,'rnaseq').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
}
const aliases={
 genomics:'dna',transcriptomics:'rna rnaseq',singlecell:'scrnaseq scrna single cell',multiomics:'multi omics integration',
 SP001:'atac atacseq atac seq differential open chromatin',SP021:'vcf snp snv indels',SP023:'vcf',SP064:'de bulk counts gene level test group changes differences',SP042:'de',SP061:'de',
 SP033:'cell annotation identity annotate label cells',SP068:'wgcna',SP011:'genome wide association study',SP025:'scatac atacseq', SP031:'citeseq',
 SP050:'lineage differentiation',SP087:'cross modality multi assay',SP051:'multiome multimodal',SP014:'peak annotation',SP002:'peak linkage',SP013:'enrichment peaks',SP059:'gsea pathways',SP066:'pathways',SP067:'pathways'
};
const terms=text=>normalize(text).split(' ').filter(w=>w&&!/^(is|which|my|a|are|for|and|can|to|find|from|using|the|in|i|how|do|between|of|with|this|an|what|on|my|have|two|using|need|use|a|want|into|from|has|at|be|when|that|were|does|there|data)$/.test(w)).map(w=>w.length>4?w.replace(/s$/,''):w);
const primitiveIndex=[...primitives].sort((a,b)=>order(a)-order(b)).map(t=>({t,title:normalize(t.title),words:normalize([t.id,t.title,family[t.f],epiKeywords(t),t.desc,t.status,...t.roles,...Object.keys(t.links),...Object.keys(t.links).map(k=>byId(k).title+' '+(aliases[k]||'')),aliases[t.f],explain(t)[0],t.originalStatus,...Object.values(evidence.primitives[t.id].checks).flatMap(x=>x.inputs)].join(' '))}));
const index=catalog.map(t=>({t,title:normalize(t.title),words:normalize([t.id,t.title,family[t.f],epiKeywords(t),t.desc,t.unit,t.operation,t.route,t.example,...t.inputs,...t.options,aliases[t.f],aliases[t.id]].join(' '))}));
function matching(){
 let term=normalize(q),tokens=terms(q); if(term&&!tokens.length)tokens=[term];
 const rows=[],near=[];
 for(const {t,title,words} of (page==='primitives'?primitiveIndex:page==='saved'?[...primitiveIndex,...index]:index)){
  if(page==='saved'&&!saved.has(t.id))continue;
  const hits=tokens.filter(w=>words.includes(w)).length;
  if(hits!==tokens.length){
   if(tokens.length>=3&&hits>=Math.ceil(tokens.length*.6))near.push({t,score:hits*8+tokens.filter(w=>title.includes(w)).length*3});
   continue
  }
  const score=(term&&title.includes(term)?40:0)+tokens.filter(w=>title.includes(w)).length*5+(term===t.id.toLowerCase()?80:0);
  rows.push({t,score})
 }
 const hint=$('#hint');
 if(hint)hint.hidden=true;
 if(!rows.length&&near.length){rows.push(...near);if(hint)hint.hidden=false}
 rows.sort((a,b)=>sort==='A to Z'?a.t.title.localeCompare(b.t.title):sort==='Z to A'?b.t.title.localeCompare(a.t.title):sort==='Most analyses'?linkCount(b.t)-linkCount(a.t):sort==='Fewest inputs'?ninputs(a.t)-ninputs(b.t):b.score-a.score);
 return rows.map(r=>r.t)
}
function card(t){
 const a=area(t),n=linkCount(t);
 const foot=n?`<a class="useLink" href="#connections/${t.id}" aria-label="${esc(t.title)} · ${useLabel(t,n)} · View map">${mapIcon}<span>${useLabel(t,n)}</span><span class="mapSuffix">View map</span></a>`:`<a class="useLink" href="#contribute/${t.id}?kind=${t.links?'improve':'new'}">${icon('plus',17)} ${t.links?'Improve this step':'Contribute a step'}</a>`;
 return `<article class="card ${a}">
 <div class="plate"><canvas width="880" height="264" data-illustration="${t.id}" aria-hidden="true"></canvas></div>
 ${saveBtn(t)}
 <div class="cardBody">
 <div class="category">${icon(a,17)} ${labels[a]}${a==='epigenomics'&&filter===t.f?' · '+labels[t.f]:''}${page==='saved'?`<span>· ${t.links?'Primitive':'Analysis'}</span>`:''}</div>
 <h3><a href="${entryPath(t)}" data-tool="${t.id}">${esc(t.title)}</a></h3>
 <p>${esc(t.desc)}</p></div>
 <div class="cardFoot">${foot}</div>
 </article>`
}
const previews=new Map();
function paint(el){
 const id=el.dataset.illustration;
 if(!previews.has(id)){
  const t=byId(id);
  drawMotif(el,t,area(t));previews.set(id,el);
  if(previews.size>24)previews.delete(previews.keys().next().value)
 }else el.getContext('2d').drawImage(previews.get(id),0,0);
}
const painter='IntersectionObserver' in window?new IntersectionObserver(records=>records.forEach(({target,isIntersecting})=>{
 if(isIntersecting&&target.isConnected){painter.unobserve(target);paint(target)}
}),{rootMargin:'240px'}):null;
function facetNames(){
 return page==='tools'?{all:'All entries',linked:'With reusable steps',shared:'Multiple steps',unlinked:'Without a map'}:page==='saved'?{all:'All entries',linked:'With a map',shared:'Multiple connections',unlinked:'Without a map'}:facets
}
function activeFacet(){return facetNames()[facet]}
function results(){
 main.dataset.subject=filter;
 if(!$('#results'))return;
 const allItems=matching(),set=allItems.filter(matchesFacet),shown=set.filter(t=>isArea(t,filter));
 const old=$('#filters').scrollLeft;
 const toMap=$('.openAtlas');
 if(toMap){
  const prioritized=shown.filter(linkCount).sort((x,y)=>linkCount(y)-linkCount(x));
  const item=prioritized[0];
  toMap.hidden=!item;
  toMap.href=(!item||(!q&&filter==='all'&&facet==='all'&&page==='primitives'))?'#connections':'#connections/'+item.id;
 }
 $('#filters').innerHTML=Object.entries(labels).map(([f,name])=>`<button data-filter="${f}" class="${f}" aria-pressed="${filter===f}">${icon(f,20)}${name}<span class="modCount">${set.filter(t=>isArea(t,f)).length}</span></button>`).join('');
 $('#filters').scrollLeft=old;
 const empty=page==='saved'&&!saved.size;
 const title=page==='saved'?'Saved items':(filter==='all'?'All':labels[filter])+(page==='primitives'?' primitives':' analyses');
 $('#gridTitle').textContent=title;
 $('#count').textContent=shown.length;
 const info=$('#areaInfo');
 info.hidden=page==='saved'||filter==='all'||filter==='epigenomics';
 if(!info.hidden){
  const isStep=page==='primitives',n=(isStep?catalog:primitives).filter(t=>isArea(t,filter)).length;
  info.innerHTML=`<p>${isStep?'These are individual steps. To browse research questions, switch to analyses.':'These are complete research questions. You can also browse individual steps.'}</p>
  <a class="inline" href="#${isStep?'tools':'primitives'}?modality=${filter}">View all ${n} ${labels[filter]} ${isStep?'analyses':'primitives'}</a>`
 }
 $('#total').textContent=shown.length+(shown.length===1?' result in ':' results in ')+title;
 $('#clear').hidden=!q;
 $('#shortcut').hidden=!!q;
 $('#facetToggle').classList.toggle('filtered',facet!=='all');
 all('[data-facet]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.facet===facet));
 const chosen=$('#chosen');
 chosen.hidden=facet==='all';
 chosen.innerHTML=facet==='all'?'':`<button data-facet="all" class="removeFacet" aria-label="Clear ${activeFacet()}">${activeFacet()} ${icon('close',16)}</button>${facet==='mapping'?'File and column rules only. No scientific conclusion follows from this check.':facet==='code'?'These entries have software checks only.':facet==='unlinked'?'These entries are available to explore individually. Open a card to contribute.':'Open a map to see which steps and analyses go together.'}`;
 $('#epiNote').hidden=filter!=='epigenomics';
 $('#results').className='results '+layout;
 painter?.disconnect();
 $('#results').innerHTML=shown.slice(0,limit).map(card).join('')||`<div class="empty">
 ${icon(empty?'bookmark':'search',30)}<h2>${empty?'No saved items yet':'No matching results'}</h2>
 <p>${empty?'Use the bookmark on any entry to keep it here on this device.':'Try a shorter term or search across all modalities.'}</p>
 ${empty?'<a class="btn dark" href="#primitives">Explore primitives</a>':'<button class="btn outline" data-reset>Clear search and filters</button>'}</div>`;
 all('[data-illustration]').forEach(el=>painter?painter.observe(el):paint(el));
 $('#more').innerHTML=shown.length?`<span>Showing ${Math.min(limit,shown.length)} of ${shown.length}</span>${limit<shown.length?'<button class="btn outline" data-more>Show more</button>':''}`:'';
 all('[data-layout]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.layout===layout));
}
function catalogHash(){
 const params=new URLSearchParams();if(q)params.set('q',q);if(filter!=='all')params.set('modality',filter);if(facet!=='all')params.set('show',facet);
 return '#'+page+(params.size?'?'+params:'')
}
function update(){
 limit=12;results();
 history.replaceState(null,'',catalogHash())
}
function explore(){
 let showSaved=page==='saved',pr=page==='primitives';
 main.innerHTML=`<section class="hero ${showSaved?'small':''}"><div class="wrap">
 <h1>${showSaved?'Saved items':pr?'Biomedical primitives':'Research analyses'}</h1>
 <p>${showSaved?'Your bookmarked primitives and analyses, saved in this browser.':pr?'Browse 213 reusable steps and 86 analyses in computational biology.':'An analysis answers a research question, like which genes changed between groups. Each reusable step in the analysis is a primitive.'}</p>
 ${pr?`<div class="underIntro">A <strong>primitive</strong> is one step. An <a href="#tools">analysis</a> combines steps to answer a question.</div>`:''}
 <form id="query"  role="search"><label for="search" class="sr">Search catalog</label>${icon('search',23)}
 <input type="text" id="search" autocomplete="off" spellcheck="false" placeholder="${window.matchMedia('(max-width:920px)').matches?'Search the library…':pr?'Search by primitive, method, or research question…':'Search by question, method, or analysis ID…'}" value="${esc(q)}">
 <kbd id="shortcut">/</kbd><button id="clear" type="button" class="icon" aria-label="Clear search">${icon('close')}</button>
 <button class="btn primary">Search</button></form>
 ${showSaved?'':`<div class="try"><span>Try</span>${(pr?['ATAC-seq','GWAS','Cell annotation','RNA-seq']:['ATAC-seq','GWAS','Cell annotation','Pathways']).map(w=>`<button data-try="${w}">${w}</button>`).join('')}</div>`}
 </div></section>
 <section class="catalog" aria-label="PULSE catalog">
 <div class="tabTrack"><div class="wrap" id="filters" role="group" aria-label="Filter by modality"></div></div>
 <div class="wrap shelf">
 <div class="toolbar">
 <div class="gridHeading"><h2 id="gridTitle"></h2><span id="count"></span><button id="explain" aria-controls="catalogInfo" aria-expanded="false" class="icon" title="${aboutLabel[page]}" aria-label="${aboutLabel[page]}">${icon('info',18)}</button></div>
 <div class="controls">
 ${showSaved?'':`<a class="openAtlas" href="#connections" aria-label="Explore the reuse map">${mapIcon} Reuse map</a>`}
 <div class="facet"><button id="facetToggle" aria-expanded="false" aria-controls="facetPanel" aria-label="Filters">${icon('tune',18)}<span>Filters</span></button>
 <div id="facetPanel" hidden>${Object.entries(facetNames()).map(([key,title])=>`<button data-facet="${key}">${title}${icon('check',17)}</button>`).join('')}</div></div>
 <div class="sort"><button aria-label="Sort catalog" aria-haspopup="true" aria-expanded="false" id="sort">${icon('sort',19)}<span>${sort}</span>${icon('down',16)}</button>
 <div id="choices" hidden>${['Featured','A to Z','Z to A',...(pr?['Most analyses']:showSaved?[]:['Fewest inputs'])].map(txt=>`<button data-sort="${txt}">${txt}${icon('check',17)}</button>`).join('')}</div></div>
 <div class="toggle" role="group" aria-label="Display catalog"><button data-layout="grid" aria-label="Grid view" title="Grid view">${icon('grid',18)}</button><button data-layout="list" aria-label="List view" title="List view">${icon('list',19)}</button></div>
 </div></div>
 <aside id="catalogInfo" class="areaHint" hidden><p>A primitive is one reusable step. An analysis combines steps to answer a research question. The counts above refer to the library you are browsing. Epigenomics includes entries from Genomics and Single-cell.</p><a class="inline" href="#docs/library">How to read the library</a></aside>
 <div id="areaInfo" class="areaHint" hidden></div>
 <div id="epiNote" hidden><div>${icon('epigenomics',24)} <span>Explore chromatin accessibility, peak annotation, and motif enrichment across Genomics and Single-cell.</span></div><div><a class="inline" href="#${pr?'tools':'primitives'}?modality=epigenomics">${pr?'View 6 analyses':'View 27 primitives'}</a><a class="inline" href="#workflows/epigenomics">See workflow</a></div></div>
 <div id="chosen" hidden></div>
 <p id="hint" class="near" hidden>Showing close matches for some of your search terms.</p><span role="status" class="sr" id="total"></span><div id="results"></div><div id="more"></div></div>
 </section>`;
 results();
 $('#search').addEventListener('input',e=>{q=e.target.value;update()});
 $('#query').onsubmit=e=>{e.preventDefault();update();$('#search').blur();$('.catalog').scrollIntoView({block:'start',behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"})};
}
function toggleFacet(open){
 if(!$('#facetPanel'))return;
 $('#facetPanel').hidden=!open;$('#facetToggle').setAttribute('aria-expanded',open)
}
function explainCatalog(){
 const el=$('#catalogInfo');
 el.hidden=!el.hidden;
 $('#explain').setAttribute('aria-expanded',String(!el.hidden))
}

const intro=(title,sub)=>`<section class="hero interior"><div class="wrap"><h1>${title}</h1><p>${sub}</p></div></section>`;
const entryPath=t=>(t.links?'#primitive/':'#tool/')+t.id;
const profiles=t=>Object.keys(t.links).map(byId);
const partners=t=>primitives.filter(item=>Object.hasOwn(item.links,t.id));

const sourceNote=t=>'Repeat the analysis with a reference dataset. Check that the reported result still matches the source records.';
function useLabel(t,n=linkCount(t)){
 if(!n)return t.links?'Improve this step':'Contribute a step';
 return t.links?n===1?'Used in 1 analysis':`Used across ${n} analyses`:typeCount(n,'reusable step')
}
const plainRole=k=>k.replaceAll('_',' ');
const roleList=items=>`<div class="chips">${items.map(k=>`<span>${esc(plainRole(k))}</span>`).join('')}</div>`;
function analysisInputs(op){
 return (op.inputs.length?roleList(op.inputs):'')+(op.options.length?`<p class="orInput">${op.inputs.length?'Also choose':'Choose'} one of these</p>${roleList(op.options)}`:'')
}
function sourceDetails(t){
 const related=t.links?profiles(t):partners(t);
 const rows=related.map(x=>[x,t.links?t.links[x.id]:x.links[t.id]]);
 const workers=rows.filter(([,marks])=>marks.includes('worker')).length;
 const meaning={worker:'parent route in analysis code',operation:'same operation ID',scientific:'scientific primitive',required_by_routes:'required by route',optional:'optional step',required:'required step',preferred:'preferred step'};
 return rows.length?`<p class="detailLabel">Connection sources</p><p>${rows.length-workers} direct · ${workers} through a parent route</p><p>These references describe where the connection is documented. A successful run requires separate evidence.</p>${rows.map(([o,m])=>`<p><strong>${esc(o.title)}</strong> · ${m.map(k=>meaning[k]||esc(k)).join(', ')}</p><code>${esc(o.id)}${t.links?' · '+esc(o.route):''}</code>`).join('')}`:'<p>No matching registry or worker reference in this snapshot. A shared utility can still support other work.</p>'
}
async function copyText(txt,success){
 try{await navigator.clipboard.writeText(txt);notify(success)}
 catch{
  const box=document.createElement('textarea'); box.value=txt;
  (modal.open?modal:document.body).append(box);box.select();
  const ok=document.execCommand('copy');box.remove();if(ok)notify(success);else window.prompt('Copy this text',txt)
 }
}
const modal=$('#detail');
const discordInfo=$('#discordInfo');
const discordButton=$('.joinDiscord');
if(siteRepo && $('#pageRepo')){
 const pageLink=$('#pageRepo');
 pageLink.href=siteRepo;
 pageLink.hidden=false
}
if(/^https:\/\/(?:discord\.gg\/|discord\.com\/invite\/)[A-Za-z0-9_-]+$/.test(pulseSettings.discordInvite)){
 discordButton.removeAttribute('aria-haspopup');
 discordButton.removeAttribute('aria-controls');
 discordButton.addEventListener('click',()=>window.open(pulseSettings.discordInvite,'_blank','noopener,noreferrer'))
}else discordButton.addEventListener('click',()=>discordInfo.showModal());
discordInfo.addEventListener('click',e=>{
 if(e.target===discordInfo||e.target.closest('button,a'))discordInfo.close();
});
window.addEventListener('hashchange',()=>{if(discordInfo.open)discordInfo.close()});
let previewFrom=null;
function previewMarkup(t){
 const step=!!t.links;
 const items=step?profiles(t):partners(t);
 const req=step?(items.length===1?items[0]:null):t;
 const inputs=step&&req?evidence.primitives[t.id].checks[req.id]?.inputs:null;
 const scope=t.state==='COMPONENT_VERIFIED_HOLD'?'Component checked':t.state?'Reference required':'Outside this review';
 const count=items.length;
 const connection=count?`<div class="previewUse">
 <a class="useLink previewMap" href="#connections/${t.id}">${mapIcon}<span>${useLabel(t,count)}</span><span class="viewIt">View map</span></a>
 <a class="inline previewBrowse" href="${sectionPath(t,'uses')}" data-wide>Browse list</a></div>`:'';
 return `<div class="sheet">
 <div class="dialogHead">${tag(t)}<span class="codeid">${step?'Primitive':'Analysis · '+t.id}</span>
 <div class="right">${saveBtn(t)}<button class="icon" data-close aria-label="Close details">${icon('close',22)}</button></div></div>
 <div class="detailTitle">${art(t)}<div><h2 id="toolTitle">${esc(t.title)}</h2><p>${esc(t.desc)}</p></div></div>
 ${connection}
 ${workflowLink(t)}
 ${req?`<div class="sample"><h3>Example request</h3><p>“${esc(req.example)}”</p></div>`:''}
 ${step?(inputs?.length?`<div class="field"><h3>What this step needs</h3>${roleList(inputs)}</div>`:''):`<div class="field"><h3>What you need</h3>${analysisInputs(t)}</div>
 <div class="field"><h3>Unit of analysis</h3><p>${esc(t.unit)}</p></div>`}
 ${sourcePanel(t)}
 ${step?` <details class="tech"><summary>Technical details ${icon('down',17)}</summary>
 <code>${esc(t.id)}</code><p class="detailLabel">Original category</p><p>${family[t.f]}</p>
 ${t.roles.length?`<div class="field"><h3>Registered input roles</h3><div class="chips">${t.roles.map(r=>`<code>${esc(r)}</code>`).join('')}</div></div>`:''}
 <div class="sample roleSummary"><h3>${explain(t)[0]}</h3><p>${explain(t)[1]}</p>${testNote(t)}</div>
 <p class="detailLabel">Audit status</p><code>${esc(t.status)}</code>
 ${sourceDetails(t)}</details>

`:` <details><summary>Technical details ${icon('down',16)}</summary>
 ${sourceDetails(t)}<p class="detailLabel">Source category</p><p>${family[t.f]}</p><p class="detailLabel">Operation ID</p><code>${esc(t.operation)}</code>
 <p class="detailLabel">Registered route</p><code>${esc(t.route)}</code>
 <p class="detailLabel">Independent verifier</p><code>${esc(t.verifier)}</code>
 <p class="detailLabel">Component review · ${scope}</p>
 <p>${t.check?esc(t.check[0].toUpperCase()+t.check.slice(1).replace(/\.\s*$/,""))+'.':'This profile was outside the 37-component panel. The registry identifies a verifier, but this panel provides no result for it.'}</p>
 </details>
`}
 <div class="dialogActions"><button class="btn outline" data-copy="${t.id}">${icon('link',18)} Copy link</button>
 <a class="btn primary" href="#contribute/${t.id}">${step?'Contribute to this step':'Contribute a primitive'}</a></div>
 </div>`
}
function previewEntry(t,origin){
 previewFrom={url:location.href,origin};
 if(location.hash!==entryPath(t)){
  history.pushState({popup:t.id,origin:previewFrom.url},'',entryPath(t))
 }
 modal.innerHTML=previewMarkup(t);
 document.body.classList.add('locked');
 modal.showModal();
 modal.scrollTop=0;modal.querySelector('[data-close]').focus({preventScroll:true})
}
function dismissPreview(){
 const from=previewFrom;
 previewFrom=null;
 if(modal.open)modal.close();
 document.body.classList.remove('locked');
 modal.innerHTML='';
 if(from?.url===location.href&&from.origin?.isConnected){
  from.origin.focus({preventScroll:true});
  return true
 }
 return false
}
function returnToPage(){
 if(history.state?.popup&&previewFrom?.url===history.state.origin)history.back();
 else dismissPreview()
}
modal.addEventListener('cancel',e=>{e.preventDefault();returnToPage()});
modal.addEventListener('click',e=>{
 if(e.target===modal||e.target.closest('[data-close]')){returnToPage();return}
 const a=e.target.closest('a');
 if(!a||!a.hash||a.target||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 e.preventDefault();
 const anchor=a.hash,back=previewFrom?.url;
 if(a.href===back){returnToPage();return}
 const state=a.hasAttribute('data-wide')&&back?{returnHash:new URL(back).hash||'#primitives'}:null;
 history.replaceState(state,'',anchor);
 dismissPreview();render()
});

function menu(open=false){
 $('#hamburger').setAttribute('aria-expanded',open);$('#nav').classList.toggle('open',open)
}
function sorting(open=false){
 if(!$('#choices'))return;
 $('#sort').setAttribute('aria-expanded',open);$('#choices').hidden=!open;
 all('[data-sort]').forEach(b=>b.classList.toggle('current',b.dataset.sort===sort))
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');
 if(!e.target.closest('.sort'))sorting();
 if(!e.target.closest('.facet'))toggleFacet(false);
 if(!e.target.closest('#hamburger'))menu();
 if(!b)return;
 const d=b.dataset;
 if(d.tool&&byId(d.tool)&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault();
  if(!b.hash?.includes('?')){
   previewEntry(byId(d.tool),b);return
  }
  const from=location.hash||catalogHash();
  history.replaceState({...history.state,position:window.scrollY,focusRecord:d.tool,showLimit:limit,ordering:sort},'');
  history.pushState({returnHash:from},'',b.hash?.startsWith(entryPath(byId(d.tool))+'?')?b.hash:entryPath(byId(d.tool)));
  render();return
 }
 if(b.classList.contains('skip')){e.preventDefault();main.focus();main.scrollIntoView();return}
 if(b.id==='hamburger')menu(!$('#nav').classList.contains('open'));

 if(d.copy)copyText(location.href,'Link copied').then(()=>{
   b.innerHTML=icon('check',18)+' Copied';
   setTimeout(()=>b.innerHTML=icon('link',18)+' Copy link',1800)
  });
 if(d.save)toggleSaved(d.save);
 if(b.id==='explain'){explainCatalog();return}
 if(b.id==='facetToggle')toggleFacet($('#facetPanel').hidden);
 if(d.facet){facet=d.facet;toggleFacet(false);update();$('#facetToggle').focus({preventScroll:true})}
 if(d.filter){filter=d.filter;update();const active=$('#filters [aria-pressed=true]');active.focus({preventScroll:true});if(innerWidth>900&&innerWidth<1024)active.scrollIntoView({block:'nearest',inline:'nearest'})}
 if(b.id==='clear'||d.reset!==undefined||d.try){
  if(d.reset!==undefined||d.try){filter='all';facet='all'}
  $('#search').value=q=d.try||'';update();$('#search').focus({preventScroll:true})
 }
 if(b.id==='sort')sorting($('#choices').hidden);
 if(d.sort){sort=d.sort;$('#sort span').textContent=sort;sorting();results();$('#sort').focus({preventScroll:true})}
 if(d.layout){layout=d.layout;try{localStorage.setItem('heart.view',layout)}catch{}results()}
 if(d.more!==undefined){
  let previous=limit;limit+=12;results();all('.card h3 a')[previous]?.focus({preventScroll:true})
 }
 if(b.hash==='#primitives'&&location.hash==='#primitives')window.scrollTo(0,0)
});
document.addEventListener('keydown',e=>{
 if(modal.open||discordInfo.open)return;

 if(e.key==='Escape'){
  if($('#catalogInfo')&&!$('#catalogInfo').hidden)explainCatalog();
  const focus=$('#nav.open')?$('#hamburger'):$('#facetPanel:not([hidden])')?$('#facetToggle'):$('#choices:not([hidden])')?$('#sort'):null;
  menu();sorting();toggleFacet(false);focus?.focus()
 }
 if(e.key==='/'&&$('#search')&&!['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
  e.preventDefault();$('#search').focus()
 }
});
function render(){
 if(modal.open&&dismissPreview())return;
 const [hash,params]=location.hash.slice(1).split('?'),[name,id]=hash.split('/');
 const p=new URLSearchParams(params||(!hash?location.search:''));

 mapResize?.disconnect();
 releasePlan();
 page=name==='research'?'evidence':['guide','plan','submissions','suggest','connections','tools','saved','workflows','evidence','docs','contribute','propose'].includes(name)?name:name==='tool'?'tools':'primitives';
 sort=history.state?.ordering||'Featured';
 facet=Object.hasOwn(facets,p.get('show'))?p.get('show'):'all';
 if(!Object.hasOwn(facetNames(),facet))facet='all';
 filter=Object.hasOwn(labels,p.get('modality'))?p.get('modality'):'all';q=p.get('q')||'';limit=history.state?.showLimit||12;
 all('header a:not(.brand)').forEach(a=>{if(a.hash==='#'+(page==='evidence'?'workflows':['suggest','propose','plan','submissions','guide'].includes(page)?'contribute':page))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title='PULSE · '+({guide:'Contributor guide',plan:'Detailed plan',submissions:'Track contributions',suggest:'Contribute',connections:'Reuse map',tools:'Research analyses',primitives:'Biomedical primitives',propose:'Contribute',evidence:'What PULSE has tested',workflows:'Workflows',docs:'Documentation',saved:'Saved items',contribute:'Contribute'})[page];
 main.dataset.section=['suggest','propose','guide','plan','submissions'].includes(page)?'contribute':page;
 main.dataset.subject='all';
 const send=()=>shareContribution(byId(id),p);
 const record=(name==='tool'||name==='primitive')&&byId(id);
 if(record)renderRecord(record,p);
 else ({guide:send,plan:send,submissions:()=>submissions(id,p),suggest:send,connections:()=>connections(id,p),evidence:()=>research(p),workflows:()=>workflows(id,p),docs:()=>docs(id),contribute:send,propose:send}[page]||explore)();
 const savedView=history.state;
 if(savedView?.focusRecord&&byId(savedView.focusRecord)){
  const prev=all('[data-tool]').find(b=>b.dataset.tool===savedView.focusRecord);
  window.scrollTo(0,savedView.position||0);
  prev?.focus({preventScroll:true});
  const {position,focusRecord,...rest}=savedView;
  history.replaceState(rest,'')
 }else{
  window.scrollTo(0,0);
  const title=main.querySelector('h1');
  if(location.hash&&title){title.tabIndex=-1;title.focus({preventScroll:true})}
 }
}
counts();render();window.addEventListener('hashchange',render)

