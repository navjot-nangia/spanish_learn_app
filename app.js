'use strict';
const $=s=>document.querySelector(s),topicScreen=$('#topics'),lesson=$('#lesson'),cards=$('#cards'),list=$('#topic-list'),welcome=$('#welcome');
const quickStart=$('#quick-start'),quickStartKey='scroll-spanish.swipe-start-seen';
if(quickStart){quickStart.hidden=false;try{quickStart.hidden=localStorage.getItem(quickStartKey)==='1'}catch{}}
function finishQuickStart(){if(!quickStart||quickStart.hidden)return;quickStart.hidden=true;try{localStorage.setItem(quickStartKey,'1')}catch{}}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TOPICS=['For you',...new Set(P.map(p=>p[3]))];
const topicArt={'For you':0,'Basics':1,'Café & food':12,'Getting around':28,'Small talk':29,'Feelings':38,'Making plans':44,'Agriculture & work':52,'Shopping':62,'Home & routine':60,'Travel':61};
const speaker='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4zM15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg>';
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
const knowledgeKey='scroll-spanish.knowledge-v1';
let knowledge=Object.create(null);
try{Object.assign(knowledge,JSON.parse(localStorage.getItem(knowledgeKey)||'{}'))}catch{}
const phraseKey=i=>JSON.stringify([P[i][0],P[i][1]]);
const rating=i=>knowledge[phraseKey(i)];
let selected='For you',order=[],cursor=0,noticeTimer,flips=new WeakMap(),gesture=null,suppressClickUntil=0;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function artIndex(i){if(i<52)return i;let p=P[i],t=p[3],s=p[0].toLowerCase();if(t==='Café & food')return /café|té|leche|jugo|agua/.test(s)?12:16+i%5;if(t==='Agriculture & work')return /tractor|equipo|bomba/.test(s)?53:/riego/.test(s)?55:/cultivo|malezas|parcela|plantas|suelo|hileras|semillas|cosecha/.test(s)?52:54;if(t==='Getting around')return 21+i%8;if(t==='Feelings')return 38+i%6;if(t==='Making plans')return 44+i%8;if(t==='Shopping')return 62;if(t==='Travel')return 61+i%2;if(t==='Home & routine')return 60+i%4;return topicArt[t]??0}
function artStyle(a){return '--atlas:url(atlas'+(Math.floor(a/16)+1)+'.webp);--pos:'+((a%4)*100/3)+'% '+(Math.floor((a%16)/4)*100/3)+'%'}
function notify(s){let e=$('#notice');e.textContent=s;e.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>e.classList.remove('show'),2500)}
function speak(i){if(!('speechSynthesis'in window)){notify('Spanish audio is unavailable on this device.');return}let voices=speechSynthesis.getVoices(),v=voices.find(v=>v.localService&&v.lang==='es-MX')||voices.find(v=>v.localService&&/^es/i.test(v.lang))||voices.find(v=>v.lang==='es-MX')||voices.find(v=>/^es/i.test(v.lang));try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(P[i][0].replace(/ \/ .*/,''));u.lang=v?.lang||'es-MX';if(v)u.voice=v;u.rate=.85;u.onerror=()=>notify('Spanish speech is unavailable. Check your device voice settings.');speechSynthesis.speak(u)}catch{notify('Spanish audio is unavailable.')}} 
function showTopics(){gesture=null;if('speechSynthesis'in window)speechSynthesis.cancel();lesson.hidden=true;topicScreen.hidden=false;topicScreen.scrollTop=0;cards.innerHTML='';cursor=0}
function makeOrder(){
  const ids=P.map((_,i)=>i).filter(i=>selected==='For you'||P[i][3]===selected);
  return [...shuffle(ids.filter(i=>rating(i)==='review')), ...shuffle(ids.filter(i=>!rating(i)&&i<52)), ...shuffle(ids.filter(i=>!rating(i)&&i>=52)), ...shuffle(ids.filter(i=>rating(i)==='known'))];
}
function card(i){return '<section class="flashcard" data-i="'+i+'" data-rating="'+(rating(i)||'')+'"><div class="card-inner"><div class="phrase-row"><button class="listen" data-act="listen" aria-label="Listen to Spanish">'+speaker+'</button><button class="flip" data-act="flip" aria-label="Spanish: '+esc(P[i][0])+'. Tap to switch to English" aria-pressed="false"><span>'+esc(P[i][0])+'</span></button><span aria-hidden="true"></span></div><div class="scene" style="'+artStyle(artIndex(i))+'" aria-hidden="true"></div><div class="rating-actions" aria-label="Rate this phrase"><button class="rate review" data-act="review" aria-pressed="'+(rating(i)==='review')+'"><span aria-hidden="true">↶</span> Still learning</button><button class="rate known" data-act="known" aria-pressed="'+(rating(i)==='known')+'">I knew it <span aria-hidden="true">✓</span></button></div></div><div class="swipe-feedback" aria-hidden="true"></div></section>'}
function appendBatch(){if(cursor>=order.length){order=makeOrder();cursor=0}if(!order.length)return;let next=order.slice(cursor,cursor+16);cursor+=next.length;cards.insertAdjacentHTML('beforeend',next.map(card).join(''))}
function openTopic(t){gesture=null;finishQuickStart();selected=t;topicScreen.hidden=true;lesson.hidden=false;cards.innerHTML='';cards.scrollTop=0;order=makeOrder();cursor=0;appendBatch();if(cards.children.length<4)appendBatch();cards.scrollTop=0}
function flip(c){let b=c.querySelector('.flip'),i=Number(c.dataset.i),english=b.getAttribute('aria-pressed')==='true',span=b.querySelector('span'),prior=flips.get(b);if(prior)clearTimeout(prior);b.classList.add('turning');const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;flips.set(b,setTimeout(()=>{let next=!english;span.textContent=P[i][next?1:0];b.setAttribute('aria-pressed',String(next));b.setAttribute('aria-label',(next?'English: ':'Spanish: ')+span.textContent+'. Tap to switch to '+(next?'Spanish':'English'));b.classList.toggle('is-English',next);b.classList.remove('turning');flips.delete(b)},reduce?0:125))}
function rate(c,value){
  if(!c||!c.isConnected||lesson.hidden||c.dataset.advancing)return;
  const i=Number(c.dataset.i),key=phraseKey(i);
  knowledge[key]=value;
  let saved=true;try{localStorage.setItem(knowledgeKey,JSON.stringify(knowledge))}catch{saved=false}
  for(const other of cards.querySelectorAll('.flashcard[data-i="'+i+'"]')){
    other.dataset.rating=value;
    other.querySelectorAll('.rate').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.act===value)));
  }
  // Revisit difficult phrases after a few intervening cards, not immediately.
  if(value==='review'){
    while(!c.nextElementSibling?.nextElementSibling?.nextElementSibling?.nextElementSibling)appendBatch();
    let after=c;
    for(let n=0;n<4&&after.nextElementSibling;n++)after=after.nextElementSibling;
    let existing=c.nextElementSibling,near=false;
    for(let n=0;n<4&&existing;n++,existing=existing.nextElementSibling)if(Number(existing.dataset.i)===i)near=true;
    if(!near)after.insertAdjacentHTML('afterend',card(i));
  }
  if(!c.nextElementSibling)appendBatch();
  const next=c.nextElementSibling;
  c.dataset.advancing='1';
  c.classList.remove('dragging');
  c.style.setProperty('--drag-x',value==='known'?'105vw':'-105vw');
  c.style.setProperty('--drag-angle',value==='known'?'10deg':'-10deg');
  c.classList.add('rated');
  notify((value==='known'?'✓ I knew it':'↶ Added to review')+(saved?'':' · not saved on this device'));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(()=>{
    if(!c.isConnected)return;
    // Only advance if the user is still viewing this card.
    if(next?.isConnected&&Math.abs(cards.scrollTop-c.offsetTop)<cards.clientHeight*.55)cards.scrollTo({top:next.offsetTop,behavior:reduced?'auto':'smooth'});
    c.classList.remove('rated');c.style.removeProperty('--drag-x');c.style.removeProperty('--drag-angle');delete c.dataset.advancing;
  },reduced?0:180);
}
function clearGesture(){
  if(!gesture)return;
  const c=gesture.c;c.classList.remove('dragging');c.style.removeProperty('--drag-x');c.style.removeProperty('--drag-angle');c.removeAttribute('data-direction');
  gesture=null;
}
cards.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||e.target.closest('.rating-actions'))return;
  const c=e.target.closest('.flashcard');if(!c||c.dataset.advancing)return;
  gesture={id:e.pointerId,c,x:e.clientX,y:e.clientY,axis:null};
});
cards.addEventListener('pointermove',e=>{
  const g=gesture;if(!g||g.id!==e.pointerId)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.axis&&Math.max(Math.abs(dx),Math.abs(dy))>12)g.axis=Math.abs(dx)>Math.abs(dy)*1.25?'x':'y';
  if(g.axis==='y'){clearGesture();return}
  if(g.axis!=='x')return;
  if(e.pointerType==='mouse'&&!g.c.hasPointerCapture(e.pointerId))g.c.setPointerCapture(e.pointerId);
  g.c.classList.add('dragging');
  g.c.style.setProperty('--drag-x',dx*.72+'px');g.c.style.setProperty('--drag-angle',Math.max(-8,Math.min(8,dx/22))+'deg');
  g.c.dataset.direction=dx>0?'known':'review';
});
cards.addEventListener('pointerup',e=>{
  const g=gesture;if(!g||g.id!==e.pointerId)return;
  const dx=e.clientX-g.x;
  if(g.axis==='x'){
    suppressClickUntil=Date.now()+500;
    if(Math.abs(dx)>=Math.min(95,cards.clientWidth*.22)){
      const c=g.c;clearGesture();rate(c,dx>0?'known':'review');return;
    }
  }
  clearGesture();
});
cards.addEventListener('pointercancel',clearGesture);
cards.addEventListener('lostpointercapture',e=>{if(gesture&&e.target===gesture.c)clearGesture()});
list.innerHTML=TOPICS.map(t=>'<button class="topic-option" data-topic="'+esc(t)+'"><span class="topic-scene" style="'+artStyle(topicArt[t]??0)+'" aria-hidden="true"></span><strong>'+esc(t)+'</strong>'+arrow+'</button>').join('');
list.addEventListener('click',e=>{const b=e.target.closest('[data-topic]');if(b)openTopic(b.dataset.topic)});
$('#back').addEventListener('click',showTopics);
cards.addEventListener('click',e=>{if(Date.now()<suppressClickUntil&&e.detail!==0)return;let c=e.target.closest('.flashcard');if(!c)return;let a=e.target.closest('[data-act]')?.dataset.act;if(a==='known'||a==='review'){rate(c,a);return}if(a==='listen'){speak(Number(c.dataset.i));return}if(a==='flip'||e.target.closest('.scene'))flip(c)});
cards.addEventListener('scroll',()=>{if(cards.scrollTop+cards.clientHeight*4>=cards.scrollHeight)appendBatch();if(cards.children.length>75&&cards.scrollTop>cards.clientHeight*40){let before=cards.scrollTop,removed=0;while(cards.children.length>55&&removed<20){let first=cards.firstElementChild;before-=first.getBoundingClientRect().height;first.remove();removed++}cards.scrollTop=Math.max(0,before)}},{passive:true});
document.addEventListener('keydown',e=>{if(lesson.hidden)return;if(e.key==='Escape')showTopics();if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const c=[...cards.children].find(c=>Math.abs(c.offsetTop-cards.scrollTop)<cards.clientHeight*.5);rate(c,e.key==='ArrowRight'?'known':'review');}if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();cards.scrollBy({top:(e.key==='ArrowDown'?1:-1)*cards.clientHeight,behavior:'smooth'})}});
function finishWelcome(){if(welcome.hidden)return;welcome.hidden=true;showTopics()}
setTimeout(finishWelcome,matchMedia('(prefers-reduced-motion: reduce)').matches?100:1920);
welcome.addEventListener('click',finishWelcome,{once:true});
if('speechSynthesis'in window)speechSynthesis.getVoices();
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
