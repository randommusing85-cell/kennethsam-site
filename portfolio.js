(() => {
 const menu=document.getElementById('nav-toggle'), nav=document.getElementById('navlinks');
 if(menu&&nav){const set=open=>{nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');};menu.addEventListener('click',()=>set(menu.getAttribute('aria-expanded')!=='true'));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){set(false);menu.focus();}});}
 const filters=[...document.querySelectorAll('[data-project-filter]')], cards=[...document.querySelectorAll('#workgrid [data-cat]')];
 for(const button of filters){button.addEventListener('click',()=>{const selected=button.dataset.projectFilter;for(const b of filters){const on=b===button;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));}let n=0;for(const c of cards){c.hidden=!(selected==='all'||c.dataset.cat===selected);if(!c.hidden)n++;}const status=document.getElementById('filter-result');if(status)status.textContent=`${n} ${n===1?'project':'projects'} shown`;});}
})();
