// PULSE airway example. The calculation uses the input tables only.
// An independent Python implementation supplies the numerical checks.
const AirwayRun = (() => {
  const pin = '95e7ada1123ce5cf0ca46d9b94dd6d9f51c8fdba620e1234a9da092bb35842c1';
  const requireMatch = (pass, message) => { if (!pass) throw new Error(message) };
  const close = (x, y) => Number.isFinite(x) && Number.isFinite(y) && Math.abs(x-y) <= 1e-9;
  const unique = a => new Set(a).size === a.length;
  async function digest(text) {
    const bytes = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest('SHA-256',bytes);
    return Array.from(new Uint8Array(hash), v=>v.toString(16).padStart(2,'0')).join('');
  }
  function table(text) {
    const [head,...rows]=text.trimEnd().split(/\r?\n/).map(line=>line.split('\t'));
    requireMatch(unique(head) && rows.every(r=>r.length===head.length),'Invalid input table.');
    return rows.map(row=>Object.fromEntries(head.map((k,i)=>[k,row[i]])));
  }
  async function load(read) {
    const names=['counts.tsv','libraries.tsv','samples.tsv','reference.json'];
    const texts=await Promise.all(names.map(read));
    requireMatch(await digest(texts[3])===pin,'The independent reference changed.');
    const ref=JSON.parse(texts[3]);
    for(const [i,name] of names.slice(0,3).entries()){
      requireMatch(await digest(texts[i])===ref.files[name], name+' differs from the reviewed data.');
    }
    const matrix=table(texts[0]),libraries=table(texts[1]),samples=table(texts[2]);
    const runs=Object.keys(matrix[0]).filter(k=>k!=='gene'&&k!=='symbol');
    requireMatch(matrix.length===6 && unique(matrix.map(x=>x.gene)) && runs.length===8,
      'Expected six genes and eight count columns.');
    return {data:{matrix,libraries,samples,runs},ref};
  }
  function match(data,feature) {
    const {samples,libraries,runs}=data;
    for(const group of [samples,libraries]){
      requireMatch(group.length===runs.length && unique(group.map(x=>x.run)) &&
        group.every(x=>runs.includes(x.run)), 'Missing, duplicate or unknown run ID.');
    }
    const joined=runs.map(run=>{
      const meta=samples.find(x=>x.run===run);
      const total=Number(libraries.find(x=>x.run===run).library_total),reads=Number(feature[run]);
      requireMatch(/^\d+$/.test(feature[run]) && Number.isSafeInteger(reads) && reads>=0 &&
        Number.isSafeInteger(total) && total>0 && reads<=total, 'Invalid count or library size.');
      return {...meta,total,reads};
    });
    const cells=[...new Set(joined.map(r=>r.cell_line))];
    requireMatch(cells.length===4 && unique(joined.map(r=>r.accession)) &&
      cells.every(c=>joined.filter(r=>r.cell_line===c).map(r=>r.dex).sort().join() === 'trt,untrt'),
      'Each cell line needs one sample per condition.');
    return joined;
  }
  function pairs(rows) {
    return rows.filter(r=>r.dex==='untrt').map(untrt=>{
      const trt=rows.find(r=>r.cell_line===untrt.cell_line && r.dex==='trt');
      return {cell:untrt.cell_line,untrt,trt,delta:trt.cpm-untrt.cpm};
    });
  }
  // Verify the browser output by identity, independent of file or display order.
  function verify(result,ref) {
    const {stage,gene,symbol,rows}=result;
    const expected=ref.genes[gene];
    requireMatch(expected && symbol===expected.symbol && [1,2,3].includes(stage),'Unknown gene or step.');
    requireMatch(rows.length===8 && unique(rows.map(r=>r.run)), 'Eight distinct runs are required.');
    const checkSample = (r,cell,condition) => {
      const target=expected.pairs[cell]?.[condition];
      requireMatch(target && r.cell_line===cell && r.dex===condition &&
        ['reads','run','accession','total'].every(k=>r[k]===target[k]),'Sample or count mismatch.');
      if(stage>=2)requireMatch(close(r.cpm,target.cpm),'Counts per million differ from the reference.');
    };
    rows.forEach(r=>checkSample(r,r.cell_line,r.dex));
    if(stage===3){
      requireMatch(result.pairs.length===4 && unique(result.pairs.map(p=>p.cell)), 'Incomplete pairs.');
      for(const p of result.pairs){
        checkSample(p.untrt,p.cell,'untrt');
        checkSample(p.trt,p.cell,'trt');
        requireMatch(close(p.delta,expected.pairs[p.cell].delta),'Pair difference mismatch.');
      }
      requireMatch(close(result.mean,expected.mean),'Mean difference mismatch.');
    }
    return result;
  }
  function run(dataset,gene,stage=3) {
    const {data,ref}=dataset;
    const feature=data.matrix.find(row=>row.gene===gene);
    requireMatch(feature && [1,2,3].includes(stage),'Choose a listed gene and step.');
    const result={stage:1, gene, symbol:feature.symbol, rows:match(data,feature)};
    verify(result,ref);
    if(stage>=2){
      result.stage=2;
      result.rows=result.rows.map(r=>({...r,cpm:(r.reads/r.total)*1e6}));
      verify(result,ref);
    }
    if(stage===3){
      result.stage=3;
      result.pairs=pairs(result.rows);
      result.mean=result.pairs.reduce((sum,p)=>sum+p.delta,0)/result.pairs.length;
      verify(result,ref);
    }
    return result;
  }
  function csv(result,ref) {
    requireMatch(result.stage===3,'Run the full comparison first.');
    verify(result,ref);
    const fields=['run','accession','reads','total','cpm'];
    const header=['gene','symbol','cell_line',...['untrt','trt'].flatMap(k=>fields.map(f=>k+'_'+f)),
      'difference_cpm','mean_difference_cpm'];
    const rows=result.pairs.map(p=>[result.gene,result.symbol,p.cell,
      ...['untrt','trt'].flatMap(k=>fields.map(f=>p[k][f])),p.delta,result.mean]);
    return [header,...rows].map(r=>r.join(',')).join('\r\n')+'\r\n';
  }
  return {load,run,verify,csv};
})();
