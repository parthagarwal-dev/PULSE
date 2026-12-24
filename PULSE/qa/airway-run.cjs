const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const path=require('node:path'),os=require('node:os'),{execFileSync}=require('node:child_process');
const base=path.join(__dirname,'../docs/airway-run');
const read=n=>fs.readFileSync(path.join(base,n),'utf8');
const engine=vm.runInNewContext(read('compute.js')+'\nAirwayRun',{crypto:globalThis.crypto,TextEncoder});
async function test(){
  const dataset=await engine.load(read);
  assert.equal(dataset.data.samples.length,8);
  assert.equal(dataset.data.matrix.length,6);
  assert.equal(read('samples.tsv'),fs.readFileSync(path.join(__dirname,'airway/samples.tsv'),'utf8'));
  assert.equal(read('counts.tsv').split('\n')[1].replace('\tTSPAN6',''),fs.readFileSync(path.join(__dirname,'airway/counts.tsv'),'utf8').split('\n')[1]);
  for(const name of ['counts.tsv','samples.tsv','libraries.tsv','reference.json'])
    await assert.rejects(engine.load(file=>read(file)+(file===name?' ':'')),/reference changed|reviewed data/);
  const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'pulse-check-'));
  try{
    const extracted=path.join(scratch,'PULSE-airway-run');
    execFileSync('unzip',['-q',path.join(base,'../PULSE-airway-run.zip'),'-d',scratch]);
    for(const file of fs.readdirSync(extracted))assert.equal(read(file),fs.readFileSync(path.join(extracted,file),'utf8'));
    for(const {gene,symbol} of dataset.data.matrix){
      const a=engine.run(dataset,gene,1),b=engine.run(dataset,gene,2),c=engine.run(dataset,gene);
      assert.equal(a.rows.length,8);assert(!('cpm' in a.rows[0]));
      assert.equal(b.rows.filter(r=>Number.isFinite(r.cpm)).length,8);assert(!('mean' in b));
      assert.throws(()=>engine.csv(b,dataset.ref),/full comparison/);
      const sorted=structuredClone(dataset);
      sorted.data.samples.sort((l,r)=>l.dex.localeCompare(r.dex));sorted.data.libraries.reverse();
      assert.equal(engine.csv(engine.run(sorted,gene),dataset.ref),engine.csv(c,dataset.ref));
      if(symbol==='TSPAN6')assert.equal(c.mean.toFixed(6),'-10.605331');
      if(symbol==='TNMD')assert.equal(c.mean,0);
      if(symbol==='DPM1')assert.equal(c.pairs.filter(p=>p.delta>0).length,3);
      const file=path.join(scratch,symbol+'.csv');
      fs.writeFileSync(file,engine.csv(c,dataset.ref));
      const verify=()=>execFileSync('python3',['-B',path.join(extracted,'reference.py'),file],{encoding:'utf8',stdio:'pipe'});
      assert.match(verify(),/Four pairs and the mean match/);
      fs.writeFileSync(file,engine.csv(c,dataset.ref).replace('SRR1039508','SRR1039509'));
      assert.throws(verify,/Mismatch/);
      for(const edit of [
        r=>r.rows[0].reads++,r=>r.rows[0].cpm+=.001,r=>r.rows[0].accession='',
        r=>r.pairs.shift(),r=>r.pairs[0].delta++,r=>r.mean+=1,r=>r.pairs[1].trt=r.pairs[0].trt
      ]){
        const broken=structuredClone(c);edit(broken);
        assert.throws(()=>engine.csv(broken,dataset.ref));
      }
      console.log(symbol,c.mean.toFixed(6),'CPM, verified in Python and JS');
    }
    for(const edit of [d=>d.samples.pop(),d=>d.samples[0].run=d.samples[1].run,
      d=>d.samples[0].dex='trt',d=>d.libraries[0].library_total=0,
      d=>d.matrix[0][d.runs[0]]='-1',d=>d.matrix[0][d.runs[0]]='680']){
      const bad=structuredClone(dataset);edit(bad.data);
      assert.throws(()=>engine.run(bad,dataset.data.matrix[0].gene));
    }
    console.log('PASS. All 18 stage checks, 6 offline CSV verifications, input pins, row-order changes and negative checks.');
  }finally{fs.rmSync(scratch,{recursive:true,force:true})}
}
test().catch(e=>{console.error(e);process.exitCode=1});
