(()=>{
'use strict';
const data=window.PORTFOLIO, $=s=>document.querySelector(s), gallery=$('.gallery'), modal=$('dialog'), detail=$('.detail');
const el=(tag,cls='',str='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=str;return n};
const icons={
 moon:'<path d="M20.7 14.3A9 9 0 0 1 9.7 3.2a9 9 0 1 0 11 11.1Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3"/>',
 close:'<path d="M6 6l12 12M6 18 18 6"/>',
 launch:'<path d="M9 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4M14 3h7v7M21 3 10 14"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>'
};
function icon(key){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>'}
function link(text,href,cls=''){const a=el('a',cls,text);if(/^https?:\/\//i.test(href)){a.href=href;a.target='_blank';a.rel='noopener noreferrer'}return a}
function picture(src,alt=''){const i=el('img');i.alt=alt;i.src=src;return i}
function pref(k){try{return localStorage.getItem(k)}catch{return null}}
function save(k,v){try{localStorage.setItem(k,v)}catch{}}
$('#handle').textContent=data.handle;
$('h1').textContent=data.tagline;
$('#intro').textContent=data.intro;
$('[data-github]').href=link('',data.github).href;
$('#copyright').textContent='© '+new Date().getFullYear()+' '+data.name;
if(pref('portfolio-work-menu-v1')==='1')$('nav').append(link('Черновик','https://vladislav-work-draft.vladislavmitro.chatgpt.site/','private'));
function theme(){const dark=document.documentElement.dataset.theme==='dark';$('#theme').innerHTML=icon(dark?'sun':'moon');$('#theme').setAttribute('aria-label',dark?'Светлая тема':'Тёмная тема');$('meta[name=theme-color]').content=dark?'#171521':'#faf9ff'}
theme();$('#theme').onclick=()=>{const v=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=v;save('vm-theme',v);theme()};
const categories={all:'Все',games:'Игры',useful:'Инструменты',training:'Тренинги',sites:'Сайты и лендинги'};
const screens={forge:'forge-20261201.jpg','onlimit-gaming':'onlimit-gaming-20261201.jpg','moscow-pocket':'moscow-pocket-20261201.jpg',voice:'voice-20261201.jpg',workshop:'workshop-20261201.jpg',tick:'tick-20261201.jpg','sergey-mitrofanov':'sergey-mitrofanov-preview.jpg'};
function cover(p){
 const c=el('div','poster art-'+p.id);c.setAttribute('aria-hidden','true');
 switch(p.id){
 case 'onlimit-gaming':c.append(picture('gallery/onlimit.webp'));break;
 case 'forge':c.append(picture('gallery/dice.webp'));break;
 case 'moscow-pocket':for(const n of ['vdnh','city','basil'])c.append(picture('gallery/'+n+'.webp'));break;
 case 'tick':c.append(picture('tick-original.svg'));break;
 case 'voice':{const wave=el('div','wave');for(let i=0;i<39;i++){const bar=el('i');bar.style.height=(9+Math.pow(Math.sin(i*.22+.5),2)*(25+Math.cos(i*.84)*16+Math.sin(i*2.7)*10+41*Math.sin(i/38*Math.PI)))+'%';wave.append(bar)}c.append(wave,el('b','','голос'));break}
 case 'workshop':c.append(el('span','paper'),el('span','paper'),el('b','','м'));break;
 case 'sergey-mitrofanov':c.append(picture(screens[p.id]));break;
 default:c.append(el('b','initial',p.title.slice(0,1)));
 }return c
}
function item(p){
 const article=el('article','project'), more=el('a','more');more.href='#/project/'+encodeURIComponent(p.id);more.setAttribute('aria-label','Подробнее о проекте «'+p.title+'»');
 const name=el('div','caption');name.append(el('h3','',p.title),el('p','',p.subtitle));more.append(cover(p),name);
 const open=link('',p.url,'icon launch');open.setAttribute('aria-label',p.cta+' — '+p.title);open.title=p.cta;open.innerHTML=icon('launch');article.append(more,open);return article
}
const projects=data.projects;
for(const p of projects)gallery.append(item(p));
function filter(category){
 let count=0;[...gallery.children].forEach((a,i)=>{a.hidden=category!=='all'&&projects[i].category!==category;if(!a.hidden)count++});
 for(const b of $('.filters').children)b.setAttribute('aria-pressed',String(b.dataset.category===category));
 $('#status').textContent='Проектов в подборке — '+count
}
for(const [id,title] of Object.entries(categories)){
 if(id!=='all'&&!projects.some(p=>p.category===id))continue;
 const b=el('button','filter',title);b.dataset.category=id;b.onclick=()=>filter(id);$('.filters').append(b)
}
filter('all');
function view(mode){gallery.classList.toggle('rows',mode==='list');for(const b of $('.views').children)b.setAttribute('aria-pressed',String(mode===b.id))}
for(const b of $('.views').children){b.innerHTML=icon(b.id);b.onclick=()=>{save('vm-view',b.id);view(b.id)}}
view(pref('vm-view')==='list'?'list':'grid');
function addTitle(title){const h=el('h2','',title);h.id='modal-title';detail.append(h)}
function about(){
 addTitle(data.aboutTitle);detail.append(el('p','lead',data.about),el('p','',data.approach));
 for(const t of data.traits)detail.append(el('h3','',t.title),el('p','',t.text));
 detail.append(link('GitHub',data.github,'primary'))
}
function project(p){
 addTitle(p.title);detail.append(el('p','lead',p.description));
 const actions=el('div','actions'),copy=el('button','copy','Скопировать ссылку');copy.insertAdjacentHTML('afterbegin',icon('copy'));copy.setAttribute('aria-live','polite');
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(location.href);copy.textContent='Ссылка скопирована'}catch{const input=el('input');input.readOnly=true;input.value=location.href;input.setAttribute('aria-label','Ссылка на проект');copy.replaceWith(input);input.select()}};
 actions.append(link(p.cta,p.url,'primary'),copy);detail.append(actions);
 if(Object.hasOwn(screens,p.id)){const img=picture(screens[p.id],p.id==='forge'?'Выбор системы в Character Forge':'Интерфейс проекта «'+p.title+'»');img.className='screen';detail.append(img)}
 if(p.details?.length){const list=el('ul');for(const d of p.details)list.append(el('li','',d));detail.append(list)}
 if(p.tags?.length)detail.append(el('p','tags',p.tags.join(' · ')));
 if(p.source)detail.append(link('Исходный код на GitHub',p.source,'source'))
}
function route(){
 const hash=location.hash;const p=projects.find(x=>hash==='#/project/'+encodeURIComponent(x.id));
 if(!p&&hash!=='#/about'){if(modal.open)modal.close();document.title=data.name+' — проекты';if(hash==='#/')window.scrollTo(0,0);if(hash==='#projects')$('#projects').scrollIntoView();return}
 detail.replaceChildren();if(p)project(p);else about();document.title=(p?.title||data.aboutTitle)+' — '+data.name;
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function close(){if(history.state?.overlay)history.back();else{history.replaceState(null,'','#/');modal.close();document.title=data.name+' — проекты'}}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
 const h=a.getAttribute('href')||'';if(h.startsWith('#/project/')||h==='#/about'){e.preventDefault();history.pushState({overlay:true},'',h);route()}
 else if(h==='#/'&&location.hash===h)window.scrollTo(0,0)
});
$('.close').innerHTML=icon('close');$('.close').onclick=close;
modal.oncancel=e=>{e.preventDefault();close()};
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}};
window.addEventListener('hashchange',route);route();
})();