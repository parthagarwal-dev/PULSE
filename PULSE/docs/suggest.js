const shareDrafts=new Map();
const illustrativeRepo='https://github.com/example/PULSE';
const pickIcon=(name,size=20)=> {
 const signs={
  idea:'<path d="M8.5 16c0-4-3.2-4.2-3.2-8a6.7 6.7 0 0 1 13.4 0c0 3.8-3.2 4-3.2 8Z"/><path d="M9 19h6m-5 3h4"/>',
  files:'<path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4m-8 1V3m-5 5 5-5 5 5"/>',
  github:'<path d="M6 7v10m12-10v4a2 2 0 0 1-2 2H9c-1.65 0-3 1.35-3 3"/><circle cx="6" cy="5" r="2.3"/><circle cx="6" cy="19" r="2.3"/><circle cx="18" cy="5" r="2.3"/>',
  tray:'<path d="M2.8 13h5l1.7 3h5l1.7-3h5M3 13l3-9h12l3 9v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>',
 };
 return `<svg width="${size}" height="${size}" class="svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${signs[name]}</svg>`
};
const kitURL='./PULSE-airway.zip';
const repoMark=`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.25.8-.57v-2.1c-3.34.75-4.05-1.38-4.05-1.38-.54-1.4-1.33-1.76-1.33-1.76-1.1-.75.08-.74.08-.74 1.21.08 1.85 1.24 1.85 1.24 1.07 1.86 2.8 1.32 3.48 1.01.12-.78.43-1.32.78-1.62-2.67-.3-5.48-1.34-5.48-5.94 0-1.31.47-2.39 1.24-3.23-.12-.3-.54-1.53.12-3.19 0 0 1.01-.33 3.3 1.22a11.4 11.4 0 0 1 6 0c2.29-1.55 3.3-1.22 3.3-1.22.66 1.66.24 2.89.12 3.19a4.65 4.65 0 0 1 1.24 3.23c0 4.62-2.82 5.63-5.5 5.93.44.37.82 1.11.82 2.25v3.11c0 .32.2.68.82.56A12 12 0 0 0 12 .5Z"/></svg>`;

// GitHub Pages can serve a form, but only GitHub can publish its draft.
const pulseSettings=window.PULSE_SETTINGS || {};
function pagesRepo(value){
 const url=String(value||'').trim().replace(/\/$/,'');
 const match=/^https:\/\/github\.com\/([A-Za-z0-9-]+)\/([\w.-]+)$/i.exec(url);
 return match && !/^example$/i.test(match[1]) && !/^\.+$/.test(match[2]) ? url : '';
}
function pagesProject(host,path){
 const owner=/^([a-z0-9-]+)\.github\.io$/i.exec(host||'')?.[1];
 if(!owner)return '';
 const part=(path||'/').split('/').filter(Boolean)[0];
 const repo=!part || part==='index.html'?host:part;
 return pagesRepo('https://github.com/'+owner+'/'+repo)
}
const siteRepo=pulseSettings.siteRepo
 ? pagesRepo(pulseSettings.siteRepo)
 : pagesProject(window.location?.hostname,window.location?.pathname);
function codeReference(url){
 try{
  const ref=new URL(url);
  return ref.origin==='https://github.com'&&!ref.username&&!ref.password&&!ref.search&&
   /^\/[a-z0-9-]+\/[\w.-]+(\/|$)/i.test(ref.pathname)&&!/\s/.test(url)
 }catch{return false}
}
function githubDraft(d,repo){
 const analysis=byId(d.analysis);
 if(!analysis||analysis.links)throw Error('Choose an analysis.');
 const name=d.name.trim();
 if(!name||!d.dataset.trim()||!d.description.trim())throw Error('Complete each field before preparing the draft.');
 if(!codeReference(d.link.trim()))throw Error('Use a public https://github.com/owner/repo link without a query string. A commit or pull request URL works too.');
 const title='[Primitive] '+name+' · '+analysis.id;
 const body=[
  '## '+name,
  '', '**Analysis** '+analysis.title+' ('+analysis.id+')',
  ...(d.target?['','**Existing primitive** '+d.target]:[]),
  '', '**Implementation** '+d.link.trim(),
  '', '**Public data** '+d.dataset.trim(),
  '', '### How to reproduce the result','',d.description.trim(),
  '', '### Reviewer checks','',
  ...stages.map(([,stage,label])=>'- [ ] '+stage+' — '+label),
  '', 'Record the evidence and any open questions before integration.'
 ].join('\n');
 const base=pagesRepo(repo);
 const issue=base+'/issues/new?'+new URLSearchParams({title,body}).toString();
 const prefilled=!!base&&issue.length<=1800;
 return {title,body,prefilled,href:base?(prefilled?issue:base+'/issues/new'):''};
}
function repoAction(path,label,style='inline'){
 return siteRepo?`<a class="${style}" target="_blank" rel="noopener noreferrer" href="${esc(siteRepo+path)}">${label}</a>`:'';
}
function submissions(){
 main.innerHTML=bookHead('Track contributions','Use your GitHub issue or pull request to follow review comments, checks and revisions.')+`
 <div class="wrap guideBook shortGuide">
 <section class="nextReview pulseTracking">
 <h2>Find your contribution</h2>
 <p>${siteRepo?'Sign in to GitHub with the account you used to submit. Filter by your username under Author, or open the link you saved.':'This preview has no connected submissions repository. You can still prepare a Markdown draft and share it with the project maintainers.'}</p>
 <div class="draftActions">${repoAction('/issues','Browse issues','btn primary')}${repoAction('/pulls','Browse pull requests','btn')}<a class="inline" href="#contribute">Prepare a contribution</a></div>
 <h3>What happens after submission?</h3>
 <p>Reviewers can ask questions on the issue, link a pull request and record the results of each check. A closed issue can have several outcomes. Look for a linked, merged pull request to confirm a code change.</p>
 <details class="fold"><summary>What reviewers check ${icon('down',16)}</summary>${stageList()}</details>
 </section></div>`;
}
function shareContribution(t,params){
 const key=location.hash;
 const header=bookHead('Contribute a primitive','Link working code to an analysis and share a result others can reproduce on public data.');
 let d=shareDrafts.get(key);
 if(!d){
  const op=byId(params.get('analysis'));
  const target=t?.links?t:null;
  const linked=target?profiles(target):[];
  const analysis=op&&!op.links?op.id:t&&!t.links?t.id:linked.length===1?linked[0].id:'';
  d={target:target?.id||'',name:target?.title||'',analysis,description:'',link:'',dataset:''};
  shareDrafts.set(key,d)
 }
 const related=d.target?profiles(byId(d.target)):[];
 const groups=[...(related.length?[['Linked analyses',related]]:[]),...Object.keys(labels).slice(1).map(f=>[labels[f],catalog.filter(t=>area(t)===f&&!related.includes(t))])];
 main.innerHTML=header+`<div class="wrap contributionPage">
 <form class="methodForm" id="shareForm">
 <div class="methodHeader"><h2>${d.target?'Improve this primitive':'Your primitive'}</h2><a class="inline" href="#submissions">${pickIcon('tray',18)} Track on GitHub</a></div>
 <fieldset id="methodFields">
 <div class="methodPair">
 <label>Primitive name<input id="primitiveName" maxlength="120" required placeholder="e.g. Match samples by ID" value="${esc(d.name)}"></label>
 <label>Use in analysis<div class="choiceBox"><select required id="useAnalysis"><option value="">Choose an analysis</option>${groups.map(([name,rows])=>rows.length?`<optgroup label="${esc(name)}">${[...rows].sort((a,b)=>a.title.localeCompare(b.title)).map(a=>`<option value="${a.id}" ${a.id===d.analysis?'selected':''}>${esc(a.title)} · ${a.id}</option>`).join('')}</optgroup>`:'').join('')}</select>${icon('down',16)}</div></label>
 </div>
 <div id="analysisHint" hidden></div>
 <label>Implementation on GitHub<input id="codeURL" type="url" required maxlength="500" placeholder="https://github.com/owner/repository" value="${esc(d.link)}">
 <small>Use a public link to your code, commit or pull request. Include instructions and tests in the repository.</small></label>
 <label>Public dataset<input id="dataset" required maxlength="420" placeholder="Accession, DOI or dataset URL" value="${esc(d.dataset)}">
 <small>Reference the original data. Keep participant records and access keys out of the draft.</small></label>
 <label>What should a reviewer reproduce?<textarea required rows="3" id="expectation" maxlength="3000" placeholder="Describe the input, the command to run and the result you observed.">${esc(d.description)}</textarea></label>
 <div class="formSend"><small>Drafts stay here until you share them. Opening a prefilled issue sends the text to GitHub.</small>
 <button type="submit" class="btn primary" id="shareNow">Prepare draft</button></div>
 <p class="formMessage" role="alert" id="shareError" tabindex="-1"></p></fieldset>
 <section class="pulseDraft" id="draftBox" hidden>
 <h3 id="draftHeader" tabindex="-1">Review your draft</h3>
 <p id="draftTip"></p><label>GitHub Markdown<textarea id="draftBody" readonly rows="9"></textarea></label>
 <div class="draftActions"><a class="btn primary" id="openIssue" rel="noopener noreferrer" target="_blank" hidden>${repoMark} Open GitHub issue</a>
 <button type="button" class="btn" id="copyDraft">Copy text</button>
 <button type="button" class="inline" id="saveDraft">${icon('download',17)} Save .md</button></div></section>
 </form>
 <aside class="methodAside">
 <section class="caseStudy"><div class="caseTitle"><span class="sectionLabel">Working example</span>${icon('transcriptomics',21)}</div>
 <h3>Match samples by ID</h3><p>Eight RNA-seq runs, four cell lines. Check that every count stays with its sample when the rows move.</p>
 <div class="caseLinks"><a class="inline" href="${kitURL}" download>${icon('download',18)} Download code and data</a>
 <details class="fold"><summary>What to submit ${icon('down',16)}</summary>
 <dl><dt>Analysis</dt><dd>Differential expression</dd><dt>Source</dt><dd><a class="inline" href="https://doi.org/10.18129/B9.bioc.airway" target="_blank" rel="noopener noreferrer">Bioconductor airway</a></dd><dt>Expected result</dt><dd>All eight run IDs match the sample sheet in both orders. Run <code>python3 check.py</code> inside the unzipped folder.</dd></dl></details></div></section>
 <section class="nextReview"><h3>How to share your work</h3><ol>
 <li>${glyph('review')}<div><b>Prepare a draft</b><p>Check your instructions and expected result. Save a copy before you close or refresh this tab.</p></div></li>
 <li>${glyph('branch')}<div><b>Share on GitHub</b><p>Create an issue to propose a primitive. For a website change, include the draft in a pull request instead.</p></div></li>
 <li>${glyph('shield')}<div><b>Follow the review</b><p>Save the GitHub link. Reviewers can post questions, test results and any proposed changes there.</p></div></li></ol>
 <details class="fold"><summary>How integration is checked ${icon('down',16)}</summary>${stageList()}</details>
 ${siteRepo?`<div class="draftActions">${repoAction('/fork','Fork website')}${repoAction('/compare','Open a pull request')}</div>`:''}
 </section></aside></div>`;
 const form=$('#shareForm'),error=$('#shareError');
 function hint(){
  const op=byId(d.analysis),area=$('#analysisHint');
  area.hidden=!op;area.textContent=op?op.desc:''
 }
 for(const [key,selector] of Object.entries({name:'#primitiveName',analysis:'#useAnalysis',dataset:'#dataset',link:'#codeURL',description:'#expectation'})){
  const entry=$(selector);
  entry.oninput=entry.onchange=()=>{resetDraft();d[key]=entry.value;error.textContent='';if(key==='analysis')hint()}
 }
 const box=$('#draftBox'),openIssue=$('#openIssue'),body=$('#draftBody');
 function resetDraft(){
  box.hidden=true;
  body.value='';
  openIssue.hidden=true;
  openIssue.removeAttribute('href');
 }
 hint();
 form.onsubmit=e=>{
  e.preventDefault();
  resetDraft();
  error.textContent='';
  try{
   const draft=githubDraft(d,siteRepo);
   body.value=draft.body;
   if(draft.href){
    openIssue.href=draft.href;
    openIssue.hidden=false;
   }
   $('#draftTip').textContent=!draft.href?
    'No GitHub repository is connected on this preview. Copy or save this draft for the maintainer.':
    draft.prefilled?
     'Opening the link sends your draft to GitHub. Review it for private details first. Publish with Create on GitHub or copy the text for a pull request.':
     'This draft is too long for a link. Copy the text, open GitHub and paste it into a new issue or pull request. Use the primitive name as your title.';
   box.hidden=false;
   $('#draftHeader').focus()
  }catch(err){
   error.textContent=err.message;error.focus()
  }
 };
 $('#copyDraft').onclick=()=>copyText(body.value,'Draft copied');
 $('#saveDraft').onclick=()=>{
  const url=URL.createObjectURL(new Blob([body.value+'\n'],{type:'text/markdown;charset=utf-8'}));
  const a=document.createElement('a');
  a.href=url;a.download='PULSE-'+d.analysis+'-contribution.md';
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1500)
 };
}
