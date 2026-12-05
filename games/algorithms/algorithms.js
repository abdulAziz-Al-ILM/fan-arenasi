
'use strict';
const rounds=[{"title": "QIDIRUV: 400 ta tartiblangan sondan topish", "legend": [["Qidirilayotgan", "#facc15"], ["Tekshirilmoqda", "#fb923c"], ["Tekshirilgan", "#38bdf8"], ["Topildi", "#34d399"]], "type": "search", "speed": 180, "algos": [["Linear Search", "Usuli: Boshidan oxirigacha bitta-bitta ketma-ket tekshiradi.", "linear_search"], ["Jump Search", "Usuli: Katta qadam bilan sakrab o'tib, keyin orqaga qaraydi.", "jump_search"], ["Binary Search", "Usuli: Har safar qidiruv oralig'ini teng ikkiga bo'ladi.", "binary_search"]]}, {"title": "TARTIBLASH: Tasodifiy massiv", "legend": [["Oddiy ustun", "#38bdf8"], ["Solishtirilmoqda", "#fb923c"], ["Tartiblandi", "#34d399"]], "type": "sort", "mode": "random", "speed": 45, "algos": [["Bubble Sort", "Usuli: Qo'shni sonlarni solishtirib, kattasini o'ngga suradi.", "bubble"], ["Merge Sort", "Usuli: Massivni kichik bo'laklarga bo'lib, tartiblab birlashtiradi.", "merge"], ["Quick Sort", "Usuli: Oxirgi sonni tayanch (pivot) qilib, ikkiga ajratadi.", "quick"]]}, {"title": "1-TUZOQ: Deyarli tartiblangan massiv", "legend": [["Oddiy ustun", "#38bdf8"], ["Solishtirilmoqda", "#fb923c"], ["Tartiblandi", "#34d399"]], "type": "sort", "mode": "nearly_sorted", "speed": 60, "algos": [["Insertion Sort", "Usuli: Har bir sonni chapdagi tayyor qatorga joylashtirib boradi.", "insertion"], ["Quick Sort", "Usuli: Oxirgi sonni tayanch (pivot) qilib, ikkiga ajratadi.", "quick"], ["Merge Sort", "Usuli: Massivni baribir oxirigacha bo'lib, keyin birlashtiradi.", "merge"]]}, {"title": "2-TUZOQ: Teskari tartiblangan massiv", "legend": [["Oddiy ustun", "#38bdf8"], ["Solishtirilmoqda", "#fb923c"], ["Tartiblandi", "#34d399"]], "type": "sort", "mode": "reversed", "speed": 40, "algos": [["Quick Sort", "Usuli: Oxirgi sonni tayanch qilib oladi va undan kichik/kattasini ajratadi.", "quick"], ["Heap Sort", "Usuli: Eng katta sonni binar daraxt cho'qqisiga chiqarib chetga oladi.", "heap"], ["Selection Sort", "Usuli: Har safar qolganlar ichidan eng kichigini topib oldinga qo'yadi.", "selection"]]}, {"title": "RAZRYADLAR JANGI: Tasodifiy massiv", "legend": [["Oddiy ustun", "#38bdf8"], ["Harakatda", "#fb923c"], ["Tartiblandi", "#34d399"]], "type": "sort", "mode": "random", "speed": 50, "algos": [["Shell Sort", "Usuli: Uzoq masofadagi sonlarni sakrab solishtirib, qadamni qisqartiradi.", "shell"], ["Merge Sort", "Usuli: Massivni teng ikkiga bo'lib, tartiblab birlashtiradi.", "merge"], ["Radix Sort", "Usuli: Sonlarni solishtirmaydi — birlar va o'nlar xonasiga qarab ajratadi.", "radix"]]}, {"title": "LABIRINT: Ochiq maydon va to'siq", "legend": [["Start", "#34d399"], ["Marra", "#f87171"], ["Qidiruv hududi", "#38bdf8"], ["Topilgan yo'l", "#facc15"]], "type": "maze", "maze_kind": "open", "speed": 65, "algos": [["BFS (Kenglik)", "Usuli: Suvdek barcha yo'nalishga baravar qatlam-qatlam tarqaladi.", "bfs"], ["DFS (Chuqurlik)", "Usuli: Bitta yo'nalishdan oxirigacha (devorgacha) kirib boradi.", "dfs"], ["A* (A-Star)", "Usuli: Marragacha bo'lgan masofani chamalab, eng yaqin yo'lni tanlaydi.", "astar"]], "map": [[[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [8, 1], [8, 15]]}, {"title": "CHIGAL LABIRINT: BFS vs DFS", "legend": [["Start", "#34d399"], ["Marra", "#f87171"], ["Qidiruv hududi", "#38bdf8"], ["Topilgan yo'l", "#facc15"]], "type": "maze", "maze_kind": "complex", "speed": 65, "algos": [["BFS (Kenglik)", "Usuli: Barcha yo'laklarni bir vaqtda parallel tekshirib boradi.", "bfs"], ["DFS (Chuqurlik)", "Usuli: Bitta yo'lakdan boshi berk ko'chagacha kirib, keyin ortga qaytadi.", "dfs"]], "map": [[[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1], [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1], [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1], [1, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1], [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1], [1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1], [1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1], [1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1, 0, 0, 1], [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1], [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 1, 1, 1, 1], [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1], [1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1], [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1], [1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1], [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1], [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]], [1, 1], [15, 15]]}, {"title": "TUB SONLAR: 1 dan 400 gacha saralash", "legend": [["Tub son", "#34d399"], ["Tekshirilmoqda", "#fb923c"], ["O'chirildi", "#1e293b"]], "type": "primes", "speed": 28, "algos": [["Oddiy bo'lish", "Usuli: Har bir sonni ildizigacha bo'lgan sonlarga bo'lib tekshiradi.", "trial_primes"], ["Eratosfen g'alviri", "Usuli: Tub sonni topgach, uning barcha karralilarini birdan o'chiradi.", "sieve_primes"]]}, {"title": "FIBONACHCHI (n = 18): Xotira kuchi", "legend": [["Jarayon", "#fb923c"], ["Yakunlandi", "#34d399"]], "type": "fib", "speed": 35, "algos": [["Oddiy Rekursiya", "Usuli: Har safar oldingi ikkita qiymatni noldan qayta hisoblaydi.", "fib_recursive"], ["Dinamik dasturlash (DP)", "Usuli: Hisoblangan qiymatlarni xotirada saqlab, tayyoridan foydalanadi.", "fib_dp"]]}, {"title": "FINAL: 22 ta shaharni eng qisqa aylanish (TSP)", "legend": [["Boshlanish", "#f87171"], ["Shahar", "#facc15"], ["Yo'nalish", "#38bdf8"], ["Yakuniy yo'l", "#34d399"]], "type": "tsp", "speed": 240, "algos": [["Greedy (Ochko'z)", "Usuli: Har safar o'ziga eng yaqin turgan keyingi shaharga yuradi.", "tsp_greedy"], ["2-Opt Optimizatsiya", "Usuli: Kesishib qolgan yo'llarni topib, qayta ulab tekislab boradi.", "tsp_2opt"]], "points": [[0.3520195224598564, 0.20671330609658162], [0.6267849573534772, 0.14084648080073592], [0.5301408836176189, 0.3871786902065719], [0.12871909681075372, 0.506246015879113], [0.1114963530912673, 0.4442623742764042], [0.1386785558026799, 0.15619893120884665], [0.4365961188797118, 0.774555784724512], [0.1839936473657023, 0.2675207302698922], [0.607043906820695, 0.8760755116638848], [0.564766476838699, 0.41321159870665536], [0.9000542886980529, 0.11912945171891529], [0.8011135056008908, 0.3232718005186081], [0.20117427002024754, 0.17894547998582944], [0.3391247322456249, 0.7655461416608264], [0.23181015913610747, 0.5685441374764717], [0.6166873138979946, 0.3928139358896143], [0.5401053511960286, 0.13274273897759145], [0.13006498277163545, 0.2530053187682343], [0.6515359774727002, 0.4391775367622985], [0.3438836231165049, 0.5718719653464166], [0.46067487615145136, 0.3318042773654932], [0.7472787644788926, 0.6671553243328399]]}];
// Each yield is one visible operation in the supplied tournament.
function* search(id,{target}) {
  const seen=new Set();
  function frame(i){seen.add(i);return {seen,i,found:i===target}}
  if(id==='linear_search'){for(let i=0;i<=target;i++) yield frame(i)}
  else if(id==='binary_search'){
    let lo=0,hi=399;
    while(lo<=hi){const mid=Math.floor((lo+hi)/2);yield frame(mid);if(mid===target)return;if(mid<target)lo=mid+1;else hi=mid-1}
  }else{
    let start=0;
    while(start<400){const k=Math.min(start+20,399);yield frame(k);if(k===target)return;if(k>target)break;start=k}
    for(let k=start;k<=target;k++)yield frame(k);
  }
}
function* sort(id,data){
  const a=data.slice(),n=a.length;
  const swap=(i,j)=>{[a[i],a[j]]=[a[j],a[i]]};
  const frame=(...active)=>({a,active});
  function* merge(l,r){
    if(l>=r)return;
    const m=(l+r)>>1;yield* merge(l,m);yield* merge(m+1,r);
    let i=l,j=m+1;const tmp=[];
    while(i<=m&&j<=r){yield frame(i,j);tmp.push(a[i]<=a[j]?a[i++]:a[j++])}
    while(i<=m)tmp.push(a[i++]);while(j<=r)tmp.push(a[j++]);
    for(let k=0;k<tmp.length;k++){a[l+k]=tmp[k];yield frame(l+k)}
  }
  function* quick(l,r){
    if(l>=r)return;
    let i=l;const pivot=a[r];
    for(let j=l;j<r;j++){yield frame(j,r);if(a[j]<=pivot){swap(i,j);yield frame(i,j);i++}}
    swap(i,r);yield frame(i);yield* quick(l,i-1);yield* quick(i+1,r);
  }
  function* heap(size,i){
    let m=i,l=i*2+1,r=l+1;
    if(l<size&&a[l]>a[m])m=l;if(r<size&&a[r]>a[m])m=r;
    if(m!==i){swap(m,i);yield frame(m,i);yield* heap(size,m)}
  }
  switch(id){
    case 'bubble':
      for(let i=0;i<n;i++){let moved=false;for(let j=0;j<n-1-i;j++){yield frame(j,j+1);if(a[j]>a[j+1]){swap(j,j+1);moved=true;yield frame(j,j+1)}}if(!moved)break}break;
    case 'selection':
      for(let i=0;i<n;i++){let m=i;for(let j=i+1;j<n;j++){yield frame(m,j);if(a[j]<a[m])m=j}swap(i,m);yield frame(i,m)}break;
    case 'insertion':case 'shell':
      for(let gap=id==='shell'?n>>1:1;gap;gap>>=1){
        for(let i=gap;i<n;i++){let j=i;const v=a[i];while(j>=gap&&a[j-gap]>v){a[j]=a[j-gap];yield frame(j,j-gap);j-=gap}a[j]=v;yield frame(j)}
      }break;
    case 'merge':yield* merge(0,n-1);break;
    case 'quick':yield* quick(0,n-1);break;
    case 'heap':
      for(let i=(n>>1)-1;i>=0;i--)yield* heap(n,i);
      for(let i=n-1;i>0;i--){swap(0,i);yield frame(0,i);yield* heap(i,0)}break;
    case 'radix':
      for(let exp=1;exp<=Math.max(...a);exp*=10){
        const buckets=Array.from({length:10},()=>[]);for(let i=0;i<n;i++){buckets[Math.floor(a[i]/exp)%10].push(a[i]);yield frame(i)}
        let i=0;for(const v of buckets.flat()){a[i]=v;yield frame(i++)}
      }break;
  }
  yield frame();
}
function* maze(id,[grid,start,end]){
  const w=grid[0].length,cell=([r,c])=>r*w+c,s=cell(start),e=cell(end);
  const h=k=>Math.abs(Math.floor(k/w)-end[0])+Math.abs(k%w-end[1]);
  const stack=[s],seen=new Set(id==='astar'?[]:[s]),parent=new Map(),cost=new Map([[s,0]]),path=new Set();
  while(stack.length){
    if(id==='astar')stack.sort((a,b)=>(cost.get(a)+h(a))-(cost.get(b)+h(b))||cost.get(a)-cost.get(b)||a-b);
    const i=id==='dfs'?stack.pop():stack.shift();
    if(id==='astar'&&seen.has(i))continue;seen.add(i);
    yield {seen,i,path};
    if(i===e){let p=i;while(parent.has(p)){path.add(p);p=parent.get(p)}yield {seen,i,path};return}
    const directions=id==='dfs'?[[-1,0],[0,-1],[1,0],[0,1]]:[[0,1],[1,0],[0,-1],[-1,0]];
    for(const [dr,dc] of directions){
      const r=Math.floor(i/w)+dr,c=i%w+dc,k=r*w+c;
      if(grid[r]?.[c]!==0||seen.has(k))continue;
      const g=cost.get(i)+1;if(id==='astar'&&g>=(cost.get(k)??Infinity))continue;
      if(id!=='astar')seen.add(k);cost.set(k,g);parent.set(k,i);stack.push(k);
    }
  }
}
function* primes(id){
  const prime=new Set(),out=new Set([1]);const frame=i=>({prime,out,i});
  for(let n=2;n<=400;n++){
    if(id==='trial_primes'){
      for(let d=2;d*d<=n;d++){yield frame(n);if(n%d===0){out.add(n);break}}
      if(!out.has(n))prime.add(n);yield frame(n);
    }else if(!out.has(n)){
      prime.add(n);yield frame(n);for(let m=n*n;m<=400;m+=n)if(!out.has(m)){out.add(m);yield frame(m)}
    }
  }
}
function* fib(id){
  let calls=0;
  function* rec(k){calls++;if(calls%25===0||k<=1)yield {calls,max:8361};if(k<2)return k;const a=yield* rec(k-1),b=yield* rec(k-2);return a+b}
  if(id==='fib_recursive'){const val=yield* rec(18);yield {calls,max:8361,val}}
  else{let a=0,b=1;for(let k=2;k<=18;k++){[a,b]=[b,a+b];yield {calls:k,max:18}}yield {calls:18,max:18,val:b}}
}
function* tsp(id,pts){
  const dist=(i,j)=>Math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1]);
  const length=p=>p.reduce((sum,v,i)=>sum+dist(v,p[(i+1)%p.length]),0);
  let order=pts.map((_,i)=>i);
  if(id==='tsp_greedy'){
    const available=order.slice(1);order=[0];while(available.length){const last=order.at(-1);
      let best=0;for(let i=1;i<available.length;i++)if(dist(last,available[i])<dist(last,available[best]))best=i;
      order.push(available.splice(best,1)[0]);yield {order,len:length(order),closed:false}}
  }else{
    let improved=true;yield {order,len:length(order),closed:true};
    while(improved){improved=false;for(let i=1;i<order.length-1;i++)for(let j=i+1;j<order.length;j++){
      const next=[...order.slice(0,i),...order.slice(i,j+1).reverse(),...order.slice(j+1)];
      if(length(next)+1e-6<length(order)){order=next;improved=true;yield {order,len:length(order),closed:true}}
    }}
    return;
  }
  yield {order,len:length(order),closed:true};
}
function input(r){
  if(r.type==='search')return {target:250+Math.floor(Math.random()*136)};
  if(r.type==='maze')return r.map;if(r.type==='tsp')return r.points;
  if(r.type!=='sort')return null;
  const a=Array.from({length:32},(_,i)=>i+1);
  if(r.mode==='reversed')return a.reverse();
  if(r.mode==='random'){for(let i=31;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}}
  else for(let k=0;k<3;k++){const i=Math.floor(Math.random()*32),j=(i+1+Math.floor(Math.random()*31))%32;[a[i],a[j]]=[a[j],a[i]]}
  return a;
}


export function mount(root,{signal,result}){
root.innerHTML="<style>\n:host{color-scheme:dark;--bg:#0a101b;--card:#141f30;--line:#2b3c50;--text:#f2f6ff;--sub:#afbed0;--cyan:#38bdf8;--green:#34d399}*{box-sizing:border-box}:host{margin:0;background:var(--bg);color:var(--text);font:16px/1.45 system-ui,sans-serif}main{max-width:1640px;margin:auto;padding:clamp(14px,2vw,32px)}header,footer,.row,.team,.rounds,.legend{display:flex;align-items:center}header,footer,.row,.team{justify-content:space-between;gap:10px}h1,h2,h3,p{margin:0}h1{font-size:clamp(24px,3vw,42px);letter-spacing:-.05em}h2{font-size:clamp(20px,2.35vw,34px);line-height:1.18;letter-spacing:-.035em}header{margin-bottom:16px}button{font:inherit;font-weight:650;color:var(--text);background:#203045;border:1px solid #35485e;border-radius:8px;padding:8px 13px;cursor:pointer}button:hover{background:#30455d}button:focus-visible{outline:3px solid #facc15;outline-offset:2px}button:disabled{opacity:.4;cursor:default}.teams{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:19px}.team{background:var(--card);border-top:3px solid var(--color);border-radius:8px;padding:8px 12px}.team strong{color:var(--color);font-size:24px;font-variant-numeric:tabular-nums}.team button{padding:1px 8px}.team span{font-weight:650}.rounds,.legend{gap:6px;flex-wrap:wrap}.rounds{margin:5px 0 12px}.rounds button{padding:5px 12px}.rounds [aria-current=true]{background:#b5eeff;color:#071523}.legend{color:var(--sub);font-size:13px;gap:14px;margin:10px 0 14px}.legend i{display:inline-block;width:9px;height:9px;margin-right:5px}#arena{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:12px}article{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px;display:flex;flex-direction:column;min-width:0}article.win{border-color:var(--green)}h3{font-size:clamp(16px,1.6vw,24px);line-height:1.17}.badge{white-space:nowrap;color:var(--sub);font-size:13px}.win .badge{color:var(--green)}article p{color:var(--sub);font-size:14px;line-height:1.4;min-height:3.2em;margin:8px 0}canvas{width:100%;height:clamp(160px,33vh,430px);display:block;background:#0b1424;border-radius:5px}small{margin-top:8px;color:var(--sub);font:600 14px/1.3 ui-monospace,monospace}footer{margin:16px 0;flex-wrap:wrap}footer div{display:flex;align-items:center;flex-wrap:wrap;gap:6px}#play{background:#48dab1;color:#072118}#rate{min-width:42px;text-align:center}.speed{color:var(--sub)}@media(max-width:840px){.team{flex-wrap:wrap}.teams{grid-template-columns:repeat(2,1fr)}article .row{align-items:flex-start;flex-direction:column}article p{min-height:4.4em}}@media(max-width:610px){#arena{grid-template-columns:1fr}article .row{flex-direction:row}article p{min-height:0}canvas{height:200px}.rounds button{flex:1 1 15%}header button{font-size:13px}.legend{gap:7px}.team{padding:6px}.teams{gap:6px}.team span{font-size:14px}}\n#predict{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:14px 0}#predict b{width:100%}#tally{color:#b5eeff;font-weight:700}#title{margin-top:12px}</style><main><header><h1>Algoritmlar blits-turniri</h1><button id=\"full\">To‘liq ekran</button></header><p id=\"tally\"></p><section id=\"predict\" aria-label=\"Taxmin\"></section><nav class=\"rounds\" aria-label=\"Raund tanlash\"></nav><h2 id=\"title\"></h2><div class=\"legend\"></div><section id=\"arena\"></section><footer><div><button id=\"play\">Boshlash</button><button id=\"reset\">Qayta</button><button id=\"prev\">← Oldingi</button><button id=\"next\">Keyingi →</button></div><div class=\"speed\">Tezlik <button id=\"slower\" aria-label=\"Sekinlashtirish\">−</button><b id=\"rate\">1×</b><button id=\"faster\" aria-label=\"Tezlashtirish\">+</button></div></footer></main>";const $=s=>root.querySelector(s);

let pick=null,botPick=null;
const results=new Map();
function tally(){
 const rows=[...results.values()];
 const user=rows.filter(r=>r[0]).length,bot=rows.filter(r=>r[1]).length;
 $('#tally').textContent='Siz '+user+'  ·  Bot '+bot+'  |  '+rows.length+' / 10 raund';
 if(rows.length===10)result(user);
}
function prediction(){
 tally();const box=$('#predict');box.replaceChildren();
 const title=document.createElement('b');title.textContent='Qaysi algoritm eng kam ko‘rgazmali qadamda tugaydi?';box.append(title);
 $('#play').disabled=true;
 panels.forEach((p,i)=>{const b=document.createElement('button');b.textContent=rounds[round].algos[i][0];b.onclick=()=>{
 pick=i;botPick=Math.floor(Math.random()*panels.length);box.replaceChildren(title);
 title.textContent='Siz: '+rounds[round].algos[pick][0]+'  ·  Bot: '+rounds[round].algos[botPick][0];
 $('#play').disabled=false;toggle();};box.append(b)});
}
function settle(){
 const least=Math.min(...panels.map(p=>p.steps));
 const win=panels[pick].steps===least,botWin=panels[botPick].steps===least;
 if(!results.has(round))results.set(round,[win,botWin]);
 $('#predict').firstChild.textContent='Eng kam qadam: '+panels.filter(p=>p.steps===least).map(p=>p.card.querySelector('h3').textContent).join(', ')+' ('+least+'). '+(win?'To‘g‘ri topdingiz!':'Sizning taxminingiz mos kelmadi.')+' Bot '+(botWin?'topdi.':'adashdi.');
 tally();
}

const color={cyan:'#38bdf8',green:'#34d399',yellow:'#facc15',red:'#f87171',orange:'#fb923c',empty:'#20304a'};
const speeds=[.25,.5,.75,1,1.5,2,3], scores=[0,0,0,0];
let round=0,data,panels=[],running=false,timer,rank=0,speed=3;
rounds.forEach((_,i)=>{const b=document.createElement('button');b.textContent=i+1;b.setAttribute('aria-label',(i+1)+'-raund');b.onclick=()=>loadRound(i);$('.rounds').append(b)});
function draw(p){
  const cv=p.canvas,ctx=cv.getContext('2d'),box=cv.getBoundingClientRect(),w=box.width,h=box.height,ratio=Math.min(devicePixelRatio||1,2);
  if(cv.width!==Math.round(w*ratio)||cv.height!==Math.round(h*ratio)){cv.width=Math.round(w*ratio);cv.height=Math.round(h*ratio)}
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
  const s=p.state||{},kind=rounds[round].type;
  function rect(x,y,width,height,col){ctx.fillStyle=col;ctx.fillRect(x,y,width,height)}
  function label(txt,y){ctx.textAlign='center';ctx.fillStyle='#f2f6ff';ctx.font='bold 18px system-ui';ctx.fillText(txt,w/2,y)}
  if(kind==='sort'){const a=s.a||data;a.forEach((v,i)=>{const bw=w/a.length,bh=(h-12)*v/32;rect(i*bw+1,h-bh,bw-2,bh,p.done?color.green:s.active?.includes(i)?color.orange:color.cyan)});return}
  if(kind==='fib'){
    const calls=s.calls||0;label(p.id==='fib_recursive'?calls+' ta chaqiruv':'Hisoblangan indeks: '+calls,h*.34);
    rect(w*.1,h*.47,w*.8,16,color.empty);rect(w*.1,h*.47,w*.8*Math.min(1,calls/(s.max||1)),16,p.done?color.green:color.orange);
    if(s.val!==undefined)label('F(18) = '+s.val,h*.74);return;
  }
  if(kind==='tsp'){
    const pts=data,order=s.order||[];
    if(order.length){ctx.strokeStyle=p.done?color.green:color.cyan;ctx.lineWidth=2;ctx.beginPath();
      order.forEach((j,i)=>{const [x,y]=pts[j];if(i===0)ctx.moveTo(x*w,y*h);else ctx.lineTo(x*w,y*h)});if(s.closed)ctx.closePath();ctx.stroke()}
    pts.forEach(([x,y],i)=>{ctx.fillStyle=i?color.yellow:color.red;ctx.beginPath();ctx.arc(x*w,y*h,i?4:6,0,2*Math.PI);ctx.fill()});return;
  }
  const n=kind==='maze'?17:20;
  for(let k=0;k<n*n;k++){
    let col=color.empty,r=Math.floor(k/n),c=k%n;
    if(kind==='search')col=k===data.target?(s.found?color.green:color.yellow):k===s.i?color.orange:s.seen?.has(k)?color.cyan:color.empty;
    if(kind==='primes'){const v=k+1;col=v===s.i&&!p.done?color.orange:s.prime?.has(v)?color.green:s.out?.has(v)?'#121a29':color.empty}
    if(kind==='maze'){const [grid,st,en]=data;col=r===st[0]&&c===st[1]?color.green:r===en[0]&&c===en[1]?color.red:grid[r][c]?'#43556d':s.path?.has(k)?color.yellow:k===s.i?color.orange:s.seen?.has(k)?color.cyan:'#152238'}
    rect(c*w/n+1,r*h/n+1,w/n-1.7,h/n-1.7,col);
  }
}
function stop(){clearTimeout(timer);running=false;$('#play').textContent='Boshlash'}
function loadRound(i){
  pick=null;botPick=null;
  stop();round=i;rank=0;const r=rounds[i];data=input(r);
  $('.rounds').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-current',j===i));
  $('#title').textContent=(i+1)+'-raund · '+r.title;$('.legend').replaceChildren();
  r.legend.forEach(([name,col])=>{const item=document.createElement('span'),dot=document.createElement('i');dot.style.background=col;item.append(dot,name);$('.legend').append(item)});
  $('#prev').disabled=i===0;$('#next').disabled=i===9;$('#arena').replaceChildren();$('#arena').style.setProperty('--cols',r.algos.length);
  panels=r.algos.map(([name,desc,id])=>{const card=document.createElement('article');
    card.innerHTML='<div class="row"><h3></h3><b class="badge">Tayyor</b></div><p></p><canvas></canvas><small>0 qadam</small>';
    card.querySelector('h3').textContent=name;card.querySelector('p').textContent=desc.replace(/^Usuli: /,'');$('#arena').append(card);
    return {card,id,badge:card.querySelector('.badge'),info:card.querySelector('small'),canvas:card.querySelector('canvas'),gen:({search,sort,maze,primes,fib,tsp})[r.type](id,data),steps:0,done:false};
  });panels.forEach(draw);prediction()
}
function tick(){
  const stride=({fib:24,primes:12,sort:6,maze:3,search:3,tsp:1})[rounds[round].type];
  if(!running)return;
  for(let batch=0;batch<stride;batch++)for(const p of panels){if(p.done)continue;const f=p.gen.next();
    if(f.done){p.done=true;p.badge.textContent=(++rank)+'-o‘rin';if(rank===1)p.card.classList.add('win')}
    else{p.steps++;p.state=f.value}
    p.info.textContent=p.steps+' qadam'+(p.state?.len!==undefined?' · Masofa '+p.state.len.toFixed(2):'');
  }
  panels.forEach(draw);
  if(panels.every(p=>p.done)){settle();stop();$('#play').textContent='Yana boshlash';return}
  timer=setTimeout(tick,Math.max(8,Math.min(60,rounds[round].speed)/speeds[speed]));
}
function toggle(){
  if(pick===null)return;
  if(running){stop();$('#play').textContent='Davom etish';panels.filter(p=>!p.done).forEach(p=>p.badge.textContent='Pauza');return}
  if(panels.every(p=>p.done)){loadRound(round);return}
  running=true;$('#play').textContent='Pauza';panels.filter(p=>!p.done).forEach(p=>p.badge.textContent='Ishlamoqda');tick()
}
function changeSpeed(d){speed=Math.max(0,Math.min(speeds.length-1,speed+d));$('#rate').textContent=speeds[speed]+'×';$('#slower').disabled=speed===0;$('#faster').disabled=speed===speeds.length-1}
function fullscreen(){if(document.fullscreenElement)document.exitFullscreen();else root.host.requestFullscreen?.().catch(()=>{})}
$('#full').onclick=fullscreen;$('#play').onclick=toggle;$('#reset').onclick=()=>loadRound(round);$('#next').onclick=()=>loadRound(round+1);$('#prev').onclick=()=>loadRound(round-1);$('#slower').onclick=()=>changeSpeed(-1);$('#faster').onclick=()=>changeSpeed(1);
window.addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
  const actions={' ':toggle,ArrowRight:()=>$('#next').click(),ArrowLeft:()=>$('#prev').click(),r:()=>loadRound(round),R:()=>loadRound(round),'+':()=>changeSpeed(1),'=':()=>changeSpeed(1),'-':()=>changeSpeed(-1),F11:fullscreen};
  if(actions[e.key]){e.preventDefault();actions[e.key]()}else if(/^[1-3]$/.test(e.key)) $('#predict').querySelectorAll('button')[Number(e.key)-1]?.click()
},{signal});
window.addEventListener('resize',()=>panels.forEach(draw),{signal});signal.addEventListener('abort',stop,{once:true});loadRound(0);


}
