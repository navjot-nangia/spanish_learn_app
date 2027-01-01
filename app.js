'use strict';
const $=s=>document.querySelector(s),topicScreen=$('#topics'),lesson=$('#lesson'),cards=$('#cards'),list=$('#topic-list'),welcome=$('#welcome');
const qaMode=/^\?qa=responsive(?:&sample=(\d+))?$/.exec(window.location?.search||'');
const storagePrefix=qaMode?'scroll-spanish.qa.':'scroll-spanish.';
const quickStart=$('#quick-start'),quickStartKey=storagePrefix+'level-start-seen';
if(quickStart){quickStart.hidden=false;try{quickStart.hidden=localStorage.getItem(quickStartKey)==='1'}catch{}}
function finishQuickStart(){if(!quickStart||quickStart.hidden)return;quickStart.hidden=true;try{localStorage.setItem(quickStartKey,'1')}catch{}}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TOPICS=['For you',...new Set(P.map(p=>p[3]))];
const topicArt={'For you':0,'Basics':1,'Café & food':12,'Getting around':28,'Small talk':29,'Feelings':38,'Making plans':44,'Agriculture & work':52,'Shopping':62,'Home & routine':60,'Travel':61};
const speaker='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4zM15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg>';
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
const check='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';
const reviewArrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg>';
const roundIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5"/></svg>';
const knowledgeKey=storagePrefix+'knowledge-v1';
let knowledge=Object.create(null);
try{Object.assign(knowledge,JSON.parse(localStorage.getItem(knowledgeKey)||'{}'))}catch{}
const phraseKey=i=>JSON.stringify([P[i][0],P[i][1]]);
// Match repeated Spanish phrases even when their English translation or punctuation differs.
const canonicalKeys=P.map(p=>p[0].normalize('NFC').toLocaleLowerCase('es').replace(/[\p{P}\p{S}]+/gu,' ').replace(/\s+/g,' ').trim());
const canonicalKey=i=>canonicalKeys[i];
const canonicalRatings=new Map();
for(let i=0;i<P.length;i++){
  const key=canonicalKey(i),value=knowledge[phraseKey(i)];
  if(value==='known'||(value==='review'&&canonicalRatings.get(key)!=='known'))canonicalRatings.set(key,value);
}
const rating=i=>canonicalRatings.get(canonicalKey(i));
let selected='For you',level='Easy',order=[],cursor=0,noticeTimer,flips=new WeakMap(),gesture=null,suppressClickUntil=0,roundStartKnown=0,completionNext=null;
const LEVELS=['Easy','Medium','Hard'];
const ROUND_SIZE=50;
function difficulty(p){
  const n=(p[0].match(/[\p{L}\p{N}]+/gu)||[]).length;
  return n>=10?'Hard':n<=4&&p[7]!=='Advanced'?'Easy':'Medium';
}
try{const l=localStorage.getItem(storagePrefix+'level');if(LEVELS.includes(l))level=l}catch{}
const matchingCache=new Map();
const matching=(topic,l)=>{
  const cacheKey=topic+'|'+l;if(matchingCache.has(cacheKey))return matchingCache.get(cacheKey);
  const seen=new Set();
  const result=P.map((_,i)=>i).filter(i=>{
    if((topic!=='For you'&&P[i][3]!==topic)||difficulty(P[i])!==l)return false;
    const key=canonicalKey(i);
    if(seen.has(key))return false;
    seen.add(key);return true;
  });
  matchingCache.set(cacheKey,result);return result;
};
const remaining=(topic,l)=>matching(topic,l).filter(i=>rating(i)!=='known');
function progress(topic=selected,l=level){
  const ids=matching(topic,l),left=ids.filter(i=>rating(i)!=='known').length;
  return {total:ids.length,known:ids.length-left,left};
}
function setLevel(l){level=l;try{localStorage.setItem(storagePrefix+'level',level)}catch{}}
function nextChoice(){
  const specificTopics=TOPICS.filter(t=>t!=='For you');
  const at=specificTopics.indexOf(selected);
  if(selected!=='For you'){
    const after=specificTopics.slice(at+1).concat(specificTopics.slice(0,at));
    const next=after.find(t=>remaining(t,level).length);
    if(next)return {topic:next,level};
  }
  const li=LEVELS.indexOf(level);
  for(const l of LEVELS.slice(li+1).concat(LEVELS.slice(0,li))){
    if(remaining('For you',l).length)return {topic:'For you',level:l};
  }
  return null;
}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// No random, positional, or topic fallback: scene assignments are audited per phrase.
function artIndex(i){const tile=SCENE_MATCHES[i];return Number.isInteger(tile)&&tile>=0&&tile<SCENE_LABELS.length?tile:null}
function lessonScene(i){
 const a=artIndex(i);if(a===null)return '';
 const b=SCENE_SECONDARY[i],day=SCENE_DAY[i];
 const companion=Number.isInteger(b)?'<span class="scene-companion" data-companion="'+b+'" style="'+artStyle(b)+'"></span>':'';
 const week=Number.isInteger(day)?'<span class="scene-week">'+['L','M','X','J','V','S','D'].map((d,j)=>'<span'+(j===day?' class="selected-day"':'')+'>'+d+'</span>').join('')+'</span>':'';
 return '<div class="scene" data-scene="'+a+'" style="'+artStyle(a)+'" aria-hidden="true">'+companion+week+'</div>';
}
const HD_SCENES={168:'graphic-168.webp',187:'graphic-187.webp',203:'aqui-estoy.webp',264:'graphic-264.webp',303:'graphic-303.webp'};
function artStyle(a){if(HD_SCENES[a])return '--atlas:url('+HD_SCENES[a]+');--pos:center;--atlas-size:cover';return '--atlas:url(atlas'+(Math.floor(a/16)+1)+'.webp);--pos:'+((a%4)*100/3)+'% '+(Math.floor((a%16)/4)*100/3)+'%'}
function notify(s,duration=2500){let e=$('#notice');e.textContent=s;e.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>e.classList.remove('show'),duration)}
function speak(i){if(!('speechSynthesis'in window)){notify('Spanish audio is unavailable on this device.');return}let voices=speechSynthesis.getVoices(),v=voices.find(v=>v.localService&&v.lang==='es-MX')||voices.find(v=>v.localService&&/^es/i.test(v.lang))||voices.find(v=>v.lang==='es-MX')||voices.find(v=>/^es/i.test(v.lang));try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(P[i][0].replace(/ \/ .*/,''));u.lang=v?.lang||'es-MX';if(v)u.voice=v;u.rate=.85;u.onerror=()=>notify('Spanish speech is unavailable. Check your device voice settings.');speechSynthesis.speak(u)}catch{notify('Spanish audio is unavailable.')}} 
function showTopics(){
  toggleHelp(false,false);clearGesture();if('speechSynthesis'in window)speechSynthesis.cancel();
  lesson.hidden=true;topicScreen.hidden=false;topicScreen.scrollTop=0;cards.innerHTML='';cursor=0;
  renderTopics();
}
function makeOrder(){
  const ids=remaining(selected,level);
  // Fifty distinct cards per round, with review cards mixed back only in a later round.
  const fresh=[...shuffle(ids.filter(i=>!rating(i)&&i<52)),...shuffle(ids.filter(i=>!rating(i)&&i>=52))];
  const review=shuffle(ids.filter(i=>rating(i)==='review'));
  const reviewCount=Math.min(review.length,Math.max(10,ROUND_SIZE-fresh.length),ROUND_SIZE);
  return [...fresh.slice(0,ROUND_SIZE-reviewCount),...review.slice(0,reviewCount)];
}
function updateProgress(){
  const p=progress(),label=$('#lesson-progress');
  if(label){label.innerHTML='<span class="progress-topic">'+esc(selected)+'</span><span class="progress-count">'+String(Math.min(cursor,order.length)).padStart(2,'0')+' / '+String(order.length).padStart(2,'0')+'</span>';label.setAttribute('aria-label',selected+', card '+Math.min(cursor,order.length)+' of '+order.length+', '+p.known+' learned');label.hidden=false;}
  const fill=$('#lesson-fill');if(fill){const completed=cards.firstElementChild?.classList.contains('completion')?order.length:Math.max(0,cursor-1);fill.style.width=(order.length?Math.min(100,completed/order.length*100):100)+'%';}
}
function beginRound(){
  clearGesture();order=makeOrder();cursor=0;roundStartKnown=progress().known;completionNext=null;renderNext();
}
function renderCompletion(){
  if('speechSynthesis'in window)speechSynthesis.cancel();
  const p=progress(),gained=p.known-roundStartKnown,complete=p.left===0;
  completionNext=complete?nextChoice():null;
  const title=complete?'Done':'Round complete';
  const message=complete?(p.total?'You have learned all '+p.total+' phrases in this topic.':'There are no phrases in this selection.'):'You practiced '+order.length+' '+(order.length===1?'phrase':'phrases')+' and learned '+gained+'. '+p.left+' left to practice.';
  const primary=complete?(completionNext?'<button class="completion-primary" data-act="next-topic">Continue to '+esc(completionNext.level!==level?completionNext.level:completionNext.topic)+' '+arrow+'</button>':'<p class="all-done">All available phrases are learned</p>'):'<button class="completion-primary" data-act="review-round">Start next '+Math.min(ROUND_SIZE,p.left)+'-phrase round '+arrow+'</button>';
  cards.innerHTML='<section class="completion" aria-labelledby="completion-title"><div class="completion-inner"><div class="completion-icon" aria-hidden="true">'+(complete?check:roundIcon)+'</div><p class="completion-kicker">'+esc(selected)+' · '+esc(level)+'</p><h2 id="completion-title">'+title+'</h2><p>'+esc(message)+'</p><div class="completion-progress"><div style="width:'+(p.total?Math.round(p.known/p.total*100):100)+'%"></div></div><p class="completion-count">'+p.known+' / '+p.total+' learned</p>'+primary+'<button class="completion-secondary" data-act="choose-topic">Choose another topic</button></div></section>';
  updateProgress();
}
function card(i){
  const chars=Math.max(P[i][0].length,P[i][1].length),font=chars>110?23:chars>75?25:chars>43?30:chars>25?36:44;
  return '<section class="flashcard" data-i="'+i+'" data-illustrated="'+(artIndex(i)!==null)+'" data-long="'+(difficulty(P[i])==='Hard')+'" data-rating="'+(rating(i)||'')+'"><div class="card-inner"><div class="phrase-row"><button class="listen" data-act="listen" aria-label="Listen to Spanish">'+speaker+'</button><button class="flip" data-act="flip" aria-label="Spanish: '+esc(P[i][0])+'. Tap to switch to English" aria-pressed="false" style="--phrase-max:'+font+'px"><span class="phrase-text" lang="es">'+esc(P[i][0])+'</span></button></div>'+lessonScene(i)+'</div><div class="swipe-feedback" aria-hidden="true"></div></section>'
}
function fitPhrase(){
  if(!window.requestAnimationFrame)return;
  window.requestAnimationFrame(()=>{
    const b=cards.firstElementChild?.querySelector('.flip');
    if(!b||!b.isConnected)return;
    const span=b.querySelector('.phrase-text');
    if(!span)return;
    b.style.fontSize='';
    let size=parseFloat(window.getComputedStyle(b).fontSize);
    while(span.scrollHeight>b.clientHeight+1&&size>12){size-=.5;b.style.fontSize=size+'px'}
  });
}
const helpButton=$('#lesson-help'),helpOverlay=$('#help-overlay'),closeHelp=$('#close-help');
function toggleHelp(open,restore=true){
  if(!helpOverlay||!helpButton)return;
  helpOverlay.hidden=!open;helpButton.setAttribute('aria-expanded',String(open));
  if(open){clearGesture();closeHelp?.focus?.();}else if(restore)helpButton.focus?.();
}
helpButton?.addEventListener('click',()=>toggleHelp(helpOverlay.hidden));
closeHelp?.addEventListener('click',()=>toggleHelp(false));
helpOverlay?.addEventListener('click',e=>{if(e.target===helpOverlay)toggleHelp(false)});
window.addEventListener?.('resize',fitPhrase);

function renderNext(){
  clearGesture();updateProgress();
  while(cursor<order.length&&rating(order[cursor])==='known')cursor++;
  if(cursor>=order.length){renderCompletion();return}
  if('speechSynthesis'in window)speechSynthesis.cancel();
  cards.innerHTML=card(order[cursor++]);updateProgress();fitPhrase();
}
function openTopic(t){clearGesture();finishQuickStart();selected=t;topicScreen.hidden=true;lesson.hidden=false;beginRound()}
function flip(c){let b=c.querySelector('.flip'),i=Number(c.dataset.i),english=b.getAttribute('aria-pressed')==='true',span=b.querySelector('span'),prior=flips.get(b);if(prior)clearTimeout(prior);b.classList.add('turning');const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;flips.set(b,setTimeout(()=>{let next=!english;span.textContent=P[i][next?1:0];span.setAttribute('lang',next?'en':'es');b.setAttribute('aria-pressed',String(next));b.setAttribute('aria-label',(next?'English: ':'Spanish: ')+span.textContent+'. Tap to switch to '+(next?'Spanish':'English'));b.classList.toggle('is-English',next);b.classList.remove('turning');flips.delete(b);fitPhrase()},reduce?0:160))}
function rate(c,value){
  if(!c||!c.isConnected||lesson.hidden||!c.classList.contains('flashcard')||c.dataset.advancing)return;
  if(value!=='known'&&value!=='review')return;
  c.dataset.advancing='1';
  const i=Number(c.dataset.i),key=phraseKey(i),canonical=canonicalKey(i);
  if(rating(i)==='known'){renderNext();return}
  knowledge[key]=value;
  canonicalRatings.set(canonical,value);
  let saved=true;
  try{localStorage.setItem(knowledgeKey,JSON.stringify(knowledge))}catch{saved=false}
  // Immediately render the next card; its CSS fade never locks input.
  renderNext();
  if(cards.firstElementChild?.classList.contains('flashcard')||!saved){
    notify((value==='known'?'I knew it':'Review after this round')+(saved?'':' · not saved on this device'),saved?650:2500);
  }
}
function clearGesture(){
  if(!gesture)return;
  const c=gesture.c;c.classList.remove('dragging');c.style.removeProperty('--drag-x');c.style.removeProperty('--drag-angle');c.removeAttribute('data-direction');
  gesture=null;
}
function swipeThreshold(){return Math.max(30,Math.min(54,cards.clientWidth*.12))}
cards.addEventListener('pointerdown',e=>{
  if(e.isPrimary===false||e.button>0||gesture)return;
  // A fresh finger-down is a real new interaction, not the synthetic click from the last swipe.
  suppressClickUntil=0;
  const c=e.target.closest('.flashcard');if(!c||c.dataset.advancing)return;
  gesture={id:e.pointerId,c,x:e.clientX,y:e.clientY,axis:null};
});
cards.addEventListener('pointermove',e=>{
  const g=gesture;if(!g||g.id!==e.pointerId)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.axis&&Math.max(Math.abs(dx),Math.abs(dy))>=6)g.axis=Math.abs(dx)>Math.abs(dy)*1.10?'x':'y';
  if(g.axis!=='x')return;
  if(e.cancelable)e.preventDefault();
  try{if(!cards.hasPointerCapture(e.pointerId))cards.setPointerCapture(e.pointerId)}catch{}
  g.c.classList.add('dragging');
  g.c.style.setProperty('--drag-x',dx*.84+'px');g.c.style.setProperty('--drag-angle',Math.max(-6,Math.min(6,dx/28))+'deg');
  g.c.dataset.direction=dx>0?'known':'review';
},{passive:false});
cards.addEventListener('pointerup',e=>{
  const g=gesture;if(!g||g.id!==e.pointerId)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y,ax=Math.abs(dx),ay=Math.abs(dy);
  // Measure release displacement even for a very fast flick without an intermediate move event.
  const horizontal=ax>=swipeThreshold()&&ax>ay*1.12;
  if(horizontal||Math.max(ax,ay)>10){suppressClickUntil=Date.now()+250;if(e.cancelable)e.preventDefault();}
  const c=g.c;clearGesture();
  if(horizontal)rate(c,dx>0?'known':'review');
});
cards.addEventListener('pointercancel',e=>{if(gesture?.id===e.pointerId)clearGesture()});
cards.addEventListener('lostpointercapture',e=>{if(gesture?.id===e.pointerId&&e.target===cards)clearGesture()});
function renderTopics(){
  $('#levels').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.level===level)));
  list.innerHTML=TOPICS.filter(t=>matching(t,level).length).map(t=>{
    const p=progress(t,level);
    return '<button class="topic-option" data-topic="'+esc(t)+'"><span class="topic-scene" style="'+artStyle(topicArt[t]??0)+'" aria-hidden="true"></span><span class="topic-label"><strong>'+esc(t)+'</strong><small>'+(p.left?p.left+' remaining · '+p.known+' learned':'Done')+'</small></span>'+arrow+'</button>';
  }).join('');
}
$('#levels').addEventListener('click',e=>{const b=e.target.closest('[data-level]');if(!b)return;setLevel(b.dataset.level);renderTopics()});
renderTopics();
list.addEventListener('click',e=>{const b=e.target.closest('[data-topic]');if(b)openTopic(b.dataset.topic)});
$('#back').addEventListener('click',showTopics);
cards.addEventListener('click',e=>{
  if(Date.now()<suppressClickUntil&&e.detail!==0)return;
  const a=e.target.closest('[data-act]')?.dataset.act;
  if(a==='review-round'){beginRound();return}
  if(a==='next-topic'&&completionNext){const next=completionNext;setLevel(next.level);openTopic(next.topic);return}
  if(a==='choose-topic'){showTopics();return}
  const c=e.target.closest('.flashcard');if(!c)return;
  
  if(a==='listen'){speak(Number(c.dataset.i));return}
  if(a==='flip'||e.target.closest('.scene'))flip(c)
});
document.addEventListener('keydown',e=>{if(lesson.hidden)return;if(helpOverlay&&!helpOverlay.hidden){if(e.key==='Escape'){e.preventDefault();toggleHelp(false)}return}if(e.key==='Escape')showTopics();if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();if(!e.repeat)rate(cards.firstElementChild,e.key==='ArrowRight'?'known':'review');}if(e.key==='ArrowDown'||e.key==='ArrowUp')e.preventDefault()});
function finishWelcome(){if(welcome.hidden)return;welcome.hidden=true;showTopics();
  if(qaMode?.[1]!==undefined){const i=Number(qaMode[1]);if(Number.isInteger(i)&&i>=0&&i<P.length){selected=P[i][3];level=difficulty(P[i]);topicScreen.hidden=true;lesson.hidden=false;order=[i];cursor=1;roundStartKnown=progress().known;cards.innerHTML=card(i);updateProgress();fitPhrase()}}
}
setTimeout(finishWelcome,matchMedia('(prefers-reduced-motion: reduce)').matches?100:1920);
welcome.addEventListener('click',finishWelcome,{once:true});
if('speechSynthesis'in window)speechSynthesis.getVoices();
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
