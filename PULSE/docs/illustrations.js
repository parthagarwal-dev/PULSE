/* Decorative, seeded drawings for the catalog. No patient data or experimental results. */
function drawMotif(canvas,t,area){
 const c=canvas.getContext('2d');
 if(!c)return;
 const {sin,cos,PI,abs,exp,floor}=Math, tau=2*PI;
 const palettes={
  genomics:['#f0edff','#e3e0ff','#6745db','#9761ff','#5941d5','#a79ae9'],
  epigenomics:['#fff2ee','#ffe4e2','#e45640','#f69949','#ce326e','#ffa577'],
  singlecell:['#e3faf7','#d5f6f1','#078d8a','#3ec49f','#168bb8','#2fb7b9'],
  transcriptomics:['#eef6ff','#deedff','#1764d9','#3896ec','#5655da','#7998f0'],
  multiomics:['#fff0f7','#f8dbed','#ce3075','#ff9065','#9448cc','#ef94b5']
 };
 const [bg1,bg2,a,b,d,e]=palettes[area],ink=[a,b,d,e];
 let seed=motifSeed(t);
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const g=()=>rand()+rand()+rand()+rand()-2;
 const pick=()=>ink[floor(rand()*4)];
 c.setTransform(canvas.width/400,0,0,canvas.height/120,0,0);
 const shade=c.createLinearGradient(0,0,390,130);shade.addColorStop(0,bg1);shade.addColorStop(1,bg2);
 c.fillStyle=shade;c.fillRect(0,0,400,120);
 function dot(x,y,r,color,alpha=1){
  c.globalAlpha=alpha;c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
 }
 function line(x,y,u,v,color,width=1,alpha=1){
  c.globalAlpha=alpha;c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 function box(x,y,w,h,color,opacity=1){
  c.globalAlpha=opacity;c.fillStyle=color;c.fillRect(x,y,w,h)
 }
 function helix(){
  const ph=rand()*1.1;
  for(let n=-6;n<410;n+=3){
   let x=n, t=x*.035+ph, mid=59+sin(x*.014+.6)*9, span=32*sin(t), dx=9*cos(t);
   line(x+dx,mid+span,x-dx,mid-span,n%15?b:d,1.22,.28+rand()*.34);
  }
  for(let z=-1;z<=1;z+=2)for(let n=-8;n<410;n+=.58){
   let x=n,t=x*.035+ph, mid=59+sin(x*.014+.6)*9,span=32*sin(t)*z,dx=9*cos(t)*z;
   const depth=.5+.5*cos(t)*z;
   for(let m=0;m<4;m++)dot(x+dx+g()*3.1,mid+span+g()*4.8,.5+rand()*1.5,pick(),.19+rand()*.4);
   dot(x+dx,mid+span,1.45+depth*1.85,z==1?d:a,.6+depth*.35)
  }
 }
 function peaks(arcs=true){
  let locations=[20,45,75,117,148,177,203,242,269,304,335,370,391].map(x=>[x+g()*7,rand()*18+6,rand()*6+2]);
  if(arcs){
   let links=[[0,3],[1,6],[2,5],[3,6],[4,5],[5,8],[4,9],[6,9],[7,11],[8,10],[9,12],[9,11],[10,12]];
   for(let [i,j] of links){
    const x=locations[i][0],y=locations[j][0],h=83-(y-x)*.51,r=pick();
    for(let l=0;l<5;l++){
     c.beginPath();c.moveTo(x+g()*4,83);c.bezierCurveTo(x+9,h+g()*8,y-10,h+g()*6,y+g()*6,83);
     c.strokeStyle=r;c.globalAlpha=l?.28:.89;c.lineWidth=l?.8:1.6;c.stroke()
    }
    dot(x,82,2.2,r,.9);dot(y,82,2.4,r,.9)
   }
  }
  for(let [y,z,col] of (arcs?[[84,1,a],[108,.65,d]]:[[45,1.6,a],[82,1.3,d],[110,.9,b]])){
   line(0,y,400,y,col,.8,.37);
   for(let i=0;i<400;i+=1.14){
    let v=rand()*3;
    for(let [x,h,w] of locations)v+=h*exp(-1.8*((x-i)/w)**2);
    box(i,y-v*z,1.15,v*z,col,.48+rand()*.48)
   }
  }
 }
 function cells(){
  let clusters=[[9,50,37,32,0,.15],[68,75,48,29,1,-.24],[107,25,35,22,2,.54],[151,83,47,22,3,.35],[199,38,54,23,0,-.15],[247,84,40,26,2,.28],[300,47,32,35,1,.2],[345,91,48,19,0,-.46],[390,54,23,21,2,-.11],[185,111,14,8,1,-.1]];
  for(let [cx,cy,w,h,j,angle] of clusters){
   cx+=g()*9;cy+=g()*5;
   const color=ink[j],phase=rand()*tau;
   for(let i=0;i<w*h*.46;i++){
    const m=rand()*tau,r=Math.pow(rand(),.64)*(1+.2*cos(3*m+phase)+.14*sin(6*m));
    const x=r*cos(m)*w+g()*5,y=r*sin(m)*h+g()*6;
    dot(cx+x*cos(angle)-y*sin(angle),cy+x*sin(angle)+y*cos(angle),.58+rand()*1.2,color,.36+rand()*.59);
   }
  }
 }
 function network(){
  const points=Array.from({length:70},(_,i)=>[rand()*410-5,rand()*156-18,i%7?rand()*1.9+1.3:4.2+rand()*1.8,pick()]);
  for(const [x,y] of points)for(const [u,v] of points)if(x<u&&(x-u)**2+(y-v)**2<3050)line(x,y,u,v,a,.85,.27);
  for(const [x,y,r,col] of points){dot(x,y,r*2,col,.12);dot(x,y,r,col,.91);dot(x-r*.3,y-r*.3,r*.27,'#fff',.7)}
 }
 function volcano(){
  for(let i=0;i<3000;i++){
   const x=g()*102, y=106-(Math.abs(x)+7)*(.19+rand()*.48)+g()*22;
   dot(x+193,y,.6+rand()*1.36,abs(x)<45||y>83?e:x<0?a:d,.23+rand()*.6)
  }
  c.setLineDash([3,4]);line(0,78,400,78,a,1,.45);
  for(let x of [148,238])line(x,10,x,118,a,.9,.5);c.setLineDash([])
 }
 function heat(){
  for(let j=0;j<12;j++)for(let i=0;i<46;i++){
   const v=cos(floor(i/6)*1.6+floor(j/3)*1.5)+g()*.61;
   box(i*9-3,j*10.3,8,9,v>0?a:b,Math.min(.9,.12+abs(v)*.5));
  }
 }
 function flow(){
  for(let k=0;k<4;k++){
   let ph=k*PI/2+rand();
   for(let i=0;i<55;i++){
    c.beginPath();
    for(let x=-2;x<405;x+=2){
     const y=61+sin(ph+x*.016+i*.019)*38+(i-27)*.54+sin(x*.043-ph)*5;
     c.lineTo(x,y)
    }
    c.strokeStyle=ink[k];c.lineWidth=.8;c.globalAlpha=.21+rand()*.38;c.stroke()
   }
  }
 }
 function tracks(){
  let phase=rand()*4;
  for(let row=0;row<5;row++){
   let y=21+row*18;
   line(0,y,400,y,a,.8,.24);
   for(let x=-8;x<410;x+=8){
    const s=sin(phase+row*2+x*.053);
    if(rand()<.42+s*.35)box(x,y-3,6.8,6,pick(),.2+rand()*.65)
   }
  }
  for(let i=0;i<12;i++){let x=i*36+rand()*15;line(x,0,x,120,a,.9,.48);dot(x,39+Math.floor(rand()*4)*18,3.3,a)}
 }
 function tissue(){
  for(let r=-1;r<5;r++)for(let i=-1;i<13;i++){
   let x=i*34+(r%2)*17+g()*4,y=r*30+g()*6,col=pick(),sz=11+rand()*6;
   dot(x,y,sz,col,.25);
   for(let k=0;k<105;k++){
    const t=rand()*tau,rad=sz*(1+g()*.095);
    dot(x+rad*cos(t),y+rad*sin(t),.95,col,.58)
   }
   dot(x+g()*4,y+g()*4,sz*(.32+.13*rand()),col,.84)
  }
 }
 function tree(){
  const path=(x,y,len,theta,n)=>{
   const u=x+len*cos(theta),v=y+len*sin(theta),col=ink[n%4];
   for(let j=0;j<200;j++){const t=rand();dot(x+(u-x)*t+g()*6,y+(v-y)*t+g()*6,rand()*1.45+.5,col,.47)}
   line(x,y,u,v,d,1.3,.8);dot(u,v,3.7,a);dot(u,v,2.3,'#fff');
   if(n>0)for(let z of [-1,1])path(u,v,len*.79,theta*.38+z*(.2+rand()*.29),n-1)
  };
  path(-14,61,112,g()*.085,5)
 }
 function composition(){
  for(let j=0;j<21;j++){
   let sum=0;const h=Array.from({length:4},(_,i)=>.22+rand()*.27+.5*(1+cos(i*2+j*.37)));
   const total=h.reduce((x,y)=>x+y,0);
   for(let i=0;i<4;i++){
    const height=96*h[i]/total;
    box(j*20-7,12+sum,16,height-1,ink[i],.82);sum+=height
   }
  }
 }
 function beads(){
  let y=60;
  for(let x=0;x<410;x++){const v=58+sin(x*.021)*22;line(x-1,y,x,v,d,3,.7);y=v}
  for(let x=18;x<438;x+=54){
   const cy=58+sin(x*.021)*22+g()*4,col=pick();
   dot(x,cy,24,col,.26);
   for(let i=0;i<570;i++){
    let m=rand()*tau,r=20*Math.sqrt(rand());
    dot(x+r*cos(m),cy+r*sin(m),rand()*1.6,col,.8)
   }
   c.save();c.translate(x,cy);c.rotate(-.34);c.globalAlpha=.82;
   for(let i of [-3,3]){c.beginPath();c.ellipse(0,i,27,8,0,0,tau);c.strokeStyle=i>0?'#fff':d;c.lineWidth=1.6;c.stroke()}
   c.restore()
  }
 }
 function sequence(){
  const focus=6+floor(rand()*11);
  for(let col=0;col<23;col++){
   let base=floor(rand()*4);
   for(let row=0;row<6;row++){
    const alt=col===focus&&row>2;
    const x=col*18-2,y=row*16+13;
    box(x,y,15,13,alt?d:ink[base],alt?.92:.31+rand()*.36);
    box(x+3,y+5,9,2,'white',.58)
   }
  }
  c.strokeStyle=d;c.lineWidth=2;c.globalAlpha=1;c.strokeRect(focus*18-4,8,19,103)
 }
 function ridge(){
  const phase=rand()*tau;
  for(let n=0;n<7;n++){
   const y=n*13+40;
   c.beginPath();c.moveTo(0,y);
   for(let x=0;x<401;x++){
    let z=0;
    for(let i=0;i<4;i++){
     const u=x-i*98-50-27*cos(n*.39+i*1.7+phase);
     z+=exp(-u*u/(390+i*320))*(19+sin(i+n*.67+phase)*16)
    }
    c.lineTo(x,y-z-rand()*1.5)
   }
   c.lineTo(400,y);c.fillStyle=ink[n%4];c.globalAlpha=.36;c.fill();c.lineWidth=1.5;c.globalAlpha=.95;c.strokeStyle=ink[n%4];c.stroke()
  }
 }
 function pairs(){
  for(let x=10;x<410;x+=16){
   let y=61+sin(x*.033)*19+g()*23,v=54+cos(x*.042)*24+g()*21;
   line(x,y,x,v,a,1.7,.68);
   for(const [yy,col] of [[y,a],[v,b]]){
    dot(x,yy,7,col,.18);dot(x,yy,4.5,col,.97);dot(x-1,yy-1,1.4,'#fff',.74)
   }
  }
 }
 function bridges(){
  for(let k=0;k<8;k++){
   let x=14+k*53,y=17+floor(rand()*8)*11;
   for(let j=0;j<13;j++){
    let y2=17+floor(rand()*8)*11;
    c.beginPath();c.moveTo(x-27,y);c.bezierCurveTo(x-2,y,x-2,y2,x+27,y2);
    c.lineWidth=1+rand();c.strokeStyle=ink[j%4];c.globalAlpha=.57;c.stroke();
    dot(x-27,y,2.8,a);dot(x+27,y2,2.5,d);y=y2
   }
  }
 }
 const choices={peaks:()=>peaks(false),arcs:peaks,heat,tracks,network,helix,flow,volcano,cells,tree,tissue,beads,ridge,composition,sequence,pairs,bridges};
 choices[motifName(t,area)]();c.globalAlpha=1
}

// Each item uses the same motif for its card, popup and map icon.
function motifName(t,kind){
 const tname=t.title.toLowerCase()+' '+t.id.toLowerCase();
 if(/(?:^variant effect annotation|annotate_vep|inheritance|genotype)/.test(tname))return 'helix';
 if(/contact|promoter|peak.?gene|chromatin link|regulatory element|locus.?to.?gene/.test(tname))return 'arcs';
 if(/diff_access|peak testing|coverage|accessibility|signal|load_peaks/.test(tname))return 'peaks';
 if(/network|grn|coexpression|module|communication|ligand|interaction|genie3/.test(tname))return 'network';
 if(/trajectory|pseudotime|lineage|velocity/.test(tname))return 'tree';
 if(/transfer|cell.*annotat|clustering|neighborhood|leiden/.test(tname))return 'cells';
 if(/ambient|doublet|cell.*qc|droplet|spatial/.test(tname))return 'tissue';
 if(/proportion|fraction|composition|abundance/.test(tname))return 'composition';
 if(/chromatin|nucleosom|methylat|epigen/.test(tname)&&!/motif/.test(tname))return 'beads';
 if(/motif|allele|sequence|snp|base pair/.test(tname))return 'sequence';
 if(/gene set|pathway|enrichment|gsea/.test(tname))return 'ridge';
 if(/concordan|consensus|direction|multi.assay|integrat/.test(tname))return 'flow';
 if(/matched|match |correlat|paired|association/.test(tname))return 'pairs';
 if(/identifier|align|join|mapping|sample id|input role|harmon/.test(tname))return 'bridges';
 if(/variant|regulat|chromosom|linkage|qtl|annotation|allelic/.test(tname))return 'tracks';
 if(/normali|library size|distribut|edger|voom/.test(tname))return 'ridge';
 if(/differential|deseq|test|limma|bulk_counts|effect size/.test(tname))return 'volcano';
 if(/matrix|profile|schema|table|input|metadata|expression/.test(tname))return 'heat';
 const options={genomics:['peaks','sequence','tracks','arcs','helix'],epigenomics:['beads','peaks','arcs','sequence'],singlecell:['tree','tissue','cells','composition','heat'],multiomics:['pairs','network','bridges','flow'],transcriptomics:['heat','bridges','ridge','pairs','tracks']};
 const set=options[kind];
 return set[motifSeed(t)%set.length]
}
function motifSeed(t){
 let seed=17;
 for(const ch of t.id)seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0;
 return seed
}
const littleMotifs={
 helix:'M9 4C9 19 31 21 31 36M31 4C31 19 9 21 9 36M10 8H30M14 14H26M14 26H26M10 32H30',
 arcs:'M3 29H37M6 29C6 2 32 2 32 29M15 29C15 12 36 12 36 29M9 32V26M26 32V26',
 peaks:'M2 29H7L9 22L11 26L15 9L18 29H22L26 16L28 25L31 20L34 29H38',
 network:'M9 9L20 20L30 7M6 30L20 20L32 31M9 9L6 30M30 7L32 31',
 tree:'M6 34V29Q6 21 16 21H22M16 21Q7 12 13 6M22 21Q32 23 34 10M22 21Q32 23 30 33',
 cells:'M19 14a7 7 0 1 0-14 0a7 7 0 1 0 14 0M35 17a5 5 0 1 0-10 0a5 5 0 1 0 10 0M26 30a6 6 0 1 0-12 0a6 6 0 1 0 12 0',
 tissue:'M20 8L30 14V26L20 32L10 26V14ZM30 14L36 11M10 14L4 10M10 26L4 30M30 26L36 30M20 8V3M20 32V37',
 composition:'M6 12V31M15 8V20M24 15V29M33 9V25',
 beads:'M3 21Q9 8 20 21T37 21M15 16a5 5 0 1 0-10 0a5 5 0 1 0 10 0M35 25a5 5 0 1 0-10 0a5 5 0 1 0 10 0',
 sequence:'M5 10H12M19 10H33M5 20H18M24 20H33M5 30H8M14 30H33',
 ridge:'M4 28Q10 28 15 15T25 15T36 28M4 32Q16 32 20 22T29 23T36 32',
 flow:'M3 10C20 10 15 30 37 30M3 18C22 18 16 9 37 9M3 30C21 30 18 19 37 19',
 pairs:'M8 9L27 14M14 21L34 19M7 32L29 27',
 bridges:'M5 8C24 8 16 31 35 31M5 31C24 31 16 8 35 8M5 20H35',
 tracks:'M3 12H37M3 27H37M8 8V16H13V8ZM23 23V31H31V23Z',
 volcano:'M5 7Q19 47 31 15L35 7M5 23H9M18 23H22M31 23H35',
 heat:'M8 8H14V14H8ZM18 8H24V14H18ZM8 18H14V24H8ZM18 18H24V24H18ZM28 18H34V24H28ZM18 28H24V34H18Z'
};
function motifIcon(t){
 const k=area(t),shape=motifName(t,k);
 const color={genomics:'#6951d4',epigenomics:'#c94e33',singlecell:'#06817e',multiomics:'#b2307d',transcriptomics:'#2566c4'}[k];
 const nodes={network:[[9,9],[20,20],[30,7],[6,30],[32,31]],tree:[[6,34],[13,6],[34,10],[30,33]],cells:[[12,14],[30,17],[20,30]],pairs:[[8,9],[27,14],[14,21],[34,19],[7,32],[29,27]],tissue:[[20,20]],composition:[[6,17],[15,26],[24,10],[33,30]]}[shape]||[];
 return `<svg class="art methodIcon" data-motif="${shape}" aria-hidden="true" width="66" height="66" viewBox="-4 -4 48 48" style="color:${color}" fill="currentColor">
 <rect x="-4" y="-4" width="48" height="48" rx="12" opacity=".095"/><path d="${littleMotifs[shape]}" fill="none" stroke="currentColor" stroke-width="${['composition','sequence'].includes(shape)?4:2.25}" stroke-linecap="round" stroke-linejoin="round"/>
 ${nodes.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${shape==='tissue'?4.7:3.15}" stroke="white" stroke-width=".9" fill="${i%2?'#5da7cd':'currentColor'}"/>`).join('')}</svg>`
}
