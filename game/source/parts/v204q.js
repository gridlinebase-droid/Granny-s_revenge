// =====================================================================================================================
// v204 TOE TAG, part 4: QUICK PLAY run depth. The 20:00 is one line with marks on it: supply drops, red-tag waves, the boss, the final minute.
// Perks gain builds (Aftershock, Last Stand, Ghoul Tax, Second Wind, Meat Wagon), a cleared ambush pays a bonus perk, the best time is kept
// and the result screen is an autopsy tag that says what to beat next. Reuses: hordeTick, qpRush, qpKind, vSpawn, PERKS, PKQ, D (drops).
// =====================================================================================================================
const QPB_K='granny_qp_best';
let QPB={t:0,k:0,runs:0};try{const b=JSON.parse(localStorage.getItem(QPB_K)||'null');if(b&&b.t>=0)QPB=Object.assign(QPB,b)}catch(_){}
const mmss=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
// the marks: [seconds into the run, kind, label]
const QEV=[[150,'supply','SUPPLY DROP'],[240,'ambush','RED TAGS'],[330,'supply','SUPPLY DROP'],[460,'ambush','RED TAGS'],[600,'boss','THE BUTCHER'],[640,'supply','SUPPLY DROP'],[780,'ambush','RED TAGS'],[880,'supply','SUPPLY DROP'],[1000,'ambush','RED TAGS'],[1080,'supply','SUPPLY DROP'],[1140,'final','FINAL MINUTE']];
let QE={i:0,ban:null,amb:null,sup:null,wUsed:0,chain:0,ls:0,wg:0,fr:20,t:0,res:null,stamp:0};
function qeReset(){QE={i:0,ban:null,amb:null,sup:null,wUsed:0,chain:0,ls:0,wg:0,fr:20,t:0,res:null,stamp:0}}
const reset0=window.reset;window.reset=function(){const r=reset0.apply(this,arguments);qeReset();return r};
// ---------- perks that make builds ----------
PERKS.push(
 {id:'quake',n:'Aftershock',ic:'bomb',col:'#ffb347',max:4,d:()=>'Every kill has a 7% chance (per level) to pop the goon and hurt the ones next to him'},
 {id:'last',n:'Last Stand',ic:'tonic',col:'#ff5a5a',max:3,d:()=>'Under 35% health you hit 35% harder (per level)'},
 {id:'tax',n:'Ghoul Tax',ic:'flask',col:'#ff4a5a',max:3,d:()=>'Elites, brutes and the boss pay 25 blood (per level) when they drop'},
 {id:'wind',n:'Second Wind',ic:'shield',col:'#6cc4ff',max:1,can:()=>!QE.wUsed,d:()=>'Once per run: when you would go down, get back up with half health and 4 seconds of safety'},
 {id:'wagon',n:'Meat Wagon',ic:'ammo',col:'#6cc4ff',max:3,d:()=>'A free bomb every 56 seconds, 8 seconds faster per level'});
RTIERS.forEach((t,i)=>{t[2]=['#aab6bb','#dfe7ea','#dfe7ea','#e5222f','#e5222f','#ff4a56','#ff4a56'][i]});   // the streak badge goes cold: red only when it is really hot
const kill00=window.kill0;
window.kill0=function(e){kill00(e);
 if(MP||!PL||P!==PL)return;
 const l=pkv(PL,'quake');if(l&&!e.boss&&QE.chain<3&&Math.random()<.07*l){QE.chain++;try{boom(e.x,e.y,54+l*6,15+l*5,0)}finally{QE.chain--}}
 const tx=pkv(PL,'tax');if(tx&&(e.el||e.mb||e.boss)){const n=25*tx;bloodDL+=n;runBlood+=n;txt(e.x,e.y-44,'+'+n+' BLOOD','#ff7a86',14)}};
const downG00=window.downG;
window.downG=function(q){
 if(!MP&&q===PL&&pkv(q,'wind')>0&&!QE.wUsed){QE.wUsed=1;q.hp=Math.round(q.mhp*.5);q.inv=4;q.dash=0;q.dead=0;
  boom(q.x,q.y,120,45,0);txt(q.x,q.y-60,'SECOND WIND!','#e6ecee',24);shake=Math.max(shake,16);flash=Math.max(flash,.25);sfx('level');say('Second Wind! You are up again.');return}
 downG00(q)};
// ---------- the run director ----------
function qeBanner(h,s,red,dur){QE.ban={h,s,red:!!red,age:0,dur:dur||3.6}}
function qeSupply(){
 const q=PL,a=R(0,6.28),r=R(150,220),x=clamp(q.x+Math.cos(a)*r,60,WW-60),y=clamp(q.y+Math.sin(a)*r,60,WH-60);
 D.push({x:x-14,y:y-8,w:'cookie',n:1,l:50},{x:x+14,y:y+8,w:'cookie',n:1,l:50});
 const own=ORD.filter(w=>w!='stick'&&q.own[w]);own.forEach((w,i)=>D.push({x:x+Math.cos(i*1.4)*26,y:y+Math.sin(i*1.4)*20,w,n:Math.ceil(WP[w].ammo*.9),l:50}));
 q.bm=Math.min(9,(q.bm|0)+1);txt(q.x,q.y-60,'+1 BOMB','#ffb347',16);
 addP(x,y,'#e6ecee',24,220);RG.push({x,y,l:.6,m:.6});sfx('pickup');QE.sup={x,y,t:14,n:0};
 qeBanner('SUPPLY DROP','Cookies and ammo landed nearby')}
function qeAmbush(){
 const q=PL,m=qpMin(),n=Math.min(22,Math.round(9+m*1.1)),list=[],a0=R(0,6.28);
 for(let i=0;i<n;i++){for(let tr=0;tr<16;tr++){const a=a0+i*(6.28/n)+R(-.5,.5)+tr*.37,r=R(300,470),x=clamp(q.x+Math.cos(a)*r,40,WW-40),y=clamp(q.y+Math.sin(a)*r,40,WH-40);
  if(!spotOK(x,y,14)||crowded(x,y,14))continue;const k=qpKind(),e=vSpawn(x,y,k=='heavy'||k=='snip'?'punk':k);
  if(e){e.el=1;e.amb=1;e.r=Math.max(e.r,15.5);e.mhp=e.hp=Math.round(e.hp*1.6);e.alr=99;list.push(e);break}}}
 if(!list.length)return;
 QE.amb={l:list,n:list.length,t:42,tm:42,left:list.length};sfx('siren',1,q.x,q.y);setTimeout(()=>{try{sfx('siren',0,q.x,q.y)}catch(_){}},420);shake=Math.max(shake,6);
 qeBanner('RED TAGS','Drop every red tag for a bonus perk',1)}
function qeFire(k){
 if(k=='supply')qeSupply();
 else if(k=='ambush')qeAmbush();
 else if(k=='final'){qeBanner('FINAL MINUTE','Hold the line',1,4);sfx('siren',1,PL.x,PL.y);shake=Math.max(shake,8);flash=Math.max(flash,.12)}
 else if(k=='boss')qeBanner('THE BUTCHER','He walks in now',1,3.2)}
function qeTick(dt){
 const q=PL;if(!q||q.dead)return;const t=1200-CK20;QE.t=t;
 while(QE.i<QEV.length&&t>=QEV[QE.i][0]){const ev=QEV[QE.i++];if(t-ev[0]<5)qeFire(ev[1])}   // a mark we slept through (lag, pause) is skipped, not replayed
 if(QE.ban){QE.ban.age+=dt;if(QE.ban.age>QE.ban.dur)QE.ban=null}
 const a=QE.amb;
 if(a){a.t-=dt;const alive=a.l.filter(e=>!e.dead&&E.includes(e)).length;a.left=alive;
  if(alive==0){QE.amb=null;PKQ.push(q.lv);q.hp=Math.min(q.mhp,q.hp+25);bloodDL+=60;runBlood+=60;sfx('level');qeBanner('RED TAGS CLEARED','Bonus perk, +60 blood, +25 health')}
  else if(a.t<=0){QE.amb=null;for(const e of a.l)e.amb=0;qeBanner('THEY SLIPPED AWAY','No bonus this time')}}
 const s=QE.sup;if(s){s.t-=dt;s.n-=dt;if(s.n<=0){s.n=2;txt(s.x,s.y-30,'SUPPLY','#e6ecee',15)}if(s.t<=0)QE.sup=null}
 if(t>=1140){QE.fr-=dt;if(QE.fr<=0){QE.fr=22;qpRush(qpMin())}}
 // Last Stand
 const ls=pkv(q,'last'),on=ls>0&&q.hp>0&&q.hp<q.mhp*.35;
 if(on&&!QE.ls){QE.ls=1+.35*ls;q.dm*=QE.ls;txt(q.x,q.y-60,'LAST STAND!','#ff5a5a',18)}else if(!on&&QE.ls){q.dm/=QE.ls;QE.ls=0}
 // Meat Wagon
 const wg=pkv(q,'wagon');if(wg){QE.wg+=dt;if(QE.wg>=64-8*wg){QE.wg=0;q.bm=Math.min(9,(q.bm|0)+1);txt(q.x,q.y-60,'+1 BOMB','#ffb347',14)}}}
const hordeTick00=window.hordeTick;window.hordeTick=function(dt){hordeTick00(dt);if(qpOnly()&&st=='play'&&!CIN.on)qeTick(dt)};
// ---------- the run line on the clock panel, the event tag under it ----------
const hudGoalX00=window.hudGoalX;
window.hudGoalX=function(wx,rw,cx){
 if(!qpOnly()){hudGoalX00(wx,rw,cx);return}
 const x0=wx+14,w=rw-28,y=68,T=1200-CK20,pr=clamp(T/1200,0,1);
 ctext('WAVE '+Math.min(8,wave|0),cx,25,11,'#9aa6ac',rw-20);
 g.fillStyle='#070a0c';g.fillRect(x0,y-1.5,w,3);g.fillStyle='rgba(222,232,236,.14)';g.fillRect(x0,y-2.5,w,1);
 g.fillStyle=T4.red;g.fillRect(x0,y-1.5,w*pr,3);
 for(const ev of QEV){const x=x0+w*ev[0]/1200,done=T>=ev[0];
  if(ev[1]=='boss'){g.fillStyle=done?'#7a1a22':T4.redHi;g.beginPath();g.moveTo(x,y-6);g.lineTo(x+3.4,y);g.lineTo(x,y+6);g.lineTo(x-3.4,y);g.closePath();g.fill()}
  else if(ev[1]=='ambush'){g.fillStyle=done?'#6d6650':T4.manila;g.fillRect(x-2.2,y-4.4,4.4,8.8);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x-.6,y-3,1.2,1.2)}
  else if(ev[1]=='supply'){g.fillStyle=done?'#4d595f':'#aab6bb';g.fillRect(x-2,y-2,4,4)}}
 g.fillStyle='#fff';g.beginPath();g.arc(x0+w*pr,y,3.6,0,7);g.fill();g.fillStyle=T4.red;g.beginPath();g.arc(x0+w*pr,y,2.3,0,7);g.fill()}
const hudGoal00=window.hudGoal;
window.hudGoal=function(rw){hudGoal00(rw);if(qpOnly())qeHud(rw)};
function qeTagPath(x,y,w,h,c){g.beginPath();g.moveTo(x+c,y);g.lineTo(x+w-c,y);g.lineTo(x+w,y+c);g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.lineTo(x,y+c);g.closePath()}
function qeHud(rw){
 const cx=IW()/2;let y=54;
 const b=QE.ban;
 if(b){const a=b.age,k=a<.35?1-Math.pow(1-a/.35,3):a>b.dur-.3?clamp((b.dur-a)/.3,0,1):1,sw=Math.sin(a*4.2)*.035*Math.exp(-a*.9);
  g.font='800 26px GRDisplay';const w=clamp(Math.max(g.measureText(b.h).width+56,200),200,Math.min(380,IW()-40)),h=60,top=y-(1-k)*(h+y+10);
  g.save();g.translate(cx,top-14);g.rotate(sw);g.translate(-cx,-(top-14));
  g.strokeStyle='#cfc9b8';g.lineWidth=1.4;g.beginPath();g.moveTo(cx,top-80);g.lineTo(cx,top+8);g.stroke();
  g.fillStyle='rgba(0,0,0,.35)';qeTagPath(cx-w/2+2,top+4,w,h,10);g.fill();
  g.fillStyle=b.red?T4.red:T4.manila;qeTagPath(cx-w/2,top,w,h,10);g.fill();
  g.fillStyle='#0b0f12';g.beginPath();g.arc(cx,top+9,3.4,0,7);g.fill();g.strokeStyle='#8e9aa1';g.lineWidth=1.4;g.stroke();
  g.textAlign='center';g.font='800 25px GRDisplay';g.fillStyle=b.red?'#f4f7f8':T4.ink;g.fillText(b.h,cx,top+36,w-24);
  g.font='400 15px GRHand';g.fillStyle=b.red?'rgba(255,230,230,.9)':'rgba(27,26,23,.85)';g.fillText(b.s,cx,top+54,w-20);
  g.restore();y+=h+14}
 const a=QE.amb;
 if(a){const w=210,h=34,x=cx-w/2;g.fillStyle='rgba(0,0,0,.35)';qeTagPath(x+2,y+3,w,h,7);g.fill();g.fillStyle=T4.manila;qeTagPath(x,y,w,h,7);g.fill();
  g.fillStyle=T4.ink;g.textAlign='left';g.font='800 17px GRDisplay';g.fillText('RED TAGS',x+14,y+22);g.textAlign='right';g.fillText(a.left+' LEFT',x+w-14,y+22);
  g.fillStyle='rgba(27,26,23,.25)';g.fillRect(x+8,y+h-6,w-16,2.4);g.fillStyle=a.t<10?T4.red:T4.ink;g.fillRect(x+8,y+h-6,(w-16)*clamp(a.t/a.tm,0,1),2.4)}}
// ---------- best time ----------
const recBest00=window.recBest;
window.recBest=function(){recBest00();
 if(!qpOnly()||!QP)return;
 const t=HWIN?1200:Math.round(clamp(1200-CK20,0,1200)),prev=QPB.t;
 QE.res={t,prev,nb:t>prev&&t>=20,win:!!HWIN};
 if(t>=20){QPB.runs=(QPB.runs|0)+1;QPB.k=Math.max(QPB.k|0,kills|0);if(t>prev)QPB.t=t;try{LS(QPB_K,JSON.stringify(QPB))}catch(_){}}};
// ---------- the autopsy: the result screen is a toe tag ----------
const tx4=(t,x,y,sz,col,mw,fnt,al)=>{g.font=(fnt=='GRDisplay'?'800 ':fnt=='GRHand'?'400 ':'700 ')+sz+'px '+(fnt||'GRLabel');g.textAlign=al||'center';g.fillStyle=col;g.fillText(t,x,y,mw)};
window.ovDraw=function(tm){
 if(window.olRes&&(OLH||OLC))return false;
 const nw=performance.now(),el=nw-overT,ea=clamp(el/460,0,1),ez=1-Math.pow(1-ea,3),qp=qpOnly()&&QP,res=QE.res||(qp?{t:HWIN?1200:Math.round(1200-CK20),prev:QPB.t,nb:0,win:!!HWIN}:null);
 const sw=Math.sin(nw/1300)*.006*(1-ez)+(1-ez)*.05;
 // the tag
 const x=22,y=14,w=322,h=206,c=18;
 g.save();g.globalAlpha=ez;g.translate(x+w/2,y-30);g.rotate(sw-.01);g.translate(-(x+w/2),-(y-30));g.translate(0,(1-ez)*-40);
 g.strokeStyle='#cfc9b8';g.lineWidth=1.6;g.beginPath();g.moveTo(x+w/2,-400);g.lineTo(x+w/2,y+14);g.stroke();
 g.fillStyle='rgba(0,0,0,.4)';qeTagPath(x+3,y+7,w,h,c);g.fill();
 g.fillStyle=T4.manila;qeTagPath(x,y,w,h,c);g.fill();
 g.save();qeTagPath(x,y,w,h,c);g.clip();g.globalAlpha=ez*.45;g.fillStyle=steelPat();g.fillRect(x,y,w,h);g.globalAlpha=ez;g.fillStyle='rgba(255,255,255,.3)';g.fillRect(x,y+c+4,w,1);g.restore();
 g.fillStyle='#0b0f12';g.beginPath();g.arc(x+w/2,y+14,5,0,7);g.fill();g.strokeStyle='#8e9aa1';g.lineWidth=1.8;g.stroke();
 const ink='#1b1a17',ink2='rgba(27,26,23,.72)',cx=x+w/2;
 if(qp){
  const win=res.win,lab=win?'SURVIVED THE FULL':'TIME OF DEATH',tt=Math.round(res.t*clamp((el-250)/900,0,1));
  tx4(lab,cx,y+48,12,ink2);
  tx4(mmss(tt),cx,y+104,62,ink,w-30,'GRDisplay');
  tx4(win?'The town is safe.':(why||'Granny needs a nap…'),cx,y+126,16,ink2,w-30,'GRHand');
 }else{
  tx4(CK20up?'TIME’S UP':'GRANNY DOWN',cx,y+48,12,ink2);
  tx4('WAVE '+wave,cx,y+104,58,ink,w-30,'GRDisplay');
  tx4(why||'Granny needs a nap…',cx,y+126,16,ink2,w-30,'GRHand')}
 g.fillStyle='rgba(27,26,23,.3)';g.fillRect(x+22,y+140,w-44,1);
 const kShow=Math.round(kills*clamp((el-350)/900,0,1)),col3=qp?[['KILLS',kShow],['LEVEL',P.lv],['BLOOD',fN(lastBank>0?lastBank:bloodDL)]]:[['KILLS',kShow],['LEVEL',P.lv],['SCORE',fN(Math.round(score*clamp((el-300)/1100,0,1)))]];
 col3.forEach((s,i)=>{const sx=x+w*(.2+i*.3);tx4(String(s[1]),sx,y+176,30,ink,w*.28,'GRDisplay');tx4(s[0],sx,y+194,11,ink2)});
 // the stamp
 const nb=qp?res.nb:isNew;
 if(nb&&el>1000){const u=clamp((el-1000)/180,0,1),sc=2.2-1.2*(1-Math.pow(1-u,3));
  g.save();g.translate(x+w-56,y+36);g.rotate(-.16);g.scale(sc,sc);g.globalAlpha=ez*u;g.strokeStyle=T4.red;g.lineWidth=2.6;g.strokeRect(-46,-16,92,32);g.lineWidth=1;g.strokeRect(-42,-12,84,24);
  tx4('NEW BEST',0,7,21,T4.red,80,'GRDisplay');g.restore();if(!QE.stamp){QE.stamp=1;try{shake=Math.max(shake,5);tn(70,28,.5,'sine',.5)}catch(_){}}}
 g.restore();
 // the plate on the right: what to beat next
 const px=360,py=14,pw=258,ph=206,pe=clamp((el-200)/420,0,1),pz=1-Math.pow(1-pe,3);
 g.save();g.globalAlpha=pz;g.translate((1-pz)*24,0);
 buPlate(px,py,pw,ph,3,.96,false,2);
 tx4(qp?'NEXT TIME':'THIS RUN',px+20,py+34,12,'#9aa6ac',pw-40,'GRLabel','left');
 if(qp){
  const T=res.t,rows=[],nxt=QEV.find(e=>e[0]>T&&e[1]!='supply'&&e[1]!='ambush')||QEV.find(e=>e[0]>T)||null;
  // the run line, with where you fell
  const lx=px+20,lw=pw-40,ly=py+66;g.fillStyle='#070a0c';g.fillRect(lx,ly-1.5,lw,3);g.fillStyle=T4.red;g.fillRect(lx,ly-1.5,lw*T/1200,3);
  for(const ev of QEV){const ex=lx+lw*ev[0]/1200;if(ev[1]=='boss'){g.fillStyle=T>=ev[0]?'#7a1a22':'#e5222f';g.beginPath();g.moveTo(ex,ly-6);g.lineTo(ex+3.4,ly);g.lineTo(ex,ly+6);g.lineTo(ex-3.4,ly);g.closePath();g.fill()}else if(ev[1]=='ambush'){g.fillStyle=T>=ev[0]?'#6d6650':T4.manila;g.fillRect(ex-2,ly-4,4,8)}}
  if(res.prev>0){const bx=lx+lw*res.prev/1200;g.strokeStyle='#e6ecee';g.lineWidth=1.2;g.beginPath();g.moveTo(bx,ly-9);g.lineTo(bx,ly+9);g.stroke()}
  g.fillStyle='#fff';g.beginPath();g.arc(lx+lw*T/1200,ly,4.2,0,7);g.fill();g.fillStyle=T4.red;g.beginPath();g.arc(lx+lw*T/1200,ly,2.8,0,7);g.fill();
  tx4('0:00',lx,ly+24,10,'#9aa6ac',40,'GRLabel','left');tx4('20:00',lx+lw,ly+24,10,'#9aa6ac',40,'GRLabel','right');
  const best=Math.max(res.prev,res.t);
  rows.push(['BEST',mmss(best),res.nb?'new record':res.t>=res.prev?'tied':(mmss(res.prev-res.t)+' to beat')]);
  if(nxt&&!res.win)rows.push(['REACH',mmss(nxt[0]),nxt[2].toLowerCase()+' · '+mmss(Math.max(0,nxt[0]-T))+' away']);
  else if(res.win)rows.push(['RUN',mmss(1200),'cleared. Go again for a faster build']);
  rows.push(['BLOOD','+'+fN(lastBank>0?lastBank:0),'banked for the wardrobe']);
  rows.forEach((r,i)=>{const ry=py+118+i*30;tx4(r[0],lx,ry,12,'#9aa6ac',60,'GRLabel','left');tx4(r[1],lx+64,ry+1,20,i==0&&res.nb?'#e5222f':'#e6ecee',70,'GRDisplay','left');tx4(r[2],lx+140,ry,15,'#b4c0c5',lw-140,'GRHand','left')})
 }else{
  const rows=[['SCORE',fN(Math.round(score))],['BEST',best.s>0?best.s+' · wave '+best.w:'none'],['KIDS SAVED',String(saved|0)],['ELITES',String(eliteKills|0)],['BEST COMBO',String(bestCmb|0)]];
  rows.forEach((r,i)=>{const ry=py+68+i*27;tx4(r[0],px+20,ry,12,'#9aa6ac',90,'GRLabel','left');tx4(r[1],px+pw-20,ry+1,18,'#e6ecee',120,'GRDisplay','right')})}
 g.restore();
 g.save();g.globalAlpha=ez;g.textAlign='center';ctext(ovRankLine(),320,306,12.5,'#b4c0c5',620);if(hasSave&&!qp)ctext('Checkpoint: '+saveInfo,320,324,12,'#97a3a9',600);g.restore();
 return true};
// solo Quick Play result buttons: one big red PLAY AGAIN, a plate for the menu (a revive ad keeps the old row)
const mBtns11=window.mBtns;
window.mBtns=function(){
 if(st=='over'&&qpOnly()&&QP&&!(window.olRes&&(OLH||OLC))&&!(typeof REVIVE_ADS!='undefined'&&REVIVE_ADS&&CG.ok&&!P.rv))
  return[{id:'again',x:15,y:230,w:400,h:54,t:'PLAY AGAIN',p:1,fs:26},{id:'menu',x:430,y:230,w:195,h:54,t:'MAIN MENU',fs:20}];
 return mBtns11()};
// ---------- the perk screen: three tags dealt onto the steel ----------
window.drawPerk=function(tm){
 if(!PK)return;const now=performance.now(),age=Math.min(1,(now-PK.t0)/340),ez=1-Math.pow(1-age,3),q=PL;
 const dt=Math.min(.05,Math.max(0,tm-(PK.last||tm)));PK.last=tm;
 const fo=PK.fin?Math.min(1,(now-PK.fin)/300):0;
 g.fillStyle='rgba(4,8,10,'+(.9*ez)+')';g.fillRect(0,0,VW,VH);
 {const rg=g.createRadialGradient(VW/2,VH*.42,20,VW/2,VH*.42,Math.max(VW,VH)*.6);rg.addColorStop(0,'rgba(170,205,218,'+(.14*ez)+')');rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(0,0,VW,VH)}
 const hov=TC.on?-1:perkCardAt(mx,my);setCur(hov>=0&&!PK.fin?'pointer':'default');
 const T=SK(),zs=T.k*(.94+.06*ez);
 g.save();g.translate(VW/2,VH/2+(1-ez)*14);g.scale(zs,zs);g.translate(-400,-225);g.globalAlpha=ez;
 tx4('LEVEL '+PK.lv,400,70,48,'#e6ecee',360,'GRDisplay');
 tx4('PICK ONE. THE OTHERS GO BACK IN THE DRAWER.',400,96,13,'#9aa6ac',560);
 if(PKQ.length){gpanel(612,14,160,26,.8,9);ctext('+'+PKQ.length+' more waiting',692,32,12.5,'#e6ecee',144)}
 {const c=40+40*PK.rn,ok=bloodDL>=c,w=PK.warn&&performance.now()-PK.warn<900;gpanel(28,14,200,36,ok?.95:.6,9);ctext(w?'NEED '+fL(c):'REROLL  '+fL(c)+(TC.on?'':'  [R]'),128,38,15,w?'#ff7777':ok?'#e6ecee':'#9aa6ac',184);ctext('You have '+fL(bloodDL),128,62,12,'#b4c0c5',184)}
 PK.offer.forEach((p,i)=>{
  const c=pkCard(i),on=PK.sel==i,chosen=PK.fin&&PK.pi==i,a2=Math.min(1,Math.max(0,(now-PK.t0-i*90)/300)),e2=1-Math.pow(1-a2,3),lvl=pkLv(q,p);
  const idle=Math.sin(tm*1.1+i*2.1)*.006,rot=(i-1)*.026*(1-(on?.9:0))+idle*(1-fo)+(PK.fin&&!chosen?(i-PK.pi)*.07*fo:0)+(1-e2)*(i-1)*.12;
  g.save();g.globalAlpha=ez*e2*(PK.fin&&!chosen?1-.8*fo:1);
  g.translate(c.x+c.w/2,c.y+c.h/2+(1-e2)*-70+(on?-9:0)+(PK.fin&&!chosen?16*fo:0));g.rotate(rot);g.scale(chosen?1+.06*Math.sin(Math.min(1,fo*1.6)*Math.PI/2):1,chosen?1+.06*Math.sin(Math.min(1,fo*1.6)*Math.PI/2):1);g.translate(-c.w/2,-c.h/2);
  const w=c.w,h=c.h,cc=20;
  g.fillStyle='rgba(0,0,0,'+(on?.55:.4)+')';qeTagPath(3,on?12:8,w,h,cc);g.fill();
  g.fillStyle=on?'#e2d3ab':T4.manila;qeTagPath(0,0,w,h,cc);g.fill();
  g.save();qeTagPath(0,0,w,h,cc);g.clip();g.globalAlpha*=.45;g.fillStyle=steelPat();g.fillRect(0,0,w,h);g.restore();
  if(on){g.strokeStyle=T4.red;g.lineWidth=2.4;qeTagPath(1.2,1.2,w-2.4,h-2.4,cc);g.stroke()}
  g.fillStyle='#0b0f12';g.beginPath();g.arc(w/2,15,5.4,0,7);g.fill();g.strokeStyle='#8e9aa1';g.lineWidth=1.8;g.stroke();
  g.strokeStyle='#cfc9b8';g.lineWidth=1.3;g.beginPath();g.moveTo(w/2,15);g.bezierCurveTo(w/2+26,-4,w/2+40,16,w/2+28,24);g.stroke();
  if(!TC.on){tx4(String(i+1),20,32,14,'rgba(27,26,23,.6)',20,'GRHand')}
  // icon in an ink ring
  const mx0=w/2,my0=70+Math.sin(tm*2+i)*1.4;
  g.fillStyle='#1b1a17';g.beginPath();g.arc(mx0,my0,33,0,7);g.fill();g.fillStyle='#10161a';g.beginPath();g.arc(mx0,my0,29,0,7);g.fill();
  perkIcon(p.ic,mx0,my0+1,1.25,tm);
  tx4(p.max?(lvl?'upgrade':'new perk'):'one-time boost',w/2,118,16,'rgba(27,26,23,.7)',w-30,'GRHand');
  tx4(p.n.toUpperCase(),w/2,145,24,'#1b1a17',w-24,'GRDisplay');
  if(on){const nw2=Math.min(w-40,(()=>{g.font='800 24px GRDisplay';return g.measureText(p.n.toUpperCase()).width})()+8);g.strokeStyle=T4.red;g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(w/2-nw2/2,152);g.lineTo(w/2+nw2/2,150.5);g.stroke()}
  if(p.max){const pw=Math.min(17,(w-70)/p.max),x0=w/2-pw*(p.max-1)/2;for(let k=0;k<p.max;k++){const px=x0+k*pw;g.fillStyle=k<lvl?'#1b1a17':'rgba(27,26,23,.18)';g.beginPath();g.arc(px,164,4.4,0,7);g.fill();if(k==lvl){g.strokeStyle=T4.red;g.lineWidth=1.6;g.beginPath();g.arc(px,164,5.6,0,7);g.stroke()}}}
  const L=pkWrap(p.d(q,PK.lv),w-40,14.5);L.slice(0,3).forEach((t,k)=>tx4(t,w/2,184+k*15,13.5,'rgba(27,26,23,.9)',w-30));
  pkBtn(14,h-44,w-28,32,chosen?'TAKEN!':'TAKE IT',on,17);
  g.restore()});
 for(const f of PK.fx){f.l-=dt;f.vy+=380*dt;f.x+=f.vx*dt;f.y+=f.vy*dt}PK.fx=PK.fx.filter(f=>f.l>0);
 for(const f of PK.fx){g.globalAlpha=Math.max(0,Math.min(1,f.l/f.m*1.6));g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill()}g.globalAlpha=ez;
 const own=PERKS.filter(p=>p.max&&pkLv(q,p)>0),sw2=Math.max(330,150+own.length*34+20),sx0=400-sw2/2;
 gpanel(sx0,396,sw2,34,.85,10);
 ctext('YOUR PERKS',sx0+58,418,11.5,'#97a3a9',90);
 if(!own.length)ctext('none yet. This is your first!',sx0+sw2-100,418,12,'#7e8a90',170);
 own.forEach((p,i)=>{const x=sx0+138+i*34,y=413;g.fillStyle='#070a0c';g.beginPath();g.arc(x,y,13,0,7);g.fill();g.strokeStyle='#5d6a71';g.lineWidth=1.2;g.stroke();perkIcon(p.ic,x,y,.5,tm);const n=pkLv(q,p);if(n>1){g.fillStyle=T4.manila;g.beginPath();g.arc(x+10,y+9,6.4,0,7);g.fill();tx4(String(n),x+10,y+12.4,10,'#1b1a17',12,'GRDisplay')}});
 ctext(TC.on?'Tap a tag to select it, tap again (or TAKE IT) to confirm':'Click a tag  ·  keys 1 2 3  ·  Arrows + Enter',400,443,12,'#7e8a90',560);
 g.restore()};
