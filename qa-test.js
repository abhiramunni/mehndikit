// MehndiKit QA — jsdom. Hand-verified defaults: 8 people, palm (1 cone,30min), 2 artists, Rs40/cone
// cones=ceil(8*1*1.2)=10, cost=400, time=240/2=120min=2h, powder=10*20=200g, lemon=60ml/2 lemons,
// sugar=4tsp, oil=20ml, tea=480ml. Bridal+feet 1 person: ceil(1*4*1.2)=5 cones.
const fs=require('fs');const{JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m));};const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/mehndikit/',pretendToBeVisual:true,beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){};}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=el=>{el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));el.dispatchEvent(new dom.window.Event('change',{bubbles:true}));};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const txt=id=>$(id).textContent.trim();
(async()=>{await sleep(80);
ok(txt('introTitle')==='MehndiKit','intro title');
$('intro').click();ok($('intro').classList.contains('gone'),'intro skip');await sleep(550);
ok($('coach').classList.contains('open'),'coach opens');
$('coachNext').click();ok(txt('coachStep')==='Step 2 of 3','coach2');
$('coachNext').click();ok(txt('coachNext')==='Start planning','coach final label');
$('coachNext').click();ok(!$('coach').classList.contains('open'),'coach closes');
let s=JSON.parse(dom.window.localStorage.getItem('mehndikit_v1'));ok(s.seenIntro&&s.onboarded,'flags saved');
// defaults hand-verified
ok(txt('conesOut')==='10','10 cones got '+txt('conesOut'));
ok(txt('costOut').includes('400'),'cost 400 got '+txt('costOut'));
ok(txt('timeOut')==='2h','2h per artist got '+txt('timeOut'));
const pb=$('pasteBody').textContent;
ok(pb.includes('200 g'),'powder 200g');ok(pb.includes('60 ml'),'lemon 60ml');ok(pb.includes('2 lemons'),'2 lemons');
ok(pb.includes('4 tsp'),'sugar 4tsp');ok(pb.includes('20 ml'),'oil 20ml');ok(pb.includes('480 ml'),'tea 480ml');
ok(txt('calcVerdict').includes('That works'),'ok verdict');
ok($('zone-mandala').classList.contains('lit'),'mandala lit for palm');
ok(!$('zone-forearm').classList.contains('lit'),'forearm not lit for palm');
// finder bride -> bridal
d.querySelector('#occChips [data-v="bride"]').click();$('finderBtn').click();
ok($('coverage').value==='bridal','finder sets bridal');
ok(txt('finderOut').includes('Full bridal'),'finder text');
ok($('zone-forearm').classList.contains('lit'),'forearm lit bridal');
// bridal+feet 1 person = ceil(4*1.2)=5 cones, time 150min/2 artists=75=1h15
$('people').value='1';fire($('people'));$('feet').checked=true;fire($('feet'));
ok(txt('conesOut')==='5','bridal+feet 5 cones got '+txt('conesOut'));
ok(txt('timeOut')==='1h 15m','1h15 got '+txt('timeOut'));
ok(txt('zoneCaption').includes('feet'),'caption feet');
// long sitting warning: 60 people bridal 1 artist
$('people').value='60';fire($('people'));$('artists').value='1';fire($('artists'));
ok(txt('calcVerdict').includes('long sitting'),'warning verdict');
// restore defaults-ish
$('people').value='8';fire($('people'));$('artists').value='2';fire($('artists'));
$('feet').checked=false;fire($('feet'));$('coverage').value='palm';fire($('coverage'));
ok(txt('conesOut')==='10','back to 10 cones');
// motifs
ok(d.querySelectorAll('#motifRail .motif').length===12,'12 motifs');
d.querySelector('#motifFilters [data-f="Bridal"]').click();
ok(d.querySelectorAll('#motifRail .motif').length===4,'4 bridal motifs got '+d.querySelectorAll('#motifRail .motif').length);
d.querySelector('#motifFilters [data-f="all"]').click();
d.querySelector('[data-save="Peacock"]').click();
s=JSON.parse(dom.window.localStorage.getItem('mehndikit_v1'));ok(s.saved.includes('Peacock'),'saved persisted');
d.querySelector('#motifFilters [data-f="saved"]').click();
ok(d.querySelectorAll('#motifRail .motif').length===1,'saved filter 1');
d.querySelector('#motifFilters [data-f="all"]').click();
// timeline: event 2027-01-10 -> mix 7 Jan, apply 8 Jan, peak 10 Jan
$('eventDate').value='2027-01-10';fire($('eventDate'));
const tl=$('tlSteps').textContent;
ok(tl.includes('7 Jan'),'mix 7 Jan: '+tl);ok(tl.includes('8 Jan'),'apply 8 Jan');ok(tl.includes('10 Jan'),'peak 10 Jan');
ok(d.querySelectorAll('#tlSteps .step').length===4,'4 timeline steps');
// aftercare
ok(d.querySelectorAll('#careList .check').length===8,'8 care steps');
let c=d.querySelector('input[data-i="0"]');c.checked=true;c.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok(txt('carePct')==='13%','13% after 1/8 got '+txt('carePct'));
s=JSON.parse(dom.window.localStorage.getItem('mehndikit_v1'));ok(s.care[0]===true,'care persisted');
$('resetCare').click();ok(txt('carePct')==='0%','reset care');
// log seeded 2, avg 4.5, best 5
ok(txt('logCount')==='2','seed log 2');ok(txt('logAvg')==='4.5','avg 4.5');ok(txt('logBest')==='5 / 5','best 5');
$('addLog').click();ok(txt('logMsg').includes('name'),'log validation');
$('logName').value='Test <b>design</b>';$('logRating').value='3';$('addLog').click();
ok(txt('logCount')==='3','log 3 after add');
ok(!$('logList').innerHTML.includes('<b>design</b>'),'log name escaped');
ok(txt('logAvg')==='4.0','avg 4.0 got '+txt('logAvg'));
d.querySelector('[data-del="0"]').click();ok(txt('logCount')==='2','log delete');
// quiz: answer all correctly via known answers [1,1,1,1,1,0]
for(let q=0;q<6;q++){
  const ans=[1,1,1,1,1,0][q];
  d.querySelectorAll('#quizOpts .opt')[ans].click();
  ok(txt('quizWhy').startsWith('Correct'),'quiz q'+(q+1)+' correct');
  if(q<5)$('quizNext').click();
}
ok(txt('quizScore')==='6','quiz score 6');
s=JSON.parse(dom.window.localStorage.getItem('mehndikit_v1'));ok(s.best===6,'best saved 6');
$('quizRestart').click();ok(txt('quizStep')==='Question 1 of 6','quiz restart');
// wrong answer path
d.querySelectorAll('#quizOpts .opt')[0].click();
ok(txt('quizWhy').startsWith('Not quite'),'wrong answer feedback');
ok(d.querySelector('#quizOpts .opt.wrong')!==null,'wrong class');
// guides
ok(d.querySelectorAll('#guideList details.guide').length===6,'6 guides');
// copy plan fallback (no clipboard in jsdom -> text shown)
$('copyPlan').click();await sleep(30);
ok(txt('copyMsg').includes('MehndiKit plan'),'copy fallback shows plan');
// erase two-tap
$('eraseAll').click();ok(txt('eraseAll').includes('again'),'erase armed');
$('eraseAll').click();
ok(txt('logCount')==='0','erase clears log');
s=JSON.parse(dom.window.localStorage.getItem('mehndikit_v1'));
ok(s.saved.length===0&&s.best===0&&s.care.every(x=>!x),'erase clears state');
ok(s.onboarded===true,'erase keeps onboarded');
// hygiene
ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html.replace(/★|☆/g,'')),'no pictographic emoji');
ok(html.includes('mehndikit-hero.webp')&&html.includes('mehndikit-flatlay.webp'),'images referenced');
ok(errors.length===0,'zero uncaught errors: '+errors.join(';'));
console.log(pass+'/'+(pass+fail)+' passed');
process.exit(fail?1:0);
})();
