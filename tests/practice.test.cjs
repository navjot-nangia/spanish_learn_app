const {test}=require('node:test');const assert=require('node:assert/strict');const vm=require('node:vm');const fs=require('node:fs');const path=require('node:path');const root=path.join(__dirname,'..');
const src=fs.readFileSync(path.join(root,'app.js'),'utf8');const phrases=fs.readFileSync(path.join(root,'phrases.js'),'utf8');const scenes=fs.readFileSync(path.join(root,'scene-matches.js'),'utf8');
class Node {
 constructor(classes=[]){this.hidden=false;this.dataset={};this.isConnected=true;this.attrs={};this.handlers={};this.textContent='';this.classList={contains:x=>classes.includes(x),add:x=>{if(!classes.includes(x))classes.push(x)},remove:x=>{const at=classes.indexOf(x);if(at>=0)classes.splice(at,1)},toggle:()=>{}};this.style={setProperty(){},removeProperty(){}};this.clientWidth=390;this.firstElementChild=null;this.html='';this.buttons=[];}
 setAttribute(k,v){this.attrs[k]=v}removeAttribute(k){delete this.attrs[k];if(k==='data-direction')delete this.dataset.direction}getAttribute(k){return this.attrs[k]??null}addEventListener(name,f){this.handlers[name]=f}querySelectorAll(q){return q==='button'?this.buttons:[]}querySelector(){return new Node()}hasPointerCapture(){return false}setPointerCapture(){}
 set innerHTML(v){if(this.firstElementChild)this.firstElementChild.isConnected=false;this.html=v;let m=v.match(/class="flashcard" data-i="(\d+)"/);if(m){let c=new Node(['flashcard']);c.dataset.i=m[1];c.closest=q=>q==='.flashcard'?c:null;this.firstElementChild=c;}else if(v.includes('class="completion"')){this.firstElementChild=new Node(['completion'])}else this.firstElementChild=null;}
 get innerHTML(){return this.html;}
}
function boot(saved=new Map(),query=""){
 let nodes=new Map();for(let s of ['#topics','#lesson','#cards','#topic-list','#welcome','#quick-start','#notice','#levels','#back','#lesson-help','#help-overlay','#close-help','#lesson-progress','#lesson-fill'])nodes.set(s,new Node());nodes.get('#lesson').hidden=true;nodes.get('#help-overlay').hidden=true;nodes.get('#levels').buttons=['Easy','Medium','Hard'].map(l=>{let b=new Node();b.dataset.level=l;return b});
 const doc={querySelector:s=>nodes.get(s),addEventListener(){}};const ls={getItem:k=>saved.get(k)??null,setItem:(k,v)=>saved.set(k,String(v))};
 const context=vm.createContext({document:doc,window:{location:{search:query}},navigator:{},localStorage:ls,setTimeout:()=>0,clearTimeout:()=>{},matchMedia:()=>({matches:false}),addEventListener(){},console});vm.runInContext(phrases+'\n'+scenes+'\n'+src,context);
 const run=code=>vm.runInContext(code,context);return {run,saved,nodes,cards:nodes.get('#cards'),i:()=>Number(nodes.get('#cards').firstElementChild?.dataset.i),get completion(){return nodes.get('#cards').innerHTML.includes('class="completion"')},rate(v){run(`rate(cards.firstElementChild, '${v}')`)},open(topic='Basics',level='Easy'){run(`setLevel(${JSON.stringify(level)});openTopic(${JSON.stringify(topic)})`)}};
}
function event(card,x,y,pointerId=1,extra={}){return {target:card,isPrimary:true,button:0,pointerType:'touch',pointerId,clientX:x,clientY:y,cancelable:true,preventDefault(){},...extra}}
test('a single fast right swipe advances immediately even without a pointermove and saves the rating',()=>{const a=boot();a.open();const before=a.i(),card=a.cards.firstElementChild;let k=a.run(`phraseKey(${before})`);a.cards.handlers.pointerdown(event(card,100,200));a.cards.handlers.pointerup(event(card,151,204));assert.notEqual(a.i(),before);assert.equal(JSON.parse(a.saved.get('scroll-spanish.knowledge-v1'))[k],'known');assert.equal(a.run(`rating(${before})`),'known');});
test('several fast consecutive right swipes register just once each',()=>{const a=boot();a.open('For you');let keys=new Set();for(let j=0;j<8;j++){const before=a.i(),card=a.cards.firstElementChild;keys.add(a.run(`canonicalKey(${before})`));const e=event(card,100,200,j+1);a.cards.handlers.pointerdown(e);a.cards.handlers.pointerup(event(card,160,206,j+1));a.cards.handlers.pointerup(event(card,160,206,j+1));assert.notEqual(a.i(),before)}assert.equal(keys.size,8);assert.equal(a.run('progress().known'),8)});
test('a vertical or short drag does not rate a phrase',()=>{const a=boot();a.open();let card=a.cards.firstElementChild,before=a.i();a.cards.handlers.pointerdown(event(card,100,200));a.cards.handlers.pointerup(event(card,117,294));assert.equal(a.i(),before);a.cards.handlers.pointerdown(event(card,90,200));a.cards.handlers.pointerup(event(card,105,200));assert.equal(a.i(),before);assert.equal(a.run('progress().known'),0)});
test('one round contains 50 distinct phrases and left-swiped cards can appear only in a later round',()=>{const a=boot();a.open('Basics');const total=a.run('progress().total');let keys=[];for(let j=0;j<50;j++){keys.push(a.run(`canonicalKey(${a.i()})`));a.rate('review');if(j<49)assert.ok(!a.completion)}assert.equal(new Set(keys).size,50);assert.ok(a.completion);assert.match(a.cards.innerHTML,/Round complete/);assert.equal(a.run('progress().left'),total);a.run('beginRound()');assert.ok(!a.completion);assert.equal(a.run('order.length'),50);assert.ok(a.run('order.some(i=>rating(i)==="review")'))});
test('right-swiped phrases stay learned after reopening app and another topic',()=>{const a=boot();a.open('Basics');let learned=a.run(`canonicalKey(${a.i()})`);a.rate('known');const b=boot(a.saved);b.open('For you');assert.equal(b.run(`order.some(i=>canonicalKey(i)===${JSON.stringify(learned)})`),false);b.open('Basics');assert.equal(b.run(`order.some(i=>canonicalKey(i)===${JSON.stringify(learned)})`),false);});
test('legacy known ratings are retained and take precedence over duplicate review records',()=>{const a=boot();const id=a.run('matching("Basics","Easy")[0]');const k=a.run(`phraseKey(${id})`);const saved=new Map([['scroll-spanish.knowledge-v1',JSON.stringify({[k]:'known'})]]);const b=boot(saved);b.open('Basics');assert.equal(b.run(`rating(${id})`),'known');assert.equal(b.run(`order.includes(${id})`),false)});
test('after 50 right swipes show round complete, start next round without known phrases, then Done after the topic',()=>{const a=boot();a.open('Basics');const count=a.run('progress().total');const keys=[];for(let j=0;j<50;j++){keys.push(a.run(`canonicalKey(${a.i()})`));a.rate('known')}assert.ok(a.completion);assert.match(a.cards.innerHTML,/Round complete/);assert.match(a.cards.innerHTML,/Start next 50-phrase round/);let completed=50;while(completed<count){a.run('beginRound()');const n=a.run('order.length');assert.equal(n,Math.min(50,count-completed));for(let j=0;j<n;j++){keys.push(a.run(`canonicalKey(${a.i()})`));a.rate('known')}completed+=n}assert.equal(new Set(keys).size,count);assert.ok(a.completion);assert.match(a.cards.innerHTML,/Done/);assert.match(a.cards.innerHTML,/Continue to/);assert.ok(a.run('completionNext!==null'));a.open('Basics');assert.ok(a.completion);assert.equal(a.run('order.length'),0);const n=a.run('completionNext.topic');assert.notEqual(n,'Basics');a.run('const n=completionNext;setLevel(n.level);openTopic(n.topic)');assert.ok(!a.completion)});

test('a completed For you level advances to the next difficulty',()=>{const a=boot();a.run('setLevel("Easy");for(const i of matching("For you","Easy"))canonicalRatings.set(canonicalKey(i),"known");openTopic("For you")');assert.ok(a.completion);assert.equal(a.run('completionNext.level'),'Medium');assert.match(a.cards.innerHTML,/Continue to Medium/)});

test('every topic and level has at least 50 distinct cards and round size is 50',()=>{const a=boot();for(const level of ['Easy','Medium','Hard'])for(const topic of a.run('TOPICS')){a.open(topic,level);assert.ok(a.run('progress().total')>=50);assert.equal(a.run('order.length'),50);assert.equal(a.run('new Set(order.map(canonicalKey)).size'),50)}});
test('incoming fade uses 1200ms, reduced motion is respected, and consecutive swipes still register',()=>{const css=fs.readFileSync(path.join(root,'app.css'),'utf8');assert.match(css,/card-fade-in 1200ms/);assert.match(css,/prefers-reduced-motion:reduce/);const a=boot();a.open();const start=a.i();a.rate('known');const next=a.i();assert.notEqual(start,next);a.rate('known');assert.notEqual(next,a.i());assert.equal(a.run('progress().known'),2)});
test('all phrases marked learned shows global completion with no next button',()=>{const a=boot();a.run('for(let i=0;i<P.length;i++){canonicalRatings.set(canonicalKey(i),"known")};openTopic("For you")');assert.ok(a.completion);assert.match(a.cards.innerHTML,/All available phrases are learned/);assert.equal(a.run('completionNext'),null)});
test('published PWA version and cache entries match',()=>{const h=fs.readFileSync(path.join(root,'index.html'),'utf8'),sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');for(let file of ['app.js','app.css','phrases.js','scene-matches.js']){assert.ok(h.includes(file+'?v=18'));assert.ok(sw.includes(file+'?v=18'))}assert.ok(sw.includes('v18-graphic-refresh'));});

test('responsive QA uses its own progress keys without touching live learning data',()=>{const saved=new Map();const live=boot(saved);live.open();live.rate('known');const original=saved.get('scroll-spanish.knowledge-v1');const qa=boot(saved,'?qa=responsive');qa.open();qa.rate('known');assert.equal(saved.get('scroll-spanish.knowledge-v1'),original);assert.equal(Object.keys(JSON.parse(saved.get('scroll-spanish.qa.knowledge-v1'))).length,1);});

test('real round progress advances on completed cards only',()=>{const a=boot();a.open('Basics','Easy');const fill=a.nodes.get('#lesson-fill');assert.equal(fill.style.width,'0%');a.rate('known');assert.equal(fill.style.width,'2%');a.rate('review');assert.equal(fill.style.width,'4%');for(let i=2;i<50;i++)a.rate('review');assert.equal(fill.style.width,'100%');assert.ok(a.completion)});

test('every bilingual phrase has a reviewed visual and original text has not drifted',()=>{
 const {createHash}=require('node:crypto');const a=boot();assert.equal(a.run('P.length'),2966);assert.equal(a.run('SCENE_MATCHES.length'),2966);assert.equal(a.run('SCENE_CONFIDENCE.length'),2966);
 assert.equal(a.run('SCENE_PHRASE_SHA256'),createHash('sha256').update(Buffer.from(phrases)).digest('hex'));
 assert.ok(a.run("SCENE_MATCHES.every((t,i)=>Number.isInteger(t)&&t>=0&&t<SCENE_LABELS.length&&['E','R','V'].includes(SCENE_CONFIDENCE[i]))"));
 for(let atlas=1;atlas<=Math.ceil(a.run('SCENE_LABELS.length')/16);atlas++){const f=fs.readFileSync(path.join(root,'atlas'+atlas+'.webp'));assert.equal(f.toString('ascii',0,4),'RIFF');assert.equal(f.toString('ascii',8,12),'WEBP')}
 assert.equal(a.run('P.every((_,i)=>lessonScene(i).includes("data-scene=\\""+artIndex(i)+"\\""))'),true);
});
test('verified assignments preserved or improved to represent the key subject',()=>{
 const a=boot();
 for(const [id,tile] of [[12,12],[19,19],[23,23],[24,24],[52,19],[60,12],[72,147],[148,52],[156,53],[164,52],[2576,55],[2896,129]])assert.equal(a.run('artIndex('+id+')'),tile,'phrase '+id);
 assert.match(a.run('SCENE_LABELS[artIndex(56)]'),/tea/i);
 assert.match(a.run('SCENE_LABELS[artIndex(1098)]'),/dessert/i);
 assert.ok(a.run('P.every((_,i)=>artIndex(i)!==null)'));
 assert.equal(a.run("P.every((p,i)=>artIndex(i)!==12||/café/i.test(p[0]))"),true);
});
test('only the phrase, audio and art remain on a practice card; help is gated by information button',()=>{
 const a=boot(),html=a.run('card(1098)');
 assert.match(html,/class="scene"/);assert.match(html,/data-act="listen"/);assert.match(html,/data-act="flip"/);
 assert.doesNotMatch(html,/flip-hint|rating-actions|data-act="review"|data-act="known"|Still learning|I knew it/);
 assert.equal(a.nodes.get('#help-overlay').hidden,true);a.nodes.get('#lesson-help').handlers.click();assert.equal(a.nodes.get('#help-overlay').hidden,false);a.nodes.get('#close-help').handlers.click();assert.equal(a.nodes.get('#help-overlay').hidden,true);
});
test('specific QA sample links use isolated progress namespace',()=>{const a=boot(new Map(),'?qa=responsive&sample=56');a.open();a.rate('known');assert.equal(a.saved.has('scroll-spanish.knowledge-v1'),false);assert.equal(a.saved.has('scroll-spanish.qa.knowledge-v1'),true)});

test('full sweep fixes previously misleading concepts and assigns all grammatical variations consistently',()=>{
 const a=boot();
 for(const [i,tile] of [[2548,320],[1875,321],[2465,322],[2875,332],[2613,334],[2114,323],[1157,330]])assert.equal(a.run('artIndex('+i+')'),tile);
 for(const [core,tile] of [['limpiar la cocina',320],['sentir más confianza',321],['recoger mi pedido',322],['regar las parcelas',323]]){
  assert.ok(a.run('P.filter(p=>p[0].includes('+JSON.stringify(core)+')).length')>=10);
  assert.ok(a.run('P.every((p,i)=>!p[0].includes('+JSON.stringify(core)+') || SCENE_MATCHES[i]==='+tile+' || i===562)'));
 }
 assert.ok(a.run('Object.values(SCENE_SECONDARY).every(n=>Number.isInteger(n)&&n>=0&&n<SCENE_LABELS.length&&!(n>=313&&n<320))'));
 assert.ok(a.run('Object.values(SCENE_DAY).every(n=>Number.isInteger(n)&&n>=0&&n<7)'));
 assert.match(a.run('lessonScene(296)'),/data-companion="260"/);assert.match(a.run('lessonScene(2032)'),/selected-day/);
 const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');assert.ok(sw.includes('atlas21.webp'));
});

test('Aquí estoy uses the high-resolution standalone illustration, without changing the phrase',()=>{
 const a=boot();assert.equal(a.run('P[586][0]'),'Aquí estoy');assert.equal(a.run('artIndex(586)'),203);
 assert.match(a.run('lessonScene(586)'),/aqui-estoy\.webp/);
 assert.match(a.run('lessonScene(586)'),/--atlas-size:cover/);
 assert.ok(fs.readFileSync(path.join(root,'sw.js'),'utf8').includes('aqui-estoy.webp'));
});
