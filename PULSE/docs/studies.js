// Counts are cross-checked against the public CSV by qa/fieldwork.cjs.
const comparisonGroups=[
 {name:'Cell composition',note:'These analyses share a function that counts cells in each category. The clinical association check covered categorical features.',rows:[
 ['SP032',4],['SP034',2],['SP040',1]]},
 {name:'Receptor diversity',note:'B-cell and T-cell analyses share a calculation of diversity from clone counts.',rows:[['SP027',11],['SP047',10]]}
];
function research(p=new URLSearchParams()){
 if(p.get('view')==='example'||p.has('match'))return airwayExample(p);
 const rows=comparisonGroups.flatMap(group=>group.rows);
 const total=rows.reduce((n,[id,size])=>n+size,0);
 const original=compareAssignments('id'),reordered=compareAssignments('row');
 const example=`<section class="evFinding">
 <div class="evDescription"><div class="wpKicker">${icon('transcriptomics',20)} RNA-seq · Sample identity</div>
 <h2>Do counts stay with the right sample after sorting?</h2>
 <p>We sorted the sample sheet by treatment, leaving the count columns in place. We checked one gene across eight runs in the public airway dataset against the original sample IDs.</p>
 <p><strong>Matching by run ID preserved every assignment.</strong> Matching by row changed ${reordered.changed} treatment labels. This checks sample identity only. It cannot tell us whether treatment changed gene expression.</p>
 <div class="caseLinks"><a class="btn primary" href="#evidence?view=example">Inspect all eight runs</a>
 <a class="inline" href="${kitURL}" download>${icon('download',17)} Code and data</a></div>
 </div>
 <figure class="evFigure"><figcaption>Correct sample assignments</figcaption>
 ${[['By run ID',original],['By row order',reordered]].map(([method,a])=>`<div class="evAssignment"><div><span>${method}</span><b>${a.correct} of ${a.edges.length}</b></div>
 <div class="wpTiles" aria-hidden="true">${a.edges.map(e=>`<span class="${e.ok?'kept':'shifted'}">${icon(e.ok?'check':'close',21)}</span>`).join('')}</div></div>`).join('')}
 <p>Each square represents one sequencing run.</p>
 <a class="inline" href="#workflows/airway">Run the paired comparison</a>
 </figure></section>`;
 const cell=`<section class="evFinding">
 <div class="evDescription"><div class="wpKicker">${icon('singlecell',20)} Single-cell · Software consistency</div>
 <h2>Did sharing code change the output tables?</h2>
 <p>We ran five analyses locally on the same inputs before and after moving repeated calculations into shared functions. We compared each output file with its original.</p>
 <p><strong>${total} of ${total} tables matched byte for byte</strong> in those two runs. This checks consistency in one environment. It does not establish biological accuracy.</p>
 <div class="evCaution"><strong>Open question</strong><p>The model selection table for cell composition had a different checksum in a separate run. The values still need comparison across environments.</p></div>
 <div class="caseLinks"><a class="btn outline" href="single-cell-comparison.csv" download>${icon('download',17)} Download checksums</a>
 <a href="#workflows/singlecell?step=3" class="inline">View the donor comparison</a></div></div>
 <figure class="evFigure"><figcaption>Matching tables by analysis</figcaption>
 ${comparisonGroups.map(group=>`<div class="evGroup"><b>${group.name}</b>
 ${group.rows.map(([id,n])=>`<div>${miniLink(id)}<strong>${n} of ${n}</strong></div>`).join('')}</div>`).join('')}
 <details class="evDetails"><summary>How we compared files ${icon('down',16)}</summary>
 ${comparisonGroups.map(group=>`<p>${esc(group.note)}</p>`).join('')}<p>We paired the CSV and TSV files by analysis and filename. The download contains the SHA-256 checksums for each pair. It contains no sample data.</p></details></figure></section>`;
 main.innerHTML=bookHead('What PULSE has tested','Two checks of specific parts of the workflows. Neither evaluates a complete study.')+`
 <article class="wrap evPage"><a class="inline" href="#workflows">All workflows</a>
 ${p.get('view')==='singlecell'?cell+example:example+cell}
 </article>`;
}
