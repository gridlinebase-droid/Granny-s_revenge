// ==================== v205 1 v 1 (MULTIPLAYER RAMPAGE): comparison bar + result tag in the toe-tag skin ====================
// me = manila (the tag with your name on it), the rival = the one red (he is the danger). No green/pink/gold candy bars any more.
// where the 1v1 comparison bar sits: the top row between the two panels when it fits (no cart any more), else on its own row under them
function vsLay(){const HW=IW(),L=HL(),room=HW-20-L.pw-L.rw-16,low=room<250,w=low?Math.min(340,HW-20):Math.min(340,room),h=58,y=low?76:10;return{x:HW/2-w/2,y,w,h,low,by:y+h+8,mm:low?y+h+8:76,my:y+h+36}}
window.hudVs=function(){
 const me=PL,fo=vsFoe();if(!me||!fo)return;
 const {x,y,w,h}=vsLay();
 const ms=me.sc|0,fs=fo.sc|0,mk=me.kl|0,fk=fo.kl|0,lead=ms>fs?1:ms<fs?-1:0;
 gpanel(x,y,w,h,.92,3,lead<0?T4.red:null);
 const bx=x+10,bw=w-20,cx=x+w/2;g.save();
 ctext('KIDS SAVED  ·  MOST WINS',cx,y+12,9,'#97a3a9',w-14);
 {const sh=(ms+fs)?ms/(ms+fs):.5,bh=13,by=y+17;
  g.fillStyle=T4.red;g.fillRect(bx,by,bw,bh);
  g.fillStyle=T4.manila;g.fillRect(bx,by,Math.max(3,bw*sh),bh);
  g.fillStyle='#070a0c';g.fillRect(bx+bw/2-.5,by,1,bh);
  g.font='800 12px GRDisplay';g.textAlign='left';g.fillStyle=T4.ink;g.fillText(String(ms),bx+4,by+bh-2,40);
  g.textAlign='right';g.fillStyle='#fff';g.fillText(String(fs),bx+bw-4,by+bh-2,40)}
 {const kh=(mk+fk)?mk/(mk+fk):.5,by=y+34;
  g.fillStyle='#5a070d';g.fillRect(bx,by,bw,4);g.fillStyle='#aab6bb';g.fillRect(bx,by,Math.max(2,bw*kh),4)}
 g.font='700 9.5px '+FF;g.textAlign='left';g.fillStyle=T4.manila;fm('YOU · '+mk+' kills',bx,y+h-6,bw*.5-3);
 g.textAlign='right';g.fillStyle='#dfe7ea';fm(String(fo.nm||'Rival').slice(0,12)+' · '+fk+' kills',bx+bw,y+h-6,bw*.52-3);
 g.restore()};
// the result of a 1 v 1: a toe tag with the verdict (left) and the comparison on a steel plate (right)
window.vsOvDraw=function(tm){
 const RS=window.olRes;if(!VS||!RS)return false;
 const R=RS.R||[],WN=RS.W||[],ME=PL?PL.id:'',a=R.find(r=>r.id===ME)||R[0],b=R.find(r=>r!==a);if(!a||!b)return false;
 const win=WN.includes(a.id)&&!WN.includes(b.id),draw=!WN.length||(WN.includes(a.id)&&WN.includes(b.id));
 const nw=performance.now(),el=nw-overT,ea=clamp(el/460,0,1),ez=1-Math.pow(1-ea,3),sw=Math.sin(nw/1300)*.006*(1-ez)+(1-ez)*.05;
 const x=22,y=14,w=322,h=206,c=18,ink='#1b1a17',ink2='rgba(27,26,23,.72)',cx=x+w/2;
 g.save();g.globalAlpha=ez;g.translate(cx,y-30);g.rotate(sw-.01);g.translate(-cx,-(y-30));g.translate(0,(1-ez)*-40);
 g.strokeStyle='#cfc9b8';g.lineWidth=1.6;g.beginPath();g.moveTo(cx,-400);g.lineTo(cx,y+14);g.stroke();
 g.fillStyle='rgba(0,0,0,.4)';qeTagPath(x+3,y+7,w,h,c);g.fill();
 g.fillStyle=T4.manila;qeTagPath(x,y,w,h,c);g.fill();
 g.save();qeTagPath(x,y,w,h,c);g.clip();g.globalAlpha=ez*.45;g.fillStyle=steelPat();g.fillRect(x,y,w,h);g.globalAlpha=ez;g.fillStyle='rgba(255,255,255,.3)';g.fillRect(x,y+c+4,w,1);g.restore();
 g.fillStyle='#0b0f12';g.beginPath();g.arc(cx,y+14,5,0,7);g.fill();g.strokeStyle='#8e9aa1';g.lineWidth=1.8;g.stroke();
 tx4('1 V 1  ·  20 MINUTES',cx,y+48,12,ink2);
 tx4(win?'YOU WIN':draw?'DRAW':'YOU LOSE',cx,y+104,win||draw?62:56,ink,w-30,'GRDisplay');
 tx4(win?'More kids home than '+b.n+'.':draw?'Dead even with '+b.n+'.':b.n+' got more kids home.',cx,y+126,16,ink2,w-30,'GRHand');
 g.fillStyle='rgba(27,26,23,.3)';g.fillRect(x+22,y+140,w-44,1);
 const as=Math.round((a.s|0)*clamp((el-250)/700,0,1)),bs=Math.round((b.s|0)*clamp((el-250)/700,0,1)),ak=Math.round((a.k|0)*clamp((el-350)/800,0,1)),bk=Math.round((b.k|0)*clamp((el-350)/800,0,1));
 [['KIDS SAVED',as+'  :  '+bs],['KILLS',ak+'  :  '+bk]].forEach((s,i)=>{const sx=x+w*(.27+i*.46);tx4(s[1],sx,y+176,28,ink,w*.42,'GRDisplay');tx4(s[0],sx,y+194,11,ink2)});
 if(win&&el>1000){const u=clamp((el-1000)/180,0,1),sc=2.2-1.2*(1-Math.pow(1-u,3));
  g.save();g.translate(x+w-52,y+38);g.rotate(-.16);g.scale(sc,sc);g.globalAlpha=ez*u;g.strokeStyle=T4.red;g.lineWidth=2.6;g.strokeRect(-44,-16,88,32);g.lineWidth=1;g.strokeRect(-40,-12,80,24);
  tx4('WINNER',0,7,21,T4.red,76,'GRDisplay');g.restore()}
 g.restore();
 // the plate: the two Grannies side by side
 const px=360,py=14,pw=258,ph=206,pe=clamp((el-200)/420,0,1),pz=1-Math.pow(1-pe,3),lx=px+20,lw=pw-40;
 g.save();g.globalAlpha=pz;g.translate((1-pz)*24,0);
 buPlate(px,py,pw,ph,3,.96,false,2);
 tx4('THE MATCH',px+20,py+34,12,'#9aa6ac',pw-40,'GRLabel','left');
 const bar=(yy,hh,l,r,lc,rc,lab)=>{const sh=(l+r)?l/(l+r):.5;tx4(lab,lx,yy-8,11,'#9aa6ac',100,'GRLabel','left');g.fillStyle=rc;g.fillRect(lx,yy,lw,hh);g.fillStyle=lc;g.fillRect(lx,yy,Math.max(3,lw*sh),hh);g.fillStyle='#070a0c';g.fillRect(lx+lw/2-.5,yy,1,hh)};
 bar(py+64,16,a.s|0,b.s|0,T4.manila,T4.red,'KIDS SAVED');
 g.font='800 14px GRDisplay';g.textAlign='left';g.fillStyle=ink;g.fillText(String(a.s|0),lx+5,py+77,40);g.textAlign='right';g.fillStyle='#fff';g.fillText(String(b.s|0),lx+lw-5,py+77,40);
 bar(py+104,8,a.k|0,b.k|0,'#aab6bb','#5a070d','KILLS');
 tx4(String(a.k|0),lx,py+130,14,'#dfe7ea',50,'GRDisplay','left');tx4(String(b.k|0),lx+lw,py+130,14,'#dfe7ea',50,'GRDisplay','right');
 tx4(String(a.n).slice(0,12),lx,py+160,15,T4.manila,lw*.5-4,'GRDisplay','left');tx4(String(b.n).slice(0,12),lx+lw,py+160,15,'#dfe7ea',lw*.5-4,'GRDisplay','right');
 tx4('YOU',lx,py+176,10.5,'#9aa6ac',60,'GRLabel','left');tx4('RIVAL',lx+lw,py+176,10.5,'#9aa6ac',60,'GRLabel','right');
 tx4('Knock-downs  '+(a.d|0)+' : '+(b.d|0)+'  ·  fewer breaks a dead heat',px+pw/2,py+ph-12,10.5,'#7e8a90',pw-30,'GRLabel');
 g.restore();
 g.save();g.globalAlpha=ez;try{const ft=arFoot();if(ft)ctext(ft,320,306,12.5,'#b4c0c5',620)}catch(_){}g.restore();
 return true};

// ==================== v205 WINS: lifetime kills and kids saved in online (1 v 1) play, kept on this device ====================
const WIN_K='granny_wins';let WNS={k:0,s:0,m:0,w:0},winsDone='';
try{Object.assign(WNS,JSON.parse(localStorage.getItem(WIN_K)||'{}'))}catch(_){}
const winsSave=()=>{try{localStorage.setItem(WIN_K,JSON.stringify(WNS))}catch(_){}};
window.winsHTML=()=>{const f=n=>String(n|0).replace(/\B(?=(\d{3})+$)/g,',');return '<h4>WINS</h4><div><b>'+f(WNS.k)+'</b><small>KILLS</small></div><div><b>'+f(WNS.s)+'</b><small>KIDS SAVED</small></div><div><b>'+f(WNS.m)+'</b><small>MATCHES</small></div><div><b>'+f(WNS.w)+'</b><small>WON</small></div>'};
// a match that ended: add this player's kills / kids once per result id
function winsRecord(RS,a,win){if(!RS||winsDone===RS.id)return;winsDone=RS.id;WNS.k+=a.k|0;WNS.s+=a.s|0;WNS.m++;if(win)WNS.w++;winsSave()}
// a match you walk out of: what you did still counts (not a win)
window.winsPartial=()=>{const q=PL;if(!q)return;WNS.k+=q.kl|0;WNS.s+=q.sc|0;WNS.m++;winsSave()};
const vsOv0=window.vsOvDraw;
window.vsOvDraw=function(tm){const ok=vsOv0(tm);if(ok){const RS=window.olRes,R=RS.R||[],ME=PL?PL.id:'',a=R.find(r=>r.id===ME)||R[0];
 if(a){winsRecord(RS,a,(RS.W||[]).includes(a.id)&&(RS.W||[]).length===1);g.save();ctext('WINS  ·  '+WNS.k+' kills  ·  '+WNS.s+' kids saved  ·  '+WNS.w+' won of '+WNS.m,320,324,12,'#97a3a9',620);g.restore()}}return ok};

// ==================== v205 GRAPHICS: a richer cached grade (one drawImage, same cost as before) + a low-end start ====================
// Warm light in the middle, cool shadow at the edges, a darker sky at the top. Only at the top quality level; the existing frame-time controller
// (resolution scale, Q levels, goon cap) still runs on top, and anything below Q0 uses the plain vignette again.
const vig00=window.vigSpr;let VG2=null,VG2k='';
window.vigSpr=function(){const base=vig00();if(Q>0)return base;const k=VW+'x'+VH;
 if(VG2k!==k||!VG2){VG2k=k;const c=VG2||(VG2=document.createElement('canvas'));c.width=base.width;c.height=base.height;const x=c.getContext('2d'),W=c.width,H=c.height;
  x.clearRect(0,0,W,H);x.drawImage(base,0,0);
  let r=x.createRadialGradient(W/2,H*.55,0,W/2,H*.55,Math.hypot(W,H)*.34);r.addColorStop(0,'rgba(255,214,150,.07)');r.addColorStop(1,'rgba(255,214,150,0)');x.fillStyle=r;x.fillRect(0,0,W,H);
  r=x.createLinearGradient(0,0,0,H);r.addColorStop(0,'rgba(2,8,24,.16)');r.addColorStop(.4,'rgba(2,8,24,0)');r.addColorStop(1,'rgba(2,8,24,.1)');x.fillStyle=r;x.fillRect(0,0,W,H)}
 return VG2};
// a weak machine (2 cores or less, or 2 GB or less) starts one quality level lower, with a smaller crowd and a lower start resolution (the frame-time controller moves it from there)
try{if(((navigator.hardwareConcurrency||4)<=2||(navigator.deviceMemory||8)<=2)&&!(opt&&opt.q)){Q=Math.max(Q,1);HCAP=Math.min(HCAP,24);RSCALE=Math.min(RSCALE,.75);fit()}}catch(_){}

// ==================== v205 GRAPHICS, part 2: soft shadows and blood / spark streaks (top quality level only, no extra full-screen pass) ====================
// Both are drawn from tiny cached images or one batched path per colour, so the cost stays at a few hundred draw calls at most. Q > 0 (the frame-time
// controller or the Graphics setting asked for less) puts the old flat ellipses and squares back at once. window.FXOFF = 1 turns them off for a benchmark.
const shd00=window.shd;let SHSP=null;
function shSprite(){if(SHSP)return SHSP;const c=SHSP=document.createElement('canvas');c.width=96;c.height=36;const x=c.getContext('2d');
 x.setTransform(1,0,0,36/96,0,0);const r=x.createRadialGradient(48,48,0,48,48,48);r.addColorStop(0,'rgba(6,12,20,.95)');r.addColorStop(.5,'rgba(6,12,20,.6)');r.addColorStop(1,'rgba(6,12,20,0)');x.fillStyle=r;x.fillRect(0,0,96,96);return c}
window.shd=function(rx,a,ox,oy){if(Q>0||window.FXOFF)return shd00(rx,a,ox,oy);
 const pa=g.globalAlpha,k=1.25;g.globalAlpha=pa*Math.min(1,(a||.3)*1.9);g.drawImage(shSprite(),(ox||0)-rx*k,(oy==null?1:oy)-rx*.38*k,rx*2*k,rx*.76*k);g.globalAlpha=pa};
const FXB=new Map();
window.fxParticles=function(fx0,fx1,fy0,fy1){
 for(const a of FXB.values())a.length=0;
 const st2=!window.FXOFF;let la=-1,lc=null;
 for(const f of F){if(f.x<fx0||f.x>fx1||f.y<fy0||f.y>fy1)continue;
  const c=f.c;
  if(st2&&c.charCodeAt(0)===35&&f.vx*f.vx+f.vy*f.vy>1600){let a=FXB.get(c);if(!a){a=[];FXB.set(c,a)}const k=f.l>=.34?.055:f.l*.16;a.push(f.x,f.y,f.x-f.vx*k,f.y-f.vy*k);continue}
  const al=f.l>=.34?1:Math.round(f.l*9)/3;if(al!==la){g.globalAlpha=al;la=al}if(c!==lc){g.fillStyle=c;lc=c}g.fillRect(f.x-2,f.y-2,4,4)}
 g.globalAlpha=1;
 if(st2){g.lineCap='round';g.lineWidth=3;for(const [c,a] of FXB){if(!a.length)continue;g.strokeStyle=c;g.beginPath();for(let i=0;i<a.length;i+=4){g.moveTo(a[i],a[i+1]);g.lineTo(a[i+2],a[i+3])}g.stroke()}g.lineCap='butt'}};
// goons' eyes catch the dark: a small red (gold for elites) glint on the additive glow layer, for the nearest 20 goons on screen. One cached sprite each, top quality level only.
window.fxEyes=function(tm){if(window.FXOFF)return;
 const x0=cam.x-30,x1=cam.x+VW/ZM+30,y0=cam.y-50,y1=cam.y+VH/ZY+30;let n=0;
 for(const e of E){if(e.dead||e.wnd||e.boss||e.x<x0||e.x>x1||e.y<y0||e.y>y1)continue;
  const pu=.78+.22*Math.sin(tm*5+(e.fo||0)*3);
  glow(e.x,e.y-26,e.el?14:10,e.el?'#ffcf4a':'#ff3a2a',(e.el?.5:.42)*pu);if(++n>=20)break}};
// ==================== v205 COUNTDOWN: 5 seconds on the ground before a 1v1 starts (the world is frozen, the number is drawn at Granny's feet) ====================
const VCD={on:0,t0:0,armed:1};
const upd00=window.update;
window.update=function(){if(VS&&OLH&&VCD.on){if(performance.now()-VCD.t0<5000)return;VCD.on=0}return upd00.apply(this,arguments)};
const olAfter00=window.olAfter;
window.olAfter=function(){if(olAfter00)olAfter00();
 if(!VS||!(OLH||OLC)||st==='over'){VCD.armed=1;VCD.on=0;return}
 if(st!=='play')return;
 if(VCD.armed&&CK20>1199){VCD.armed=0;VCD.on=1;VCD.t0=performance.now()}
 if(!VCD.on||!PL)return;
 const el=performance.now()-VCD.t0;if(el>5700){VCD.on=0;return}
 const n=Math.ceil((5000-el)/1000),go=el>=5000,fr=go?(el-5000)/700:1-((5000-el)%1000)/1000,sx=(PL.x-cam.x)*ZM,sy=(PL.y-cam.y)*ZY+VH*.1;
 g.save();g.setTransform(cv.width/VW,0,0,cv.height/VH,0,0);
 const k=go?1+fr*.5:.8+.35*Math.pow(1-fr,3)+.2*(1-fr),fs=Math.min(VH*.3,VW*.2);
 g.translate(sx,sy);g.scale(k,k*.8);g.globalAlpha=go?1-fr:1;g.textAlign='center';
 g.font='800 '+fs+'px GRDisplay';g.lineJoin='round';g.lineWidth=fs*.09;g.strokeStyle='rgba(8,10,12,.85)';
 const t=go?'GO!':String(n);g.strokeText(t,0,0);g.fillStyle=go?'#e5222f':'#e6ecee';g.fillText(t,0,0);
 g.setTransform(cv.width/VW,0,0,cv.height/VH,0,0);g.globalAlpha=1;g.textAlign='center';g.font='700 '+Math.max(14,fs*.14)+'px GRLabel';g.fillStyle='#d9c9a0';
 if(!go)g.fillText('GET READY',sx,sy-fs*.95);
 g.restore()};