// Source positions are derived from the pinned release by qa/index-source.py.
function fileRow(row,caption){
 const [role,path,line]=row;
 const where=path+(line?':'+line:'');
 return `<div class="codeRow"><div><b>${esc(caption||role)}</b>${sourceLink(path,line)}</div><button class="icon" type="button" data-copywhere="${esc(where)}" title="Copy file location" aria-label="Copy ${esc(caption||role)} location">${icon('copy',17)}</button></div>`
}
function branchWhere(step,op){
 const [line,route,derived]=branchIndex[step.id][op.id];
 const s=locationIndex[step.id],a=locationIndex[op.id],primary=s.at(-1);
 const type={'Definition':'Primitive definition','Registered file':'Registered source file','Input mapping':'Primitive input check','Function':'Primitive function','Sample ID check':'Sample ID check','Consensus calculation':'Consensus calculation'}[primary[0]];
 const exec=a.find(x=>x[0]==='Executor'),verify=a.find(x=>x[0]==='Verifier');
 const assoc=['Analysis link',s[0][1],line];
 return `<section class="where" aria-label="Code for this connection">
 <div class="whereTitle">${glyph('code',18)} Find in source</div>
 <div class="pathNote" data-sourcecontext>${fileLocationNote(sourceRepo)}</div>${fileRow(primary,type)}
 ${s.length===1?'<div class="pathNote">Only the definition is indexed for this step.</div>':''}
 <details class="fold"><summary>Analysis, verifier and other files ${icon('down',16)}</summary>
 ${fileRow(exec,op.id+' · Analysis executor')+fileRow(verify,'Independent verifier')+a.slice(4).map(row=>fileRow(row)).join('')}
 ${s.slice(0,-1).map(row=>fileRow(row)).join('')}
 ${fileRow(assoc,derived?'Parent route reference':'Route reference')}
 <div class="pathNote">The route <code>${esc(route)}</code> ${derived?'provides the reference for this analysis.':'names this step.'}</div>
 ${fileRow(a[1])+fileRow(a[0])}

 </details></section>`
}
function mountLocations(box){
 if(!box?.isConnected||!box.querySelector('[data-fullpath]'))return;
 function attach(repo){
  if(!box.isConnected)return;
  box.querySelectorAll('a[data-fullpath]').forEach(a=>{
   const {fullpath,at}=a.dataset;
   if(a.getAttribute('href')===githubFile(repo,fullpath,at))return;
   if(a.getAttribute('aria-expanded')==='true')a.nextElementSibling?.remove();
   a.outerHTML=sourceLink(fullpath,at,repo)
  });
  box.querySelectorAll('[data-sourcecontext]').forEach(el=>el.textContent=fileLocationNote(repo))
 }
 if(sourceRepo)attach(sourceRepo);
 else getRepo().then(attach).catch(()=>{})
}
function getRepo(){return Promise.resolve(sourceRepo)}

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-copywhere]');
 if(b)copyText(b.dataset.copywhere,'File location copied');
});

// Plans describe expected outputs. Only the sample identity example uses measured values.
const studyGuides=[
 {
 area:'transcriptomics', topic:'RNA expression',question:'Which genes change after treatment?',
 setup:'Compare treated and untreated samples from the same cell lines. Pair samples by cell line so that differences between lines do not obscure the treatment comparison.',
 data:'Raw counts for all genes, run IDs, cell line and treatment',unit:'Cell lines with paired treated and untreated samples',
 take:'Report the direction and size of each change with its adjusted p-value. Enrichment identifies pathways overrepresented in the gene list. It cannot identify the cause of a response.',
 steps:[
 ['SP080','Check samples','Match counts to the sample sheet by run ID. Inspect library sizes and normalized expression for outliers.','A checked count matrix for testing and normalized values for plots.','Each cell line needs a matched treated and untreated sample. Resolve missing or duplicate IDs before continuing.'],
 ['SP064','Compare groups','Model the raw counts with cell line and treatment as separate factors. Estimate the treatment effect for each gene.','Gene IDs, estimated log₂ fold changes and adjusted p-values.','Set the untreated group as the reference. A positive log₂ fold change then indicates higher expression after treatment.'],
 ['SP066','Test enrichment','Choose a gene selection rule and a pathway collection. Compare the selected genes with the genes eligible for testing.','A table of pathways, contributing genes and adjusted p-values.','Use the same identifier system for genes and pathways. Record the selection threshold and background set.']
 ]},
 {
 area:'epigenomics',topic:'Chromatin accessibility',question:'Which DNA regions are more accessible in one cell type?',
 setup:'Compare accessibility in two blood cell populations using ATAC-seq. Count reads over the same genomic intervals in both groups, keeping each donor’s identity with the sample.',
 data:'Peak counts, coordinates, donor labels and genome build',unit:'Donor samples in two cell populations',
 take:'Report the regions with evidence of a difference, then list candidate genes and the support for each link. A nearby gene is a hypothesis that needs independent evidence.',
 steps:[
 ['SP001','Compare peaks','Compare counts for each region between the two populations. Keep track of which group has greater accessibility.','A set of genomic intervals with estimated differences and adjusted p-values.','Check comparable peak definitions, biological replication and how the comparison handles repeated donors.'],
 ['SP014','Locate peaks','Place the changed intervals on a genome map with matching gene annotations. Separate promoters from more distant regions.','Annotated coordinates with gene context for each region.','Check that interval coordinates and annotations use the same genome build. Keep regions with no overlap.'],
 ['SP002','Link genes','Link the annotated regions to genes using the available distance, correlation or interaction evidence.','Peak–gene pairs with a reason for each proposed link.','Keep proximity and independent contact evidence separate. A peak may have more than one candidate gene.']
 ]},
 {
 area:'genomics',topic:'Variant interpretation',question:'Which genes might a variant affect?',
 setup:'Start with a variant and its position on a reference genome. Gene annotations and evidence from a relevant cell type help distinguish possible targets.',
 data:'Variant record, genome assembly and regulatory evidence',unit:'One variant and its candidate genes',
 take:'The output is a set of candidate gene links with evidence. Annotation alone cannot establish a molecular mechanism or an individual health outcome.',
 steps:[
 ['SP023','Check variant','Check the reported position and alleles against the reference assembly and standardize the record.','A variant with an unambiguous position and allele pair.','Confirm the reference allele matches the declared genome build. Resolve discrepancies before annotation.'],
 ['SP021','Annotate','Compare the variant with gene and transcript annotations. Retain overlapping features and predicted consequences.','An annotated record that separates location from prediction.','A noncoding variant can affect a gene other than the one that contains it. Retain the transcript and annotation release.'],
 ['SP024','Link genes','Compare potential target genes against supplied evidence for the relevant tissue or cell type.','A set of variant–gene links with a source for each claim.','Distinguish a distance-based candidate from a link supported by expression or other independent measurements.']
 ]},
 {
 area:'singlecell',topic:'Cell populations',question:'Do the proportions of immune cells differ between groups?',
 setup:'Use single-cell RNA measurements from blood samples. Assign a cell type to each cell, then compare proportions across people. A donor with many captured cells still represents one person.',
 data:'Cell counts, donor IDs, groups and a labeled reference',unit:'Individual donors',
 take:'Report proportions and uncertainty across donors. A change in the fraction of captured cells does not establish a change in absolute cell numbers.',
 steps:[
 ['SP035','Check cells','Inspect signals from ambient RNA and droplets containing more than one cell. Retain donor labels during filtering.','A reviewed expression matrix with sample IDs and quality flags.','Check whether filtering removes very different fractions of cells across groups.'],
 ['SP033','Label cells','Use a labeled reference atlas to identify cell types. Inspect uncertain assignments before grouping similar cells.','Cell type labels linked to the original cells and donors.','Check the reference covers the populations present in the data. Record uncertain labels explicitly.'],
 ['SP034','Compare donors','Count each cell type within each donor and calculate its share of the chosen population. Compare those shares between groups.','Per-donor proportions and estimates of group differences.','Use a consistent denominator and account for donor-level replication. Examine batch effects before interpreting a difference.']
 ]},
 {
 area:'multiomics',topic:'RNA and protein',question:'Do RNA and protein changes agree in the same tumors?',
 setup:'Start from RNA and protein effect tables for the same tumor group comparison. Match the identifiers and the direction of the comparison before deciding whether the assays agree.',
 data:'Two effect tables with the same comparison and a gene–protein mapping',unit:'Matched features across assays',
 take:'Report agreement, disagreement and missing measurements separately. Differences between assays can reflect measurement coverage or biology. Agreement alone cannot explain the mechanism.',
 steps:[
 ['SP089','Align assays','Align feature identifiers and confirm that both effects refer to the same groups in the same order.','Matched effects and a record of features measured in only one assay.','Check for gene IDs that map to multiple proteins. Document how ambiguous matches are handled.'],
 ['SP087','Compare effects','For each matched feature, compare the sign and statistical support of its RNA and protein effect.','A table separating concordant changes from opposing or inconclusive changes.','Apply a declared criterion in each assay. Missing or inconclusive measurements do not count as concordance.'],
 ['SP088','Trace findings','Join the supported features to their original assay records and supplied annotations.','A traceable list of shared findings and their source records.','Inspect unmatched identifiers and duplicate joins. Each finding should point back to the original tables.']
 ]}
];
const airwayStudy={doi:'10.1371/journal.pone.0099625',ref:'Himes et al. · PLOS ONE, 2014'};
const paperLink=g=>`<a class="inline" target="_blank" rel="noopener noreferrer" href="https://doi.org/${g.doi}">${esc(g.ref)}</a>`;
// Count columns keep their original order. The sample sheet is sorted by treatment, then by run ID.
const compareAssignments=(method)=>{
 const sheet=[...airwayRecords].sort((a,b)=>a.dex.localeCompare(b.dex)||a.run.localeCompare(b.run));
 const edges=airwayRecords.map((x,i)=>{
  const j=method==='id'?sheet.findIndex(r=>r.run===x.run):i;
  return {i,j,source:x,target:sheet[j],ok:x.run===sheet[j].run}
 });
 return {sheet,edges,correct:edges.filter(e=>e.ok).length,changed:edges.filter(e=>e.source.dex!==e.target.dex).length}
};
const conditionName=x=>x.dex==='trt'?'Treated':'Untreated';
function airwayExample(p=new URLSearchParams()){
 const article=airwayStudy,step=byId(mapDefault);
 const correct=compareAssignments('id'),naive=compareAssignments('row');
 let mode=p.get('match')==='row'?'row':'id',choice=0;
 const set=correct.sheet;
 main.innerHTML=bookHead('RNA sample matching','A reproducible check of sample labels using eight public RNA-seq runs.')+`
 <article class="wrap notebook"><div class="exampleNav"><a class="inline" href="#evidence">All evidence</a></div>
 <div class="experiment">
 <section class="introCheck">
 <span class="sectionLabel">Sample identity &nbsp; / &nbsp; Airway dataset</span>
 <h2>Do counts stay with the right sample after sorting?</h2>
 <p>We sorted the sample sheet by treatment and left the count columns in their original order. We then checked each assignment against its original run ID.</p>
 <p><strong>Matching by row gives all eight counts the wrong sample ID.</strong> Four also get the wrong treatment label. Matching by the unique ID of each sequencing run keeps all eight assignments correct.</p>
 <p class="readerCue">Select a read count and switch methods. The highlighted line connects the count to its assigned sample.</p>
 <div class="caseLinks"><a class="btn primary" href="${kitURL}" download>${icon('download',17)} Download code and data</a><a class="inline" href="#workflows/transcriptomics">View RNA workflow</a></div>
 </section>
 <figure class="pairDemo">
 <figcaption><h3>Match counts to sample labels</h3><p>Raw reads for one gene · ${airwayRecords[0].gene}</p></figcaption>
 <div class="codeChoice" role="group" aria-label="How to match the two tables">
 <button type="button" data-method="row" aria-pressed="${mode==='row'}">By row position</button>
 <button type="button" data-method="id" aria-pressed="${mode==='id'}">By run ID</button></div>
 <div class="pairHeader"><span>Reads and run ID</span><span>Sorted sample sheet</span></div>
 <div class="runMatch" id="runMatch">
 <div class="countChoices" role="group" aria-label="Choose a count to trace">${airwayRecords.map((r,i)=>`<button type="button" data-trace="${i}" aria-label="${r.run}, ${r.reads} reads" aria-pressed="${i===choice}"><b>${r.reads}</b><span>${r.run}</span></button>`).join('')}</div>
 <svg class="pairLines" id="pairLines" viewBox="0 0 120 320" preserveAspectRatio="none" aria-hidden="true"></svg>
 <div class="labelList">${set.map((r,i)=>`<div data-meta="${i}"><span>${r.run}</span><b>${conditionName(r)}</b></div>`).join('')}</div>
 </div>
 <div class="matchCaption" aria-live="polite" aria-atomic="true" id="matchCaption"></div>
 </figure></div>
 <details class="fold rawSheet"><summary>Inspect the eight original records ${icon('down',17)}</summary>
 <div class="paperTable"><table><thead><tr><th scope="col">Run</th><th scope="col">GEO sample</th><th scope="col">Cell line</th><th scope="col">Treatment</th><th scope="col">Reads</th></tr></thead><tbody>${airwayRecords.map(r=>`<tr><th scope="row">${r.run}</th><td>${r.accession}</td><td>${r.cell_line}</td><td>${conditionName(r)}</td><td>${r.reads}</td></tr>`).join('')}</tbody></table></div>
 <p>The raw counts come from one gene in the <a href="https://bioconductor.org/packages/release/bioc/vignettes/SummarizedExperiment/inst/doc/SummarizedExperiment.html" class="inline" target="_blank" rel="noopener noreferrer">Bioconductor count matrix and sample table</a>. The two conditions are untreated and dexamethasone treated. The reordered sheet puts treated runs first, then sorts by run ID within each group.</p></details>
 <div class="evidenceStrip"><section>
 <h3>Why check sample IDs first?</h3>
 <p>If a treated sample ends up in the untreated group, the comparison can misstate the effect of the drug. The check here compares the assignments by row position and by run ID. Estimating a treatment effect still requires a separate statistical analysis across genes and cell lines.</p>
 <div class="caseLinks"><a class="inline" href="#connections/${step.id}?analysis=SP064">${mapIcon} See six uses of this step</a>${miniLink('SP064','Differential expression')}</div>
 </section><aside class="published"><span class="sectionLabel">Data source</span><p>Himes and colleagues measured gene expression in airway smooth muscle cells with and without dexamethasone. We use one gene from their dataset to check sample labels. This check makes no claim about a treatment effect.</p>${paperLink(article)}</aside></div>
 <div class="replicate"><div><h3>Reproduce the comparison</h3><p>Unzip the download and run this command in the extracted folder with Python 3. The check uses the included public data and runs offline.</p></div>
 <div class="runCommand"><code>python3 check.py</code><button class="icon" id="copyCheck" aria-label="Copy check command" title="Copy command">${icon('copy',19)}</button></div></div>
 <div class="readingRow"><a class="inline" href="https://doi.org/10.18129/B9.bioc.airway" rel="noopener noreferrer" target="_blank">Bioconductor airway dataset</a>${miniLink(mapDefault,'Sample and feature alignment')}</div>
 </article>`;
 function update(){
  const matches=mode==='id'?correct:naive;
  const item=matches.edges[choice],a=item.source,b=item.target;
  $('#runMatch').dataset.method=mode;
  all('[data-method]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.method===mode)));
  all('[data-trace]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.trace===choice)));
  all('[data-meta]').forEach(el=>el.classList.toggle('emphasis',+el.dataset.meta===item.j));
  const lines=[...matches.edges].sort((a,b)=>Number(a.i===choice)-Number(b.i===choice));
  $('#pairLines').innerHTML=lines.map(({i,j})=>`<path class="${i===choice?'selectedLine':''}" vector-effect="non-scaling-stroke" d="M0 ${i*40+20} C55 ${i*40+20} 65 ${j*40+20} 120 ${j*40+20}"/>`).join('');
  const outcome=item.ok?`The count of ${a.reads} stays with ${a.run}, the ${conditionName(a).toLowerCase()} sample from cell line ${a.cell_line}.`:`Row ${choice+1} gives ${a.reads} reads from ${a.run} to ${b.run}. ${a.dex!==b.dex?`The label changes from ${conditionName(a).toLowerCase()} to ${conditionName(b).toLowerCase()}.`:`The treatment matches, but the cell line changes from ${a.cell_line} to ${b.cell_line}.`}`;
  $('#matchCaption').innerHTML=`<strong>${matches.correct} of 8 runs match ${mode==='id'?'by ID':'by position'}</strong><p>${outcome}</p>`
 }
 all('[data-method]').forEach(el=>el.onclick=()=>{mode=el.dataset.method;update();history.replaceState(null,'','#evidence?view=example'+(mode==='row'?'&match=row':''))});
 all('[data-trace]').forEach(el=>el.onclick=()=>{choice=+el.dataset.trace;update()});
 $('#copyCheck').onclick=()=>copyText('python3 check.py','Command copied');
 update()
}
