const games=[
 {id:'race',name:'Pixel Python Grand Prix',desc:'Satrlar bo‘yicha to‘g‘ri javob bering, nitroni yoqing va uchta raqib mashinasidan o‘zib keting.',meta:'Python · 20 savol',load:()=>import('./games/race/race.js')},
 {id:'detect',name:'Maxsus tergov',desc:'Turniket yozuvlaridan gumondorni toping. Dalillar sizni kimga olib boradi?',meta:'Ma’lumot tahlili · 3 bosqich',load:()=>import('./games/detective/game.js')},
 {id:'watch',name:'Server navbatchisi',desc:'Jurnal va xabarlarni tekshirib, navbatchi bot bilan bellashing.',meta:'Python · 12 hodisa',load:()=>import('./games/watch/game.js')},
 {id:'algo',name:'Algoritmlar turniri',desc:'Qaysi algoritm oldin tugaydi? Taxmin qiling va bot bilan natijani solishtiring.',meta:'Algoritmlar · 10 raund',load:()=>import('./games/algorithms/algorithms.js')}
];
const $=s=>document.querySelector(s);
const stage=$('#stage').attachShadow({mode:'open'});
let current;
function home(){
 current?.abort();current=null;stage.replaceChildren();
 $('#session').hidden=$('#return').hidden=true;$('#catalog').hidden=false;window.scrollTo(0,0);
 render();
}
function best(id){try{return JSON.parse(localStorage.getItem('fan-arenasi.'+id))}catch{return null}}
function save(id,n){try{localStorage.setItem('fan-arenasi.'+id,JSON.stringify(Math.max(best(id)??-Infinity,n)))}catch{}}
async function play(game){
 current?.abort();const controller=new AbortController();current=controller;
 $('#catalog').hidden=true;$('#session').hidden=$('#return').hidden=false;stage.textContent='Yuklanmoqda…';window.scrollTo(0,0);$('#return').focus({preventScroll:true});
 try{const module=await game.load();if(controller.signal.aborted)return;
 await module.mount(stage,{signal:controller.signal,result:n=>{if(!controller.signal.aborted)save(game.id,n)}})}
 catch(err){if(!controller.signal.aborted){console.error(err);stage.textContent='O‘yin yuklanmadi. Katalogga qaytib, yana oching.'}}
}
function render(){
 $('#cards').replaceChildren();
 for(const g of games){const card=document.createElement('button');card.className='card'+(g.id==='race'?' hero':'');card.setAttribute('aria-label',g.name+' — o‘ynash');
 if(g.id!=='race'){const art=document.createElement('span');art.className='art '+g.id;art.setAttribute('aria-hidden','true');
 if(g.id==='watch')art.innerHTML='<b>503</b> /hisobot<br>GET /holat<br><strong>200 OK</strong>';
 if(g.id==='algo')for(const h of [33,52,27,70,45,81,53,90,69,98]){const bar=document.createElement('i');bar.style.setProperty('--h',h+'%');art.append(bar)}
 card.append(art)}
 const copy=document.createElement('span');copy.className='copy';copy.innerHTML='<span class="name"></span><span class="desc"></span><span class="meta"></span>';
 copy.children[0].textContent=g.name;copy.children[1].textContent=g.desc;copy.children[2].textContent=g.meta+(best(g.id)!==null?' · Rekord '+best(g.id):'');
 const action=document.createElement('span');action.className=g.id==='race'?'launch':'arrow';action.textContent=g.id==='race'?'Poygani boshlash →':'↗';copy.append(action);
 card.append(copy);card.onclick=()=>play(g);$('#cards').append(card)}
}
$('#brand').onclick=$('#return').onclick=home;render();
