const palette=['#68aaff','#8ae48b','#ffa255','#c290ff','#ffd461'];
// Stretch the distance scale with the leader so all four cars stay on the map.
function drawTrack(canvas,rows,large,time,active){
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 const d=Math.min(devicePixelRatio||1,1.5);if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 const c=canvas.getContext('2d');c.setTransform(d,0,0,d,0,0);c.fillStyle='#101b26';c.fillRect(0,0,w,h);
 c.strokeStyle='#20303c';c.lineWidth=1;c.beginPath();for(let x=0;x<w;x+=24){c.moveTo(x,0);c.lineTo(x,h)}for(let y=0;y<h;y+=24){c.moveTo(0,y);c.lineTo(w,y)}c.stroke();
 const end=Math.max(1000,Math.ceil(Math.max(0,...rows.map(p=>p.pos))/250)*250);
 const route=(m,lane=0)=>[24+(w-48)*m/end,h*.53+(course(36+m*1.42).x/50)*h*.24+lane];
 const path=()=>{c.beginPath();for(let m=0;m<=end;m+=end/160){const [x,y]=route(m);if(m)c.lineTo(x,y);else c.moveTo(x,y)}};
 c.lineCap='round';path();c.lineWidth=14;c.strokeStyle='#334858';c.stroke();path();c.lineWidth=9;c.strokeStyle='#101820';c.stroke();
 c.font='700 10px monospace';c.fillStyle='#abbdca';c.fillText('START',10,17);c.textAlign='right';c.fillText('XARITA · 0–'+(end/1000).toLocaleString('uz-UZ')+' km',w-10,17);c.textAlign='left';
 for(const p of rows){
  const [x,y]=route(p.pos,(p.team-1.5)*6),age=time-p.seen;
  if(p.nitro>0||p.effect==='light'&&!p.finish){c.strokeStyle=palette[p.team];c.lineWidth=3;c.beginPath();c.moveTo(x-17,y+1);c.lineTo(x,y);c.stroke()}
  c.beginPath();c.arc(x,y,5,0,Math.PI*2);c.fillStyle=palette[p.team];c.fill();c.strokeStyle='#0d1721';c.lineWidth=1.5;c.stroke();
  if(active&&age>=0&&age<850){c.strokeStyle=p.effect==='bomb'?'#ff794b':palette[p.team];c.globalAlpha=1-age/850;c.beginPath();c.arc(x,y,6+age*.016,0,Math.PI*2);c.stroke();c.globalAlpha=1;c.fillStyle='#fff';c.fillText(p.effect==='bomb'?'Zarba':p.effect==='light'?'Marra':'+100',Math.min(w-35,x+5),Math.max(18,y-11))}
 }
}

/* The circuit, cars and track furniture share a right-handed world, measured in metres.
   The renderer clips faces at the camera and projects the same mesh from each viewpoint. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const TAU=Math.PI*2, smooth=(a,b,t)=>a+(b-a)*t;
const sessions=new WeakMap(), carMeshes=new Map(), skylineCache=new WeakMap();
const horizonArt=new Image();horizonArt.src='./games/race/port.webp';
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const noise=n=>{const v=Math.sin(n*78.233+32.41)*43758.54;return v-Math.floor(v)};
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const minus=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{const n=Math.hypot(...a)||1;return a.map(v=>v/n)};
const hex=(col,fac=1)=>{const n=parseInt(col.slice(1),16);return 'rgb('+[n>>16,(n>>8)&255,n&255].map(v=>Math.round(clamp(v*fac,0,255))).join(',')+')'};
function course(z){
 const x=27*Math.sin(z/83)+19*Math.sin(z/48+.6),y=3*Math.sin(z/67)+1.8*Math.sin(z/115+.7);
 const dx=27/83*Math.cos(z/83)+19/48*Math.cos(z/48+.6);
 return {x,y,heading:Math.atan(dx),grade:3/67*Math.cos(z/67)+1.8/115*Math.cos(z/115+.7)};
}
function track(z,lane=0,lift=0){const r=course(z);return [r.x+Math.cos(r.heading)*lane,r.y+lift,z-Math.sin(r.heading)*lane]}
function camera(eye,target,focal,w,h,bank){
 const forward=unit(minus(target,eye)),right=unit(cross([0,1,0],forward)),up=cross(forward,right);
 const cs=Math.cos(bank),sn=Math.sin(bank);
 return {view(p){const v=minus(p,eye),x=dot(right,v),y=dot(up,v);return [cs*x+sn*y,cs*y-sn*x,dot(forward,v)]},
  project(p){return [w*.5+focal*p[0]/p[2],h*.47-focal*p[1]/p[2]]}};
}
function submit(list,cam,verts,color,layer=0){
 const view=verts.map(cam.view);
 if(view.every(p=>p[2]<.65))return;
 let clipped=view;
 if(view.some(p=>p[2]<.65)){
  clipped=[];for(let i=0;i<view.length;i++){const a=view[(i+view.length-1)%view.length],b=view[i];
   if((a[2]>=.65)!==(b[2]>=.65)){const u=(.65-a[2])/(b[2]-a[2]);clipped.push([smooth(a[0],b[0],u),smooth(a[1],b[1],u),.65])}
   if(b[2]>=.65)clipped.push(b)
  }
 }
 list.push({depth:clipped.reduce((s,p)=>s+p[2],0)/clipped.length+layer,xy:clipped.map(cam.project),color});
}
function paint(c,list,w,h){
 list.sort((a,b)=>b.depth-a.depth);
 for(const {xy,color} of list){
  if(xy.every(p=>p[0]<0)||xy.every(p=>p[0]>w)||xy.every(p=>p[1]<0)||xy.every(p=>p[1]>h))continue;
  c.beginPath();c.moveTo(...xy[0]);for(let i=1;i<xy.length;i++)c.lineTo(...xy[i]);c.closePath();c.fillStyle=color;c.fill();
 }
}
function gradient(c,y,h,colors){const g=c.createLinearGradient(0,y,0,h);colors.forEach(([n,v])=>g.addColorStop(n,v));return g}
function sky(c,canvas,w,h,yaw,pitch){
 let data=skylineCache.get(canvas);
 if(!data||data.w!==w||data.h!==h){
  const bg=document.createElement('canvas');bg.width=Math.ceil(w*1.8);bg.height=Math.ceil(h*1.6);const p=bg.getContext('2d'),W=bg.width,H=bg.height;
  p.fillStyle=gradient(p,0,H,[[0,'#192c51'],[.25,'#646080'],[.49,'#f0a185'],[.57,'#ffd392'],[.72,'#c28777'],[1,'#514451']]);p.fillRect(0,0,W,H);
  const sunX=W*.57,sunY=H*.44,rad=H*.055,g=p.createRadialGradient(sunX,sunY,rad*.8,sunX,sunY,H*.26);
  g.addColorStop(0,'#fff2b0cf');g.addColorStop(.32,'#ffd98955');g.addColorStop(1,'#ffbd6900');p.fillStyle=g;p.fillRect(0,0,W,H);
  p.fillStyle='#fff1bd';p.beginPath();p.arc(sunX,sunY,rad,0,TAU);p.fill();
  for(let j=0;j<4;j++){
   const base=H*(.49+j*.047);p.fillStyle=['#b69099','#9c7b8e','#745c78','#58485d'][j];
   p.beginPath();p.moveTo(0,H);for(let i=0;i<=120;i++){const x=W*i/120;
    const ridge=.4+.22*Math.sin(i*.11+j*2)+.16*Math.sin(i*.26-j*2)+.09*Math.sin(i*.52+j*7)+noise(i+j*800)*.09;
    p.lineTo(x,base-H*ridge*(.16+j*.018));
   }p.lineTo(W,H);p.fill()
  }
  data={bg,w,h};skylineCache.set(canvas,data)
 }
 c.drawImage(data.bg,-(data.bg.width-w)*(.5+.32*Math.sin(yaw)),clamp(-h*.26+pitch*h,-h*.59,0));
 if(horizonArt.complete&&horizonArt.naturalWidth){
  const iw=horizonArt.naturalWidth,ih=horizonArt.naturalHeight,scale=Math.max(w*1.45/iw,h*1.25/ih);
  const fullW=iw*scale,fullH=ih*scale;
  c.drawImage(horizonArt,-(fullW-w)*(.5+.38*Math.sin(yaw)),clamp(h*.39+pitch*h*.65-fullH*.57,h-fullH,0),fullW,fullH);
 }
}
function boxMesh(mesh,x,y,z,w,h,d,col){
 const p=[[x-w,y,z-d],[x+w,y,z-d],[x+w,y,z+d],[x-w,y,z+d],[x-w,y+h,z-d],[x+w,y+h,z-d],[x+w,y+h,z+d],[x-w,y+h,z+d]];
 for(const [ind,shade] of [[[0,1,5,4],.78],[[1,2,6,5],.62],[[2,3,7,6],.90],[[3,0,4,7],.80],[[4,5,6,7],1.16]]){
  mesh.push([ind.map(i=>p[i]),hex(col,shade)])
 }
}
function bodyShell(m,rings,base){
 const glass=base==='#364758',material=glass?4:3;
 // Sample longitudinal curves and a continuous cross section for the clear-coated body.
 const sections=[];
 for(let k=0;k<rings.length-1;k++){
  const a=rings[Math.max(0,k-1)],b=rings[k],c=rings[k+1],d=rings[Math.min(rings.length-1,k+2)];
  for(let j=0;j<3;j++){
   const u=j/3;sections.push(b.map((x,i)=>i===0?smooth(x,c[i],u):
    .5*((2*x)+(-a[i]+c[i])*u+(2*a[i]-5*x+4*c[i]-d[i])*u*u+(-a[i]+3*x-3*c[i]+d[i])*u*u*u)));
  }
 }sections.push(rings[rings.length-1]);
 const loop=([z,w,b,shoulder,top,r])=>{
  const left=[[-w*.92,b,z],[-w*.995,smooth(b,shoulder,.63),z],[-w,shoulder,z]];
  for(let j=1;j<=5;j++){const t=j*Math.PI/10;left.push([-(r+(w-r)*Math.cos(t)),shoulder+(top-shoulder)*Math.sin(t),z])}
  const crown=[0,top+(glass?.027:.012),z];
  return [...left,crown,...left.slice().reverse().map(v=>[-v[0],v[1],z])]
 };
 const loops=sections.map(loop);
 for(let i=1;i<loops.length;i++)for(let j=0;j<loops[i].length-1;j++){
  const a=loops[i-1],b=loops[i];m.push([[a[j],a[j+1],b[j+1],b[j]],hex(base,.72+.30*Math.sin(Math.PI*(j+.5)/(a.length-1))),material])
 }
 for(const r of [0,loops.length-1])m.push([loops[r],hex(base,.78),material]);
}
function wheel(m,x,z,side){
 const y=.40,r=.39,seg=28;for(let i=0;i<seg;i++){
  const a=i*TAU/seg,b=(i+1)*TAU/seg;
  const p=(xx,rr,t)=>[xx,y+rr*Math.cos(t),z+rr*Math.sin(t)];
  const inner=x-side*.27,outer=x;
  m.push([[p(inner,r,a),p(outer,r,a),p(outer,r,b),p(inner,r,b)],i%3?'#191b22':'#292c34']);
  m.push([[p(outer,r,a),p(outer,r,b),p(outer,.245,b),p(outer,.245,a)],'#15171b']);
  m.push([[p(outer,.242,a),p(outer,.242,b),[outer,y,z]],i%2?'#8f9ba1':'#30343e']);
 }
}
function model(team){
 if(carMeshes.has(team))return carMeshes.get(team);
 const m=[],clr=palette[team];
 // A low prototype racer with separate fenders, cockpit, aero tunnels and wing.
 bodyShell(m,[[-2.23,.84,.23,.43,.57,.62],[-1.86,1.04,.15,.55,.73,.73],[-.86,1.01,.14,.54,.63,.68],[.5,.92,.15,.48,.58,.56],[1.51,1.05,.13,.42,.52,.53],[2.30,.86,.14,.28,.35,.46]],clr);
 for(const side of [-1,1]){
  for(const z of [-1.37,1.40])wheel(m,side*1.04,z,side);
  const shoulder=[[-1.84,.71],[-1.42,.87],[-.95,.72],[.66,.62],[1.38,.79],[1.93,.48]];
  for(let i=1;i<shoulder.length;i++){
   const [z1,y1]=shoulder[i-1],[z2,y2]=shoulder[i];
   m.push([[[side*.72,y1,z1],[side*.99,y1-.055,z1],[side*.99,y2-.055,z2],[side*.72,y2,z2]],hex(clr,1.13)])
  }
  boxMesh(m,side*.81,.19,-.16,.13,.13,.68,'#202633');
  boxMesh(m,side*.64,.65,-1.92,.05,.29,.09,'#242c37');
  m.push([[[side*.95,.47,-2.16],[side*.65,.50,-2.24],[side*.29,.44,-2.24],[side*.34,.39,-2.25],[side*.89,.43,-2.21]],'#ff3548']);
  m.push([[[side*.84,.42,2.12],[side*.54,.48,1.97],[side*.57,.43,2.10],[side*.81,.38,2.20]],'#e6fdff']);
 }
 bodyShell(m,[[-1.13,.59,.58,.61,.64,.39],[-.61,.54,.60,.79,1.07,.31],[.02,.50,.58,.80,1.14,.30],[.73,.48,.52,.62,.67,.30],[.91,.44,.52,.53,.56,.3]],'#364758');
 m.push([[[-.25,1.079,-.58],[.25,1.079,-.58],[.25,1.149,.015],[-.25,1.149,.015]],hex(clr,1.18)]);
 boxMesh(m,0,.89,-2.01,1.14,.075,.19,'#222b35');
 for(const side of [-1,1])boxMesh(m,side*1.12,.86,-2.01,.028,.17,.24,clr);
 boxMesh(m,0,.16,-2.18,.74,.13,.11,'#25282d');for(let i=-3;i<=3;i++)boxMesh(m,i*.17,.10,-2.19,.018,.15,.14,'#10151d');
 m.push([[[-.12,.56,.95],[.12,.56,.95],[.10,.36,2.20],[-.10,.36,2.20]],'#e8e4d5']);
 // Rear bumper assembly: exposed cooling grille, light signatures, diffuser and exhaust.
 const rear=(a,col)=>m.push([a.map(([x,y,z])=>[x,y,z??-2.247]),col]);
 rear([[-.80,.20],[-.78,.38],[-.52,.43],[.52,.43],[.78,.38],[.80,.20]],'#151b22');
 for(let j=-6;j<=6;j++)rear([[j*.097-.022,.245],[j*.097+.007,.34],[j*.097+.027,.34],[j*.097-.004,.245]],'#444852');
 for(const side of [-1,1]){
  rear([[side*.81,.46],[side*.76,.53],[side*.36,.49],[side*.20,.43],[side*.48,.45]],'#281729');
  rear([[side*.79,.485],[side*.73,.513],[side*.38,.476],[side*.28,.447],[side*.49,.462]],'#ff594b');
  rear([[side*.73,.501],[side*.40,.478],[side*.45,.480],[side*.74,.51]],'#ffd2b6');
  rear([[side*.61,.27],[side*.47,.27],[side*.45,.20],[side*.63,.20]],'#b4a8a0');
  rear([[side*.59,.25,-2.253],[side*.49,.25,-2.253],[side*.48,.212,-2.253],[side*.61,.212,-2.253]],'#32292d');
  m.push([[[side*.78,.735,-1.84],[side*.70,.735,-1.84],[side*.65,.645,-1.08],[side*.72,.646,-1.08]],'#f5dfb5']);
  m.push([[[side*.48,.78,-.64],[side*.31,1.065,-.50],[side*.31,1.10,-.03],[side*.50,.79,.33]],'#6b7886']);
  m.push([[[side*.48,.765,-.48],[side*.36,.996,-.38],[side*.35,1.01,-.06],[side*.48,.78,.16]],'#242c3b']);
 }
 rear([[-.14,.34,-2.255],[.14,.34,-2.255],[.14,.267,-2.255],[-.14,.267,-2.255]],'#dae0cf');
 m.push([[[-.91,.967,-2.20],[-.91,.967,-1.83],[-.72,.967,-1.83],[-.72,.967,-2.20]],'#f3d7a6']);
 carMeshes.set(team,m);return m;
}
function carPose(z,lane,slip=0){
 const leap=jump(z),base=track(z,lane,leap.h),r=course(z),a=r.heading+slip,cs=Math.cos(a),sn=Math.sin(a);
 return ([x,y,d])=>[base[0]+x*cs+d*sn,base[1]+y+(r.grade+leap.pitch)*d,base[2]-x*sn+d*cs]
}
function car3D(list,cam,actor,t,zoom){
 const {p,z,lane,slip}=actor,pose=carPose(z,lane,slip),age=(t-(p.seen??-10000))/1000,lit=p.effect==='light'&&!p.finish;
 const push=(v,col,layer=0)=>submit(list,cam,v.map(pose),col,layer);
 if(!jump(z).air)push([[-1.05,.045,-2.1],[-.86,.045,-2.48],[.99,.045,-2.43],[1.53,.045,-.92],[1.37,.045,1.72],[-.80,.045,2.00]],'#28283399',.07);
 for(const [v,col] of model(p.team))push(v,col);
 carEffects(actor,t,(v,col)=>submit(list,cam,v,col));
}
function carEffects(actor,t,emit){
 const {p,z,lane,slip}=actor,pose=carPose(z,lane,slip);
 const push=(v,col)=>emit(v.map(pose),col),age=(t-(p.seen??-10000))/1000,lit=p.effect==='light'&&!p.finish;
 if((p.effect==='boost'&&age<1.60)||p.nitro>0||lit){
  const len=(lit?8:p.nitro>0?6.0:2.1)*(.79+.18*Math.sin(t*.07));for(const s of [-1,1]){
   const x=s*.58;push([[x-.19,.37,-2.25],[x+.19,.37,-2.25],[x+.38*s,.20,-2.55-len]],'#63edffcc');
   push([[x-.095,.37,-2.26],[x+.10,.37,-2.26],[x+.10*s,.28,-2.30-len*.63]],'#f3ffff');
  }
 }
 if(p.effect==='bomb'&&age>=0&&age<1.1)for(let j=0;j<19;j++){
  const k=1+noise(j)*3.5,a=j*2.4,x=Math.cos(a)*k*age,y=.5+Math.sin(a)*age+2*age*(1-age);
  push([[x,y,-1-age*4],[x+.1,y+.06,-1.15-age*4],[x-Math.cos(a)*.36,y-.16,-1.45-age*4]],j%2?'#ffd275':'#ff8138')
 }
}
function chase(canvas,rows,t,active,attract=false){
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 let state=sessions.get(canvas);
 if(!state){state={last:t,world:36,vel:20,elapsed:0,positions:new Map(),focus:null,wasActive:false,angle:0};sessions.set(canvas,state)}
 if(active&&!state.wasActive){state.elapsed=0;state.positions.clear()}
 state.wasActive=active;
 const dt=clamp((t-state.last)/1000,0,.075);state.last=t;state.elapsed+=dt;
 const d=Math.min(devicePixelRatio||1,1.35);if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 const c=canvas.getContext('2d');c.setTransform(d,0,0,d,0,0);
 const personal=canvas.id==='trial'||canvas.id==='personal';
 const roster=attract?[{id:1,team:2,pos:28+19*Math.sin(state.elapsed*.83)},{id:2,team:0,pos:36},{id:3,team:3,pos:22+15*Math.sin(state.elapsed*.9+1)},{id:4,team:1,pos:8+10*Math.cos(state.elapsed*.7)}]:rows;
 let focus=roster[0];
 if(!personal&&!attract){const running=roster.filter(v=>v.members&&!v.finish);focus=running.find(v=>v.finishLine)||running.find(v=>v.ready>0)||running.find(v=>v.nitro>0)||running[0]||roster.find(v=>v.members)||roster[0]}
 state.focus=focus?.id;const age=(t-(focus?.seen??-10000))/1000;
 const nitro=(focus?.nitro||0)>0&&!focus?.ready,hot=nitro||focus?.effect==='boost'&&age<1.65,light=focus?.effect==='light'&&!focus.finish,bomb=focus?.ready>0;
 const speed=attract?29:active&&Number.isFinite(focus?.speed)?focus.speed:active?(focus?.finish?0:bomb?0:light?83:hot?52:27):0;
 state.vel=bomb?0:smooth(state.vel,speed,1-Math.exp(-dt*5));
 if(!attract&&focus){
  const anchor=36+focus.pos*1.42;
  if(bomb||!state.anchored||Math.abs(state.world-anchor)>100)state.world=anchor;
  else state.world=smooth(state.world,anchor,1-Math.exp(-dt*12));
  state.anchored=true;
 }else{state.world+=state.vel*dt;state.anchored=false}

 const s=state.world,e=state.elapsed;
 const actors=roster.map((p,i)=>{
  const me=p===focus,gap=(p.pos-(focus?.pos||0));
  const grid=[-1.62,4.86,-4.86,1.62][p.team];
  const near=roster.some(r=>r!==p&&Math.abs(r.pos-p.pos)<3&&Math.abs([-1.62,4.86,-4.86,1.62][r.team]-grid)<3.5);
  const move=(me&&hot?1.2*Math.sin(age*2.65):0)+(me?(Number(canvas.dataset?.steer)||0)*2.6:0);
  const lane=clamp(grid+Math.sin(s*.031+p.id*2.1)*.34+clamp(move,near?-.35:-2.8,near?.35:2.8),-5.6,5.6);
  const startGap=active?([0,5.8,3.1,8.2][p.team]-[0,5.8,3.1,8.2][focus.team])*Math.max(0,1-(focus.pos||0)/85):0;
  const offset=p.members===0?-state.world+36:me?0:gap*(attract?.42:1.42)+startGap;
  const prev=state.positions.get(p.id)||{l:lane,z:offset};const amt=1-Math.exp(-dt*6);
  prev.l=smooth(prev.l,lane,amt);prev.z=smooth(prev.z,offset,amt);state.positions.set(p.id,prev);
  return {p,z:s+prev.z,lane:prev.l,slip:(lane-prev.l)*.11+.042*Math.sin(s*.038+p.id)}
 });
 const main=actors.find(a=>a.p===focus),lane=main?.lane||0;
 // A stable chase view for answers; a moving three-quarter camera for overtakes and broadcast.
 const order=1+roster.filter(p=>p!==focus&&p.members!==0&&focus&&(p.finish?(focus.finish?p.finish<focus.finish:true):!focus.finish&&(p.pos>focus.pos||p.pos===focus.pos&&p.id<focus.id))).length;
 if(active&&focus&&state.lastId===focus.id&&order<state.rank){state.passed=t}
 state.rank=order;state.lastId=focus?.id;
 const overtake=(t-(state.passed??-10000))/1000;
 const passShot=active&&hot&&overtake>=0&&overtake<1.35&&!calm;
 const leap=jump(s),stuntShot=leap.air&&!calm;
 const orbit=stuntShot||attract||(!personal&&active&&e%12>8)||canvas.dataset?.view==='side'||passShot;
 const swing=orbit?(stuntShot?.68:attract?.95+.36*Math.sin(e*.61):1.18):hot&&!calm?.33*Math.sin(age*2.2):0;
 state.angle=smooth(state.angle,swing,1-Math.exp(-dt*3.5));
 const a=state.angle,dist=personal&&!attract?5.75:7.0;
 const eye=track(s-Math.cos(a)*dist,lane*.80+Math.sin(a)*dist,(orbit?2.0:1.55)+leap.h*.68);
 const target=track(s+(orbit?1.2:4.0),lane*.84,.54+leap.h*.91);
 const turn=course(s+4).heading-course(s-4).heading;
 const pitch=Math.atan2(target[1]-eye[1],Math.hypot(target[2]-eye[2],target[0]-eye[0]));
 const suspension=calm?0:.020*Math.sin(s*1.8)*Math.min(1,Math.abs(state.vel)/18);
 eye[1]+=suspension;eye[0]+=(calm?0:.055)*Math.sin(e*3.6)*Math.min(1,Math.abs(turn)*10);
 const cam=camera(eye,target,Math.min(w*.94,h*(hot?1.02:1.17)),w,h,calm?0:turn*.34+(bomb?.012*Math.sin(t*.055):0));
 c.fillStyle='#172c4c';c.fillRect(0,0,w,h);sky(c,canvas,w,h,Math.atan2(target[0]-eye[0],target[2]-eye[2]),pitch);
 const usedGPU=typeof gpuScene==='function'&&gpuScene(canvas,c,cam,eye,target,Math.min(w*.94,h*(hot?1.02:1.17)),calm?0:turn*.34+(bomb?.012*Math.sin(t*.055):0),actors,s,t,w,h);
 if(!usedGPU){
 const surfaces=[],markings=[],things=[];
 for(let i=Math.floor((s-25)/8);i<=Math.ceil((s+215)/8);i++){
  const section=sector(i);for(const [v,col] of section.ground)submit(surfaces,cam,v,col);
  for(const [v,col] of section.markings)submit(markings,cam,v,col);
  if(i*8<s+165)for(const [v,col] of section.props)submit(things,cam,v,col)
 }
 if(light&&focus){
  const finishZ=s+Math.max(0,focus.finishLine-focus.pos)*1.42;
  if(finishZ<s+160)for(let col=0;col<16;col++)for(let row=0;row<2;row++){
   const x=-6.8+col*.85,z=finishZ+row*.75;
   submit(markings,cam,[track(z,x,.035),track(z,x+.85,.035),track(z+.75,x+.85,.035),track(z+.75,x,.035)],(row+col)%2?'#f7eed7':'#272934')
  }
 }
 paint(c,surfaces,w,h);paint(c,markings,w,h);for(const actor of actors)car3D(things,cam,actor,t);paint(c,things,w,h);
 }
 nightOverlay(c,cam,canvas,actors,focus,s,t,w,h,active,hot,nitro,order,state.vel,attract);
 if(active)drawImpacts(c,cam,actors,focus,w,h);
 const fx=personal?focus:roster.find(p=>p.event&&t-(p.seen??-10000)<1350);
 if(fx?.event&&!fx.ready&&t-fx.seen<1350&&fx.seen<=t){
  const k=(t-fx.seen)/1350,label=fx.effect==='bomb'?'ZARBA':fx.effect==='light'?'YORUG‘LIK TEZLIGI':'+100 BALL';
  c.save();c.globalAlpha=clamp((1-k)*4,0,1);c.font='italic bold '+Math.round(clamp(h*.062,15,34))+'px sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#24232b';c.strokeText(label,w/2,h*.20);c.fillStyle=fx.effect==='bomb'?'#ffd3a4':'#f7ffa2';c.fillText(label,w/2,h*.20);c.restore();
  if(passShot&&personal){c.save();c.font='bold '+Math.round(clamp(h*.04,11,19))+'px sans-serif';c.textAlign='center';c.fillStyle='#fff1bc';c.strokeStyle='#20202a';c.lineWidth=2.5;c.strokeText('QUVIB O‘TISH',w/2,h*.27);c.fillText('QUVIB O‘TISH',w/2,h*.27);c.restore()}
 }
 if(leap.air&&active&&!attract){
  c.save();c.font='italic bold '+Math.round(clamp(h*.040,11,22))+'px sans-serif';c.textAlign='center';c.strokeStyle='#29202c';c.lineWidth=3;c.fillStyle='#ffdf8b';c.strokeText('KO‘PRIKDAN SAKRASH',w*.5,h*.86);c.fillText('KO‘PRIKDAN SAKRASH',w*.5,h*.86);c.restore()
 }
 if((nitro||light)&&!calm){
  c.strokeStyle=light?'#cffaff9e':'#fff2b455';c.lineWidth=1.3;
  for(let i=0;i<22;i++){const a=i*2.399,u=.63+((i*.67+t*.0018)%1)*.65,xx=Math.cos(a)*w*.56,yy=Math.sin(a)*h*.68;
   c.beginPath();c.moveTo(w*.5+xx*u,h*.47+yy*u);c.lineTo(w*.5+xx*(u+.11),h*.47+yy*(u+.11));c.stroke()}
 }
}

function drawImpacts(ctx,cam,actors,focus,w,h){
 for(const a of actors){
  if(!(a.p.ready>0))continue;
  const age=3-a.p.ready;
  const v=cam.view(carPose(a.z,a.lane,a.slip)([0,.65,0]));
  if(v[2]<1)continue;
  const [x,y]=cam.project(v),scale=clamp(h/v[2],4,h*.24);
  ctx.save();
  if(age<.48){
   const drop=(1-(age/.48)**2)*h*.64;
   ctx.strokeStyle='#f1ae48';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-drop);ctx.lineTo(x+scale*.22,y-drop-scale*.49);ctx.stroke();
   ctx.fillStyle='#222531';ctx.beginPath();ctx.arc(x,y-drop,scale*.25,0,TAU);ctx.fill();ctx.strokeStyle='#ffb76b';ctx.stroke();
   ctx.fillStyle='#fff4a8';ctx.fillRect(x+scale*.2-2,y-drop-scale*.49-2,4,4);
  }else if(age<1.45){
   const u=(age-.48)/.97,r=scale*(.28+2.15*u);
   ctx.globalAlpha=1-u;const fire=ctx.createRadialGradient(x,y,0,x,y,r);
   fire.addColorStop(0,'#ffe6a0e0');fire.addColorStop(.42,'#ff6417a0');fire.addColorStop(1,'#ff421900');ctx.fillStyle=fire;ctx.fillRect(x-r,y-r,2*r,2*r);
   ctx.strokeStyle='#ffd185';ctx.lineWidth=2+2*(1-u);ctx.beginPath();ctx.ellipse(x,y,r,r*.51,0,0,TAU);ctx.stroke();
   if(a.p===focus&&!calm&&u<.48){
    ctx.globalAlpha=.24*(1-u/.48);ctx.filter='blur(3px)';
    ctx.drawImage(ctx.canvas,-w*.012,-h*.012,w*1.024,h*1.024);ctx.filter='none';
   }
  }
  if(a.p===focus){ctx.globalAlpha=1;ctx.textAlign='center';ctx.font='bold '+Math.round(clamp(h*.045,12,23))+'px monospace';ctx.lineWidth=3;ctx.strokeStyle='#1c1720';ctx.fillStyle='#ffd39e';
   const label='ZARBA · '+Math.ceil(a.p.ready)+' s';ctx.strokeText(label,w/2,h*.34);ctx.fillText(label,w/2,h*.34)}
  ctx.restore();
 }
}

// Coordinates along the circuit are shared by the geometry, the lights and both renderers.
const harborPeriod = 640;
function harborMeter(z){return (z % harborPeriod + harborPeriod) % harborPeriod}
function district(z){const m=harborMeter(z);return m<136||m>=544?'Yuk porti':m<288?'Suvosti tunneli':'Osma ko‘prik'}
function jump(z){
 const m=harborMeter(z);
 if(m>=488&&m<512){const u=(m-488)/24;return {h:1.35*(1-u)+11*u*(1-u),pitch:.36-.82*u,air:true}}
 if(m>=472&&m<488){const u=(m-472)/16;return {h:1.35*u*u,pitch:.17*u,air:false}}
 return {h:0,pitch:0,air:false};
}
function deck(z,lane,h=0){const m=harborMeter(z);return track(z,lane,h+(m>=472&&m<=488?jump(z).h:0))}
const harborSections=new Map();
function sector(index){
 if(harborSections.has(index))return harborSections.get(index);
 const z=index*8,m=harborMeter(z),zone=district(z),gap=m>=488&&m<512;
 const ground=[],props=[],markings=[],lamps=[];
 const P=(x,y,d)=>track(z+d,x,y);
 function quad(target,a,b,c,d,color,kind=0){target.push([[a,b,c,d],color,kind])}
 function slab(x0,x1,y0,y1,d0,d1,col,kind=0){
  const a=P(x0,y0,d0),b=P(x1,y0,d0),c=P(x1,y1,d0),d=P(x0,y1,d0);
  const e=P(x0,y0,d1),f=P(x1,y0,d1),g=P(x1,y1,d1),h=P(x0,y1,d1);
  quad(props,a,b,c,d,col,kind);quad(props,e,h,g,f,col,kind);quad(props,a,d,h,e,col,kind);
  quad(props,b,f,g,c,col,kind);quad(props,d,c,g,h,col,kind);quad(props,a,e,f,b,col,kind);
 }
 function beam(x,y,d,X,Y,D,size,col,kind=5){
  const a=P(x,y,d),b=P(X,Y,D),axis=unit(minus(b,a));
  const u=unit(cross(axis,Math.abs(axis[1])>.93?[1,0,0]:[0,1,0])).map(v=>v*size);
  const v=unit(cross(axis,u)).map(q=>q*size);
  const ring=p=>[[1,1],[1,-1],[-1,-1],[-1,1]].map(([i,j])=>p.map((q,k)=>q+i*u[k]+j*v[k]));
  const left=ring(a),right=ring(b);
  for(let j=0;j<4;j++)quad(props,left[j],left[(j+1)%4],right[(j+1)%4],right[j],col,kind);
 }
 function line(l,r,a,b,col,kind=0,ht=.025){quad(markings,deck(z+a,l,ht),deck(z+a,r,ht),deck(z+b,r,ht),deck(z+b,l,ht),col,kind)}
 const wet='#283644',metal='#516777',steel='#303e50',ice='#56edff',gold='#ff9b4c',red='#ff454f';
 if(!gap){
  quad(ground,deck(z,-7.5),deck(z,7.5),deck(z+8,7.5),deck(z+8,-7.5),wet,1);
  for(const x of [-3.75,0,3.75])line(x-.045,x+.045,.2,3.6,'#8da5ab');
  for(const side of [-1,1]){line(side*7.12,side*7.22,0,8,'#d8c193');line(side*6.87,side*6.94,0,8,'#819ba1')}
 }
 for(const side of [-1,1]){
  const L=x=>side*x;
  quad(ground,P(L(7.48),-2,0),P(L(180),-2,0),P(L(180),-2,8),P(L(7.48),-2,8),zone==='Yuk porti'?'#39434b':'#0c2537',zone==='Yuk porti'?0:4);
  if(!gap){
   slab(L(7.48),L(7.84),0,.57,0,8,'#65737c');
   slab(L(7.48),L(7.50),.34,.39,.2,7.85,zone==='Suvosti tunneli'?ice:'#e8c189',6);
   if(index%2===0)slab(L(7.46),L(7.55),.47,.62,.3,.63,red,6);
  }
  if(zone==='Suvosti tunneli'){
   slab(L(8),L(8.55),0,5.45,0,8,'#5c6670',9);slab(L(7.72),L(8.03),0,4.85,0,.28,metal,5);
   beam(L(7.72),4.85,0,L(5.90),6.20,0,.16,metal);beam(L(5.9),6.2,0,0,6.2,0,.16,metal);
   quad(props,P(L(8),5.4,0),P(L(5.9),6.5,0),P(L(5.9),6.5,8),P(L(8),5.4,8),'#415465',9);
   quad(props,P(L(5.9),6.5,0),P(0,6.5,0),P(0,6.5,8),P(L(5.9),6.5,8),'#233244',9);
   slab(L(5.65),L(5.85),5.99,6.12,.16,6.4,ice,6);slab(L(7.67),L(7.76),2.10,2.18,0,7.8,index%5===0?gold:ice,6);
   if(index%2===0)lamps.push([P(L(5.75),6.09,1),ice,.62]);
  }else if(zone==='Osma ko‘prik'){
   if(gap)continue;
   beam(L(7.75),1.32,0,L(7.75),1.32,8,.06,metal);
   const poleH=18-11*Math.sin(Math.PI*(m%64)/64);
   const nextH=18-11*Math.sin(Math.PI*((m+8)%64)/64);
   beam(L(9.05),poleH,0,L(9.05),nextH,8,.12,'#acafb2');
   beam(L(9.05),poleH,0,L(8),.4,0,.045,metal);
   if(m%64===0){
    beam(L(9.6),-.5,0,L(8.85),19,0,.47,'#8b9aa0');
    beam(L(8.85),18,0,0,15,0,.29,metal);beam(L(8.85),17.7,-.37,0,14.7,-.37,.075,ice,6);
    lamps.push([P(L(8.85),18.85,0),red,.8]);
   }
  }else{
   if(index%3===0){
    const n=1+Math.floor(noise(index+side)*3);
    for(let j=0;j<n;j++){
     const x=12+j*.32,colors=['#734333','#2d5665','#6d4943','#465461','#404f59'];
     slab(L(x),L(x+3.1),j*2.42-.5,j*2.42+1.89,-2,8.5,colors[Math.floor(noise(index+side+j*3)*5)],9);
    }
   }
   if(index%16===0&&side===1){
    const crane='#9b6351';
    for(const depth of [-3,4]){
     beam(17,-1,depth,18,17,depth,.34,crane);beam(27,-1,depth,25,17,depth,.37,crane);
     beam(12,14,depth,32,14,depth,.34,crane);beam(18,17,depth,-2,11,depth,.17,crane);
     beam(12,14,depth,18,22,depth,.15,crane);beam(18,22,depth,-2,11,depth,.09,metal);
     beam(18,22,depth,32,14,depth,.09,metal);
     for(let k=0;k<4;k++)beam(18,2+k*3,depth,24,5+k*3,depth,.085,crane);
    }
    beam(-2,11,-3,-2,11,4,.16,crane);beam(-2,11.4,-3,-2,11.4,4,.055,gold,6);
    lamps.push([P(18,22,-3),red,.9]);
   }
  }
  if(zone!=='Suvosti tunneli'&&!gap&&((index+(side===1?0:2))%4===0)){
   const col=side===1?ice:gold;
   beam(L(8.7),0,0,L(8.7),6.5,0,.09,steel);beam(L(8.7),6.5,0,L(6.65),7,0,.10,metal);
   slab(L(6.25),L(7.10),6.85,6.98,-.23,.25,col,6);lamps.push([P(L(6.7),6.89,0),col,1.1]);
  }
 }
 if(!gap&&m%128===96){
  for(const side of [-1,1])beam(side*8,.6,0,side*8,5.6,0,.20,metal);
  slab(-8.22,8.22,5.1,5.88,-.1,.5,'#202f42');
  for(let j=-6;j<=6;j+=2){
   beam(j-.34,5.6,-.14,j,5.29,-.14,.055,ice,6);beam(j,5.29,-.14,j+.34,5.6,-.14,.055,ice,6);
  }
 }
 if(m>=472&&m<488)for(const x of [-5,0,5])for(const side of [-1,1])
  quad(markings,deck(z+1,x+side*1.1,.04),deck(z+1.5,x+side*1.1,.04),deck(z+3.5,x,.04),deck(z+3,x,.04),gold,6);
 const sec={ground,props,markings,lamps};if(harborSections.size>=128)harborSections.delete(harborSections.keys().next().value);harborSections.set(index,sec);return sec;
}
const bloomSprites=new Map();
function lampSprite(col){
 if(bloomSprites.has(col))return bloomSprites.get(col);
 const tile=document.createElement('canvas');tile.width=tile.height=96;
 const p=tile.getContext('2d'),g=p.createRadialGradient(48,48,0,48,48,47);
 for(const [stop,alpha] of [[0,'ff'],[.04,'eb'],[.11,'70'],[.35,'27'],[1,'00']])g.addColorStop(stop,col+alpha);
 p.fillStyle=g;p.fillRect(0,0,96,96);bloomSprites.set(col,tile);return tile;
}
function nightOverlay(c,cam,canvas,actors,focus,z,t,w,h,active,hot,nitro,order,velocity,attract){
 const tunnel=district(z)==='Suvosti tunneli';
 function project(world){const v=cam.view(world);if(v[2]<1)return null;const [x,y]=cam.project(v);return {x,y,d:v[2]}}
 function glow(p,col,r){if(!p||p.x< -60||p.x>w+60||p.y< -50||p.y>h+50)return;const a=clamp(r*h/p.d,2,h*.16);c.drawImage(lampSprite(col),p.x-a,p.y-a,2*a,2*a)}
 c.save();c.globalCompositeOperation='screen';
 for(let i=Math.floor((z-14)/8);i<Math.ceil((z+105)/8);i++)for(const [p,col,scale] of sector(i).lamps)glow(project(p),col,scale);
 for(const a of actors){const pose=carPose(a.z,a.lane,a.slip);
  for(const side of [-1,1]){
   const rear=project(pose([side*.71,.705,-1.975]));glow(rear,'#ff313f',.29);
   if((a.p.nitro||0)>0)glow(project(pose([side*.51,.30,-2.38])),'#66dfff',.9);
  }
 }
 if(active&&!calm&&!tunnel){
  for(const a of actors){
   if(a.p.speed<4||jump(a.z).air)continue;
   for(const side of [-1,1])for(let i=0;i<9;i++){
    const phase=(t*.0016+i/9+a.p.team*.17)%1;
    const dist=phase*(a.p.nitro>0?6:3.8);
    const pt=project(track(a.z-1.5-dist,a.lane+side*(.89+phase*.65)+Math.sin(i*7.3)*phase*.21,.15+phase*.55));
    if(!pt||pt.d<2.3)continue;
    const sz=h*(.12+phase*.26)/pt.d;c.globalAlpha=(1-phase)*.14;
    c.drawImage(lampSprite('#b7d4e7'),pt.x-sz,pt.y-sz,sz*2,sz*2);
   }
  }
 }
 c.globalAlpha=1;
 c.restore();
 if(active&&!calm&&!tunnel){
  c.save();c.lineWidth=.7;c.strokeStyle='rgba(195,223,255,.26)';c.beginPath();
  for(let i=0;i<32;i++){
   const speed=.32+noise(i+28)*.32,u=(noise(i)*2+t*.001*speed)%1,v=(noise(i+71)+t*.001*(speed+.58))%1;
   c.moveTo(w*u,h*v);c.lineTo(w*u-2,h*v+4+speed*9);
  }c.stroke();c.restore();
 }
 if(attract||!focus||!active)return;
 const unitSize=clamp(h/350,.65,1.35),left=14*unitSize,base=h-15*unitSize;
 const ramp=c.createLinearGradient(0,h*.65,0,h);ramp.addColorStop(0,'#03081400');ramp.addColorStop(1,'#020814cb');
 c.fillStyle=ramp;c.fillRect(0,h*.65,w,h*.35);
 c.save();c.translate(left,base);c.scale(unitSize,unitSize);
 c.font='700 10px monospace';c.fillStyle='#8ce4f4';c.fillText(district(z).toLocaleUpperCase('uz'),0,-33);
 if(canvas.id!=='trial'){
  const label=focus.finishLine?'Marragacha '+Math.ceil(Math.max(0,focus.finishLine-focus.pos))+' m':'Bosib o‘tildi · '+Math.floor(focus.pos)+' m';
  c.fillStyle='#f4f8fb';c.fillText(label,0,-48);
 }
 const pos=clamp(focus.progress||0,0,1);
 c.fillStyle='#f6f7fa';c.font='italic 800 26px sans-serif';c.fillText(order+' / 4',0,-6);c.fillStyle='#607785';c.fillRect(0,0,93,2);c.fillStyle=palette[focus.team];c.fillRect(0,0,93*pos,2);
 c.restore();
 const kph=Math.round(Math.abs(velocity)*3.6),gear=Math.min(7,1+Math.floor(kph/43)),rpm=clamp(kph/43%1*.68+.25,0,1);
 c.save();c.translate(w-left,base);c.scale(unitSize,unitSize);c.textAlign='right';c.fillStyle='#f6f9ff';
 c.font='italic 900 40px sans-serif';c.fillText(kph,0,-10);
 c.font='bold 9px monospace';c.fillStyle='#a8cada';c.fillText('KM/SOAT   ·   '+gear+'-UZATMA',0,2);
 for(let i=0;i<12;i++){c.fillStyle=i/12<rpm?(i>8?'#ff9563':'#66eafd'):'#50616a';c.fillRect(-90+i*7.5,-49,5,3)}
 c.restore();
 if(nitro){c.save();const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#2cbfff55');g.addColorStop(.17,'#2cbfff00');g.addColorStop(.84,'#2cbfff00');g.addColorStop(1,'#2cbfff55');c.fillStyle=g;c.fillRect(0,0,w,h);c.restore()}
}
// Race trim follows the real concept body's rear deck, wheelbase and diffuser height.
function aeroKit(){
 const mesh=[];
 function shell(x,y,z,w,h,d,col,kind=5){
  const start=mesh.length;boxMesh(mesh,x,y,z,w,h,d,col);
  for(let i=start;i<mesh.length;i++)mesh[i][2]=kind;
 }
 function face(v,col,kind){mesh.push([v,col,kind])}
 for(const side of [-1,1]){
  const x=side*.72;
  face([[x-.035,.76,-1.54],[x+.035,.77,-1.57],[x+.035,1.20,-1.96],[x-.035,1.20,-1.96]],'#455462',5);
  shell(x,1.11,-1.91,.036,.13,.11,'#283646');
  shell(side*1.11,1.11,-1.94,.025,.19,.25,'#344953');
  face([[side*1.13,1.22,-2.18],[side*1.13,1.29,-2.18],[side*1.13,1.26,-1.72],[side*1.13,1.20,-1.72]],'#bbbbbb',7);
 }
 shell(0,1.20,-1.97,1.13,.062,.205,'#263138');
 shell(0,1.248,-2.166,1.12,.034,.027,'#7f929b');
 const Q=(x,y)=>[x,y,-1.994+Math.abs(x)*.088];
 const rear=(pts,col,kind=0)=>face(pts.map(([x,y])=>Q(x,y)),col,kind);
 rear([[-.98,.54],[-.79,.69],[.79,.69],[.98,.54],[.77,.32],[-.77,.32]],'#111923');
 for(let j=-10;j<=10;j++){
  const x=j*.076;rear([[x-.022,.36],[x+.028,.36],[x+.104,.62],[x+.067,.62]],'#33414b',5);
 }
 for(const side of [-1,1]){
  const F=(x,y)=>[side*x,y,-2.017+x*.074];
  face([[.15,.68],[.48,.67],[.93,.79],[.90,.71],[.52,.615],[.15,.64]].map(q=>F(...q)),'#ff3249',6);
  face([[.19,.67],[.49,.66],[.87,.755],[.53,.65]].map(q=>F(...q)),'#ffc1bb',6);
  const outlet=(r,zz,t)=>[side*.51+r*Math.cos(t),.32+r*.69*Math.sin(t),zz];
  for(let j=0;j<14;j++){
   const a=j*TAU/14,b=(j+1)*TAU/14;
   face([outlet(.15,-1.96,a),outlet(.15,-2.10,a),outlet(.15,-2.10,b),outlet(.15,-1.96,b)],'#697681',5);
   face([outlet(.15,-2.10,a),outlet(.11,-2.10,a),outlet(.11,-2.10,b),outlet(.15,-2.10,b)],'#b8c5c8',5);
   face([outlet(.11,-2.095,a),outlet(.11,-2.095,b),outlet(0,-2.095,a)],'#11161c',0);
  }
 }
 for(let j=-4;j<=4;j++)shell(j*.18,.095,-1.88,.018,.14,.21,'#19232c');
 return mesh;
}

// Sunlit opaque materials, environment reflections and a depth buffer share one draw pipeline.
const visualContexts=new WeakMap();
const asphaltPhoto=new Image();asphaltPhoto.src='./games/race/materials.webp';
const vertexSource=`
attribute vec3 position, normal;
attribute vec4 tint;
attribute float material;
uniform mat4 model, cameraMatrix;
uniform vec3 livery;
uniform float rotation;
varying vec3 world, surfaceNormal;
varying vec4 paint;
varying float kind;
void main(){
 vec3 v=position,n=normal;
 if(material>10.){
  float centerZ=v.z>0.?1.457:-1.316;
  vec2 dyz=v.yz-vec2(.384,centerZ);float a=rotation;
  mat2 spin=mat2(cos(a),sin(a),-sin(a),cos(a));
  v.yz=vec2(.384,centerZ)+spin*dyz;n.yz=spin*n.yz;
 }
 vec4 p=model*vec4(v,1.);
 world=p.xyz;surfaceNormal=mat3(model)*n;paint=tint;kind=material;
 if(material>6.5&&material<8.5){kind=3.;paint.rgb=livery*(material>7.5?.26:.78);}
 if(material>10.)kind=material-10.;
 gl_Position=cameraMatrix*p;
}`;
const surfaceSource=`
precision highp float;
varying vec3 world,surfaceNormal;
varying vec4 paint;
varying float kind;
uniform vec3 eye, wheelShadows[4];
uniform float shadowPass;
uniform mat4 sunMatrix;
uniform sampler2D shadowMap;
uniform sampler2D panorama,aggregate;
uniform float textured;
const vec3 L=vec3(-.705,.39,-.59);
vec3 sky(vec3 dir){
 vec2 uv=vec2(fract(.55+atan(dir.x,dir.z)*.15915),clamp(.55-dir.y*.48,.01,.98));
 return texture2D(panorama,uv).rgb;
}
vec3 tile(vec2 p,float row){
 vec2 uv=fract(p)*.975+.0125;
 return texture2D(aggregate,vec2(uv.x,(uv.y+row)*.5)).rgb;
}
void main(){
 if(shadowPass>.5){
  float depth=gl_FragCoord.z;
  gl_FragColor=vec4(floor(depth*255.)/255.,fract(depth*255.),0.,1.);return;
 }
 vec3 N=normalize(surfaceNormal),V=normalize(eye-world);
 if(dot(N,V)<0.)N=-N;
 vec3 H=normalize(L+V),base=paint.rgb;
 float distanceToEye=length(eye-world),rough=.78,metal=.02,shine=0.;
 if(kind>.5&&kind<1.5){
  vec2 uv=world.xz*.24;
  vec3 stone=tile(uv,0.);float fine=dot(stone,vec3(.30,.54,.16));
  base=mix(base*.64,vec3(.18,.186,.20)*(.46+fine*2.1),textured);
  float damp=smoothstep(.06,.16,tile(uv*.13,0.).r);
  rough=.53-.27*damp;shine=.11+.17*damp;
 }else if(kind>1.5&&kind<2.5){
  vec2 uv=abs(N.y)>.72?world.xz*.085:vec2((abs(N.x)>.55?world.z:world.x)*.086,-world.y*.13);
  vec3 rock=tile(uv,1.);base*=mix(vec3(1.),.35+rock*1.7,textured);
 }else if(kind>2.5&&kind<3.5){rough=.19;metal=.62;shine=.78;}
 else if(kind>3.5&&kind<4.5){rough=.095;metal=.32;shine=.91;base*=.56;}
 else if(kind>4.5&&kind<5.5){rough=.33;metal=.55;shine=.32;}
 float ndl=max(dot(N,L),0.),nv=max(dot(N,V),.003),nh=max(dot(N,H),0.),vh=max(dot(V,H),0.);
 float a2=pow(rough,4.),denom=nh*nh*(a2-1.)+1.;
 float D=a2/max(.00008,3.14159*denom*denom);
 float k=(rough+1.)*(rough+1.)*.125;
 float G=nv/(nv*(1.-k)+k)*ndl/(ndl*(1.-k)+k);
 vec3 F0=mix(vec3(.045),base,metal),F=F0+(1.-F0)*pow(1.-vh,5.);
 vec3 env=sky(reflect(-V,N));
 vec3 color=base*(vec3(.32,.44,.61)+vec3(.7,.84,.98)*ndl)*(1.-metal*.34);
 color+=min(vec3(2.3),D*G*F/max(.025,4.*nv))*vec3(1.,.78,.56);
 color+=env*shine*(.22+.60*pow(1.-nv,3.))*(.6+.4*base);
 if(kind>5.5&&kind<6.5)color=base*1.46;
 if(kind<2.5){
  float shadow=1.;
  for(int j=0;j<4;j++){
   vec3 gap=world-wheelShadows[j];float oval=dot(gap.xz*vec2(.84,.44),gap.xz*vec2(.84,.44));
   shadow*=1.-.67*exp(-oval)*exp(-abs(gap.y)*.80);
  }
  color*=shadow;
 }
 vec3 projected=(sunMatrix*vec4(world,1.)).xyz*.5+.5;
 if(projected.x>.002&&projected.x<.998&&projected.y>.002&&projected.y<.998&&projected.z>0.&&projected.z<1.&&kind<6.){
  float dark=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
   vec2 d=texture2D(shadowMap,projected.xy+vec2(float(x),float(y))/768.).rg;
   dark+=step(d.x+d.y/255.+.0016,projected.z);
  }
  color*=1.-dark*.046;
 }
 // Reflect the nearest physical lamp on each side in a rippled film of water.
 float street=27.*sin(world.z/83.)+19.*sin(world.z/48.+.6);
 float prog=mod(world.z,640.);
 bool tunnel=prog>=136.&&prog<288.;
 if(kind>.5&&kind<1.5){
  float rz=world.z+tile(world.xz*.42,0.).r*.45;
  float rx=world.x+tile(world.zx*.63,0.).r*.35;
  color=base*vec3(.22,.30,.38);
  vec3 mirror=reflect(-V,vec3(0.,1.,0.));vec3 environment=sky(mirror);
  color+=environment*vec3(.37,.55,.68)*(.40+.6*pow(1.-nv,2.));
  for(int side=0;side<2;side++){
   float signX=side==0?-1.:1.;
   float height=tunnel?6.:6.9;
   float reach=height/max(.055,mirror.y);
   float rayZ=rz+mirror.z*reach;
   float cell=tunnel?8.:32.;
   float shift=tunnel?0.:(side==0?16.:0.);
   float lz=floor((rayZ-shift)/cell+.5)*cell+shift;
   float center=27.*sin(lz/83.)+19.*sin(lz/48.+.6);
   float lx=center+signX*(tunnel?5.75:6.7);
   float width=.52+reach*.018;
   float dx=(rx+mirror.x*reach-lx)/width,dz=(rayZ-lz)/(tunnel?5.:3.+reach*.12);
   float reflection=1./(1.+dx*dx+dz*dz);
   vec3 light=side==0&&!tunnel?vec3(1.,.43,.16):vec3(.14,.78,1.);
   color+=light*reflection*(.52+tile(world.xz*vec2(2.1,4.2),0.).r*1.9);
  }
  for(int j=0;j<4;j++){
   vec3 gap=world-wheelShadows[j];float behind=-gap.z;
   float trackMark=exp(-pow((abs(gap.x)-.68)*3.,2.))*exp(-abs(behind-3.)*.60);
   color+=vec3(.37,.013,.024)*trackMark;
   color*=1.-.53*exp(-dot(gap.xz*vec2(.84,.44),gap.xz*vec2(.84,.44)));
  }
 }else if(kind>2.5&&kind<5.5){
  float ribbon=.5+.5*cos(world.z*.24);
  color+=vec3(.12,.48,.61)*pow(1.-nv,2.)*(.38+.62*ribbon);
  color+=vec3(.49,.20,.065)*pow(max(0.,dot(reflect(-V,N),normalize(vec3(-.83,.42,.36)))),12.);
 }else if(kind>8.5&&kind<10.){
  float rib=smoothstep(.12,.44,abs(fract(world.z*2.2)-.5));
  color*=.74+.26*rib;
 }
 float mist=smoothstep(45.,255.,distanceToEye)*.55;
 gl_FragColor=vec4(mix(color,vec3(.096,.17,.26),mist),paint.a);
}`;
const ident=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
const colorTable=new Map();
function rgba(s){
 if(colorTable.has(s))return colorTable.get(s);
 let bytes=s.startsWith('#')?s.slice(1).match(/../g).map(x=>parseInt(x,16)):s.match(/[\d.]+/g).map(Number);
 if(bytes.length===3)bytes.push(255);
 const v=bytes.map(x=>x/255);colorTable.set(s,v);return v;
}
function packFaces(faces,defaultKind,smoothNormals=false){
 const data=[],averages=new Map();
 const normals=faces.map(([pts])=>unit(cross(minus(pts[1],pts[0]),minus(pts[2],pts[0]))));
 if(smoothNormals)faces.forEach(([pts,,k],i)=>{
  if(k!==3&&k!==4)return;
  for(const p of pts){const key=p.join('/')+'/'+k;averages.set(key,plus(averages.get(key)||[0,0,0],normals[i]))}
 });
 faces.forEach(([pts,col,k],i)=>{
  const tint=rgba(col),kind=k??defaultKind,cached=pts.map(p=>averages.get(p.join('/')+'/'+kind));
  for(let j=2;j<pts.length;j++)for(const idx of [0,j-1,j]){
   const n=cached[idx]?unit(cached[idx]):normals[i];data.push(...pts[idx],...n,...tint,kind);
  }
 });return new Float32Array(data);
}
function materialFaces(sec){
 return [...sec.ground,...sec.props,...sec.markings];
}
function viewProjection(eye,cam,w,h,focal,bank,target){
 const F=unit(minus(target,eye)),R=unit(cross([0,1,0],F)),U=cross(F,R),cs=Math.cos(bank),sn=Math.sin(bank);
 const X=R.map((v,i)=>(v*cs+U[i]*sn)*2*focal/w);
 const Y=U.map((v,i)=>(v*cs-R[i]*sn)*2*focal/h+.06*F[i]);
 const near=.45,far=400,Z=F.map(v=>v*(far+near)/(far-near));
 return new Float32Array([X[0],Y[0],Z[0],F[0],X[1],Y[1],Z[1],F[1],X[2],Y[2],Z[2],F[2],-dot(X,eye),-dot(Y,eye),-dot(Z,eye)-2*far*near/(far-near),-dot(F,eye)]);
}
function prepareGPU(canvas){
 if(visualContexts.has(canvas))return visualContexts.get(canvas);
 const surface=document.createElement('canvas');
 let g;try{g=surface.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:'high-performance'})}catch(_){}
 if(!g||!g.createShader){visualContexts.set(canvas,null);return null}
 try{
 const program=g.createProgram();
 for(const [type,source] of [[g.VERTEX_SHADER,vertexSource],[g.FRAGMENT_SHADER,surfaceSource]]){
  const sh=g.createShader(type);g.shaderSource(sh,source);g.compileShader(sh);if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));g.attachShader(program,sh)
 }
 g.linkProgram(program);if(!g.getProgramParameter(program,g.LINK_STATUS))throw Error(g.getProgramInfoLog(program));g.useProgram(program);
 const loc=Object.fromEntries(['model','cameraMatrix','eye','livery','rotation','wheelShadows[0]','panorama','aggregate','textured','shadowMap','shadowPass','sunMatrix'].map(n=>[n,g.getUniformLocation(program,n)]));
 const attr=['position','normal','tint','material'].map(n=>g.getAttribLocation(program,n));
 const textures=[horizonArt,asphaltPhoto].map((img,i)=>{
  g.activeTexture(g.TEXTURE0+i);const tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex);
  g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([82,86,100,255]));
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
  for(const wrap of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,wrap,g.CLAMP_TO_EDGE);
  return {tex,img,ready:false}
 });g.uniform1i(loc.panorama,0);g.uniform1i(loc.aggregate,1);
 const shadowTex=g.createTexture();g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,shadowTex);
 g.texImage2D(g.TEXTURE_2D,0,g.RGBA,768,768,0,g.RGBA,g.UNSIGNED_BYTE,null);
 for(const p of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,p,g.NEAREST);
 for(const p of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,p,g.CLAMP_TO_EDGE);
 const depth=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,depth);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,768,768);
 const fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);
 g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,shadowTex,0);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,depth);
 if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('Soya buferi ochilmadi');
 g.bindFramebuffer(g.FRAMEBUFFER,null);g.uniform1i(loc.shadowMap,2);
 const buffers=new Map(),temp=g.createBuffer();
 function draw(key,data,transform,team=0,rotation=0){
  let rec=buffers.get(key);
  if(!rec){const arr=data();rec={buf:key===null?temp:g.createBuffer(),count:arr.length/11};g.bindBuffer(g.ARRAY_BUFFER,rec.buf);g.bufferData(g.ARRAY_BUFFER,arr,key===null?g.STREAM_DRAW:g.STATIC_DRAW);
   if(key!==null){buffers.set(key,rec);if(buffers.size>100){const first=buffers.keys().next().value;g.deleteBuffer(buffers.get(first).buf);buffers.delete(first)}}
  }else g.bindBuffer(g.ARRAY_BUFFER,rec.buf);
  [3,3,4,1].forEach((size,i)=>{g.enableVertexAttribArray(attr[i]);g.vertexAttribPointer(attr[i],size,g.FLOAT,false,44,[0,12,24,40][i])});
  g.uniform3fv(loc.livery,rgba(palette[team]).slice(0,3));g.uniform1f(loc.rotation,rotation);g.uniformMatrix4fv(loc.model,false,transform);g.drawArrays(g.TRIANGLES,0,rec.count);
 }
 const api={surface,draw,shadow(sun,drawCasters,regular){
  g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,null);g.bindFramebuffer(g.FRAMEBUFFER,fb);
  g.viewport(0,0,768,768);g.clearColor(1,1,1,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  g.uniform1f(loc.shadowPass,1);g.uniformMatrix4fv(loc.cameraMatrix,false,sun);drawCasters();
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,shadowTex);
  g.viewport(0,0,surface.width,surface.height);g.uniform1f(loc.shadowPass,0);g.uniformMatrix4fv(loc.sunMatrix,false,sun);
  g.uniformMatrix4fv(loc.cameraMatrix,false,regular);
 },begin(width,height,matrix,eye,shadows){
  if(g.isContextLost())return false;
  if(surface.width!==width||surface.height!==height){surface.width=width;surface.height=height}
  g.viewport(0,0,width,height);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.enable(g.BLEND);g.blendFuncSeparate(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA,g.ONE,g.ONE_MINUS_SRC_ALPHA);
  g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  textures.forEach((r,i)=>{if(!r.ready&&r.img.complete&&r.img.naturalWidth){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,r.tex);
   g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,r.img);
   if(i===1&&!(r.img.naturalWidth&(r.img.naturalWidth-1))&&!(r.img.naturalHeight&(r.img.naturalHeight-1))){
    g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)
   }
   r.ready=true}});
  g.uniform1f(loc.textured,textures[1].ready?1:0);g.uniform3fv(loc.eye,eye);g.uniform3fv(loc['wheelShadows[0]'],shadows);g.uniformMatrix4fv(loc.cameraMatrix,false,matrix);return true;
 }};
 visualContexts.set(canvas,api);return api
 }catch(err){console.warn('3D yoritish:',err.message);visualContexts.set(canvas,null);return null}
}
function gpuScene(canvas,ctx,cam,eye,target,focal,bank,actors,s,t,w,h){
 const api=prepareGPU(canvas);if(!api)return false;
 const shadows=new Float32Array(12).fill(-10000);
 const poses=actors.map((a,i)=>{const pose=carPose(a.z,a.lane,a.slip);const origin=pose([0,0,0]);shadows.set(origin,i*3);
  const x=minus(pose([1,0,0]),origin),y=minus(pose([0,1,0]),origin),z=minus(pose([0,0,1]),origin);
  return new Float32Array([...x,0,...y,0,...z,0,...origin,1])});
 const mainMatrix=viewProjection(eye,cam,w,h,focal,bank,target);
 if(!api.begin(canvas.width,canvas.height,mainMatrix,eye,shadows))return false;
 const drawCar=(a,i)=>{
  if(gtMesh){
   api.draw('concept',()=>gtMesh,poses[i],a.p.team,a.z/.386);
   api.draw('aero',()=>packFaces(aeroKit(),5),poses[i],a.p.team);
  }else api.draw('car'+a.p.team,()=>packFaces(model(a.p.team),5,true),poses[i]);
 };
 const center=track(s,0,1),F=unit([.705,-.39,.59]),R=unit(cross([0,1,0],F)),U=cross(F,R);
 const sun=new Float32Array([R[0]/21,U[0]/21,F[0]/35,0,R[1]/21,U[1]/21,F[1]/35,0,R[2]/21,U[2]/21,F[2]/35,0,-dot(R,center)/21,-dot(U,center)/21,-dot(F,center)/35,1]);
 api.shadow(sun,()=>actors.forEach(drawCar),mainMatrix);

 for(let i=Math.floor((s-27)/8);i<=Math.ceil((s+215)/8);i++){
  api.draw('road'+i,()=>packFaces(materialFaces(sector(i)),0),ident)
 }
 const fx=[];
 actors.forEach((a,i)=>{
  const p=a.p;
  drawCar(a,i);
  const take=(verts,col)=>fx.push([verts,col,6]);carEffects(a,t,take);
  if(p.effect==='light'&&!p.finish&&p.finishLine-p.pos<110){
   const z=a.z+(p.finishLine-p.pos)*1.42;
   for(let k=0;k<16;k++)for(let j=0;j<2;j++){
    const l=-6.8+k*.85,d=z+j*.7;fx.push([[deck(d,l,.045),deck(d,l+.85,.045),deck(d+.7,l+.85,.045),deck(d+.7,l,.045)],(k+j)%2?'#efe6c7':'#202329',0])
   }
  }
 });
 if(fx.length)api.draw(null,()=>packFaces(fx,6),ident);
 ctx.drawImage(api.surface,0,0,w,h);return true;
}

// Packed exterior mesh. Coordinates and normals are quantized for classroom Wi-Fi.
let gtMesh=null;
(async function loadGT(){
 try{
  const response=await fetch('./games/race/concept.mesh.gz');
  if(!response.ok)return;
  const raw=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const header=new DataView(raw),bytes=new Uint8Array(raw);
  const unique=header.getUint32(4,true),count=header.getUint32(8,true);
  if(header.getUint32(0)!==0x50474d32||12+unique*10+count*2!==bytes.length)throw Error('Model o‘lchami xato');
  const table=new Uint8Array(unique*10),offset=12+unique*10;
  for(let column=0;column<10;column++){
   let value=0;for(let i=0;i<unique;i++){value=(value+bytes[12+column*unique+i])&255;table[i*10+column]=value}
  }
  const v=new DataView(table.buffer),data=new Float32Array(count*11);
  const finishes=[
   ['#24282f',0],['#34434c',4],['#17181b',0],['#3a3336',0],['#25282a',0],['#5b6063',5],
   ['#813833',0],['#353539',0],['#292b30',0],['#c2c3be',5],['#444444',8],['#aaaaaa',7],
   ['#ff8e25',6],['#ff393e',6],['#def4ff',6],['#b9d4dd',4],['#b04b26',5],['#767a7c',5],
   ['#1b1c21',0],['#202125',0],['#606470',15],['#b1b6bf',15],['#343640',5]
  ].map(([col,k])=>[...rgba(col),k]);
  let vertex=0;
  for(let i=0,j=0;i<count;i++,j+=11){
   vertex=(vertex+bytes[offset+i]+256*bytes[offset+count+i])&65535;
   const o=vertex*10;
   for(let i=0;i<3;i++){data[j+i]=v.getInt16(o+i*2,true)/8000;data[j+3+i]=v.getInt8(o+6+i)/127}
   data.set(finishes[v.getUint8(o+9)],j+6);
  }
  gtMesh=data;
 }catch(err){console.warn('Zaxira avtomobil modeli ishlatilmoqda.',err.message)}
})();

export function mount(root,{signal,result}){
const onKey=fn=>window.addEventListener("keydown",fn,{signal});
root.innerHTML="<style>:host{--ink:#090e16;--panel:#111b26;--line:#314351;--ice:#82f5f0;--orange:#ff8d53;--muted:#a6b7c5;color-scheme:dark}\n*{box-sizing:border-box}.trial{margin:0;background:#090e16;color:#f2f5f5;font:500 15px/1.4 'Barlow',system-ui,sans-serif}.trial main{max-width:1680px;margin:auto}.trial header{height:54px;padding:0 max(3vw,16px);border-bottom:1px solid #334452;display:flex;align-items:center;justify-content:space-between;background:#0a1018}.wordmark{display:flex;align-items:center;gap:9px;font:850 14px/1 'Archivo Narrow',system-ui,sans-serif;font-style:italic;letter-spacing:-.025em}.wordmark b{color:#a4bdc8;font-weight:550}.wordmark i{display:block;width:22px;height:14px;transform:skew(-20deg);background:repeating-linear-gradient(to right,#73f6e8 0 5px,transparent 5px 8px)}\n.trial button,.nitro{min-height:40px;padding:8px 14px;font:700 14px/1.2 system-ui,sans-serif;border:1px solid #485968;border-radius:3px;background:#1b2936;color:#f2f7f9;cursor:pointer}.trial button:focus-visible,.nitro:focus-visible{outline:3px solid white;outline-offset:2px}.trial button:hover:enabled{border-color:var(--ice)}.trial button:disabled,.nitro:disabled{cursor:default;color:#a5b2c0}.trial #mute{font-size:12px;min-height:33px;background:transparent}.screen{position:relative;isolation:isolate;overflow:hidden;background:#142132}.screen canvas{display:block;width:100%;height:clamp(280px,55vh,690px)}.screen:has(.splash:not([hidden])) canvas{height:clamp(420px,78vh,870px)}.stats{position:absolute;left:3vw;top:16px;right:3vw;display:flex;justify-content:space-between;color:#d6f8fa;font:700 12px/1.3 monospace;text-shadow:0 1px 5px #000}.stats span:not(:empty){padding:5px 8px;background:#09121dc9;border-left:2px solid #92f5ec}\n.splash{position:absolute;inset:0;overflow:hidden;background:linear-gradient(90deg,#030a12dc,#06101c48 52%,transparent 85%),linear-gradient(0deg,#070e16cc,transparent 42%),url('./games/race/expressway.webp') center 58%/cover;display:flex;align-items:center}.poster-car{position:absolute;bottom:5%;right:5%;width:min(55%,840px);height:68%;background:url('./games/race/interceptor.webp') center bottom / contain no-repeat;filter:drop-shadow(0 15px 8px #020408);pointer-events:none}.covertext{position:relative;padding:4vw 5vw;z-index:1}.covertext small,.trial .command small,.trial .command>b{font:700 12px/1.2 monospace;letter-spacing:.1em;color:var(--ice)}.covertext h1{font:950 italic clamp(70px,9vw,170px)/.77 'Archivo Black','Arial Black',system-ui,sans-serif;letter-spacing:-.085em;text-transform:uppercase;margin:24px 0}.covertext em{color:#7ff9e8}.covertext p{margin:20px 0 25px;color:#e0eff0;font-size:clamp(13px,1.4vw,20px)}.trial .go{background:#8af5e6;border-color:#8af5e6;color:#082125;font-size:16px;padding:15px 30px;box-shadow:5px 5px 0 #0a5669}\n.console{display:grid;grid-template-columns:minmax(0,2.15fr) minmax(220px,1fr);border-top:2px solid #498292}.command,.driving{background:#111b26;padding:16px max(3vw,16px)}.driving{border-left:1px solid var(--line);background:#0d1620;display:grid;align-content:center;gap:10px}.command>b{float:right}.command h2{font-size:clamp(15px,1.5vw,21px);margin:8px 0 4px}.command pre{margin:0 0 9px;color:#ebfffa;font:700 clamp(16px,1.75vw,24px)/1.4 monospace;white-space:pre-wrap}#choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}#choices button{white-space:pre-wrap;overflow-wrap:anywhere;text-align:left;font-family:monospace}.trial #notice,.trial #averages{margin:7px 0 0;color:#bdd0db;font-size:13px}.toolbar{display:flex;gap:4px;flex-wrap:wrap}.toolbar button{font-size:12px}.trial #nitro,.nitro{background:linear-gradient(90deg,#215160 var(--charge,0%),#172738 var(--charge,0%));text-transform:uppercase;letter-spacing:.055em}.trial #nitro:enabled,.nitro:enabled{border-color:#8dfff0;color:#9afff2;box-shadow:0 0 17px #59e7e92b}.credit{margin:12px 3vw;color:#a0b2bf;font-size:11px}.credit a{color:#cbd9e2}#lamps{position:absolute;inset:0;background:#050a1360;display:grid;align-content:center;justify-items:center;font:900 italic clamp(35px,7vw,100px)/1 system-ui;text-shadow:0 5px 20px black;color:#ffad70;pointer-events:none}[hidden]{display:none!important}\n@media(max-width:720px){.screen canvas{height:clamp(192px,35svh,315px)}.screen:has(.splash:not([hidden])) canvas{height:73svh;min-height:430px}.console{grid-template-columns:1fr}.command,.driving{padding:11px 14px}.driving{border:0;border-top:1px solid var(--line);grid-template-columns:1fr auto;align-items:center}.driving p{grid-column:1/-1}.toolbar button{min-height:35px;padding:5px 8px}.poster-car{width:85%;height:45%;right:-2%;bottom:5%}.splash{align-items:flex-start}.covertext{padding:7vw 6vw}.covertext h1{font-size:clamp(60px,15vw,90px);margin:18px 0}.covertext p{margin:14px 0}.wordmark{font-size:12px}.stats{top:6px}.trial .command small,.trial .command>b{font-size:10px}}\n</style><div class=\"trial\"><main><header><div class=\"wordmark\"><i></i> PIXEL PYTHON <b>GRAND PRIX</b></div><button id=\"mute\">Ovoz: O‘chiq</button></header>\n<div class=\"screen\"><canvas id=\"trial\" aria-label=\"Yomg‘irli portdagi to‘rtta jamoa mashinasi\"></canvas>\n<div class=\"stats\"><span id=\"rank\"></span><span id=\"chain\"></span></div>\n<section class=\"splash\" id=\"cover\"><div class=\"poster-car\"></div><div class=\"covertext\"><small>PIXEL PYTHON GRAND PRIX</small><h1 id=\"title\">Tungi<br><em>port</em></h1><p id=\"subtitle\">20 ta savol · Yuk porti · Suvosti tunneli · Osma ko‘prik</p><button class=\"go\" id=\"go\">Motorni yoqish ▸</button></div></section>\n<div id=\"lamps\" hidden aria-live=\"polite\"></div></div>\n<section id=\"card\" class=\"console\" hidden><div class=\"command\"><small id=\"qnum\"></small><b id=\"score\"></b><h2 id=\"prompt\"></h2><pre id=\"code\"></pre><div id=\"choices\"></div><p id=\"notice\" aria-live=\"polite\"></p></div>\n<div class=\"driving\"><div class=\"toolbar\"><button data-dir=\"-1\" aria-label=\"Chap qator\">◀</button><button data-dir=\"1\" aria-label=\"O‘ng qator\">▶</button><button id=\"camera\">Kamera: orqadan</button></div><button id=\"nitro\" disabled>Jamoa nitrosi · 0%</button><p id=\"averages\"></p></div></section>\n<details class=\"credit\"><summary>Model mualliflari</summary><a href=\"https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept\">Car Concept</a> © 2024 Darmstadt Graphics Group GmbH · Eric Chadwick · <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>. Model va jamoa ranglari moslashtirilgan.</details>\n</main></div>";
const bank=[["Birinchi belgi qaysi?", "\"O’zbekiston\"[0]", ["'O'", "'o'", "'’'", "'z'"]], ["Manfiy indeks qaysi belgini oladi?", "\"Python\"[-2]", ["'o'", "'n'", "'h'", "'y'"]], ["Kesim natijasini toping.", "\"O’zbekiston\"[0:6]", ["'O’zbek'", "'O’zbeki'", "'O’zbe'", "'’zbek'"]], ["Qadam bilan qaysi belgilar olinadi?", "\"O’zbekiston\"[0:8:3]", ["'Obi'", "'Ozi'", "'Obis'", "'O’zb'"]], ["Ochiq kesim natijasi qanday?", "\"O’zbekiston\"[5:]", ["'kiston'", "'iston'", "'ekiston'", "'O’zbe'"]], ["Oxirgi uch belgini toping.", "\"O’zbekiston\"[-3:]", ["'ton'", "'sto'", "'on'", "'ons'"]], ["Teskari kesim nimani qaytaradi?", "\"Python\"[::-1]", ["'nohtyP'", "'nohtyp'", "'Python'", "'Pto'"]], ["Ifoda qanday qiymat qaytaradi?", "\"python\".upper()", ["'PYTHON'", "'Python'", "'python'", "'pYTHON'"]], ["Kichik harflarga o‘tganda nima chiqadi?", "\"PyTHON\".lower()", ["'python'", "'Python'", "'pYthon'", "'PYTHON'"]], ["Birinchi harf va qolgan harflarga e’tibor bering.", "\"sALOM DUNYO\".capitalize()", ["'Salom dunyo'", "'Salom Dunyo'", "'SALOM DUNYO'", "'sALOM dunyo'"]], ["Har bir so‘z qanday ko‘rinishga keladi?", "\"salom dunyo\".title()", ["'Salom Dunyo'", "'Salom dunyo'", "'SALOM DUNYO'", "'salom Dunyo'"]], ["Harflar registri almashganda nima chiqadi?", "\"PyThOn\".swapcase()", ["'pYtHoN'", "'Python'", "'PYTHON'", "'pyThOn'"]], ["Qaysi bo‘shliqlar saqlanadi?", "\"  oq ot  \".strip()", ["'oq ot'", "'oqot'", "'  oq ot'", "'oq ot  '"]], ["Chap chet tozalanganda natija qanday?", "\"  salom  \".lstrip()", ["'salom  '", "'  salom'", "'salom'", "'  salom  '"]], ["O‘ng chet tozalanganda natija qanday?", "\"  salom  \".rstrip()", ["'  salom'", "'salom  '", "'salom'", "'  salom  '"]], ["Almashtirishdan keyingi satrni toping.", "\"olma, olma\".replace(\"o\", \"a\")", ["'alma, alma'", "'alma, olma'", "'olma, alma'", "'alma alma'"]], ["Vergul bo‘yicha ajratilganda nima hosil bo‘ladi?", "\"Hello, World!\".split(\",\")", ["['Hello', ' World!']", "['Hello', 'World!']", "'Hello World!'", "['Hello,', 'World!']"]], ["Natija nechta qatorda chiqadi?", "print(\"salom\\nmaktab\")", ["2 qatorda", "1 qatorda", "3 qatorda", "4 qatorda"]], ["Ikki so‘z orasiga nima qo‘yiladi?", "print(\"salom\\tmaktab\")", ["Tabulyatsiya belgisi", "Yangi qator", "Bitta vergul", "Teskari qiya chiziq"]], ["Ekranga qaysi matn chiqadi?", "print('O\\'zbekiston')", ["O'zbekiston", "Ozbekiston", "O\\'zbekiston", "Xato yuz beradi"]]];
let enabled=false,audio=null,engine=null,motorSub=null,motorFilter=null;
function tone(freq,duration,end,type='triangle'){
 if(!enabled)return;
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;
 o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(end,t+duration);g.gain.setValueAtTime(.065,t);g.gain.exponentialRampToValueAtTime(.001,t+duration);
 o.connect(g).connect(audio.destination);o.start();o.stop(t+duration);
}
function rush(duration,low,high,volume){
 if(!enabled)return;
 const n=Math.ceil(audio.sampleRate*duration),buffer=audio.createBuffer(1,n,audio.sampleRate),samples=buffer.getChannelData(0);
 for(let i=0;i<n;i++)samples[i]=Math.random()*2-1;
 const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain(),t=audio.currentTime;
 src.buffer=buffer;filter.type='bandpass';filter.frequency.setValueAtTime(low,t);filter.frequency.exponentialRampToValueAtTime(high,t+duration);
 gain.gain.setValueAtTime(volume,t);gain.gain.exponentialRampToValueAtTime(.001,t+duration);src.connect(filter).connect(gain).connect(audio.destination);src.start();
}
function sound(kind){
 if(kind==='bomb'){tone(123,.52,28,'sine');rush(.48,1600,90,.5)}
 else if(kind==='light'){rush(.82,700,7200,.26);tone(185,.70,1480)}
 else if(kind==='start'){tone(93,.48,360,'sawtooth');tone(370,.34,740)}
 else{rush(.32,800,3800,.18);tone(170,.18,610)}
}
function startMotor(){
 const gain=audio.createGain();gain.gain.value=.045;
 motorFilter=audio.createBiquadFilter();motorFilter.type='lowpass';motorFilter.frequency.value=370;motorFilter.Q.value=1.3;
 motorFilter.connect(gain).connect(audio.destination);
 engine=audio.createOscillator();engine.type='sawtooth';engine.frequency.value=42;engine.connect(motorFilter);engine.start();
 motorSub=audio.createOscillator();motorSub.type='triangle';motorSub.frequency.value=31;motorSub.connect(motorFilter);motorSub.start();
}
function updateMotor(speed,light){
 const t=audio.currentTime,pace=Math.max(0,speed),gear=Math.floor(pace/26);
 const rev=39+Math.min(62,pace*.65)+(pace%26)*1.25;
 engine.frequency.setTargetAtTime(rev,t,.07);motorSub.frequency.setTargetAtTime(rev*.5,t,.12);
 motorFilter.frequency.setTargetAtTime(light?1700:210+pace*6+gear*14,t,.1);
}
const $=id=>root.getElementById(id);
let phase='lobby',players=[],queue=[],done=0,score=0,wait=0,elapsed=0,last=0,opts=[],streak=0;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function newRace(){
 players=[0,1,2,3].map((id)=>({id:id+1,team:id,pos:0,average:0,speed:0,charge:0,nitro:0,stoppedUntil:0,updatedAt:0,finishLine:0,progress:0,crew:Array.from({length:3},(_,j)=>({points:0,done:0,next:2.5+id*.67+j*.48})),event:0,seen:-10000,ready:0,effect:'',finish:0}));
 queue=shuffle(bank);done=score=streak=elapsed=0;wait=0;phase='race';last=performance.now();$('cover').hidden=true;$('card').hidden=false;
 $('notice').textContent='Javob: 1–4 · Qator: ← → · Nitro: bo‘sh joy · Kamera: C';
 $('trial').dataset.steer=0;question();
}
function question(){
 $('choices').replaceChildren();$('qnum').textContent='Savol '+Math.min(done+1,bank.length)+' / '+bank.length;
 $('score').textContent=score+' ball';
 if(!queue.length){$('prompt').textContent='Shaxsiy savollar tugadi';$('code').textContent='Barcha a’zolar savollarini tugatgach, marra ochiladi.';return}
 const [prompt,code,answers]=queue[0];opts=shuffle(answers);
 $('prompt').textContent=prompt;$('code').textContent=code;
 opts.forEach((v,i)=>{const b=document.createElement('button');b.textContent=(i+1)+'  '+v;b.onclick=()=>answer(i);$('choices').append(b)});
}
function moveCar(car,now){
 now=Math.max(now,car.updatedAt);
 const start=Math.max(car.updatedAt,car.stoppedUntil);
 const moving=Math.max(0,now-start);
 car.updatedAt=now;
 if(car.finish)return;
 const correct=car.crew.reduce((sum,m)=>sum+m.done,0);
 car.progress=correct/(bank.length*car.crew.length);
 car.average=car.crew.reduce((sum,m)=>sum+m.points,0)/car.crew.length;
 car.ready=Math.max(0,car.stoppedUntil-now);
 const speed=24+6*correct/car.crew.length;
 if(car.finishLine){
  const left=car.finishLine-car.pos;
  if(moving*450>=left){car.pos=car.finishLine;car.finish=start+left/450;car.speed=0;return}
  car.pos+=450*moving;car.speed=car.ready?0:450;
 }else{
  car.pos+=speed*moving+54*Math.min(car.nitro,moving);
  car.nitro=Math.max(0,car.nitro-moving);car.speed=car.ready?0:speed+(car.nitro?54:0);
 }
}
function teamAnswer(car,driver,correct,now,t){
 moveCar(car,now);car.event++;car.seen=t;
 if(correct){
  driver.done++;driver.points+=100;car.charge=Math.min(100,car.charge+100/car.crew.length);
  if(car.crew.every(m=>m.done===bank.length)){car.finishLine=car.pos+900;car.effect='light'}
  else car.effect='boost';
 }else{
  driver.points-=20;car.effect='bomb';if(!car.ready)car.stoppedUntil=now+3;
 }
 moveCar(car,now);
}
function answer(i){
 const t=performance.now();if(phase!=='race'||wait||!queue.length)return;
 const q=queue.shift(),p=players[0],right=opts[i]===q[2][0];
 const now=elapsed+Math.max(0,(t-last)/1000);
 teamAnswer(p,p.crew[0],right,now,t);
 done=p.crew[0].done;score=p.crew[0].points;
 if(right){streak++;wait=t+360;$('notice').textContent='+100 ball · Mashina tezlashdi.'}
 else{streak=0;wait=t+3000;queue.push(q);$('notice').textContent='Bomba! Mashina 3 soniya to‘xtaydi. Savol navbat oxirida qaytadi.'}
 p.streak=streak;
 sound(p.effect);$('score').textContent=score+' ball';for(const b of $('choices').children)b.disabled=true;
}
$('go').onclick=newRace;
onKey(e=>{if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;if(/^[1-4]$/.test(e.key))answer(Number(e.key)-1)});
function frame(t){
 if(signal.aborted)return;
 const dt=Math.max(0,(t-last)/1000);last=t;
 if(phase==='race'){
  elapsed+=dt;const p=players[0];
  if(wait&&t>=wait){wait=0;question()}
  for(const car of players){
   if(car.finish)continue;
   moveCar(car,elapsed);
   if(car.finish)continue;
   if(car!==p&&car.charge>=99.99&&!car.nitro&&!car.ready&&!car.finishLine){car.charge=0;car.nitro=3}
   car.crew.forEach((driver,j)=>{
    if((car===p&&j===0)||driver.done===bank.length||elapsed<driver.next)return;
    const right=Math.random()>=.14;
    driver.next=elapsed+(right?2.4:3)+Math.random()*2+car.id*.11;
    teamAnswer(car,driver,right,elapsed,t);
    if(car===p&&(!right||car.effect==='light'))sound(car.effect);
   });
  }
  const speed=p.speed;
  const n=$('nitro');n.disabled=p.charge<99.99||p.nitro>0||!!p.ready||!!p.finishLine;n.style.setProperty('--charge',p.charge+'%');n.textContent=p.nitro>0?'Nitro faol · '+p.nitro.toFixed(1)+' s':n.disabled?'Jamoa nitrosi · '+Math.floor(p.charge)+'%':'Nitroni yoqish ▸';
  $('averages').textContent=players.map(c=>(c.team+1)+'-guruh  '+c.average.toFixed(1)).join('     /     ');
  const rank=1+players.slice(1).filter(r=>p.finish?r.finish&&r.finish<p.finish:r.finish||r.pos>p.pos).length;
  $('rank').textContent=rank+' / 4';$('chain').textContent=p.ready?'ZARBA · '+Math.ceil(p.ready)+' s':p.finishLine?'Marragacha '+Math.ceil(Math.max(0,p.finishLine-p.pos))+' m':'Bosib o‘tildi · '+Math.floor(p.pos)+' m';
  if(engine&&enabled)updateMotor(speed,p.effect==='light');
  if(p.finish){result(score);phase='over';$('cover').hidden=false;$('card').hidden=true;$('title').textContent=rank+'-o‘rin';$('subtitle').textContent='Jamoa o‘rtachasi '+p.average.toFixed(1)+' ball · '+elapsed.toFixed(1)+' soniya';$('go').textContent='Yana poyga';if(audio&&enabled)audio.suspend()}
 }
 if(phase!=='lobby'&&phase!=='over')chase($('trial'),players,t,phase==='race',false);
 requestAnimationFrame(frame);
}
$('go').onclick=async()=>{
 if(phase==='grid')return;if(enabled&&audio)await audio.resume();newRace();phase='grid';$('card').hidden=true;
 const lights=$('lamps'); lights.hidden=false;
 for(const n of [3,2,1]){lights.textContent=n;tone(n===1?620:420,.12,n===1?650:440);await new Promise(r=>setTimeout(r,680))}
 if(signal.aborted)return;phase='race';$('card').hidden=false;lights.hidden=true;last=performance.now();sound('start');
};
function fireNitro(){
 const p=players[0];if(phase!=='race'||!p||p.charge<99.99||p.nitro>0||p.ready||p.finishLine)return;
 p.charge=0;p.nitro=3;sound('light');$('notice').textContent='Jamoa nitrosi yoqildi!';
}
$('nitro').onclick=fireNitro;
onKey(e=>{if(e.code==='Space'&&phase==='race'&&!e.repeat&&(!e.target.matches('button:focus-visible')||e.target.id==='nitro')){e.preventDefault();fireNitro()}});

$('mute').onclick=async()=>{if(!audio)audio=new AudioContext();enabled=!enabled;if(enabled){await audio.resume();if(!engine)startMotor()}else await audio.suspend();$('mute').textContent='Ovoz: '+(enabled?'Yoniq':'O‘chiq')};
requestAnimationFrame(frame);
signal.addEventListener('abort',()=>{enabled=false;if(audio)audio.close().catch(()=>{})},{once:true});
$('go').click();

function steer(dir){const screen=$('trial');screen.dataset.steer=clamp(Number(screen.dataset.steer||0)+dir,-1,1)}
root.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>steer(Number(b.dataset.dir)));
function angle(){const screen=$('trial');screen.dataset.view=screen.dataset.view==='side'?'chase':'side';$('camera').textContent=screen.dataset.view==='side'?'Kamera: yon tomondan':'Kamera: orqadan'}
$('camera').onclick=angle;
onKey(e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();steer(e.key==='ArrowLeft'?-1:1)}else if(e.key.toLowerCase()==='c')angle()});

}
