'use strict';
const $=s=>document.querySelector(s), main=$('#main'), chips=$('#chips'), bottom=$('#bottom');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const saved=new Set(read('ss-saved',[])), learned=new Set(read('ss-learned',[])), reviews=read('ss-reviews-v2',{}), daily=read('ss-daily-v2',{}), prefs=read('ss-prefs-v2',{goal:10,voice:'es-MX',rate:.85,level:'All levels'});
let page='feed',topic='For you',feedIds=[],cursor=0,feedMode='feed',toastTimer,recorder,recordStream,recordUrl;
const TOPICS=['For you',...new Set(P.map(p=>p[3]))];
const today=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const dayAgo=n=>{let d=new Date();d.setDate(d.getDate()-n);return today(d)};
const countDay=k=>(daily[k]?.ids||[]).length;
const streak=()=>{let n=0,offset=countDay(today())?0:1;while(countDay(dayAgo(n+offset)))n++;return n};
const due=i=>!reviews[i]||reviews[i].next<=Date.now();
const reviewDue=()=>Object.keys(reviews).map(Number).filter(i=>P[i]&&due(i));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const level=i=>P[i][7]||'Beginner';
function log(i,quality){let k=today(),d=daily[k]??={ids:[],correct:0,answers:0};if(!d.ids.includes(i))d.ids.push(i);
 if(quality!==undefined){d.answers++;if(quality)d.correct++;let r=reviews[i]||{box:0};r.box=quality?Math.min(r.box+1,5):0;r.next=Date.now()+[0,1,3,7,14,30][r.box]*864e5;reviews[i]=r;store('ss-reviews-v2',reviews)}store('ss-daily-v2',daily);updateHeader()}
const I={
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 brain:'<path d="M12 4v16M12 6C8 1 3 4 5 9c-4 1-3 8 1 8 0 4 5 5 6 1M12 6c4-5 9-2 7 3 4 1 3 8-1 8 0 4-5 5-6 1M5 9l3 2m11-2-3 2"/>',
 bookmark:'<path d="M6 4h12v17l-6-4-6 4z"/>', chart:'<path d="M4 20h16M7 16v-5m5 5V5m5 11V8"/>',
 sound:'<path d="M11 5 6 9H2v6h4l5 4zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"/>',
 check:'<path d="m5 12 5 5 9-10"/>', arrow:'<path d="m9 18 6-6-6-6"/>'
};
const icon=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>';
const navs=[['feed','home','Feed'],['explore','grid','Explore'],['practice','brain','Practice'],['saved','bookmark','Saved'],['progress','chart','Progress']];
const topicArt={'Basics':0,'Café & food':12,'Getting around':28,'Small talk':29,'Feelings':38,'Making plans':44,'Agriculture & work':52,'Shopping':62,'Home & routine':60,'Travel':61};
function artIndex(i){if(i<52)return i;let p=P[i],t=p[3],s=p[0].toLowerCase();
 if(t==='Café & food')return /café|té|leche|jugo|agua/.test(s)?12:16+(i%5);
 if(t==='Agriculture & work')return /tractor|equipo|bomba/.test(s)?53:/riego/.test(s)?55:/cultivo|malezas|parcela|plantas|suelo|hileras|semillas|cosecha/.test(s)?52:54;
 if(t==='Getting around')return 21+(i%8);
 if(t==='Feelings')return 38+(i%6);
 if(t==='Making plans')return 44+(i%8);
 if(t==='Shopping')return 62;
 if(t==='Travel')return 61+(i%2);
 if(t==='Home & routine')return 60+(i%4);
 return topicArt[t]??0}
function scene(a){let x=a%4,y=Math.floor((a%16)/4),sheet=Math.floor(a/16)+1;return '<div class="scene square" aria-hidden="true" style="--atlas:url(atlas'+sheet+'.webp);--pos:'+(x*100/3)+'% '+(y*100/3)+'%"></div>'}
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2200)}
function updateHeader(){$('#streak').textContent=streak()}
function voiceSpeak(t,rate=prefs.rate){if(!('speechSynthesis'in window)){toast('Audio is not available in this browser.');return}const voices=speechSynthesis.getVoices(),local=voices.filter(v=>v.localService),v=local.find(v=>v.lang===prefs.voice)||local.find(v=>v.lang.startsWith('es'))||null;
 if(!v){toast('No on-device Spanish voice is installed. Enable a Spanish system voice.');return}
 speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t.replace(/ \/ .*/,''));u.voice=v;u.lang=v.lang;u.rate=rate;u.onerror=()=>toast('Spanish audio could not play.');speechSynthesis.speak(u)}
function header(){chips.innerHTML=(page==='feed'?TOPICS.map(t=>'<button data-topic="'+esc(t)+'" aria-pressed="'+(t===topic)+'">'+esc(t)+'</button>').join(''):'<button data-nav="feed">← Back to feed</button><button data-nav="'+page+'" aria-pressed="true">'+navs.find(n=>n[0]===page)[2]+'</button>');
 bottom.innerHTML=navs.map(([p,i,n])=>'<button data-nav="'+p+'" '+(p===page?'aria-current="page"':'')+'><span class="navicon">'+icon(i)+'</span>'+n+'</button>').join('');updateHeader()}
function action(a,i,name,pressed){return '<button class="action" data-action="'+a+'" '+(pressed!==undefined?'aria-pressed="'+pressed+'"':'')+'><span>'+icon(i)+'</span>'+name+'</button>'}
function phrase(i,n){let p=P[i];return '<section class="card" data-i="'+i+'">'+scene(artIndex(i))+'<div class="phrase-body"><div class="eyebrow">'+esc(p[3])+' · '+level(i)+'</div><h2 class="phrase">'+esc(p[0])+'</h2><p class="pronounce">'+(p[2]?'Sounds like: '+esc(p[2]):'Listen to the Spanish pronunciation')+'</p><button class="translation" data-action="reveal" aria-expanded="false">Tap to reveal English</button><div class="details" hidden><p class="note">'+esc(p[4])+(p[5]?'<span class="dialogue"><br>'+esc(p[5])+'<br>'+esc(p[6])+'</span>':'')+'</p></div></div><div class="actions">'+action('listen','sound','Listen')+action('record','mic','Speak')+action('save','bookmark','Save',saved.has(i))+action('learn','check','Learned',learned.has(i))+'</div><div class="foot"><button data-action="slow">0.65× slow audio</button><span>·</span><button data-action="next">Next phrase ↑</button></div></section>'}
function quiz(pool,n){let i=pool[Math.random()*pool.length|0],mode=n%3,opts=shuffle([i,...shuffle(P.map((_,x)=>x).filter(x=>x!==i&&P[x][0]!==P[i][0]&&P[x][1]!==P[i][1])).slice(0,2)]);
 let prompt=mode===0?'How do you say “'+esc(P[i][1])+'” in Spanish?':mode===1?'What does “'+esc(P[i][0])+'” mean?':'Listen and choose the Spanish phrase';
 return '<section class="card quiz-card" data-q="'+i+'">'+scene(artIndex(i))+'<div class="eyebrow">Quick check · '+['Translation','Understanding','Listening'][mode]+'</div><h2>'+prompt+'</h2>'+(mode===2?'<div class="quiz-audio"><button class="secondary" data-action="quizlisten">▶ Hear phrase</button></div>':'')+'<div class="opts">'+opts.map(o=>'<button data-action="answer" data-o="'+o+'">'+esc(P[o][mode===1?1:0])+'</button>').join('')+'</div><p class="qres" aria-live="polite"></p><button class="secondary" data-action="next">Next ↑</button></section>'}
function addBatch(){if(cursor>=feedIds.length)return;let start=cursor,end=Math.min(cursor+30,feedIds.length),h='';for(;cursor<end;cursor++){h+=phrase(feedIds[cursor],cursor);if((cursor+1)%5===0)h+=quiz(feedIds.slice(cursor-4,cursor+1),Math.floor(cursor/5))}if(cursor===feedIds.length)h+='<section class="card"><div class="empty"><h2>¡Muy bien!</h2><p class="sub">You made it through this collection.</p><button class="primary" data-action="again">Keep practicing</button><button class="secondary" data-nav="explore">Explore topics</button></div></section>';main.insertAdjacentHTML('beforeend',h)}
function startFeed(ids,mode='feed'){feedMode=mode;feedIds=ids;cursor=0;main.className='feed';main.innerHTML='';main.scrollTop=0;if(!ids.length){main.innerHTML='<section class="card"><div class="empty"><h2>Nothing here yet</h2><p class="sub">Explore phrases and save or review them as you go.</p><button class="primary" data-nav="feed">Explore the feed</button></div></section>';return}addBatch()}
function feed(){let ids=P.map((_,i)=>i).filter(i=>(topic==='For you'||P[i][3]===topic)&&(prefs.level==='All levels'||level(i)===prefs.level));let priority=ids.filter(i=>reviews[i]&&due(i)),remaining=ids.filter(i=>!priority.includes(i));startFeed([...shuffle(priority),...shuffle(remaining.filter(i=>!learned.has(i)&&i<52)),...shuffle(remaining.filter(i=>!learned.has(i)&&i>=52)),...shuffle(remaining.filter(i=>learned.has(i)))])}
function listResults(ids){return ids.slice(0,100).map(i=>'<button class="result" data-action="single" data-i="'+i+'"><span><strong>'+esc(P[i][0])+'</strong><small>'+esc(P[i][1])+' · '+esc(P[i][3])+'</small></span>'+icon('arrow')+'</button>').join('')}
function explore(){main.innerHTML='<div class="panel"><h1>Explore</h1><p class="sub">Choose a topic or find a phrase you need.</p><input class="search" id="search" placeholder="Search Spanish or English" aria-label="Search phrases"><div id="results"></div><div id="collections"><h2>Collections</h2><div class="topics">'+TOPICS.slice(1).map(t=>'<button class="topic-card" data-topic="'+esc(t)+'">'+scene(topicArt[t]??0)+'<strong>'+esc(t)+'</strong><small>'+P.filter(p=>p[3]===t).length+' phrases</small></button>').join('')+'</div></div></div>'}
function practice(){let d=reviewDue(),l=learned.size;main.innerHTML='<div class="panel"><h1>Practice</h1><p class="sub">Build confidence with quick recall and listening.</p><div class="box"><div class="eyebrow">Spaced repetition</div><h2>'+d.length+' phrases due</h2><p class="sub">Return to difficult phrases at increasing intervals. Correct answers schedule the next review.</p><button class="primary" data-action="review">Start review</button></div><div class="box"><h2>Quick quiz</h2><p class="sub">Translation, understanding and listening questions.</p><button class="secondary" data-action="quickquiz">Start 10 questions</button></div><div class="box"><h2>Learned phrases</h2><p class="sub">'+l+' ready for a refresher.</p><button class="secondary" data-action="learnedpractice">Review learned</button></div></div>'}
function savedPage(){main.innerHTML='<div class="panel"><h1>Saved</h1><p class="sub">'+saved.size+' bookmarked phrases.</p>'+(saved.size?'<button class="primary" data-action="savedfeed">Practice saved phrases</button><div class="box">'+listResults([...saved].filter(i=>P[i]))+'</div>':'<div class="box"><h2>Keep your favorites</h2><p class="sub">Tap the bookmark on any card to save it here.</p><button class="primary" data-nav="feed">Find phrases</button></div>')+'</div>'}
function progress(){let d=countDay(today()),pct=Math.min(100,d/prefs.goal*100),answered=Object.values(daily).reduce((s,x)=>s+(x.answers||0),0),correct=Object.values(daily).reduce((s,x)=>s+(x.correct||0),0);main.innerHTML='<div class="panel"><h1>Your progress</h1><div class="box"><div class="eyebrow">Daily goal</div><h2>'+d+' / '+prefs.goal+' phrases practiced</h2><div class="bar"><i style="width:'+pct+'%"></i></div><div class="week">'+Array.from({length:7},(_,n)=>{let dt=new Date();dt.setDate(dt.getDate()-(6-n));let active=countDay(today(dt))>0;return '<div class="day '+(active?'active':'')+'">'+dt.toLocaleDateString('en',{weekday:'short'})+'<b>'+(active?'✓':'·')+'</b></div>'}).join('')+'</div></div><div class="metrics"><div class="metric"><b>'+learned.size+'</b><span>Learned of '+P.length+'</span></div><div class="metric"><b>'+streak()+'</b><span>Day streak</span></div><div class="metric"><b>'+saved.size+'</b><span>Saved</span></div><div class="metric"><b>'+(answered?Math.round(correct/answered*100)+'%':'—')+'</b><span>Quiz accuracy</span></div></div><div class="box"><h2>Learning preferences</h2><label class="selectrow">Daily goal<select id="goal">'+[5,10,15,20,30].map(v=>'<option value="'+v+'" '+(v===prefs.goal?'selected':'')+'>'+v+' phrases</option>').join('')+'</select></label><label class="selectrow">Spanish voice<select id="dialect"><option value="es-MX" '+(prefs.voice==='es-MX'?'selected':'')+'>Mexican</option><option value="es-US" '+(prefs.voice==='es-US'?'selected':'')+'>Latin American</option><option value="es-ES" '+(prefs.voice==='es-ES'?'selected':'')+'>Spain</option></select></label><label class="selectrow">Difficulty<select id="level">'+['All levels','Beginner','Intermediate','Advanced'].map(v=>'<option '+(v===prefs.level?'selected':'')+'>'+v+'</option>').join('')+'</select></label><p class="sub">Progress is stored locally on this device. Audio uses available offline system voices.</p></div></div>'}
function navigate(p){page=p;header();main.className='';main.scrollTop=0;({feed,explore,practice,saved:savedPage,progress}[p])()}
function next(){let card=[...main.children].find(c=>{let r=c.getBoundingClientRect();return r.top>=main.getBoundingClientRect().top-5});let t=card?.nextElementSibling;if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}
function record(i){let dialog=document.createElement('div');dialog.className='dialog';dialog.innerHTML='<div class="dialog-content" role="dialog" aria-modal="true" aria-label="Speaking practice"><h2>Say it out loud</h2><p>'+esc(P[i][0])+'</p><button class="secondary" data-rec="model">Hear the example</button><p id="recstatus">Record and compare your voice. No audio is uploaded or saved.</p><button class="primary" data-rec="start">Start recording</button><audio controls hidden></audio><button class="secondary" data-rec="close">Done</button></div>';document.body.append(dialog);
 let audio=dialog.querySelector('audio'),status=dialog.querySelector('#recstatus'),btn=dialog.querySelector('[data-rec=start]'),chunks=[];
 const cleanup=()=>{if(recorder&&recorder.state!=='inactive')recorder.stop();recordStream?.getTracks().forEach(t=>t.stop());if(recordUrl)URL.revokeObjectURL(recordUrl);recordUrl=null;dialog.remove()};
 dialog.onclick=async e=>{let a=e.target.closest('[data-rec]')?.dataset.rec;if(a==='model')voiceSpeak(P[i][0]);if(a==='close'||e.target===dialog){cleanup();return}if(a!=='start')return;
 if(recorder&&recorder.state==='recording'){recorder.stop();btn.textContent='Record again';return}
 try{if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error();recordStream=await navigator.mediaDevices.getUserMedia({audio:true});if(!dialog.isConnected){recordStream.getTracks().forEach(t=>t.stop());return}chunks=[];recorder=new MediaRecorder(recordStream);recorder.ondataavailable=x=>chunks.push(x.data);recorder.onstop=()=>{recordStream?.getTracks().forEach(t=>t.stop());if(!dialog.isConnected)return;if(recordUrl)URL.revokeObjectURL(recordUrl);recordUrl=URL.createObjectURL(new Blob(chunks,{type:recorder.mimeType}));audio.src=recordUrl;audio.hidden=false;status.textContent='Listen to your recording and compare it with the example.';log(i)};recorder.start();btn.textContent='Stop recording';status.textContent='Recording…'}catch{status.textContent='Microphone unavailable. You can still listen and practice aloud.'}}
}
document.addEventListener('click',e=>{let b=e.target.closest('button[data-nav],a.wordmark,button[data-topic],button[data-action]');if(!b)return;if(b.classList.contains('wordmark')){e.preventDefault();navigate('feed');return}
 if(b.dataset.nav){navigate(b.dataset.nav);return}
 if(b.dataset.topic){topic=b.dataset.topic;navigate('feed');return}
 let a=b.dataset.action,c=b.closest('.card'),i=Number(c?.dataset.i),p=P[i];
 if(a==='reveal'){let open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!open);b.textContent=open?'Tap to reveal English':p[1];c.querySelector('.details').hidden=open;if(!open)log(i)}
 else if(a==='listen'||a==='slow'){voiceSpeak(p[0],a==='slow'?.65:prefs.rate);log(i)}
 else if(a==='record')record(i)
 else if(a==='save'){if(saved.has(i))saved.delete(i);else saved.add(i);store('ss-saved',[...saved]);b.setAttribute('aria-pressed',saved.has(i));toast(saved.has(i)?'Saved phrase':'Removed from saved')}
 else if(a==='learn'){if(learned.has(i)){learned.delete(i);delete reviews[i];store('ss-reviews-v2',reviews)}else{learned.add(i);log(i,true)}store('ss-learned',[...learned]);b.setAttribute('aria-pressed',learned.has(i));toast(learned.has(i)?'Marked as learned':'Moved back to practice')}
 else if(a==='answer'){let q=Number(c.dataset.q),o=Number(b.dataset.o);if(c.dataset.done)return;c.dataset.done='1';c.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(+x.dataset.o===q)x.classList.add('right');else if(x===b)x.classList.add('wrong')});c.querySelector('.qres').textContent=o===q?'¡Correcto! Well done.':'Not quite. '+P[q][0]+' — '+P[q][1];log(q,o===q)}
 else if(a==='quizlisten')voiceSpeak(P[Number(c.dataset.q)][0])
 else if(a==='next')next()
 else if(a==='again')startFeed(shuffle(feedIds),feedMode)
 else if(a==='single')startFeed([Number(b.dataset.i)],'single')
 else if(a==='savedfeed')startFeed([...saved].filter(i=>P[i]),'saved')
 else if(a==='learnedpractice')startFeed([...learned].filter(i=>P[i]),'learned')
 else if(a==='review'){let ids=reviewDue();startFeed(ids.length?ids:shuffle(P.map((_,i)=>i).filter(i=>!learned.has(i))).slice(0,10),'review')}
 else if(a==='quickquiz'){main.className='feed';main.innerHTML=Array.from({length:10},(_,n)=>quiz(P.map((_,i)=>i),n)).join('')+'<section class="card"><div class="empty"><h2>Quiz complete!</h2><button class="primary" data-nav="practice">Back to practice</button></div></section>';main.scrollTop=0;cursor=feedIds.length}
});
main.addEventListener('scroll',()=>{if(main.classList.contains('feed')&&cursor<feedIds.length&&main.scrollTop+main.clientHeight*5>main.scrollHeight)addBatch()},{passive:true});
main.addEventListener('input',e=>{if(e.target.id==='search'){let q=e.target.value.trim().toLowerCase();$('#collections').hidden=!!q;$('#results').innerHTML=q?'<div class="box">'+(listResults(P.map((_,i)=>i).filter(i=>P[i].slice(0,2).some(x=>x.toLowerCase().includes(q))))||'<p>No matching phrases.</p>')+'</div>':''}});
main.addEventListener('change',e=>{if(e.target.id==='goal')prefs.goal=Number(e.target.value);else if(e.target.id==='dialect')prefs.voice=e.target.value;else if(e.target.id==='level')prefs.level=e.target.value;else return;store('ss-prefs-v2',prefs);toast('Preference saved');if(page==='progress')progress()});
document.addEventListener('keydown',e=>{if(main.classList.contains('feed')&&['ArrowUp','ArrowDown'].includes(e.key)&&!['INPUT','SELECT'].includes(document.activeElement?.tagName)){e.preventDefault();main.scrollBy({top:(e.key==='ArrowDown'?1:-1)*main.clientHeight,behavior:'smooth'})}});
navigate('feed');if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
