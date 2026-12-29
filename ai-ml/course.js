const script=document.createElement('script');
script.src='checks.js';
script.onload=()=>{
 if(window.startSync)return init();
 const syncScript=document.createElement('script');
 syncScript.src='drive.js?v=notes3';
 syncScript.onload=syncScript.onerror=init;
 document.head.append(syncScript);
};
document.head.append(script);
function init(){
const el=id=>document.getElementById(id),rows=[...document.querySelectorAll('.row')],key='ks-ml-v1';
const bank=window.courseChecks,ids=Object.keys(bank);
const slug=location.pathname.split('/').pop();
const lesson=ids.find(id=>id===slug||bank[id][0]===slug);
const style=document.createElement('style');
style.textContent=`
.check,#sync,#dashboard{background:#151518;border:1px solid #36363c;padding:clamp(16px,4vw,32px);margin:28px 0;border-radius:14px}
.check h2,#dashboard h2,#sync h2{margin-top:8px}
.check button,#sync button{border-radius:6px;padding:13px 22px}
.check button+button{margin-left:10px}
.check button:disabled{opacity:.7;cursor:default}
.check button[aria-pressed=true]{outline:2px solid white;outline-offset:3px}
.check .wrong{background:#ffb69f}
.check .question{font-size:1.25em;font-weight:bold;line-height:1.35}
.check .feedback{padding-left:16px;border-left:3px solid #cf0}
.check .feedback.miss{border-color:#ffb69f}
.check a{display:inline-block;margin:12px 14px 0 0}
progress{accent-color:#cf0;width:100%;height:12px}
#dashboard a{display:block;padding-top:14px}
.row i{font-size:14px;flex-shrink:0}
#message,#saved{color:#cf0}
`;
document.head.append(style);
function read(){
 try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}
}
let state={done:[],notes:'',scores:{},marks:{},attempts:{},...read()};
let redraw=()=>{}, schedule=()=>{};
function remember(quiz=false){
 if(!lesson)return;
 state.last={page:slug,quiz,time:Date.now()};
}
function save(localOnly=false){
 if(!localOnly)schedule();
 try{localStorage.setItem(key,JSON.stringify(state));if(el('saved'))el('saved').textContent='Saved on this device';return true}
 catch{el('total').textContent='Storage unavailable';if(el('saved'))el('saved').textContent='Unable to save changes';return false}
}
function summary(group){
 const count=group.filter(id=>state.done.includes(id)).length;
 const passed=group.filter(id=>state.scores[id]===2).length;
 return count+' / '+group.length+' complete · '+passed+' / '+group.length+' perfect quizzes';
}
function refresh(){
 el('total').textContent=state.done.length+' / 70 · My study';
 if(el('done'))el('done').textContent=state.done.includes(slug)?'Completed ✓ · Undo':'Mark complete';
 for(const r of rows){
   const id=r.getAttribute('href'),score=state.scores[id];
   r.classList.toggle('complete',state.done.includes(id));
   r.querySelector('i').textContent=(score!=null?score+'/2 · ':'')+(state.done.includes(id)?'✓':'↗');
 }
 for(const m of document.querySelectorAll('.module')){
   const group=[...m.querySelectorAll('.row')].map(r=>r.getAttribute('href'));
   m.querySelector('small').textContent='MODULE 0'+m.id.slice(1)+' · '+summary(group);
 }
 const resume=state.last&&ids.some(id=>id===state.last.page||bank[id][0]===state.last.page)
   ?state.last.page+(state.last.quiz?'#quick-check':''):null;
 const pending=ids.find(id=>!state.done.includes(id));
 const target=resume&&state.done.includes(state.last.page)&&!state.last.quiz&&pending?pending:resume||pending;
 if(el('begin')&&target){
   el('begin').href=target;
   el('begin').textContent=resume&&target===resume?'Resume where you left off →':state.done.length?'Continue learning →':'Start learning ↗';
 }
 if(el('dashboard')){
   const names=['Foundations','Classical ML','Deep learning','Transformers','AI engineering','Production ML'];
   el('dashboard').innerHTML='<h2>Your progress</h2>'+summary(ids)+names.map((n,i)=>{
     const group=ids.filter(id=>id.startsWith('lessons-module-0'+(i+1)));
     return '<a href="index.html#m'+(i+1)+'">'+n+' →</a><progress aria-label="'+n+'" max="'+group.length+'" value="'+group.filter(id=>state.done.includes(id)).length+'"></progress>'+summary(group)
   }).join('');
   const review=ids.find(id=>state.scores[id]<2);
   const next=target;
   if(review)el('dashboard').innerHTML+='<a href="'+bank[review][0]+'">Retry a missed quiz →</a>';
   if(next)el('dashboard').innerHTML+='<a href="'+next+'">Resume studying →</a>';
 }
}
refresh();
if(el('done'))el('done').onclick=()=>{
 const on=!state.done.includes(slug);
 state.done=on?[...state.done,slug]:state.done.filter(id=>id!==slug);
 state.marks[slug]={on,time:Date.now()};
 remember();refresh();save();
};
if(el('notes')){
 el('notes').value=state.notes;
 el('notes').oninput=e=>{state.notes=e.target.value;save(true);window.queueNotes?.()};
}
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){Object.assign(state,read());redraw();refresh();if(el('notes')&&document.activeElement!==el('notes'))el('notes').value=state.notes}});
if(lesson){
 const [written,yes,no,why]=bank[lesson];
 const box=document.createElement('section');
 box.className='check';
 box.id='quick-check';
 box.setAttribute('aria-label','Interactive quiz');
 const article=document.querySelector('article');
 if(slug===written)article.querySelector('h1').after(box);
 else{
   article.querySelector('#done').closest('nav').before(box);
   const jump=document.createElement('a');
   jump.href='#quick-check';jump.textContent='Quick check ↓';
   article.querySelector('nav').prepend(jump);
 }
 function draw(focus=false){
   const a=state.attempts[lesson]||={order:Math.random()<.5?[0,1]:[1,0],answers:[]};
   const i=a.answers.length;
   const points=a.answers.filter((choice,k)=>choice===a.order[k]).length;
   const best=state.scores[lesson];
   box.innerHTML='<small>QUICK CHECK · '+(best==null?'2 QUESTIONS':'BEST '+best+'/2')+'</small><progress aria-label="Questions answered" max="2" value="'+i+'"></progress>';
   if(i===2){
     box.innerHTML+='<h2 tabindex="-1">'+points+'/2 · '+(points===2?'Well done':'Review and retry')+'</h2><p>'+why+'</p><button>Try again</button><br><a href="'+lesson+'">Review lesson</a><a href="'+written+'#written">Written practice</a><a href="study.html">My study →</a>';
     box.querySelector('button').onclick=()=>{delete state.attempts[lesson];draw(true);state.attempts[lesson].time=Date.now();remember(true);save()};
   }else{
     const correct=a.order[i];
     box.innerHTML+='<h2 tabindex="-1">Question '+(i+1)+' of 2</h2><p class="question">'+[yes,no][correct]+'</p><button>True</button><button>False</button><div role="status"></div>';
     const buttons=[...box.querySelectorAll('button')];
     buttons.forEach((btn,j)=>btn.onclick=()=>{
       buttons.forEach(b=>b.disabled=true);
       btn.setAttribute('aria-pressed','true');
       const ok=j===correct;
       if(!ok)btn.className='wrong';
       a.answers.push(j);a.time=Date.now();remember(true);
       if(i===1)state.scores[lesson]=Math.max(best||0,points+Number(ok));
       refresh();save();
       box.querySelector('[role=status]').innerHTML='<p class="feedback '+(ok?'':'miss')+'"><strong>'+(ok?'Correct. ':'The answer is '+['true','false'][correct]+'. ')+'</strong>'+why+'</p>';
       const next=document.createElement('button');
       next.textContent=i?'See score →':'Next question →';
       next.onclick=()=>draw(true);box.append(next);next.focus({preventScroll:true});
     });
   }
   if(focus)box.querySelector('h2').focus();
 }
 if(slug===written&&box.nextElementSibling)box.nextElementSibling.id='written';
 redraw=()=>draw();
 draw();
 remember(location.hash==='#quick-check'||slug===written);
 save(true);
 if(location.hash==='#quick-check'||location.hash==='#written')document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
if(!window.startSync&&el('message'))el('message').textContent='Drive unavailable. Reload to reconnect.';
if(window.startSync)schedule=startSync(state,ids,save,refresh,()=>{
 if(lesson)redraw();
},lesson);
if(el('search')){
el('search').oninput=e=>{
const q=e.target.value.trim().toLowerCase();
for(const r of rows)r.hidden=!(r.textContent+' '+r.parentElement.querySelector('h2').textContent).toLowerCase().includes(q);
for(const m of document.querySelectorAll('.module'))m.hidden=!m.querySelector('.row:not([hidden])');
el('empty').hidden=rows.some(r=>!r.hidden)
}}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
}
