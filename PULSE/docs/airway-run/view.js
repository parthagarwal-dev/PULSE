// The example has its own calculation and checks. Study plans remain available separately.
const airwayView = (() => {
  const steps=['Planner','Router','Primitive','Verifier','Output'];
  const number=n=>n.toLocaleString('en-US');
  const fmt=n=>n.toFixed(2);
  const signed=n=>(n>0?'+':n<0?'−':'')+fmt(Math.abs(n));
  const label=r=>r.dex==='trt'?'Treated':'Untreated';
  const play='<svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M4 3.6c0-1.3 1.3-2 2.4-1.4l10.2 6.4c1 .7 1 2.1 0 2.8L6.4 17.8c-1.1.6-2.4-.1-2.4-1.4z"/></svg>';
  const source='https://bioconductor.org/help/course-materials/2017/Moffitt/B3_RNASeq_Workflow.html';
  const zip='<a class="inline" href="PULSE-airway-run.zip" download>Data and code</a>';
  const sourceNote=()=>`<details class="awNotes">
    <summary>${glyph('shield',22)} <strong>Data sources and validation</strong>
      <span class="awOrigin">Bioconductor airway · 8 samples · 4 pairs</span>
      <span class="awReveal"><span>View details</span><span>Hide details</span>${icon('down',17)}</span>
    </summary>
    <div class="awNoteGrid">
      <div><h3>Where the data come from</h3>
      <p>The <a class="inline" href="https://bioconductor.org/packages/release/data/experiment/html/airway.html">airway dataset</a> comes from <a class="inline" href="https://doi.org/10.1371/journal.pone.0099625">Himes et al. (2014)</a>. We use the first six genes in source order, eight sample records and eight full library totals from <a class="inline" href="${source}">Bioconductor’s RNA-seq workflow</a>.</p></div>
      <div><h3>What PULSE checks</h3>
      <p>PULSE verifies file checksums, sample IDs and raw counts. For the treatment comparison it checks scaled counts, paired differences and the mean against a separate Python calculation. Sample IDs and raw counts must match exactly. The tolerance for calculated values is 10⁻⁹ counts per million. A failed check blocks the result.</p></div>
    </div>
    <p><strong>Scope</strong> · The checks cover sample identity and arithmetic. They do not establish statistical significance or reproduce the study’s conclusions.</p>
    <p>To check the paired comparison CSV yourself, unzip the <a class="inline" href="PULSE-airway-run.zip" download>data and code</a> and run <code>python3 reference.py path/to/results.csv</code> in that folder.</p>
    <div class="awFiles"><a class="inline" href="airway-run/counts.tsv" download>Gene counts</a><a class="inline" href="airway-run/samples.tsv" download>Sample sheet</a><a class="inline" href="airway-run/libraries.tsv" download>Library totals</a><a class="inline" href="airway-run/compute.js" download>Browser code</a><a class="inline" href="airway-run/reference.py" download>Python check</a></div>
  </details>`;
  function intro(){
    return `<div class="aw">
      <div class="wpTitle"><h2>One dataset, two research questions</h2></div>
      <p class="wpAim">An analysis answers a research question. A primitive does one job inside it. Switch questions to see both analyses reuse the same step on eight airway RNA-seq samples.</p>
      ${sourceNote()}
      <div id="airwayRun" aria-busy="true"><p role="status">Checking the public data files…</p></div>
      <div class="awRelated"><span>Planning a larger study?</span> <a class="inline" href="#workflows/transcriptomics">View the RNA-seq study plan</a></div>
    </div>`
  }
  function panelHead(title,subtitle){
    return `<div class="awCaption"><div><h3>${title}</h3><p>${subtitle}</p></div></div>`
  }
  function bar(value,limit,cls=''){
    const width=limit?100*value/limit:0;
    return `<span class="awBar ${cls}" aria-hidden="true"><i style="width:${width}%"></i></span>`
  }
  const traceRun=(id,index)=>`<button class="inline awTraceRun" data-aw-run="${index}" aria-label="Trace sample ${id}">${id}</button>`;
  function raw(data,feature){
    const peak=Math.max(...data.runs.map(id=>Number(feature[id])));
    return `${panelHead('Eight sequencing runs','Select a run ID to trace its '+feature.symbol+' count. The library total includes all genes in that run.')}
      <div class="awRaw" role="table" aria-label="Raw counts and library totals">
      <div role="row" class="awGrid awColumns"><span role="columnheader">Run ID</span><span role="columnheader">${feature.symbol} counts</span><span role="columnheader">Library total</span></div>
      ${data.runs.map((id,i)=>`<div class="awGrid" role="row"><span role="cell">${traceRun(id,i)}</span><span role="cell">${bar(Number(feature[id]),peak)}<b>${number(Number(feature[id]))}</b></span><span role="cell">${number(data.libraries.find(r=>r.run===id).library_total*1)}</span></div>`).join('')}</div>
      <details class="awSheet"><summary>${glyph('input',18)} Inspect the sample sheet ${icon('down',17)}</summary>
        <div class="awScroll"><table><thead><tr><th>Run ID</th><th>Sample ID</th><th>Cell line</th><th>Condition</th></tr></thead>
        <tbody>${data.samples.map(r=>`<tr><td>${r.run}</td><td>${r.accession}</td><td>${r.cell_line}</td><td>${label(r)}</td></tr>`).join('')}</tbody></table></div></details>`
  }
  const verified=msg=>`<div class="awProof">${glyph('shield',20)} <span>${msg}</span></div>`;
  function matched(result){
    const lines=[...new Set(result.rows.map(r=>r.cell_line))];
    return `${panelHead('Four matched pairs','Run IDs connect counts to the sample sheet. Each cell line contributes one untreated run and one treated run.')}
      <div class="awPairs">
      <div class="awPair awColumns"><span>Cell line</span><span>Untreated</span><span>Treated</span></div>
      ${lines.map(c=>`<div class="awPair"><strong>${c}</strong>${['untrt','trt'].map(condition=>{
        const r=result.rows.find(row=>row.cell_line===c&&row.dex===condition);
        return `<div>${r.run}<small>${number(r.reads)} counts</small></div>`
      }).join('')}</div>`).join('')}</div>

`
  }
  function scaled(result){
    return `${panelHead('Counts per million (CPM)','Library sizes differ. Divide each raw count by its run total, then multiply by one million.')}
      <div class="awGrid awColumns"><span>Run ID</span><span>Count / library total</span><span>CPM</span></div>
      ${result.rows.map(r=>`<div class="awGrid"><span>${r.run}</span><span>${number(r.reads)} / ${number(r.total)}</span><strong>${fmt(r.cpm)}</strong></div>`).join('')}
      ${verified('8 of 8 scaled counts match the independent Python calculation.')}`
  }
  function finding(result){
    const lower=result.pairs.filter(p=>p.delta<0).length;
    const higher=result.pairs.filter(p=>p.delta>0).length;
    if(!lower&&!higher)return result.rows.every(r=>!r.reads)?'No counts recorded for this gene in any run.':'All four pairs have equal CPM.';
    if(lower===4||higher===4)return 'Treated samples had '+(lower?'lower':'higher')+' CPM in all four pairs.';
    const flat=4-higher-lower;
    const words=[lower&&lower+' lower',higher&&higher+' higher',flat&&flat+' unchanged'].filter(Boolean);
    return 'Treated samples compared with their partners — '+words.join(', ')+'.';
  }
  function detail(pair){
    return `<strong>${pair.cell} · Treated minus untreated</strong>
    <div class="awMath">${[pair.trt,pair.untrt].map(r=>`<div><b>${label(r)} · ${r.run}</b><span>${number(r.reads)} ÷ ${number(r.total)} × 1,000,000 = ${r.cpm.toFixed(4)} CPM</span></div>`).join('')}</div>
    <p>Using the unrounded values gives a difference of <b>${signed(pair.delta)} CPM</b>.</p>`
  }
  function results(result,cell){
    const max=Math.max(...result.rows.map(r=>r.cpm));
    return `<div class="awSummary"><div><span>Mean paired difference</span>
    <h3>${signed(result.mean)} <small>CPM</small></h3></div>
    <div><strong>${finding(result)}</strong><p>We subtract untreated from treated counts per million (CPM) in each cell line, then average the four differences.</p></div></div>
    <figure class="awPlot"><figcaption><strong>${result.symbol} · Counts per million</strong><div><span>Untreated</span><span>Treated</span></div></figcaption>
    <div class="awCompare awColumns"><span>Cell line</span><span>Paired counts</span><span>Difference</span></div>
    ${result.pairs.map(p=>`<button class="awCompare" data-cell="${p.cell}" aria-pressed="${p.cell===cell}" aria-controls="awDetail"><strong>${p.cell}</strong><span>
      ${[p.untrt,p.trt].map(r=>`<span class="awValue"><span class="sr">${label(r)} </span>${bar(r.cpm,max,r.dex)}<b>${fmt(r.cpm)}</b></span>`).join('')}</span>
      <b><span class="sr">Difference </span>${signed(p.delta)}</b></button>`).join('')}
    </figure>
    <p class="awHint">Select a cell line to inspect its calculation.</p>
    <div id="awDetail" aria-live="polite">${detail(result.pairs.find(p=>p.cell===cell))}</div>
    ${verified('All four differences and the mean match the independent Python calculation.')}
    <p class="awLimit">These measurements describe four cell lines. They do not establish a statistically significant treatment effect.</p>`
  }

  // Two explicit intents. The site's catalog and route bindings determine the links.
  const goals=[
    {name:'Compare treatment groups',id:'SP064',operation:'bulk_count_differential_expression',
     question:'Which genes change with dexamethasone?',
     plan:'Compare treated and untreated samples within each of the four cell lines. The condition is the variable of interest and the cell line identifies a pair.',
     reason:'A count comparison needs the correct treatment label for every column. A swapped label could reverse the direction of a difference.',
     scope:'Here you can measure the paired difference for one gene. A full differential expression test would also model variability and adjust for multiple testing.',
     outcome:'Paired differences'},
    {name:'Prepare traits for coexpression',id:'SP068',operation:'coexpression_module_trait_analysis',
     question:'Which groups of genes vary together with treatment?',
     plan:'Use treatment as the sample trait. Each column of expression values needs the trait of the same sequencing run.',
     reason:'A module–trait analysis needs one trait value per sample in the same order as the expression columns. A swapped label would attach the wrong trait to a column.',
     scope:'Here you can build the aligned trait table. Finding modules and testing associations would require a full normalized expression matrix.',
     outcome:'Aligned trait table'}
  ];
  function route(goal){
    const found=catalog.filter(op=>op.operation===goal.operation);
    if(found.length!==1||found[0].id!==goal.id||!found[0].route)throw new Error('No unique analysis matches this question.');
    const op=found[0],pr=partners(op).find(pr=>pr.id===mapDefault);
    if(!pr||pr.links[op.id][0]!=='required')throw new Error('Cannot confirm the sample alignment step.');
    return {op,pr};
  }
  function calculate(dataset,goal,gene,byPosition=false){
    route(goal);
    const {data,ref}=dataset;
    // Sort only metadata. The matrix columns keep the published order.
    const samples=[...data.samples].sort((a,b)=>a.dex.localeCompare(b.dex)||a.run.localeCompare(b.run));
    const sorted={data:{...data,samples},ref};
    const aligned=AirwayRun.run(sorted,gene,1);
    const join=aligned.rows.map((row,i)=>{
      const meta=byPosition?samples[i]:samples.find(s=>s.run===row.run);
      return {run:row.run,mapped:meta.run,correct:row.run===meta.run,
        expected:label(row),actual:label(meta),reads:row.reads};
    });
    const wrong=join.filter(j=>!j.correct), flipped=join.filter(j=>j.expected!==j.actual);
    if(byPosition){
      // Pass the deliberately misjoined candidate to the same independent check.
      const candidate={...aligned,rows:aligned.rows.map((r,i)=>({...r,...samples[i],run:r.run}))};
      try{AirwayRun.verify(candidate,ref)}
      catch(err){
        if(!wrong.length||err.message!=='Sample or count mismatch.')throw err;
        return {blocked:true,wrong,flipped,join,result:null};
      }
      throw new Error('The verifier did not stop mismatched run IDs.');
    }
    if(wrong.length||flipped.length)throw new Error('Run identities differ.');
    const result=goal.id==='SP064'?AirwayRun.run(sorted,gene,3):aligned;
    return {blocked:false,wrong,flipped,join,result};
  }
  function exportRun(run,ref){
    if(run.blocked||!run.result)throw new Error('Fix sample assignments before exporting.');
    const result=AirwayRun.verify(run.result,ref);
    if(result.stage===3)return AirwayRun.csv(result,ref);
    return ['matrix_column,run,accession,cell_line,treatment',...result.rows.map((r,i)=>
      [i+1,r.run,r.accession,r.cell_line,label(r)].join(','))].join('\r\n')+'\r\n';
  }
  const reuse=({op,pr})=>`<a class="inline awMap" href="#connections/${op.id}?primitive=${pr.id}">${glyph('router',18)} Reuse map</a>`;
  function bridge(link){
    const {op,pr}=link;
    return `<div class="awBridge">
       <div>${art(op)}<div><small>Analysis</small>${miniLink(op.id)}</div></div>
       <span class="awUses">uses</span>
       <div>${art(pr)}<div><small>Reusable primitive</small>${miniLink(pr.id)}</div></div>
       ${reuse(link)}
    </div>`
  }
  function inspectRoute(goal,link){
    const {op,pr}=link;
    return `${panelHead('Why '+op.title.toLowerCase()+'?',goal.reason)}
    <div class="awRoute">
     <div>${glyph('router',22)}<div><b>Selected analysis · ${op.id}</b>
     <h3>${miniLink(op.id)}</h3><p>${esc(op.desc)}</p></div></div>
     <div>${glyph('cube',22)}<div><b>Required primitive</b>
     <h3>${miniLink(pr.id)}</h3><p>${esc(pr.desc)}</p></div></div>
    </div>
    <p class="awBoundary">${goal.scope}</p>
    <details class="awSheet"><summary>${glyph('code',17)} Routing details ${icon('down',16)}</summary>
      <p>Planned operation <code>${esc(op.operation)}</code></p>
      <p>HEART route <code>${esc(op.route)}</code></p>
      <p>Inputs for the full analysis · ${op.inputs.map(s=>esc(s.replaceAll('_',' '))).join(', ')}</p>
      <a class="inline" href="#connections/${op.id}">See all ${partners(op).length} linked primitives</a>
    </details>${sourcePanel(op)}`
  }
  function trace(data,feature,run,goal,index){
    const row=run.join[index],source=data.samples.find(s=>s.run===row.mapped);
    return `<div class="awPick">
      <label class="awGene">Count column <span><select id="awColumn">${run.join.map((r,i)=>`<option value="${i}" ${index===i?'selected':''}>${r.run}</option>`).join('')}</select>${icon('down',17)}</span></label>
      <span>Sample sheet sorted by treatment</span></div>
      <div class="awTriplet ${run.blocked?'miss':''}">
       <div><small>Count matrix</small><b>${row.run}</b><span>${feature.symbol} · ${number(row.reads)} reads</span></div>
       <i>${row.correct?'Same ID':'ID mismatch'}</i>
       <div><small>Sample sheet</small><b>${row.mapped}</b><span>${source.cell_line} · ${row.actual}</span></div>
      </div>
      <p class="awReadout">${run.blocked?`Row order pairs different runs. The original treatment is ${row.expected.toLowerCase()}.`:goal.id==='SP064'?`The count of ${number(row.reads)} goes into the ${row.actual.toLowerCase()} half of the ${source.cell_line} pair.`:`Column ${index+1} now has the trait “${row.actual}” from the record for ${row.run}. This assignment is the same for every gene.`}</p>`
  }
  function traitTable(result,index){
    return `${panelHead('Treatment labels in matrix order','Each row corresponds to one expression column. You can now identify the treatment for each sample.')}
     <div class="awScroll"><table><thead><tr><th>Column</th><th>Run ID</th><th>Cell line</th><th>Treatment</th></tr></thead>
     <tbody>${result.rows.map((r,i)=>`<tr class="${i===index?'awChosen':''}"><td>${i+1}</td><td>${r.run}</td><td>${r.cell_line}</td><td>${label(r)}</td></tr>`).join('')}</tbody></table></div>
     ${verified('All eight sample identities and treatment labels match the reference.')}
     <p class="awLimit">This file is an input for a coexpression study. It contains no module assignments or association estimates.</p>`;
  }
  function verifier(run,goal,index){
    const bad=run.blocked,ex=run.join[index];
    const change=ex.expected===ex.actual?
      `Both runs are ${ex.expected.toLowerCase()}, so checking treatment alone would miss this error.`:
      `Its label changed from ${ex.expected.toLowerCase()} to ${ex.actual.toLowerCase()}.`;
    return `${panelHead(bad?'Output blocked · Sample IDs disagree':'Do the sample labels still match?', 'The count columns stayed fixed while the sample sheet was sorted by treatment. Try both ways of matching them.')}
      <div class="awMethods" role="group" aria-label="Match sample records">
        <button data-aw-match="id" aria-pressed="${!bad}">By run ID</button>
        <button data-aw-match="row" aria-pressed="${bad}">By row order</button>
      </div>
      <div class="awAudit ${bad?'miss':''}">
      <div><strong>${run.join.length-run.wrong.length} / ${run.join.length}</strong>Correct sample IDs</div>
      <div><strong>${run.flipped.length}</strong>Wrong treatment labels</div></div>
      ${bad?`<p class="awWarn">${glyph('lock')} <span>The count of <b>${ex.reads}</b> from ${ex.run} was assigned to ${ex.mapped}. ${change} The reference check rejected this pairing.</span></p>`:
         verified(`The ${ex.reads} reads stay with ${ex.run} (${ex.expected.toLowerCase()}). `+(goal.id==='SP064'?'All eight counts, sample labels, scaled values, four paired differences and their mean agree with the reference.':'All eight sample identities, treatments and counts agree with the reference.'))}
      <details class="awSheet"><summary>${glyph('input',18)} Inspect eight assignments ${icon('down',17)}</summary>
      <div class="awScroll"><table><thead><tr><th>Matrix</th><th>Assigned run</th><th>Expected</th><th>Assigned</th></tr></thead>
      <tbody>${run.join.map((r,i)=>`<tr class="${i===index?'awChosen':''}"><td>${r.run}</td><td>${r.mapped}</td><td>${r.expected}</td><td>${r.actual}</td></tr>`).join('')}</tbody></table></div></details>`;
  }


  // Each frame uses the selected column and the same route and reference checks as the full view.
  const frameMs = 1900;
  const pauseIcon='<svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor"><rect x="4" y="3" width="4" height="14" rx="1"/><rect x="12" y="3" width="4" height="14" rx="1"/></svg>';
  function frame(stage,goal,link,data,feature,index,run){
    const id=data.runs[index],compare=goal.id==='SP064',row=run?.result?.rows[index];
    const box=(symbol,name,value,caption)=>`<div class="awTile">
      <span>${glyph(symbol,18)}${esc(name)}</span>
      <strong>${esc(value)}</strong><small>${esc(caption)}</small>
    </div>`;
    const shots=[
      ()=>[compare?'Compare counts within each cell line':'Attach treatment labels to the right samples',
        box('input','Input',feature.symbol,number(Number(feature[id]))+' reads · '+id),
        box('question','Goal',compare?'Treated vs. untreated':'Match traits to columns',compare?'Four pairs of samples':'Eight sequencing runs')],
      ()=>['Choose the analysis and its reusable step',
        box('router','Analysis',link.op.title,link.op.id+' · RNA-seq'),
        box('cube','Required primitive',link.pr.title,'Shared by both analyses')],
      ()=>['Match the count to its sample by run ID',
        box('input','Count matrix',row.run,number(row.reads)+' reads · '+feature.symbol),
        box('cube','Sample sheet',row.run,row.cell_line+' · '+label(row))],
      ()=>['Check the result against the reference',
        box('shield','Sample identity',run.join.filter(r=>r.correct).length+' of '+run.join.length+' matched',run.flipped.length+' wrong treatment labels'),
        box('shield',compare?'Paired differences':'Trait order',compare?row.cell_line:row.run,
          compare?signed(run.result.pairs.find(p=>p.cell===row.cell_line).delta)+' CPM · Confirmed':'Column '+(index+1)+' · '+label(row))]
    ];
    const [title,left,right]=shots[stage]();
    return `<div class="awFrame ${stage===3?'awValidated':''}"><h3>${title}</h3>
      <div class="awFlight">${left}<span class="awPath" aria-hidden="true"></span>${right}</div>
      <p>Pause to inspect this step, or select any stage to explore it.</p></div>`;
  }

  async function start(root,params=new URLSearchParams()){
    if(!root?.isConnected)return;
    let timer=null,playback='idle';
    function halt(state='idle'){
      clearTimeout(timer);
      timer=null;
      playback=state;
    }
    function stop(error){
      halt();
      releasePlan();
      root.removeAttribute('aria-busy');
      root.innerHTML=`<div class="wpBoard awPanel" role="alert"><h3>Run stopped</h3><p>${esc(error.message)} Reload the data to try again.</p><button class="btn outline">Reload data</button></div>`;
      root.onclick=root.onchange=null;
      root.querySelector('button').onclick=()=>start(root);
    }
    let dataset;
    try{
      dataset=await AirwayRun.load(async file=>{
        const req=await fetch('airway-run/'+file,{cache:'no-cache'});
        if(!req.ok)throw new Error('Could not load '+file+'.');
        return req.text();
      });
    }catch(error){if(root.isConnected)stop(error);return}
    if(!root.isConnected)return;
    root.removeAttribute('aria-busy');
    const {data,ref}=dataset;
    let goal=goals.find(g=>g.id===params.get('analysis'))||goals[0],view=0,depth=0,index=0,cell='',rowMode=false,run=null;
    const icons=['question','router','cube','shield','review'];
    root.innerHTML=`<div class="awActions">
      <div class="awGoals" role="group" aria-label="Research goal">${goals.map((g,i)=>`<button data-aw-goal="${i}">${g.name}</button>`).join('')}</div>
      <label class="awGene">Gene <span><select id="awGene">${data.matrix.map(f=>`<option value="${f.gene}">${f.symbol}</option>`).join('')}</select>${icon('down',18)}</span></label>
      <button class="btn primary" data-run aria-controls="awStage">${play} Run example</button>
    </div>
    <div class="wpBoard awBoard">
      <div id="awBridge"></div>
      <div class="awLayout">
        <div class="awRail" role="group" aria-label="Follow the workflow">
        ${steps.map((step,i)=>`<button data-aw="${i}" aria-controls="awStage"><i>${glyph(icons[i],20)}</i><span><b>${step}</b><small></small></span></button>`).join('')}
        </div>
        <section class="awPanel" id="awStage"></section>
      </div>
      <div class="awFoot"><div role="status" id="awStatus" aria-atomic="true"></div>
       <button class="inline" data-aw-reset>${glyph('replay',17)} Reset</button>${zip}</div>
    </div>
    <p class="awCaveat">The planner uses preset questions. The router looks up the analysis in HEART’s catalog. Your browser checks the samples and calculates the example locally. The example excludes model inference and the full statistical analyses.</p>`;
    const el=sel=>root.querySelector(sel),gene=el('#awGene'),panel=el('#awStage');
    const primary=el('[data-run]'), sources=root.closest('.aw').querySelector('.awNotes');
    function pause(){
      if(playback!=='playing')return;
      halt('paused');
      show(view);
    }
    function advance(step){
      halt(step===4?'idle':'playing');
      if(!root.isConnected)return halt();
      show(step);
      if(playback!=='playing')return;
      timer=setTimeout(()=>{
        if(!root.isConnected)return halt();
        if(document.hidden||document.querySelector('dialog[open]'))return pause();
        advance(step+1);
      },frameMs);
    }
    function playFrom(step){
      if(step===0)depth=0;
      advance(step);
      const actions=el('.awActions');
      if(!actions)return;
      const anchor=!sources.open&&window.innerHeight>=830&&window.innerWidth>940?sources:actions;
      if(anchor.getBoundingClientRect().top<0 || panel.getBoundingClientRect().top>window.innerHeight*.35)
        anchor.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
    sources.ontoggle=()=>{if(sources.open)pause()};
    root.addEventListener('click',e=>{if(e.target.closest('a'))pause()},true);
    function show(which,focus=false){
      const playing=playback==='playing';
      releasePlan();
      try{
        const link=route(goal),{op,pr}=link,feature=data.matrix.find(f=>f.gene===gene.value);
        const compare=goal===goals[0];
        if(rowMode&&which===4)which=3;
        view=which;
        depth=rowMode?3:Math.max(depth,which);
        run=depth>=2?calculate(dataset,goal,gene.value,rowMode):null;
        const blocked=!!run?.blocked,res=run?.result;
        if(res?.pairs)cell=res.rows[index].cell_line;
        const bridgeEl=el('#awBridge');
        if(bridgeEl.dataset.analysis!==op.id){
          bridgeEl.innerHTML=bridge(link);
          bridgeEl.dataset.analysis=op.id;
        }
        root.querySelectorAll('[data-aw-goal]').forEach((b,i)=>b.setAttribute('aria-pressed',String(goal===goals[i])));
        const short=[
          compare?'Compare two conditions':'Link samples to traits',op.title,
          blocked?'Row order selected':depth>=2?'8 runs matched by ID':'Match sample IDs',
          blocked?'Mismatch detected':depth>=3?'Reference matched':'Check the assignments',
          blocked?'Withheld':depth===4?(compare?signed(res.mean)+' CPM':'8 trait records'):goal.outcome
        ];
        root.querySelectorAll('[data-aw]').forEach((b,i)=>{
          b.classList.toggle('past',i<depth&&!(blocked&&i>=2));
          b.classList.toggle('bad',blocked&&i>=2);
          b.setAttribute('aria-pressed',String(i===view));
          b.disabled=i===4&&blocked;
          b.querySelector('small').textContent=short[i];
          b.querySelector('i').innerHTML=blocked&&i===4?glyph('lock'):i<depth&&!(blocked&&i>=2)?icon('check',18):glyph(icons[i],20);
        });
        primary.innerHTML=playing?pauseIcon+' Pause':playback==='paused'?play+' Resume':
          blocked?glyph('replay',17)+' Fix using IDs':depth===4?glyph('replay',17)+' Replay':play+' Run example';
        root.dataset.playback=playback;
        panel.setAttribute('aria-label',steps[view]+' for '+feature.symbol);
        const next=['See selected analysis','Match samples','Check assignments','View output'];
        const action=playing?`<button class="inline" data-aw-skip>Skip to output</button>`:
          which===4?`<div class="awResultTools"><button class="inline" data-aw-trace>${glyph('review',17)} Trace sample</button><a class="btn primary" id="awDownload" download>${icon('download',17)} Download CSV</a></div>`:
          blocked&&which===3?`<button class="btn primary" data-aw-fix>Fix using run IDs</button>`:
          `<button class="btn outline" data-aw-next>${next[which]}</button>`;
        const screens=[
          ()=>`${panelHead(goal.question,goal.plan)}
              <div class="awScope"><b>What you’ll get</b><p>${goal.scope}</p></div>
              ${compare?raw(data,feature):`${panelHead('Inputs for sample alignment','Select a run ID to see how each column gets its treatment label from the sample sheet.')}
               <div class="awScroll"><table><thead><tr><th>Matrix column</th><th>Run ID</th><th>${feature.symbol} reads</th></tr></thead><tbody>${data.runs.map((r,i)=>`<tr><td>${i+1}</td><td>${traceRun(r,i)}</td><td>${number(Number(feature[r]))}</td></tr>`).join('')}</tbody></table></div>
               <p class="awLimit">Choose any gene to inspect its counts. The sample labels are shared across genes.</p>`}`,
          ()=>inspectRoute(goal,link),
          ()=>`${panelHead('Match a count to its sample','The primitive matches a count column to its sample by run ID. Choose a column and follow it through the verifier to the output.')}
            <div id="awTrace">${trace(data,feature,run,goal,index)}</div>
            <button class="inline awChallenge" data-aw-match="${blocked?'id':'row'}">${glyph('shield',18)} ${blocked?'Fix using run IDs':'What if we matched by row order?'}</button>
            ${!blocked&&compare?`<details class="awSheet"><summary>${glyph('input',18)} See all four matched pairs ${icon('down',17)}</summary>${matched(res)}</details>`:''}
            ${sourcePanel(pr)}`,
          ()=>verifier(run,goal,index),
          ()=>`${compare?results(res,cell):traitTable(res,index)}
            ${compare?`<details class="awSheet"><summary>${glyph('input',18)} How the counts were scaled ${icon('down',17)}</summary>${scaled(res)}</details>`:''}
            <button class="inline awChallenge" data-aw-match="row">${glyph('shield',18)} Test the verifier with a mismatch</button>`
        ];
        panel.innerHTML=`<div class="awStepHead"><span class="wpKicker">${steps[view]} · ${view+1} of 5</span>${action}</div>${playing?frame(view,goal,link,data,feature,index,run):screens[view]()}`;

        if(view===4){
          const save=el('#awDownload');
          currentDownload=URL.createObjectURL(new Blob([exportRun(run,ref)],{type:'text/csv;charset=utf-8'}));
          save.href=currentDownload;
          save.download='PULSE-airway-'+(compare?feature.symbol:'traits')+'.csv';
        }
        const info=blocked?'Output blocked · '+run.wrong.length+' mismatched IDs':
          ['3 input files checked',op.title+' selected','8 samples aligned','Reference checks passed',compare?signed(res?.mean??0)+' CPM · Mean paired difference':'8 trait records checked'][depth];
        el('#awStatus').innerHTML=glyph(blocked?'lock':'shield',18)+`<b>${playing?steps[view]+' · ':''}${esc(info)}</b> · ${feature.symbol}`;
        if(focus){
          el('[data-aw="'+view+'"]').focus({preventScroll:true});
          const board=el('.awBoard');
          if(board.getBoundingClientRect().top<0||panel.getBoundingClientRect().top>window.innerHeight*.58)board.scrollIntoView({block:'start'});
        }
      }catch(error){stop(error)}
    }
    function reset(){
      rowMode=false;depth=0;cell='';show(0);
    }
    root.onchange=event=>{
      if(event.target===gene){halt();return show(view)}
      if(event.target.id==='awColumn'){
        index=Number(event.target.value);
        el('#awTrace').innerHTML=trace(data,data.matrix.find(f=>f.gene===gene.value),run,goal,index);
        el('#awColumn').focus({preventScroll:true});
      }
    };
    root.onclick=event=>{
      const b=event.target.closest('button');
      if(!b)return;
      if(b.hasAttribute('data-run')&&!rowMode){
        if(playback==='playing')return pause();
        return playFrom(playback==='paused'?view:0);
      }
      if(!Object.keys(b.dataset).some(key=>key.startsWith('aw')||key==='run'||key==='cell'))return;
      halt();
      if(b.hasAttribute('data-aw-reset')){gene.selectedIndex=0;index=0;goal=goals[0];reset();history.replaceState(history.state,'','#workflows/airway');el('[data-aw-goal]').focus();return}
      if(b.dataset.awGoal!==undefined){goal=goals[Number(b.dataset.awGoal)];show(view);history.replaceState(history.state,'','#workflows/airway?analysis='+goal.id);return}
      if(b.dataset.awRun!==undefined){index=Number(b.dataset.awRun);show(2,true);return}
      if(b.hasAttribute('data-aw-trace')&&view===4){show(2,true);return}
      if(b.hasAttribute('data-run')||b.hasAttribute('data-aw-fix')||b.hasAttribute('data-aw-skip')){rowMode=false;show(4,true);return}
      if(b.dataset.awMatch){rowMode=b.dataset.awMatch==='row';show(3,true);return}
      if(b.dataset.aw!==undefined)return show(Number(b.dataset.aw),true);
      if(b.hasAttribute('data-aw-next'))return show(view+1,true);
      if(b.dataset.cell){
        cell=b.dataset.cell;
        index=run.result.rows.findIndex(r=>r.cell_line===cell);
        root.querySelectorAll('[data-cell]').forEach(row=>row.setAttribute('aria-pressed',String(row===b)));
        el('#awDetail').innerHTML=detail(run.result.pairs.find(p=>p.cell===cell));
      }
    };
    show(params.get('stage')==='primitive'?2:0);
  }
  return {intro,start,calculate,exportRun,goals,route};
})();
