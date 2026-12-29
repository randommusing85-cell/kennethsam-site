const el=id=>document.getElementById(id), rows=[...document.querySelectorAll('.row')], key='ks-ml-v1';
let state={done:[],notes:''};
try{state=JSON.parse(localStorage.getItem(key))||state}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(state));if(el('saved'))el('saved').textContent='Saved on this device'}catch{el('total').textContent='Storage unavailable'}}
const slug=location.pathname.split('/').pop();
function refresh(){
el('total').textContent=state.done.length+' / 70 · My study';
if(el('done'))el('done').textContent=state.done.includes(slug)?'Completed ✓ · Undo':'Mark complete';
for(const r of rows)if(state.done.includes(r.getAttribute('href'))){r.classList.add('complete');r.querySelector('i').textContent='✓'}
}
refresh();
if(el('done'))el('done').onclick=()=>{state.done=state.done.includes(slug)?state.done.filter(x=>x!==slug):[...state.done,slug];refresh();save()};
if(el('notes')){el('notes').value=state.notes;el('notes').oninput=e=>{state.notes=e.target.value;save()}}
if(el('search')){
const next=rows.find(r=>!r.classList.contains('complete'));
if(next&&state.done.length){el('begin').href=next.href;el('begin').textContent='Continue learning →'}
el('search').oninput=e=>{
const q=e.target.value.trim().toLowerCase();
for(const r of rows)r.hidden=!(r.textContent+' '+r.parentElement.querySelector('h2').textContent).toLowerCase().includes(q);
for(const m of document.querySelectorAll('.module'))m.hidden=!m.querySelector('.row:not([hidden])');
el('empty').hidden=rows.some(r=>!r.hidden)
}}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})