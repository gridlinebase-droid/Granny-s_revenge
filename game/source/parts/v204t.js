// =====================================================================================================================
// v204 TOE TAG, part 2: the title screen. A steel drawer wall, Granny under the cold light, one tray slid out, and the menu hanging from a rail as tags.
// The big red tag is QUICK PLAY. Manila tags are the other modes (MULTIPLAYER 1 v 1, STORY MODE, WARDROBE). Small steel plates are the settings. Red appears nowhere else at rest.
// =====================================================================================================================
const TGS={};   // per-tag swing state
const tgQpTag=()=>(typeof QPB!='undefined'&&QPB.t>=20)?'best '+Math.floor(QPB.t/60)+':'+String(QPB.t%60).padStart(2,'0'):'survive 20:00';
const tgQpSub=()=>(typeof QPB!='undefined'&&QPB.t>=20?'BEST '+Math.floor(QPB.t/60)+':'+String(QPB.t%60).padStart(2,'0')+'   ·   ':'')+'SURVIVE 20:00';
function tgLay(){
 const W=VW,H=VH,por=W<H*.95,il=IL||0,ir=IR||0,it=IT||0,ib=IB||0,AW=W-il-ir,AH=H-it-ib,btns=[],sv=hasSave,nf=needFull();
 let L;
 if(!por){
  const x0=il+AW*.575,cw=AW*.385,bh=Math.min(AH*.27,cw*.44),n=sv?4:3,gp=cw*.028,rw=(cw-gp*(n-1))/n,rh=Math.min(AH*.2,rw*1.02),ui=nf?5:4,uw=(cw-gp*(ui-1))/ui,uh=Math.max(Math.min(AH*.105,uw*.72),Math.min(44,AH*.12));
  L={por:0,gx:il+AW*.33,feet:it+AH*.93,H:AH*.52,rail:it+AH*.075,rx0:il+AW*.5,fs:clamp(AH*.2,40,170),tx:il+AW*.055,ty:it+AH*.07};
  btns.push({id:'quick',kind:'play',x:x0,y:it+AH*.2,w:cw,h:bh,t:'QUICK PLAY',sub:tgQpSub()});
  const ry=it+AH*.2+bh+AH*.085;let xi=x0;
  const row=[];if(sv)row.push(['cont','CONTINUE',saveInfo]);row.push(['ramp','MULTIPLAYER','1 v 1'],['new','STORY MODE','Save the kids'],['ward','WARDROBE',WD.gpNew?'NEW: GRANDPA':(typeof fL=='function'?fL(WD.blood):Math.round(WD.blood))+' blood']);
  row.forEach((r,i)=>btns.push({id:r[0],kind:'tag',x:x0+i*(rw+gp),y:ry,w:rw,h:rh,t:r[1],sub:r[2]}));
  const uy=ry+rh+AH*.07,IC=[['how','HOW TO','help'],['opts','AUDIO','sound'],['sets','SETTINGS','gear'],['cred','CREDITS','heart']];
  IC.forEach((d,i)=>btns.push({id:d[0],kind:'util',x:x0+i*(uw+gp),y:uy,w:uw,h:uh,t:d[1],ic:d[2]}));
  if(nf)btns.push({id:'full',kind:'util',x:x0+4*(uw+gp),y:uy,w:uw,h:uh,t:'FULL PAGE',ic:'help'});
 }else{
  const x0=il+AW*.06,cw=AW*.88,n=sv?4:3,gp=cw*.03,rw=(cw-gp*(n-1))/n,bh=AH*.135,rh=AH*.115,ui=nf?5:4,uw=(cw-gp*(ui-1))/ui,uh=AH*.065;
  L={por:1,gx:il+AW*.5,feet:it+AH*.485,H:AH*.235,rail:it+AH*.525,rx0:il-10,fs:clamp(Math.min(AW*.24,AH*.097),26,110),tx:il+AW*.5,ty:it+AH*.055};
  btns.push({id:'quick',kind:'play',x:x0,y:it+AH*.565,w:cw,h:bh,t:'QUICK PLAY',sub:tgQpSub()});
  const ry=it+AH*.565+bh+AH*.04;
  const row=[];if(sv)row.push(['cont','CONTINUE',saveInfo]);row.push(['ramp','MULTIPLAYER','1 v 1'],['new','STORY MODE','Save the kids'],['ward','WARDROBE',WD.gpNew?'NEW: GRANDPA':(typeof fL=='function'?fL(WD.blood):Math.round(WD.blood))+' blood']);
  row.forEach((r,i)=>btns.push({id:r[0],kind:'tag',x:x0+i*(rw+gp),y:ry,w:rw,h:rh,t:r[1],sub:r[2]}));
  const uy=ry+rh+AH*.035,IC=[['how','HOW TO','help'],['opts','AUDIO','sound'],['sets','SETTINGS','gear'],['cred','CREDITS','heart']];
  IC.forEach((d,i)=>btns.push({id:d[0],kind:'util',x:x0+i*(uw+gp),y:uy,w:uw,h:uh,t:d[1],ic:d[2]}));
  if(nf)btns.push({id:'full',kind:'util',x:x0+4*(uw+gp),y:uy,w:uw,h:uh,t:'FULL PAGE',ic:'help'});
 }
 for(const b of btns)b.hx=b.x+b.w/2;
 L.btns=btns;return L}
// main menu buttons live in screen pixels (no menu-space scaling), everything else keeps the original layouts
const mBtns0=window.mBtns,mTF0=window.mTF,mItem0=window.mItem,TF4={k:1,ox:0,oy:0};
window.mBtns=function(){return(st=='menu'&&!mh)?tgLay().btns:mBtns0()};
window.mTF=function(){return(st=='menu'&&!mh)?TF4:mTF0()};
window.mItem=function(b,hv){if(b.kind=='play'||b.kind=='tag'||b.kind=='util'){tgBtn(b,hv);return}mItem0(b,hv)};
// ---------- the wall (baked once per screen size) ----------
let TGW=null,TGWk='';
function tgWallBake(L){
 const W=VW,H=VH,fy=L.feet,k=W+'x'+H+'|'+L.por;if(TGW&&TGWk==k)return TGW;TGWk=k;
 const pad=24,c=document.createElement('canvas');c.width=W+pad*2;c.height=Math.ceil(fy)+pad*2;const x=c.getContext('2d');x.translate(pad,pad);
 x.fillStyle='#0a0f12';x.fillRect(-pad,-pad,W+pad*2,fy+pad*2);
 const cols=L.por?4:9,cw=W/cols,rows=Math.max(3,Math.round(fy/(cw*(L.por?.9:.62)))),ch=fy/rows,r0=Math.min(rows-2,Math.max(1,Math.round(rows*.55))),c0=L.por?1:Math.max(0,Math.round(L.gx/cw-1.55));
 const pat=steelPat();
 for(let r=0;r<rows;r++)for(let q=0;q<cols;q++){
  const px=q*cw+3,py=r*ch+3,w=cw-6,h=ch-6;
  if(r==r0&&q==c0){x.fillStyle='#020405';x.fillRect(px,py,w,h);x.fillStyle='rgba(120,140,150,.12)';x.fillRect(px,py,w,1.5);x.fillStyle='rgba(0,0,0,.6)';x.fillRect(px,py+1.5,w,h*.22);TGW_void={x:px,y:py,w,h};continue}
  x.fillStyle='rgba(0,0,0,.5)';x.fillRect(px-1,py+1,w+2,h+2);
  x.fillStyle=(r+q)%2?'#151d22':'#171f25';x.fillRect(px,py,w,h);
  x.globalAlpha=.9;x.fillStyle=pat;x.fillRect(px,py,w,h);x.globalAlpha=1;
  x.fillStyle='rgba(210,222,228,.10)';x.fillRect(px,py,w,1);x.fillStyle='rgba(0,0,0,.45)';x.fillRect(px,py+h-1.5,w,1.5);
  // label holder, a card in it with two dashes of grease pencil
  const lw=w*.27,lh=Math.max(8,h*.16),lx=px+w*.09,ly=py+h*.14;
  x.fillStyle='#232d33';x.fillRect(lx-2,ly-2,lw+4,lh+4);x.fillStyle='rgba(205,214,217,'+(.34+sr(r*17+q*5)*.22).toFixed(2)+')';x.fillRect(lx,ly,lw,lh);
  x.fillStyle='rgba(20,20,18,.55)';x.fillRect(lx+3,ly+lh*.3,lw*(.35+sr(r*3+q*11)*.4),1.4);x.fillRect(lx+3,ly+lh*.62,lw*.28,1.4);
  // handle
  const hw=w*.34,hh=Math.max(4,h*.075),hx=px+(w-hw)/2,hy=py+h*.58;
  x.fillStyle='rgba(0,0,0,.55)';x.fillRect(hx-1,hy+2,hw+2,hh+2);x.fillStyle='#6d7a81';x.fillRect(hx,hy,hw,hh);x.fillStyle='rgba(255,255,255,.28)';x.fillRect(hx,hy,hw,1.3);
  x.fillStyle='#4d595f';x.fillRect(hx-hh*.4,hy-hh*.2,hh*.8,hh*1.5);x.fillRect(hx+hw-hh*.4,hy-hh*.2,hh*.8,hh*1.5)}
 TGW_geo={cols,rows,cw,ch,r0,c0};
 return TGW=c}
let TGW_void=null,TGW_geo=null;
// light flicker: now and then the tube above stutters
let TGF={n:5,f:0,q:0};
function tgFlick(dt){if(TGF.f>0){TGF.f=Math.max(0,TGF.f-dt*5);if(TGF.f<=0&&TGF.q>0){TGF.q--;TGF.f=.7}}else{TGF.n-=dt;if(TGF.n<=0){TGF.n=R(8,15);TGF.q=1+(Math.random()*2|0);TGF.f=1}}return TGF.f}
function tgWall(L,tm,px,py,fl){
 const W=VW,H=VH,fy=L.feet,wall=tgWallBake(L);
 g.fillStyle='#04070a';g.fillRect(0,0,W,H);
 g.drawImage(wall,-24-px*9,-24-py*5);
 // floor
 let q=g.createLinearGradient(0,fy,0,H);q.addColorStop(0,'#101820');q.addColorStop(1,'#04070a');g.fillStyle=q;g.fillRect(0,fy,W,H-fy);
 g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,fy-2,W,5);g.fillStyle='rgba(180,205,215,.10)';g.fillRect(0,fy+3,W,1);
 g.strokeStyle='rgba(170,200,212,.07)';g.lineWidth=1;const vx=L.gx;
 for(let i=-14;i<=14;i++){g.beginPath();g.moveTo(vx+i*(W*.012),fy+4);g.lineTo(vx+i*(W*.09),H);g.stroke()}
 for(let i=1;i<6;i++){const yy=fy+(H-fy)*Math.pow(i/6,1.7);g.beginPath();g.moveTo(0,yy);g.lineTo(W,yy);g.stroke()}
 // the open drawer: a steel tray under a sheet, a stain, and one drip that keeps coming
 const v=TGW_void;if(v)tgTray(v,L,tm,px,py,fl)}
function tgTray(v,L,tm,px,py,fl){
 const ox=-px*9,oy=-py*5,x0=v.x+ox,y0=v.y+oy,w=v.w,h=v.h,bk=y0+h*.62,ft=bk+h*.5,tw0=w*.86,tw1=w*1.18,cx=x0+w/2;
 // tray top
 g.fillStyle='#7f8d94';g.beginPath();g.moveTo(cx-tw0/2,bk);g.lineTo(cx+tw0/2,bk);g.lineTo(cx+tw1/2,ft);g.lineTo(cx-tw1/2,ft);g.closePath();g.fill();
 g.fillStyle='rgba(255,255,255,.14)';g.fillRect(cx-tw1/2,ft-1,tw1,1.5);
 g.fillStyle='#3f4a50';g.fillRect(cx-tw1/2,ft,tw1,Math.max(4,h*.07));
 g.fillStyle='rgba(0,0,0,.35)';g.fillRect(cx-tw1/2+3,ft+Math.max(4,h*.07),tw1-6,5);
 // sheet over a shape: head bump left, feet right
 const sx0=cx-tw1*.42,sx1=cx+tw1*.42,sy0=bk+h*.06,sy1=ft-h*.05;
 g.fillStyle='#cfd7d9';g.beginPath();g.moveTo(sx0,sy1);g.quadraticCurveTo(sx0-2,sy0+h*.1,sx0+tw1*.1,sy0+h*.04);g.quadraticCurveTo(sx0+tw1*.2,sy0-h*.07,sx0+tw1*.3,sy0+h*.1);
 g.quadraticCurveTo(cx,sy0+h*.2,sx1-tw1*.2,sy0+h*.16);g.quadraticCurveTo(sx1-tw1*.04,sy0+h*.06,sx1,sy1);g.closePath();g.fill();
 g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.moveTo(sx0,sy1);g.lineTo(sx1,sy1);g.lineTo(sx1-2,sy1-h*.12);g.lineTo(sx0+2,sy1-h*.12);g.closePath();g.fill();
 // the wound: one stain, the only red on the wall
 g.fillStyle=T4.red;g.beginPath();g.ellipse(cx+tw1*.05,sy0+h*.2,tw1*.11,h*.075,.2,0,7);g.fill();g.beginPath();g.ellipse(cx+tw1*.13,sy0+h*.27,tw1*.05,h*.035,.5,0,7);g.fill();
 g.fillStyle=T4.redLo;g.beginPath();g.ellipse(cx+tw1*.02,sy0+h*.24,tw1*.05,h*.03,.2,0,7);g.fill();
 // drip off the front edge to the floor
 const dx=cx+tw1*.22,dT=((tm*.22)%1),fy=L.feet,len=(fy-(ft+Math.max(4,h*.07)))*Math.min(1,dT*2.2);
 g.fillStyle=T4.red;g.fillRect(dx-1.5,ft+Math.max(4,h*.07),3,Math.max(0,len));if(len>2){g.beginPath();g.arc(dx,ft+Math.max(4,h*.07)+len,3.2,0,7);g.fill()}
 g.fillStyle='rgba(120,8,16,.9)';g.beginPath();g.ellipse(dx,fy+L.H*.05,L.H*.11*(.7+dT*.3),L.H*.022,0,0,7);g.fill()}
// cold light from the tube above: a cone, motes in it, a pool on the floor, a stutter now and then
function tgLight(L,tm,fl){
 const W=VW,H=VH,fy=L.feet,on=1-fl*.8,cx=L.gx-W*.02;
 g.save();
 let q=g.createRadialGradient(cx,-H*.1,H*.05,cx,fy*.6,Math.max(W,H)*.78);q.addColorStop(0,'rgba(170,215,230,'+(.2*on)+')');q.addColorStop(.5,'rgba(150,195,210,'+(.07*on)+')');q.addColorStop(1,'rgba(150,195,210,0)');
 g.fillStyle=q;g.fillRect(0,0,W,H);
 q=g.createRadialGradient(cx,fy,2,cx,fy,L.H*.9);q.addColorStop(0,'rgba(190,225,235,'+(.2*on)+')');q.addColorStop(1,'rgba(190,225,235,0)');g.save();g.translate(0,fy);g.scale(1,.2);g.translate(0,-fy);g.fillStyle=q;g.fillRect(cx-L.H,fy-L.H,L.H*2,L.H*2);g.restore();
 // motes
 for(let i=0;i<(Q>=2?10:26);i++){const u=sr(i+300),x=cx+(sr(i+310)-.5)*W*.5+Math.sin(tm*.2+i)*12,y=((sr(i+320)*fy)+tm*(3+u*6))%fy;g.fillStyle='rgba(200,230,240,'+((.08+.2*u)*on)+')';g.fillRect(x,y,1.5,1.5)}
 g.restore()}
// the rail across the top, and a hook over every tag
function tgRail(L,tm){
 const W=VW,y=L.rail,t=Math.max(5,VH*.014),x0=L.rx0;
 g.fillStyle='rgba(0,0,0,.45)';g.fillRect(x0,y+t*.7,W-x0,t*.5);
 g.fillStyle='#3a454b';g.fillRect(x0,y-t/2,W-x0,t);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x0,y-t/2,W-x0,1.4);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x0,y+t/2-1.4,W-x0,1.4);
 g.fillStyle='#5d6a71';g.fillRect(x0-4,y-t*.9,t*.9,t*1.8);
 // strings are scene, not button: they run behind the big tag and come out below it
 g.strokeStyle='#cfc9b8';g.lineCap='round';
 for(const b of L.btns){if(b.kind=='play'||b.kind=='tag'){const c=Math.min(b.h*.2,b.w*.08),S=TGS[b.id],lift=S?S.lift:0;g.lineWidth=Math.max(1.2,b.w*.005);g.beginPath();g.moveTo(b.hx,y);g.lineTo(b.hx,b.y+c*.85+lift);g.stroke();
  g.fillStyle='#8d9aa1';g.fillRect(b.hx-t*.45,y-t*.9,t*.9,t*1.8);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(b.hx-t*.45,y+t*.4,t*.9,t*.5)}}}
// ---------- the title lettering: stencil caps, baked once ----------
let TGT={};
function tgBake(txt,fs,col,seed){
 const rs=Math.max(1,cv.width/VW),key=txt+'|'+Math.round(fs)+'|'+col+'|'+rs.toFixed(2);if(TGT[key])return TGT[key];
 const m=document.createElement('canvas').getContext('2d'),ls=Math.round(fs*.02);m.font='800 '+fs+'px GRDisplay';try{m.letterSpacing=ls+'px'}catch(_){}
 const tw=m.measureText(txt).width,pad=fs*.12,w=Math.ceil(tw+pad*2),h=Math.ceil(fs*1.1),c=document.createElement('canvas');c.width=Math.ceil(w*rs);c.height=Math.ceil(h*rs);
 const x=c.getContext('2d');x.scale(rs,rs);x.font='800 '+fs+'px GRDisplay';try{x.letterSpacing=ls+'px'}catch(_){}x.textAlign='left';x.fillStyle=col;x.fillText(txt,pad,fs*.9);
 x.globalCompositeOperation='destination-out';for(let i=0;i<16;i++){const sx=pad+sr(seed+i*2)*tw,sy=fs*.12+sr(seed+i*2+1)*fs*.78;x.strokeStyle='rgba(0,0,0,'+(.35+sr(seed+i+40)*.45)+')';x.lineWidth=.6+sr(seed+i+70)*1.1;x.beginPath();x.moveTo(sx,sy);x.lineTo(sx+fs*(.05+sr(seed+i+90)*.22),sy+(sr(seed+i+110)-.5)*2);x.stroke()}
 return TGT[key]={c,w,h,tw,pad,fs}}
try{document.fonts.addEventListener('loadingdone',()=>{TGT={}})}catch(_){}
function tgTitle(L,tm,ga){
 const fs=L.fs,T=tiT,por=L.por,al=por?'center':'left',
  A=tgBake('GRANNY’S',fs*.58,'#aebbc1',11),B=tgBake('REVENGE',fs,'#e8eef0',37),
  eA=clamp((T-.1)/.45,0,1),aIn=1-Math.pow(1-eA,3),eB=clamp((T-.4)/.32,0,1),bIn=1-Math.pow(1-eB,4),eC=clamp((T-.95)/.45,0,1);
 if(eB>=1&&!tiHit){tiHit=1;tiSh=1;try{if(AC_&&AC_.state=='running'&&!mute&&opt.sfx){tn(58,24,1.1,'sine',.75);ns(.5,'lowpass',900,70,.5)}}catch(_){}}
 const bx=por?L.tx-B.w/2:L.tx-B.pad,ax=por?L.tx-A.w/2:L.tx-A.pad,ya=L.ty,yb=ya+A.h*.74;
 g.save();
 g.globalAlpha=ga*aIn;g.drawImage(A.c,ax-(1-aIn)*fs*.8,ya,A.w,A.h);
 const s=1+(1-bIn)*.16;g.globalAlpha=ga*bIn;g.save();g.translate(bx+B.w/2,yb+B.h/2);g.scale(s,s);g.translate(-(bx+B.w/2),-(yb+B.h/2));g.drawImage(B.c,bx,yb,B.w,B.h);g.restore();
 // tagline, one line
 const tz=Math.max(12.5,fs*.115),ty=yb+B.h*.96+tz*1.5,tg='SHE TAKES THEM BACK. NO MATTER WHAT.',tmw=por?AW_():VW*.5;g.globalAlpha=ga*eC;g.textAlign=al;g.font='600 '+tz+'px GRLabel';try{g.letterSpacing=Math.round(tz*.2)+'px'}catch(_){}
 const ttw=Math.min(g.measureText(tg).width,tmw),tpx=por?L.tx-ttw/2:L.tx;g.fillStyle='rgba(7,10,12,.86)';g.fillRect(tpx-10,ty-tz*1.1,ttw+20,tz*1.75);
 g.fillStyle='#b4c0c5';g.fillText(tg,por?L.tx+tz*.1:L.tx,ty,tmw);
 try{g.letterSpacing='0px'}catch(_){}
 // best run, written on a small tag
 if(best.s>0&&!por){const bh=tz*2.5,bt='best '+best.s+'  ·  wave '+best.w;g.font='400 '+tz*1.5+'px GRHand';const bw=g.measureText(bt).width+tz*3,bxx=L.tx,byy=ty+tz*1.6;g.globalAlpha=ga*eC;
  g.fillStyle='rgba(0,0,0,.35)';tgTagShape(bxx+2,byy+3,bw,bh,bh*.28);g.fill();g.fillStyle=T4.manila;tgTagShape(bxx,byy,bw,bh,bh*.28);g.fill();g.fillStyle='#4a4f50';g.beginPath();g.arc(bxx+bh*.5,byy+bh*.5,bh*.14,0,7);g.fill();
  g.fillStyle=T4.ink;g.textAlign='left';g.fillText(bt,bxx+bh*1.05,byy+bh*.5+tz*.36)}
 g.restore()}
const AW_=()=>VW-(IL||0)-(IR||0)-20;
function tgTagShape(x,y,w,h,c){g.beginPath();g.moveTo(x+c,y);g.lineTo(x+w-c,y);g.lineTo(x+w,y+c);g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.lineTo(x,y+c);g.closePath()}
// ---------- one tag or plate ----------
function tgFit(t,font,mw){g.font=font;const w=g.measureText(t).width;if(w<=mw)return[t];const i=t.lastIndexOf(' ',t.length/2+3),j=t.indexOf(' ',t.length/2-3),k=i>0?i:j;return k>0?[t.slice(0,k),t.slice(k+1)]:[t]}
function tgBtn(b,hv){
 const now=performance.now(),tm=now/1000,S=TGS[b.id]||(TGS[b.id]={a:0,v:0,t:now,h:0,lift:0,ph:sr(b.id.charCodeAt(0)*7+b.id.length)*6.28}),dt=Math.min(.05,(now-S.t)/1000);S.t=now;
 if(hv&&!S.h)S.v+=(b.kind=='play'?2.2:3.2);S.h=hv?1:0;
 S.v+=(-S.a*34-S.v*2.6)*dt;S.a+=S.v*dt;S.lift+=((hv?-4:0)-S.lift)*Math.min(1,dt*14);
 if(b.kind=='util'){tgPlate(b,hv,S);return}
 const play=b.kind=='play',c=Math.min(b.h*.2,b.w*.08),holeY=b.y+c*.85,hx=b.hx,idle=Math.sin(tm*(play?.7:.55)+S.ph)*(play?.012:.007),ang=S.a*.045+idle,rail=tgLayRail;
 g.save();g.translate(hx,holeY+S.lift);g.rotate(ang);g.translate(-hx,-holeY);
 // shadow, then the card
 g.fillStyle='rgba(0,0,0,.3)';tgTagShape(b.x+3,b.y+6,b.w,b.h,c);g.fill();g.fillStyle='rgba(0,0,0,.25)';tgTagShape(b.x+1.5,b.y+3,b.w,b.h,c);g.fill();
 g.fillStyle=play?(hv?T4.redHi:T4.red):(hv?'#e4d5ad':T4.manila);tgTagShape(b.x,b.y,b.w,b.h,c);g.fill();
 g.save();tgTagShape(b.x,b.y,b.w,b.h,c);g.clip();
 g.globalAlpha=play?.3:.5;g.fillStyle=steelPat();g.fillRect(b.x,b.y,b.w,b.h);g.globalAlpha=1;
 g.fillStyle=play?'rgba(255,200,200,.22)':'rgba(255,255,255,.4)';g.fillRect(b.x,b.y+c*1.6,b.w,1);
 // field rule near the foot, like the printed lines on a real tag
 const fr=b.y+b.h-Math.max(10,b.h*.2);g.fillStyle=play?'rgba(60,0,6,.4)':'rgba(40,36,28,.35)';g.fillRect(b.x+b.w*.07,fr,b.w*.86,1);
 if(play){const sw=(tm*.22)%1;if(sw<.4){const sx=b.x-b.w*.3+sw/.4*b.w*1.6,sq=g.createLinearGradient(sx-b.h*.5,0,sx+b.h*.5,0);sq.addColorStop(0,'rgba(255,255,255,0)');sq.addColorStop(.5,'rgba(255,255,255,.13)');sq.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sq;g.fillRect(b.x,b.y,b.w,b.h)}}
 g.restore();
 // hole and grommet
 g.fillStyle='#0b0f12';g.beginPath();g.arc(hx,holeY,c*.34,0,7);g.fill();g.strokeStyle='#8e9aa1';g.lineWidth=Math.max(1.2,c*.12);g.stroke();
 // text
 g.textAlign='center';
 if(play){const fs=Math.min(b.h*.36,b.w*.15),cy=b.y+b.h*.5+fs*.08,ls=Math.round(fs*.04);g.font='800 '+fs+'px GRDisplay';try{g.letterSpacing=ls+'px'}catch(_){}
  const tw=Math.min(g.measureText(b.t).width,b.w*.8),tri=fs*.5,tot=tri*1.5+tw,sx=hx-tot/2;
  g.fillStyle='#f4f7f8';g.beginPath();g.moveTo(sx,cy-fs*.62-tri*.1);g.lineTo(sx+tri,cy-fs*.34);g.lineTo(sx,cy-fs*.06+tri*.1);g.closePath();g.fill();
  g.textAlign='left';g.fillText(b.t,sx+tri*1.5,cy,tw);try{g.letterSpacing='0px'}catch(_){}
  const sz=clamp(b.h*.1,12,18);g.textAlign='center';g.font='700 '+sz+'px GRLabel';try{g.letterSpacing=Math.round(sz*.22)+'px'}catch(_){}g.fillStyle='rgba(255,236,236,.92)';g.fillText(b.sub,hx,b.y+b.h-Math.max(5,b.h*.07)-1,b.w*.86);try{g.letterSpacing='0px'}catch(_){}}
 else{const lines=tgFit(b.t,'800 '+Math.min(b.h*.2,b.w*.13)+'px GRDisplay',b.w*.86),fs=Math.min(b.h*(lines.length>1?.18:.24),b.w*.14),n=lines.length,y0=b.y+c*1.55+fs*1.1+(n>1?0:b.h*.04);
  g.font='800 '+fs+'px GRDisplay';g.fillStyle=T4.ink;lines.forEach((ln,i)=>g.fillText(ln,hx,y0+i*fs*.98,b.w*.86));
  if(b.sub){const sz=Math.max(12,Math.min(b.h*.17,b.w*.13));g.font='400 '+sz+'px GRHand';g.fillStyle='rgba(27,26,23,.85)';g.fillText(String(b.sub),hx,b.y+b.h-Math.max(5,b.h*.07)-1,b.w*.86)}
  if(hv){const u=clamp((now-(S.hT||(S.hT=now)))/220,0,1),yy=y0+(n-1)*fs*.98+fs*.2,ww=Math.min(b.w*.8,g.measureText(lines[n-1]).width+8)*u;g.strokeStyle=T4.red;g.lineWidth=Math.max(2,fs*.1);g.lineCap='round';g.beginPath();g.moveTo(hx-ww/2,yy);g.lineTo(hx+ww/2,yy-1.5);g.stroke();g.lineWidth=Math.max(1.4,fs*.06);g.beginPath();g.moveTo(hx-ww/2+3,yy+fs*.14);g.lineTo(hx+ww/2-5,yy+fs*.12);g.stroke()}else S.hT=0}
 g.restore();tapFlash(b,0)}
let tgLayRail=0;
function tgPlate(b,hv,S){
 const dy=hv?-1:0;buPlate(b.x,b.y+dy,b.w,b.h,3,.96,hv);
 mGlyph(b.ic,b.x+b.w/2,b.y+dy+b.h*.38,Math.min(b.w,b.h)*.34,hv?T4.redHi:'#aab6bb');
 const cap=Math.max(11.5,Math.min(b.w*.15,b.h*.24));g.textAlign='center';g.font='700 '+cap+'px GRLabel';try{g.letterSpacing=Math.round(cap*.1)+'px'}catch(_){}g.fillStyle=hv?'#fff':'#b4c0c5';g.fillText(b.t,b.x+b.w/2,b.y+dy+b.h-Math.max(4,b.h*.12),b.w-4);try{g.letterSpacing='0px'}catch(_){}
 tapFlash(b,dy)}
// ---------- the landing scene ----------
window.landing=function(tm){
 const L=tgLay(),W=VW,H=VH,dt=lndTick(),PP=parTick(tm),px=PP.x,py=PP.y,fl=tgFlick(dt);tgLayRail=L.rail;
 g.save();
 if(tiSh>0){const s=tiSh*tiSh*6;g.translate(R(-1,1)*s,R(-1,1)*s);g.scale(1.01,1.01);g.translate(-W*.005,-H*.005)}
 tgWall(L,tm,px,py,fl);
 g.save();g.globalAlpha=.55;landShadows({gx:L.gx+(L.por?0:W*.01),feet:L.feet,H:L.H},tm);g.restore();
 landGranny(L,tm);
 tgLight(L,tm,fl);
 tgRail(L,tm);
 // grade: a vignette that keeps the edges black, a little grain
 const q=g.createRadialGradient(W*.45,H*.45,Math.min(W,H)*.36,W*.5,H*.5,Math.hypot(W,H)*.62);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.7)');g.fillStyle=q;g.fillRect(0,0,W,H);
 grainDraw(.05);
 g.restore();
 {const u=mAnTick();if(u>0){g.fillStyle='rgba(4,7,9,'+.74*u+')';g.fillRect(0,0,W,H)}
  if(u<1)tgTitle(L,tm,1-u)}
 if(!mh&&!bg.off&&(!AC_||AC_.state!='running')){const t=(TC.on?'TAP':'CLICK')+' ANYWHERE FOR SOUND',fz=clamp(VW/70,10,13);g.save();g.font='600 '+fz+'px GRLabel';try{g.letterSpacing='2px'}catch(_){}g.globalAlpha=.5+.4*Math.sin(tm*3);g.textAlign='left';g.fillStyle='#9fb0b6';g.fillText(t,(IL||0)+10,VH-(IB||0)-24);g.restore()}
 g.save();g.globalAlpha=.6;g.font='600 10px GRLabel';try{g.letterSpacing='1.5px'}catch(_){}g.textAlign='left';g.fillStyle='#8a979d';g.fillText(BUILD,(IL||0)+10,VH-(IB||0)-8);g.restore()};
