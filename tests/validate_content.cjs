// Content validator: checks every week, bonus, quiz, challenge and calculator in data/ for missing or broken fields. Run: node tests/validate_content.cjs

const fs=require('fs'),vm=require('vm'),path=require('path');
const root=require('path').resolve(__dirname,'..');
const ctx={console};ctx.window=ctx;vm.createContext(ctx);
const html=fs.readFileSync(root+'/index.html','utf8');
for(const m of html.matchAll(/src="data\/([^"?]+)[^"]*"/g)) vm.runInContext(fs.readFileSync(root+'/data/'+m[1],'utf8'),ctx,{filename:m[1]});
const R=ctx.RLRA; const issues=[]; const bad=(m)=>issues.push(m);
// weeks
console.log('weeks',R.weeks.length,'bonuses',R.bonuses.length,'daily lessons',R.daily.lessons.length,'matrix',R.daily.matrix.length);
const W=R.weeks;
W.forEach(w=>{
  ['n','ep','title','topic','power','belief','analogy','before','cliff','trailer','deliverable','daily','snips','env','lanes'].forEach(k=>{ if(w[k]==null) bad('week '+w.n+' missing '+k)});
  if(w.daily&&w.daily.length!==7) bad('week '+w.n+' daily len '+w.daily.length);
  const nos=w.snips.map(s=>s.no);
  const seen={}; nos.forEach(n=>seen[n]=(seen[n]||0)+1);
  const missing=[];for(let i=1;i<=18;i++) if(!seen[i]) missing.push(i);
  console.log('W'+w.n,'snips',w.snips.length,'types',[...new Set(w.snips.map(s=>s.t))].join(','),'missing nos',missing.join(',')||'-','dups',Object.entries(seen).filter(e=>e[1]>1).map(e=>e[0]).join(',')||'-', 'playbook',(w.playbook||[]).length, 'so?',!!w.so);
  w.snips.forEach((s,i)=>{
    const id='W'+w.n+' snip#'+i+' (no '+s.no+', '+s.t+')';
    if(!s.t) bad(id+' no type');
    if(s.t==='leak'||s.t==='aavd'){ if(!s.opts||!s.opts.some(o=>o.ok)) bad(id+' no ok option (unsolvable)'); if(s.t==='leak'&&s.opts.some(o=>!o.why)) bad(id+' opt without why');}
    if(s.t==='find'&&!s.line) bad(id+' find without a line');
    if(s.t==='choice'){ if(!s.opts||s.opts.some(o=>!o.tag||!o.res||!o.lexi)) bad(id+' choice opt missing tag/res/lexi'); }
    if(s.t==='order'){ if(s.steps.length>6) bad(id+' order has '+s.steps.length+' steps but shuffle list only shows 6 (unsolvable)'); }
    if(s.t==='quiz'||s.t==='challenge'||s.t==='kc'||s.t==='baseline'){
      (s.items||[]).forEach((it,j)=>{ const iid=id+' item '+j; if(it.type==='tap'){ if(typeof it.ans!=='string'||!it.ans) bad(iid+' tap needs a line id'); } else if(it.type!=='num'){ if(!it.opts||it.ans==null||it.ans>=it.opts.length||it.ans<0) bad(iid+' ans out of range'); } else if(typeof it.ans!=='number') bad(iid+' num ans not number'); if(s.t==='kc'&&!it.why) bad(iid+' no why'); if(s.t==='challenge'&&!it.skill) bad(iid+' no skill'); });
      if(s.t==='challenge'&&s.items.some(i=>i.pts)){ const tot=s.items.reduce((a,i)=>a+(i.pts||0),0); if(tot!==100) bad(id+' rubric points sum '+tot+' not 100'); }
      if(s.t==='quiz'||s.t==='challenge') console.log('  '+id,'items',s.items.length,'target',s.target,'pass',s.pass);
    }
    if(s.t==='calc'&&!R.calcs[s.id]) bad(id+' unknown calc '+s.id);
    if(s.t==='growit'&&!R.calcs[s.calc]) bad(id+' unknown calc '+s.calc);
    if(s.t==='quote'&&!R.quotes[s.q]) bad(id+' unknown quote '+s.q);
    if(s.t==='teach'&&!s.lines) bad(id+' teach without lines');
  });
  // stageScenes
  if(!R.stageScenes[w.n]) bad('stageScenes missing week '+w.n); else R.groups.forEach(g=>{ if(!R.stageScenes[w.n][g.id]) bad('stageScenes['+w.n+']['+g.id+'] missing'); else { const ss=R.stageScenes[w.n][g.id]; if(!ss.story||!ss.choices||ss.choices.length!==2) bad('stageScenes['+w.n+']['+g.id+'] choices!=2 -> "Try the other choice" (1-o) breaks '+(ss.choices&&ss.choices.length)); }});
  if(R.week16&&R.week16[w.n]&&R.week16[w.n].length!==16) bad('week16['+w.n+'] length '+R.week16[w.n].length);
  if(!R.week16||!R.week16[w.n]) bad('week16 missing for week '+w.n);
});
console.log('week16 keys',Object.keys(R.week16));
// daily
R.daily.lessons.forEach((L,i)=>{ if(!L||!L.adv||!L.turn) bad('daily lesson '+(i+1)+' missing adv/turn'); if(L&&L.check&&(L.check.ans==null||L.check.ans>=L.check.opts.length)) bad('daily '+(i+1)+' check ans out of range'); if(L&&L.link==='credit'){} });
R.daily.matrix.forEach((row,i)=>{ if(row.length!==7) bad('matrix row '+i+' len '+row.length)});
console.log('weekFit keys',Object.keys(R.daily.weekFit||{}),'lanesOrder',R.daily.lanesOrder);
// ages
R.ages.forEach(a=>{ const g=R.groups.find(g=>g.ages.includes(a)); if(!g) bad('age '+a+' not in groups'); if(!R.stageTitles[a]) bad('age '+a+' no stageTitle'); const g16=R.ageGroupOf(a); if(!g16) bad('no g16 '+a); if(!(a in {})&&R.ageGroups16.indexOf(g16)<0) bad('g16 index'); });
console.log('ageGroups16',R.ageGroups16.length, R.ageGroups16.map(g=>g[0]+'-'+g[1]).join(' '));
console.log('groups ages',R.groups.map(g=>g.ages.length).join(','));
// bonuses
R.bonuses.forEach(b=>{ ['id','num','title','after','value','scenes','deliverable','sections','env','so','power','belief','problem','before','topic','sectionNote'].forEach(k=>{ if(b[k]==null) bad('bonus '+b.id+' missing '+k)}); console.log('bonus',b.id,b.num,'after',b.after,'value',b.value,'scenes',b.scenes.length,'types',b.scenes.map(s=>s.t).join(',').slice(0,160)); });
// questions / key
R.questions.forEach(q=>{ const k=R.key[q.id]; if(k==null) bad('no key for q'+q.id); if(q.type==='one'&&(k>=q.opts.length)) bad('key out of range q'+q.id); if(q.type==='many'&&k.some(x=>x>=q.opts.length)) bad('many key range q'+q.id); if(q.type==='order'&&k.length!==q.opts.length) bad('order key len q'+q.id); if(q.type==='match'&&(!q.left||!q.right||typeof k!=='object')) bad('match q'+q.id);});
console.log('bands cover 0..12:', [0,1,2,3,4,5,6,7,8,9,10,11,12].every(t=>R.bands.find(b=>t>=b[0]&&t<=b[1])));
// lab
const L=R.lab1040; Object.entries(L.profiles).forEach(([k,p])=>{ const agi=p.wages+p.interest, ti=Math.max(0,agi-R.tax2025.stdSingle); console.log('lab profile',k,'wages',p.wages,'int',p.interest,'withheld',p.withheld,'taxable',ti,'tax',R.tax2025.table(ti)); const row=R.tax2025.row(ti); [-50,0,50].forEach(d=>{ if(R.tax2025.table(row[0]+d)==null) bad('lab '+k+' tax table excerpt row '+(row[0]+d)+' null -> toLocaleString crash');});});
console.log('lab steps',L.steps.map(s=>s.key).join(','));
// credit
console.log('credit sections',R.creditReport.sections.length, 'each has ok opt', R.creditReport.sections.every(s=>s.opts.some(o=>o.ok)));
function norm(s){ return String(s||'').toLowerCase().replace(/[^a-z0-9$%. ]+/g,' ').replace(/\s+/g,' ').trim(); }
function nums(s){ return (String(s||'').match(/\d+(?:\.\d+)?/g)||[]).map(Number).sort((a,b)=>a-b).join(','); }
function pairs(it){
  if(!it || it.type!=='match' || !it.left || !it.ans) return '';
  const right={}; (it.right||[]).forEach(r=>right[r[0]]=norm(r[1]));
  return it.left.map(l=>norm(l[1])+'='+(right[it.ans[l[0]]]||it.ans[l[0]])).sort().join('|');
}
function addQ(list, where, it){
  if(!it || !it.q) return;
  list.push({ where, q: it.q, type: it.type||'', ans: it.ans, pairs: pairs(it), nums: nums(it.q), nans: (it.type==='num'||it.type==='fill') && typeof it.ans==='number'? it.ans : null });
}
const bank=[];
(R.questions||[]).forEach(q=>addQ(bank,'assessment '+q.id, Object.assign({}, q, { ans: R.key[q.id] })));
Object.keys(R.lessons||{}).forEach(n=>{
  (R.lessons[n].cards||[]).forEach((c,i)=>{
    if(c.q) addQ(bank,'W'+n+' '+c.k+' '+i,c);
    (c.items||[]).forEach((it,j)=>addQ(bank,'W'+n+' '+c.k+' '+i+'.'+j,it));
  });
});
Object.keys(R.practice||{}).forEach(n=>{
  ['practice','check'].forEach(half=>(R.practice[n][half]||[]).forEach((it,j)=>addQ(bank,'W'+n+' '+half+' '+j,it)));
});
(R.bonuses||[]).forEach(b=>(b.scenes||[]).forEach((sc,i)=>(sc.items||[]).forEach((it,j)=>addQ(bank,'bonus '+b.id+' '+i+'.'+j,it))));
const assess=bank.filter(x=>x.where.indexOf('assessment')===0);
const weekly=bank.filter(x=>x.where.indexOf('assessment')!==0);
for(let i=0;i<weekly.length;i++){
  for(let j=i+1;j<weekly.length;j++){
    const a=weekly[i], b=weekly[j];
    if(norm(a.q)===norm(b.q)) bad('duplicate question: '+a.where+' / '+b.where);
    else {
      const aw=new Set(norm(a.q).split(' ').filter(w=>w.length>3));
      const bw=norm(b.q).split(' ').filter(w=>w.length>3);
      const hit=bw.filter(w=>aw.has(w)).length;
      if(aw.size>=6 && hit>=Math.min(aw.size,bw.length)-1 && hit/Math.max(aw.size,1)>0.85 && (!a.nums || a.nums===b.nums)) bad('near-duplicate question: '+a.where+' / '+b.where);
    }
    if(a.nans!=null && a.nans===b.nans && a.nums && a.nums===b.nums && a.nums.split(',').length>=2) bad('same numbers and answer: '+a.where+' / '+b.where+' ('+a.nums+' -> '+a.nans+')');
    if(a.pairs && a.pairs===b.pairs) bad('duplicate match pairs: '+a.where+' / '+b.where);
  }
  assess.forEach(a=>{
    const b=weekly[i];
    if(norm(a.q)===norm(b.q)) bad('weekly question copies assessment: '+b.where);
    if(a.pairs && a.pairs===b.pairs) bad('weekly match copies assessment: '+b.where);
    if(b.nans!=null && a.nans===b.nans && a.nums && a.nums===b.nums && a.nums.split(',').length>=2) bad('weekly numbers copy assessment: '+b.where);
  });
}
function weekOf(where){ const m=/^W(\d+)/.exec(where); return m? m[1] : (where.indexOf('assessment')===0? 'assess' : where.indexOf('bonus')===0? 'bonus' : 'other'); }
function skillOf(it, where){
  if(it.skill) return it.skill;
  const q=norm(it.q);
  if(/what is |what does |which one is /.test(q)) return 'def:'+q.replace(/\d+/g,'#');
  if(it.type==='match') return 'match:'+pairs(it);
  return 'q:'+q.replace(/\d+(?:\.\d+)?/g,'#');
}
function templateOf(q){ return norm(q).replace(/\d+(?:\.\d+)?/g,'#'); }
const tagged=[];
function tagItem(where, it){
  if(!it || !it.q) return;
  tagged.push({ where, week: weekOf(where), skill: skillOf(it, where), template: templateOf(it.q), type: it.type||'', q: it.q, pairs: pairs(it) });
}
(R.questions||[]).forEach(q=>tagItem('assessment '+q.id, q));
Object.keys(R.lessons||{}).forEach(n=>{
  (R.lessons[n].cards||[]).forEach((c,i)=>{
    if(c.q) tagItem('W'+n+' '+c.k, c);
    (c.items||[]).forEach(it=>tagItem('W'+n+' '+c.k, it));
  });
});
Object.keys(R.practice||{}).forEach(n=>{
  ['practice','check'].forEach(half=>(R.practice[n][half]||[]).forEach(it=>tagItem('W'+n+' '+half, it)));
});
const byWeek={};
tagged.filter(x=>x.week!=='assess' && x.week!=='bonus' && x.week!=='other').forEach(x=>{
  const key=x.week+'|'+x.skill;
  byWeek[key]=byWeek[key]||[];
  byWeek[key].push(x);
});
Object.keys(byWeek).forEach(key=>{
  const rows=byWeek[key];
  const def=key.indexOf('|def:')>=0 || key.indexOf('|match:')>=0;
  const limit=def?1:2;
  if(rows.length>limit) bad('skill over limit ('+rows.length+'>'+limit+'): '+key+' :: '+rows.map(r=>r.where).join(', '));
});
const templates={};
tagged.filter(x=>x.week!=='assess').forEach(x=>{
  const key=x.week+'|'+x.template;
  templates[key]=templates[key]||[];
  templates[key].push(x);
});
Object.keys(templates).forEach(key=>{
  if(templates[key].length>1) bad('question template repeats: '+key+' :: '+templates[key].map(r=>r.where).join(', '));
});
const pairSeen={};
tagged.filter(x=>x.week!=='assess' && x.pairs).forEach(x=>{
  x.pairs.split('|').forEach(pair=>{
    const key=x.week+'|'+pair;
    if(pairSeen[key]) bad('match pair repeats in week '+x.week+': '+pair+' :: '+pairSeen[key]+' / '+x.where);
    else pairSeen[key]=x.where;
  });
});
const listPath=process.env.QLIST;
if(listPath){
  const lines=['# v5.9.37 question list',''];
  tagged.forEach(x=>lines.push('- ['+x.week+'] ['+x.skill+'] '+x.where+': '+x.q));
  fs.writeFileSync(listPath, lines.join('\n')+'\n');
}
const prePostSame=(R.questions||[]).length;
console.log('pre and post share', prePostSame, 'assessment questions on purpose');
console.log('question bank', bank.length, 'tagged', tagged.length);
console.log('ISSUES',issues.length); issues.forEach(i=>console.log(' -',i));
if(issues.length) process.exitCode=1;
