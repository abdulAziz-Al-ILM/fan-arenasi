import {duel} from '../duel.js';
const questions=[
 {source:'Turniket jurnali',title:'Serverxonaga kim kirgan?',prompt:'Imtihon javoblari tunda yo‘qoldi. Jurnalni ochib, to‘rtta dalilga ham mos keladigan odamni toping.',raw:'Soat > 20  ·  Qavat = 3  ·  Muddat > 15 daqiqa  ·  Ism A bilan boshlanadi',answers:['Azizbek Rahimov','Sardor Karimov','Temur Rahimov','Malika Xolmatov'],reason:'Azizbek soat 22 da 3-qavatga kirgan va 27 daqiqa qolgan.'},
 {source:'Kameralarni tekshirish',title:'Eshikni kim ochib bergan?',prompt:'Gumondorning sherigi ham o‘sha soatda kirgan. Qisqa tashrifni izlang.',raw:'Soat = 22  ·  Qavat = 3  ·  Muddat < 10 daqiqa',answers:['Sardor Karimov','Azizbek Rahimov','Sevara Karimov','Temur Rahimov'],reason:'Sardorning mos yozuvida 7 daqiqa ko‘rsatilgan.'},
 {source:'Yakuniy hisobot',title:'3-qavatga nechta kirish qayd etilgan?',prompt:'Faqat qavat bo‘yicha saralang. Bir odam ikki marta kelgan bo‘lsa, ikkala tashrifni ham hisoblang.',raw:'Har bir satr = bitta tashrif',answers:['34','33','35','43'],reason:'Jurnaldagi 200 ta yozuvdan 34 tasi 3-qavatga tegishli.'}
];
function evidence(records){
 return target=>{
 target.innerHTML='<details><summary>Turniket jurnalini ochish ('+records.length+' ta yozuv)</summary><div id="filters"><label>Ism yoki familiya<input type="search"></label><label>Qavat<select aria-label="Qavat"><option value="">Barchasi</option></select></label><label>Soat<select aria-label="Soat"><option value="">Barchasi</option></select></label></div><p class="count"></p><div class="scroll"><table><thead><tr><th>Ism</th><th>Soat</th><th>Qavat</th><th>Daqiqa</th></tr></thead><tbody></tbody></table></div></details>';
 const name=target.querySelector('input'),[floor,hour]=target.querySelectorAll('select');
 function options(select,col){for(const x of [...new Set(records.map(r=>+r[col]))].sort((a,b)=>a-b))select.add(new Option(x,x))}
 options(floor,2);options(hour,1);
 function filter(){
 const rows=records.filter(r=>r[0].toLowerCase().includes(name.value.toLowerCase())&&(!floor.value||r[2]===floor.value)&&(!hour.value||r[1]===hour.value));
 const body=target.querySelector('tbody');body.replaceChildren();
 for(const row of rows){const tr=body.insertRow();for(const value of row)tr.insertCell().textContent=value}
 target.querySelector('.count').textContent=rows.length+' ta yozuv';
 }
 target.addEventListener('input',filter);filter();
 };
}
export async function mount(root,context){
 const response=await fetch(new URL('./loglar.txt',import.meta.url),{signal:context.signal});
 if(!response.ok)throw Error('Jurnal ochilmadi');
 const records=(await response.text()).trim().split(/\r?\n/).map(line=>line.split(','));
 if(!context.signal.aborted)duel(root,context,'Maxsus tergov',questions,evidence(records));
}
