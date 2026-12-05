// Shared solo scoring. Each bot selects from the same alternatives as the player.
const shuffle=items=>{
 const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;
};
export function duel(root,{result},title,questions,evidence){
 const style=document.createElement('style');style.textContent=`
 :host{display:block;font:16px/1.5 system-ui,sans-serif;color:#eef4f1}
 *{box-sizing:border-box}h1,h2,p{margin:0}h1{font-size:clamp(25px,4vw,43px);letter-spacing:-.055em}h2{font-size:clamp(21px,3vw,32px);line-height:1.2;margin:9px 0 12px}header,.row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}header{padding:12px 0 18px}.score{color:#cefd80;font-weight:700}.panel{background:#192128;border:1px solid #34414a;border-radius:14px;padding:clamp(16px,3vw,35px);max-width:960px;margin:auto}.row{color:#aebdc2;font:600 14px ui-monospace,monospace}.choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:16px 0}button,select,input{font:inherit;color:inherit;background:#222e37;border:1px solid #4a5a67;border-radius:7px;padding:9px 13px}button{cursor:pointer;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere}button:hover:enabled{border-color:#cefd80}button.good{border-color:#98d87d;background:#253f32}button.bad{border-color:#f2a990;background:#412d2b}button:disabled{cursor:default}button:focus-visible{outline:2px solid #cefd80}button.next{background:#cefd80;color:#152013;font-weight:bold}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#101820;border-left:3px solid #98bd92;padding:14px;font-size:16px}details{margin:14px 0}summary{cursor:pointer;color:#cefd80}#filters{display:flex;flex-wrap:wrap;gap:8px;padding:10px 0}label{display:flex;flex-direction:column;font-size:13px}input{max-width:140px}.scroll{max-height:240px;overflow:auto}table{border-collapse:collapse;width:100%;font-size:14px}th,td{text-align:left;border-bottom:1px solid #33404a;padding:4px 7px}thead{position:sticky;top:0;background:#25323c}.explain{margin-bottom:12px;color:#d9e6de}@media(max-width:530px){.choices{grid-template-columns:1fr}}
 `;
 root.replaceChildren(style);const page=document.createElement('div');root.append(page);
 let n=0,user=0,bot=0;
 function board(){page.querySelector('.score').textContent='Siz '+user+'  ·  Bot '+bot}
 function show(){
  page.innerHTML='<header><h1></h1><span class="score"></span></header><div class="panel"></div>';
  page.querySelector('h1').textContent=title;board();const box=page.querySelector('.panel');
  if(n===questions.length){result(user);box.innerHTML='<h2></h2><p></p><br><button class="next">Yana o‘ynash</button>';
   box.querySelector('h2').textContent=user===bot?'Durang!':user>bot?'Siz g‘olib bo‘ldingiz!':'Bot g‘olib bo‘ldi';
   box.querySelector('p').textContent=questions.length+' topshiriq yakunlandi. Siz '+user+', bot '+bot+' ball oldi.';
   box.querySelector('button').onclick=()=>{n=user=bot=0;show()};return}
  const q=questions[n];box.innerHTML='<div class="row"><span></span><span></span></div><h2></h2><p class="prompt"></p><pre></pre><div class="evidence"></div><div class="choices"></div><div class="feedback" aria-live="polite"></div>';
  box.querySelector('.row').children[0].textContent=q.source;box.querySelector('.row').children[1].textContent=(n+1)+' / '+questions.length;
  box.querySelector('h2').textContent=q.title;box.querySelector('.prompt').textContent=q.prompt;box.querySelector('pre').textContent=q.raw;
  if(evidence)evidence(box.querySelector('.evidence'),n);
  const options=shuffle(q.answers),correct=q.answers[0],wrong=options.filter(x=>x!==correct);
  const botPick=Math.random()<.68?correct:wrong[Math.floor(Math.random()*wrong.length)];
  for(const opt of options){const b=document.createElement('button');b.textContent=opt;box.querySelector('.choices').append(b);b.onclick=()=>{
   if(b.disabled)return;user+=Number(opt===correct);bot+=Number(botPick===correct);board();
   for(const choice of box.querySelectorAll('.choices button')){choice.disabled=true;if(choice.textContent===correct)choice.className='good';else if(choice===b)choice.className='bad'}
   const fb=box.querySelector('.feedback');fb.innerHTML='<p class="explain"></p><button class="next"></button>';
   fb.firstChild.textContent=(opt===correct?'To‘g‘ri! ':'To‘g‘ri javob: '+correct+'. ')+q.reason+' Bot tanlovi: '+botPick+'.';
   fb.lastChild.textContent=n===questions.length-1?'Natijani ko‘rish':'Keyingi topshiriq →';fb.lastChild.onclick=()=>{n++;show()};
  }}
 }
 show();
}
