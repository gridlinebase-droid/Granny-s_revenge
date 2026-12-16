// =====================================================================================================================
// v206 POSTER: the landing page as a one-sheet. A spray of arterial red behind a furious Granny, a horde that is only eyes in the dark, a title dipped in blood.
// Every primitive draws into a context you hand it (x), so the very same code paints the landing layers (baked once per screen size) and the CrazyGames covers
// (cover/cover-art.js). Per frame the landing only blits two baked layers, a handful of cached eye glows, and the title. Nothing here runs in a match.
// =====================================================================================================================
const PZ={red:'#c8101e',hi:'#e5222f',lo:'#5a070d',blood:'#b30f1c',core:'#d6192b',bone:'#e8eef0',steel:'#aebbc1',ink:'#05080a'};
// ---------- blood: a spray with a thick dark under-layer, a lighter wet core and a few glints ----------
function pzSplat(x,cx,cy,R,seed,o){o=o||{};const sx=o.sx||1,sy=o.sy||1,dark=o.dark||PZ.lo,main=o.main||PZ.blood,core=o.core||PZ.core,th=R*.04,sh=[],av=o.avoid,fl=o.floor,inAv=(px,py,m)=>(av&&px>av[0]-m&&px<av[2]+m&&py>av[1]-m&&py<av[3]+m)||(fl!=null&&py>fl);   // o.floor = nothing may reach below this line   // o.avoid = a rectangle (the title) that no spike or drop may reach into
 const gl=o.gloss==null?1:o.gloss,n=19,body=[];for(let i=0;i<n;i++){const a=i/n*6.2832+sr(seed+i)*.3,r=R*(.4+sr(seed+i*5+2)*.36);body.push([cx+Math.cos(a)*r*sx,cy+Math.sin(a)*r*sy])}
 const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],bodyPath=()=>{x.beginPath();const s=mid(body[n-1],body[0]);x.moveTo(s[0],s[1]);for(let i=0;i<n;i++){const p=body[i],q=body[(i+1)%n],e=mid(p,q);x.quadraticCurveTo(p[0],p[1],e[0],e[1])}x.closePath()};
 sh.push(bodyPath);
 const S=o.spikes||24;
 for(let k=0;k<S;k++){const a=k*2.39996+sr(seed+k*13)*.5,long=k%4==0;let len=R*(.62+sr(seed+k*17+3)*.7)*(long?1.12:1);const w=R*(.04+sr(seed+k*19+5)*.065),bend=(sr(seed+k*23+7)-.5)*.55,nx=-Math.sin(a),ny=Math.cos(a),
   bx=cx+Math.cos(a)*R*.38*sx,by=cy+Math.sin(a)*R*.38*sy;
  for(let t=0;t<8&&len>R*.45&&inAv(cx+Math.cos(a+bend*.12)*len*sx,cy+Math.sin(a+bend*.12)*len*sy,R*.06);t++)len*=.88;
  const tx=cx+Math.cos(a+bend*.12)*len*sx,ty=cy+Math.sin(a+bend*.12)*len*sy,mx=(bx+tx)/2+nx*bend*len*.22*sx,my=(by+ty)/2+ny*bend*len*.22*sy;
  sh.push(()=>{x.beginPath();x.moveTo(bx+nx*w*1.5*sx,by+ny*w*1.5*sy);x.quadraticCurveTo(mx+nx*w*.55*sx,my+ny*w*.55*sy,tx,ty);x.quadraticCurveTo(mx-nx*w*.55*sx,my-ny*w*.55*sy,bx-nx*w*1.5*sx,by-ny*w*1.5*sy);x.closePath()});
  if(len>R*.9){const dd=len+R*(.05+sr(seed+k*29)*.1),dr=w*(.3+sr(seed+k*31)*.3),qx=cx+Math.cos(a)*dd*sx,qy=cy+Math.sin(a)*dd*sy;if(!inAv(qx,qy,R*.05))sh.push(()=>{x.beginPath();x.ellipse(qx,qy,dr*1.9,dr,a,0,6.2832)})}}
 const D=o.drops||64;
 for(let k=0;k<D;k++){const a=sr(seed+k*37+9)*6.2832,u=sr(seed+k*41+11),d=R*(.98+Math.pow(u,1.3)*1.05),r=R*(.006+(1-u)*.026)*(.6+sr(seed+k*43)*.8),qx=cx+Math.cos(a)*d*sx,qy=cy+Math.sin(a)*d*sy;if(inAv(qx,qy,r*2))continue;sh.push(()=>{x.beginPath();x.ellipse(qx,qy,r*1.7,r,a,0,6.2832)})}
 x.save();x.fillStyle=dark;x.translate(th*.5,th);for(const f of sh){f();x.fill()}x.restore();
 x.fillStyle=main;for(const f of sh){f();x.fill()}
 x.save();bodyPath();x.clip();
 x.fillStyle=core;x.globalAlpha=.7*gl;x.beginPath();x.ellipse(cx-R*.1*sx,cy-R*.14*sy,R*.36*sx,R*.28*sy,-.5,0,6.2832);x.fill();
 x.globalAlpha=.55;x.fillStyle=dark;for(let k=0;k<5;k++){x.beginPath();x.ellipse(cx+(sr(seed+k*3+60)-.5)*R*.7*sx,cy+(sr(seed+k*3+61)-.3)*R*.6*sy,R*(.05+sr(seed+k+70)*.07),R*(.035+sr(seed+k+71)*.05),sr(seed+k+72)*3,0,6.2832);x.fill()}
 x.globalAlpha=.5*gl;x.strokeStyle='#ff8a94';x.lineWidth=Math.max(1,R*.012);x.lineCap='round';x.beginPath();x.arc(cx-R*.04*sx,cy-R*.03*sy,R*.44,3.5,4.35);x.stroke();x.beginPath();x.arc(cx+R*.02*sx,cy+R*.01*sy,R*.31,3.7,4.1);x.stroke();
 x.globalAlpha=.65*gl;x.fillStyle='#ffc0c6';x.beginPath();x.ellipse(cx-R*.26*sx,cy-R*.24*sy,R*.045,R*.026,-.6,0,6.2832);x.fill();x.beginPath();x.ellipse(cx+R*.12*sx,cy-R*.3*sy,R*.022,R*.014,-.4,0,6.2832);x.fill();
 x.restore()}
// a drip hanging from (px,py): wide where it starts, tapering to a small round tip
function pzDrip(x,px,py,len,w,o){o=o||{};const tr=w*.4;
 const path=()=>{x.beginPath();x.moveTo(px-w*.95,py-w*.4);x.quadraticCurveTo(px-w*.6,py+len*.4,px-tr,py+len-tr);x.arc(px,py+len-tr,tr,Math.PI,0,true);x.quadraticCurveTo(px+w*.6,py+len*.4,px+w*.95,py-w*.4);x.closePath()};
 x.save();x.fillStyle=o.dark||PZ.lo;x.translate(w*.2,w*.25);path();x.fill();x.restore();x.fillStyle=o.main||PZ.blood;path();x.fill();
 x.fillStyle='rgba(255,140,150,.45)';x.fillRect(px-w*.42,py+len*.1,Math.max(1,w*.14),Math.max(2,len*.5))}function pzDrips(x,cx,cy,R,seed,n,o){o=o||{};for(let i=0;i<n;i++){const a=Math.PI*(.12+.76*(i+sr(seed+i*7)*.6)/n),sx=o.sx||1,sy=o.sy||1,ex=cx+Math.cos(a)*R*.5*sx,ey=cy+Math.sin(a)*R*.46*sy,w=R*(.018+sr(seed+i*13+5)*.022),len=Math.min(R*(.22+sr(seed+i*11+3)*.8),(o.maxY||1e9)-ey-w*3);if(len>w*3)pzDrip(x,ex,ey-w,len,w,o)}}
// ---------- eyes in the dark ----------
const PZG={};
function pzGlowSpr(col){let c=PZG[col];if(c)return c;c=PZG[col]=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),r=q.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,col);r.addColorStop(.35,col.replace('rgb(','rgba(').replace(')',',.35)'));r.addColorStop(1,col.replace('rgb(','rgba(').replace(')',',0)'));q.fillStyle=r;q.fillRect(0,0,64,64);return c}
function pzEyes(x,ex,ey,s,o){o=o||{};const t=o.tilt==null?.28:o.tilt,gap=s*1.15;
 x.save();x.globalAlpha=(o.glow==null?.7:o.glow);x.drawImage(pzGlowSpr('rgb(255,42,38)'),ex-s*3.3,ey-s*2.6,s*6.6,s*5.2);x.restore();
 for(const d of[-1,1]){x.save();x.translate(ex+d*gap,ey);x.rotate(d*t);x.fillStyle='#ff2d26';x.beginPath();x.ellipse(0,0,s*.78,s*.4,0,0,6.2832);x.fill();x.fillStyle='#ffd9cf';x.beginPath();x.ellipse(-d*s*.05,0,s*.34,s*.16,0,0,6.2832);x.fill();x.restore()}}
// ---------- goons as silhouettes: a bust cut off by the bottom edge, a cold rim on the top edges, optional red eyes ----------
function pzGoon(x,cx,by,h,kind,seed,o){o=o||{};const col=o.col||'#04070a',rim=o.rim||'rgba(150,185,200,.5)',hr=h*.17,hy=by-h+hr*1.15,sw=h*(kind==2?.94:.7),ny=hy+hr*1.0,lw=Math.max(1,h*.012);
 x.fillStyle=col;x.beginPath();x.moveTo(cx-sw/2,by+2);x.lineTo(cx-sw/2,ny+h*.13);x.quadraticCurveTo(cx-sw/2,ny+h*.01,cx-sw*.28,ny-h*.012);x.lineTo(cx-hr*.58,ny-h*.045);x.lineTo(cx+hr*.58,ny-h*.045);x.lineTo(cx+sw*.28,ny-h*.012);x.quadraticCurveTo(cx+sw/2,ny+h*.01,cx+sw/2,ny+h*.13);x.lineTo(cx+sw/2,by+2);x.closePath();x.fill();
 x.beginPath();x.ellipse(cx,hy,hr*.9,hr*1.07,0,0,6.2832);x.fill();
 if(kind==0){for(let i=-2;i<=2;i++){const bx=cx+i*hr*.26,tl=hr*(.95+(2-Math.abs(i))*.28+sr(seed+i+9)*.12);x.beginPath();x.moveTo(bx-hr*.14,hy-hr*.78);x.lineTo(bx+i*hr*.05,hy-hr*.78-tl);x.lineTo(bx+hr*.14,hy-hr*.78);x.closePath();x.fill()}}
 else if(kind==1||kind==2){x.beginPath();x.ellipse(cx,hy-hr*.22,hr*1.04,hr*.98,0,Math.PI,0);x.lineTo(cx+hr*1.12,hy-hr*.05);x.lineTo(cx-hr*1.12,hy-hr*.05);x.closePath();x.fill()}
 else{x.beginPath();x.ellipse(cx,hy-hr*.42,hr*.95,hr*.62,0,Math.PI,0);x.fill();x.fillRect(cx-hr*1.5,hy-hr*.46,hr*1.9,hr*.2)}
 x.strokeStyle=rim;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(cx-sw/2,ny+h*.13);x.quadraticCurveTo(cx-sw/2,ny+h*.01,cx-sw*.28,ny-h*.012);x.lineTo(cx-hr*.58,ny-h*.045);x.stroke();
 x.beginPath();x.arc(cx,hy-(kind==1||kind==2?hr*.22:0),hr*(kind==1||kind==2?1.05:.93),Math.PI*1.06,Math.PI*1.6);x.stroke();
 return{ex:cx,ey:hy+hr*.12,es:hr*.3}}
// ---------- lettering: stencil caps, scratched, optionally dipped in blood (a wavy level, a wet shine, drips off the baseline) ----------
function pzLetters(txt,fs,o){o=o||{};const rs=o.rs||Math.max(1,(typeof cv!=='undefined'&&typeof VW!=='undefined')?cv.width/VW:1),seed=o.seed||7,ls=Math.round(fs*.02),m=document.createElement('canvas').getContext('2d');m.font='800 '+fs+'px GRDisplay';try{m.letterSpacing=ls+'px'}catch(_){}
 const tw=m.measureText(txt).width,pad=Math.ceil(fs*.14),dh=o.dip?Math.ceil(fs*.52):0,w=Math.ceil(tw+pad*2),h=Math.ceil(fs*1.1)+dh,c=document.createElement('canvas');c.width=Math.ceil(w*rs);c.height=Math.ceil(h*rs);
 const x=c.getContext('2d');x.scale(rs,rs);x.font='800 '+fs+'px GRDisplay';try{x.letterSpacing=ls+'px'}catch(_){}x.textAlign='left';
 const by=fs*.9,cap=fs*.72,cw=[];{let acc=0;for(let i=0;i<txt.length;i++){const a=m.measureText(txt.slice(0,i)).width,b=m.measureText(txt.slice(0,i+1)).width;cw.push([pad+a,pad+b]);acc=b}}
 x.fillStyle=o.col||PZ.bone;x.fillText(txt,pad,by);
 x.globalCompositeOperation='destination-out';for(let i=0;i<18;i++){const sx=pad+sr(seed+i*2)*tw,sy=fs*.18+sr(seed+i*2+1)*cap;x.strokeStyle='rgba(0,0,0,'+(.35+sr(seed+i+40)*.45)+')';x.lineWidth=.6+sr(seed+i+70)*1.1;x.beginPath();x.moveTo(sx,sy);x.lineTo(sx+fs*(.05+sr(seed+i+90)*.22),sy+(sr(seed+i+110)-.5)*2);x.stroke()}
 x.globalCompositeOperation='source-over';
 const drips=[],edge=()=>{x.save();x.globalCompositeOperation='destination-over';x.lineJoin='round';x.strokeStyle='rgba(4,7,9,.92)';x.lineWidth=fs*.045;x.strokeText(txt,pad,by);x.restore()};
 if(o.dip){const lv=by-cap*o.dip,surf=xx=>lv+Math.sin(xx/(fs*.17)+seed)*fs*.014+Math.sin(xx/(fs*.063)+seed*2)*fs*.007;
  x.globalCompositeOperation='source-atop';
  const gr=x.createLinearGradient(0,lv-fs*.02,0,by);gr.addColorStop(0,'#f0303d');gr.addColorStop(.4,'#d4141f');gr.addColorStop(1,'#a50c19');x.fillStyle=gr;x.beginPath();x.moveTo(0,by+fs*.2);for(let xx=0;xx<=w;xx+=2)x.lineTo(xx,surf(xx));x.lineTo(w,by+fs*.2);x.closePath();x.fill();
  x.strokeStyle='rgba(255,150,160,.6)';x.lineWidth=Math.max(1,fs*.013);x.beginPath();for(let xx=0;xx<=w;xx+=2){const yy=surf(xx)+fs*.012;xx?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke();
  x.strokeStyle='rgba(60,4,10,.55)';x.lineWidth=Math.max(1,fs*.01);x.beginPath();for(let xx=0;xx<=w;xx+=2){const yy=surf(xx)-fs*.004;xx?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke();
  x.fillStyle='rgba(255,170,178,.35)';for(let i=0;i<10;i++){x.beginPath();x.ellipse(pad+sr(seed+i*5+300)*tw,lv+fs*(.05+sr(seed+i*5+301)*.22),fs*(.006+sr(seed+i+302)*.01),fs*.006,0,0,6.2832);x.fill()}
  x.globalCompositeOperation='source-over';edge();
  const nd=o.drips==null?Math.max(3,Math.round(txt.length*.9)):o.drips;
  for(let i=0;i<nd;i++){const ci=Math.min(txt.length-1,Math.floor(sr(seed+i*9+500)*txt.length)),px=cw[ci][0]+(cw[ci][1]-cw[ci][0])*(.3+sr(seed+i*9+501)*.4),len=fs*(.07+sr(seed+i*9+502)*.3),dw=fs*(.02+sr(seed+i*9+503)*.016);
   drips.push({x:px,len,w:dw});pzDrip(x,px,by-fs*.035,len,dw)}}
 if(!o.dip)edge();
 return{c,w,h,tw,pad,fs,by,drips}}
try{document.fonts.addEventListener('loadingdone',()=>{PZLT={};PZk=''})}catch(_){}
let PZLT={};
const pzLet=(txt,fs,o)=>{const rs=Math.max(1,cv.width/VW),k=txt+'|'+Math.round(fs)+'|'+(o.col||'')+'|'+(o.dip||0)+'|'+rs.toFixed(2);return PZLT[k]||(PZLT[k]=pzLetters(txt,fs,Object.assign({rs},o)))};
// ---------- print: a vignette made of halftone dots, so the edges read like ink on paper ----------
function pzHalftone(x,W,H,o){o=o||{};const st=o.step||Math.max(5,Math.round(Math.min(W,H)/110)),cx=o.cx==null?W*.5:o.cx,cy=o.cy==null?H*.5:o.cy,rin=o.rin||Math.min(W,H)*.52,rout=o.rout||Math.hypot(W,H)*.62;
 x.fillStyle=o.col||'rgba(2,4,6,.9)';x.beginPath();
 for(let yy=0,r=0;yy<H+st;yy+=st*.866,r++){for(let xx=(r%2)*st*.5;xx<W+st;xx+=st){const d=Math.hypot((xx-cx)/1.12,yy-cy),u=(d-rin)/(rout-rin);if(u<=.02)continue;const rad=Math.min(st*.72,st*.62*Math.sqrt(Math.min(1,u)));if(rad<.45)continue;x.moveTo(xx+rad,yy);x.arc(xx,yy,rad,0,6.2832)}}
 x.fill()}

// ---------- layout: the hero moves right and grows, the title shrinks a little, the manila tags get shorter (their middles were empty) ----------
const tgLay0=tgLay;
window.tgLay=function(){const L=tgLay0();
 if(!L.por){const il=IL||0,aw=VW-il-(IR||0);L.gx=il+aw*.43;L.wx=il+aw*.3;L.fs*=.87;   // gx = where she stands, wx = where the wall puts the open drawer (further left, so the slab and its tag stay clear of her)
  let cut=0;for(const b of L.btns)if(b.kind=='tag'){const nh=b.h*.84;cut=b.h-nh;b.h=nh}
  for(const b of L.btns)if(b.kind=='util'){b.y-=cut;b.h*=1.1}}
 return L};
window.tgTray=function(){};   // the little tray is gone: the open drawer is a real slab now, baked into the poster layer (pzSlab)
const pzK=L=>L.por?1.12:1.38,pzWall=L=>tgWallBake(Object.assign({},L,{gx:L.wx||L.gx}));   // how much bigger than the old title screen the hero is drawn
// ---------- the title's boxes, shared by the layers and the title ----------
const PZM=document.createElement('canvas').getContext('2d');
function pzTagline(tw,tz){const full='SHE TAKES THEM BACK. NO MATTER WHAT.',short='NO MATTER WHAT.';PZM.font='700 100px GRLabel';
 const fit=t=>{const c=PZM.measureText(t).width/100,n=t.length;let fz=tw/(c+.3*n);fz=Math.min(fz,tz*1.9);return{t,fz,ls:Math.max(0,(tw-c*fz)/n)}};
 let f=fit(full);if(f.fz<11.5)f=fit(short);return f}   // the whole line when it fits at a readable size, else just the punch line; always as wide as the word above it
function pzTitleGeo(L){const fs=L.fs*1.04,por=L.por,A=pzLet('GRANNY’S',fs*.58,{col:'#aebbc1',seed:11}),B=pzLet('REVENGE',fs,{col:'#e8eef0',seed:37,dip:.5,drips:6}),tz=Math.max(12.5,fs*.1),bx=por?L.tx-B.w/2:L.tx-B.pad,ax=por?L.tx-A.w/2:L.tx-A.pad,ya=L.ty,yb=ya+A.h*.74,ty2=yb+B.by+fs*.36,TL=pzTagline(B.tw,tz),hasBest=best.s>0&&!por;
 return{fs,por,A,B,tz,bx,ax,ya,yb,ty2,TL,hasBest,bottom:ty2+TL.fz*.9+(hasBest?tz*3.4:0),right:bx+B.w}}
// ---------- the open drawer: a steel slab pulled out, a body under a sheet, a stain, a toe tag (the game's name for itself) ----------
function pzSlab(x,v,fy){const cx=v.x+v.w/2,bk=v.y+v.h*.6,dep=v.h*1.05,ft=bk+dep,tw0=v.w*.96,tw1=v.w*1.55,th=Math.max(5,v.h*.13);
 x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(cx,ft+th+v.h*.1,tw1*.58,v.h*.16,0,0,6.2832);x.fill();
 let q=x.createLinearGradient(0,bk,0,ft);q.addColorStop(0,'#69777f');q.addColorStop(1,'#9eacb2');x.fillStyle=q;x.beginPath();x.moveTo(cx-tw0/2,bk);x.lineTo(cx+tw0/2,bk);x.lineTo(cx+tw1/2,ft);x.lineTo(cx-tw1/2,ft);x.closePath();x.fill();
 x.globalAlpha=.4;x.fillStyle=steelPat();x.fill();x.globalAlpha=1;
 x.fillStyle='rgba(255,255,255,.2)';x.fillRect(cx-tw1/2,ft-1.5,tw1,2);x.fillStyle='#38434a';x.fillRect(cx-tw1/2,ft,tw1,th);x.fillStyle='#1f282d';x.fillRect(cx-tw1*.12,ft+th*.3,tw1*.24,th*.4);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(cx-tw1/2+3,ft+th,tw1-6,4);
 // the sheet: a head under the left end, two feet under the right
 const sx0=cx-tw1*.42,sx1=cx+tw1*.42,sy0=bk+dep*.1,sy1=ft-dep*.07;
 x.fillStyle='#d6dde0';x.beginPath();x.moveTo(sx0,sy1);x.quadraticCurveTo(sx0-3,sy0+dep*.25,sx0+tw1*.09,sy0+dep*.1);x.quadraticCurveTo(sx0+tw1*.18,sy0-dep*.22,sx0+tw1*.3,sy0+dep*.14);x.quadraticCurveTo(cx,sy0+dep*.3,sx1-tw1*.2,sy0+dep*.22);
 x.quadraticCurveTo(sx1-tw1*.11,sy0-dep*.06,sx1-tw1*.05,sy0+dep*.16);x.quadraticCurveTo(sx1+tw1*.01,sy0+dep*.05,sx1,sy1);x.closePath();x.fill();
 x.fillStyle='rgba(30,45,52,.16)';x.beginPath();x.moveTo(sx0,sy1);x.lineTo(sx1,sy1);x.lineTo(sx1-3,sy1-dep*.2);x.lineTo(sx0+3,sy1-dep*.2);x.closePath();x.fill();
 x.strokeStyle='rgba(70,88,96,.32)';x.lineWidth=Math.max(1,v.h*.014);x.lineCap='round';for(const f of[.3,.5,.68]){x.beginPath();x.moveTo(cx-tw1*.3+tw1*f*.5,sy0+dep*.32);x.quadraticCurveTo(cx-tw1*.28+tw1*f*.5,sy0+dep*.55,cx-tw1*.33+tw1*f*.5,sy1-dep*.12);x.stroke()}
 pzSplat(x,cx-tw1*.04,sy0+dep*.42,v.h*.3,17,{spikes:9,drops:7,gloss:.15,sx:1.25,sy:.7});
 pzDrip(x,cx+tw1*.2,sy1-dep*.3,dep*.5,v.h*.045);
 // the tag on the foot: a loop of string, a manila card with a punched hole and two strokes of grease pencil
 const tx=sx1-tw1*.065,ty=sy0+dep*.2,tw=tw1*.105,thh=tw1*.16;x.save();x.translate(tx,ty);x.rotate(-.16);x.strokeStyle='#d8d0bc';x.lineWidth=Math.max(1,v.h*.016);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(tw*.1,dep*.2,tw*.15,dep*.36);x.stroke();
 x.translate(tw*.15,dep*.34);x.fillStyle='rgba(0,0,0,.32)';x.fillRect(-tw/2+2,3,tw,thh);x.fillStyle='#d9c9a0';x.beginPath();x.moveTo(-tw*.3,0);x.lineTo(tw*.3,0);x.lineTo(tw/2,tw*.22);x.lineTo(tw/2,thh);x.lineTo(-tw/2,thh);x.lineTo(-tw/2,tw*.22);x.closePath();x.fill();
 x.fillStyle='#10161a';x.beginPath();x.arc(0,tw*.2,tw*.07,0,6.2832);x.fill();x.strokeStyle='rgba(27,26,23,.75)';x.lineWidth=Math.max(1,tw*.05);x.beginPath();x.moveTo(-tw*.3,thh*.5);x.lineTo(tw*.3,thh*.47);x.moveTo(-tw*.3,thh*.7);x.lineTo(tw*.08,thh*.69);x.stroke();x.restore();
 return{dx:cx+tw1*.2,dy:ft+th}}
// ---------- the landing layers (baked once per size) ----------
let PZL=null,PZk='';
function pzGeo(L){const W=VW,por=L.por,K=pzK(L),HK=L.H*K;return{bx:L.gx+(por?0:W*.012),by:L.feet-HK*(por?.42:.4),R:HK*(por?.7:.55),K}}
function pzLayers(L){
 const W=VW,H=VH,por=L.por,rs=Math.min(1.5,Math.max(1,cv.width/VW)),k=[W,H,por,Math.round(L.gx),Math.round(L.H),rs.toFixed(2),best.s>0,(window.winsGet?1:0)].join('|');
 if(PZL&&PZk===k)return PZL;PZk=k;pzWall(L);
 const mk=()=>{const c=document.createElement('canvas');c.width=Math.ceil(W*rs);c.height=Math.ceil(H*rs);const x=c.getContext('2d');x.scale(rs,rs);return{c,x}};
 const bk=mk(),fr=mk(),G=pzGeo(L),TG=pzTitleGeo(L),eyes=[],fy=L.feet,av=por?[W*.04,0,W*.96,TG.bottom+8]:[TG.bx-12,0,TG.right+16,TG.bottom+12];let dp=null;
 {const x=bk.x;
  // rays from the burst, barely there: the one-sheet energy
  {const n=20,rmax=Math.hypot(W,H)*1.1;x.save();x.translate(G.bx,G.by);const rg=x.createRadialGradient(0,0,G.R*.4,0,0,rmax*.7);rg.addColorStop(0,'rgba(200,222,232,.08)');rg.addColorStop(1,'rgba(200,222,232,0)');x.fillStyle=rg;
   for(let i=0;i<n;i++){const a=i/n*6.2832+.05,w=6.2832/n*.36;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a-w/2)*rmax,Math.sin(a-w/2)*rmax);x.lineTo(Math.cos(a+w/2)*rmax,Math.sin(a+w/2)*rmax);x.closePath();x.fill()}x.restore()}
  // a pool of darkness so the red leaps off the wall
  let q=x.createRadialGradient(G.bx,G.by,G.R*.2,G.bx,G.by,G.R*2.05);q.addColorStop(0,'rgba(0,0,0,.62)');q.addColorStop(.6,'rgba(0,0,0,.4)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,W,H);
  pzSplat(x,G.bx,G.by,G.R,41,{sx:1.2,sy:.98,spikes:26,drops:70,avoid:av,floor:fy-L.H*.02,gloss:.15});
  pzDrips(x,G.bx,G.by,G.R,77,por?6:9,{sx:1.2,sy:.98,maxY:fy-L.H*.035});
  if(!por){const s2=H*.05;[[G.bx+G.R*1.38,G.by-G.R*.3,s2,91],[G.bx+G.R*1.2,G.by+G.R*.5,s2*.7,57]].forEach(m=>{if(m[0]<W*.58&&m[0]>W*.02)pzSplat(x,m[0],m[1],m[2],m[3],{spikes:9,drops:10,avoid:av,floor:fy-L.H*.02,gloss:.15})})}
  // the open drawer, as a real object
  if(!por&&TGW_void)dp=pzSlab(x,TGW_void,fy);
  // the floor under her feet: a wet pool
  x.save();x.translate(L.gx,fy+L.H*.01);x.scale(1,.13);{const pr=L.H*.62,qq=x.createRadialGradient(0,0,0,0,0,pr);qq.addColorStop(0,'rgba(150,12,24,.9)');qq.addColorStop(.55,'rgba(112,8,18,.6)');qq.addColorStop(1,'rgba(90,6,14,0)');x.fillStyle=qq;x.beginPath();x.arc(0,0,pr,0,6.2832);x.fill()}x.restore();
  // the horde: busts that are almost black, their eyes the only thing you see; they close in around her
  const rows=por?[[.1,.82,.34,1],[.33,.8,.4,0],[.62,.83,.36,2],[.86,.8,.34,3]]:[[.05,H*1.02,H*.34,1],[.15,H*1.02,H*.27,0],[.5,H*1.02,H*.3,3],[.575,H*1.02,H*.25,2],[.27,H*1.02,H*.2,1]];
  rows.forEach((r,i)=>{const cx=W*r[0],by=por?H*r[1]+H*.2:r[1],hh=por?H*r[2]:r[2];const e=pzGoon(x,cx,by,hh,r[3],200+i,{col:'#05090c',rim:'rgba(120,155,170,.34)'});eyes.push([e.ex,e.ey,e.es,i])});
  // loose pairs of eyes further back, in the dark between the busts
  const extra=por?[[.22,.55,5],[.78,.54,5],[.5,.5,4.5]]:[[.03,.58,5.5],[.12,.78,4.5],[.2,.75,4],[.45,.6,5],[.62,.72,5]];
  extra.forEach((e,i)=>eyes.push([W*e[0],H*e[1],e[2]*(H/720),50+i]))}
 {const x=fr.x;
  pzHalftone(x,W,H,{col:'rgba(2,4,6,.92)'});
  let q=x.createRadialGradient(W*.45,H*.46,Math.min(W,H)*.3,W*.5,H*.5,Math.hypot(W,H)*.62);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.72)');x.fillStyle=q;x.fillRect(0,0,W,H)}
 return PZL={bk:bk.c,fr:fr.c,eyes,G,dp}}
function pzEyeLive(e,tm,px,py,front){const u=.65+.35*Math.sin(tm*(1.4+e[3]*.23)+e[3]*2.1),s=e[2],ex=e[0]+(front?-px*16:-px*9),ey=e[1]+(front?-py*9:-py*5);
 g.globalAlpha=.55*u;g.drawImage(pzGlowSpr('rgb(255,42,38)'),ex-s*3.4,ey-s*2.7,s*6.8,s*5.4);g.globalAlpha=1;
 for(const d of[-1,1]){g.save();g.translate(ex+d*s*1.15,ey);g.rotate(d*.28);g.fillStyle=u>.95?'#ff6a5e':'#ff2d26';g.beginPath();g.ellipse(0,0,s*.78,s*.4,0,0,6.2832);g.fill();g.fillStyle='#ffd9cf';g.beginPath();g.ellipse(-d*s*.05,0,s*.34,s*.16,0,0,6.2832);g.fill();g.restore()}}
// the hero: Granny as the game draws her, but furious (the fighting mood), bigger, with a few red drops on her
function pzGranny(L,tm){const SP=P,SE=E,sc=L.H*pzK(L)/57;
 wdPrev.wdEq=null;wdPrev.hero=heroPick();wdPrev.a=.22+Math.sin(tm*.45)*.12;wdPrev.mv=0;wdPrev.angT=tm;
 P=wdPrev;E=[];g.save();g.translate(L.gx,L.feet);g.scale(sc,sc);
 try{drawGranny(tm)}catch(_){}finally{P=SP;E=SE;wdPrev.hero=0}
 [[-4.6,-27.2,.95],[3.9,-31.4,.62],[1.6,-38.2,.5],[-3.4,-15.2,1.1],[2,-12.6,.72],[5.6,-17.4,.5],[-6.4,-11.2,.62],[-5,-6.2,.8],[4,-4.2,.6],[-1.2,-20.6,.42]].forEach(d=>{g.fillStyle=PZ.lo;g.beginPath();g.ellipse(d[0]+.15,d[1]+.2,d[2]*1.15,d[2]*.95,.4,0,6.2832);g.fill();g.fillStyle=PZ.red;g.beginPath();g.ellipse(d[0],d[1],d[2],d[2]*.85,.4,0,6.2832);g.fill();g.fillStyle='rgba(255,160,170,.7)';g.beginPath();g.arc(d[0]-d[2]*.3,d[1]-d[2]*.3,d[2]*.22,0,6.2832);g.fill()});
 g.restore()}
// ---------- the title lockup: GRANNY'S in steel, REVENGE dipped in blood, one line under it as wide as the word ----------
function pzTitle(L,tm,ga){
 const TG=pzTitleGeo(L),fs=TG.fs,A=TG.A,B=TG.B,por=TG.por,T=tiT,al=por?'center':'left',
  eA=clamp((T-.1)/.45,0,1),aIn=1-Math.pow(1-eA,3),eB=clamp((T-.4)/.32,0,1),bIn=1-Math.pow(1-eB,4),eC=clamp((T-.95)/.45,0,1);
 if(eB>=1&&!tiHit){tiHit=1;tiSh=1;try{if(AC_&&AC_.state=='running'&&!mute&&opt.sfx){tn(58,24,1.1,'sine',.75);ns(.5,'lowpass',900,70,.5)}}catch(_){}}
 const tz=TG.tz,bx=TG.bx,ax=TG.ax,ya=TG.ya,yb=TG.yb;
 g.save();
 g.globalAlpha=ga*aIn;g.drawImage(A.c,ax-(1-aIn)*fs*.8,ya,A.w,A.h);
 const s=1+(1-bIn)*.16;g.globalAlpha=ga*bIn;g.save();g.translate(bx+B.w/2,yb+B.h*.4);g.scale(s,s);g.translate(-(bx+B.w/2),-(yb+B.h*.4));g.drawImage(B.c,bx,yb,B.w,B.h);g.restore();
 // one drip that keeps growing off the baseline of the blood
 if(eB>=1&&B.drips.length){const d=B.drips[1%B.drips.length],u=(tm*.16)%1,ln=d.len+fs*.3*Math.min(1,u*1.6),dx=bx+d.x,dy=yb+B.by-fs*.035+d.len*.2;g.globalAlpha=ga;g.fillStyle=PZ.blood;g.fillRect(dx-d.w*.4,dy,d.w*.8,Math.max(0,ln-d.len*.2));if(ln>d.len){g.beginPath();g.arc(dx,dy+ln-d.len*.2,d.w*.45,0,7);g.fill()}}
 // the line under the word: the whole sentence when it fits at a readable size, else the punch line
 const TL=TG.TL,ty2=TG.ty2,x0=por?L.tx-B.tw/2:L.tx;g.globalAlpha=ga*eC;g.textAlign='left';g.font='700 '+TL.fz+'px GRLabel';try{g.letterSpacing=TL.ls+'px'}catch(_){}
 g.fillStyle='rgba(5,8,10,.82)';g.fillRect(x0-10,ty2-TL.fz*1.15,B.tw+20,TL.fz*1.85);g.fillStyle='#e8eef0';g.fillText(TL.t,x0,ty2);try{g.letterSpacing='0px'}catch(_){}
 // best run, on a small tag (as before)
 if(TG.hasBest){const bh=tz*2.5,bt='best '+best.s+'  ·  wave '+best.w;g.font='400 '+tz*1.5+'px GRHand';const bw=g.measureText(bt).width+tz*3,bxx=L.tx,byy=ty2+TL.fz*.95;g.globalAlpha=ga*eC;
  g.fillStyle='rgba(0,0,0,.35)';tgTagShape(bxx+2,byy+3,bw,bh,bh*.28);g.fill();g.fillStyle=T4.manila;tgTagShape(bxx,byy,bw,bh,bh*.28);g.fill();g.fillStyle='#4a4f50';g.beginPath();g.arc(bxx+bh*.5,byy+bh*.5,bh*.14,0,7);g.fill();
  g.fillStyle=T4.ink;g.textAlign='left';g.fillText(bt,bxx+bh*1.05,byy+bh*.5+tz*.36)}
 g.restore()}
window.tgTitle=pzTitle;
// ---------- the scene ----------
window.landing=function(tm){
 const L=tgLay(),W=VW,H=VH,dt=lndTick(),PP=parTick(tm),px=PP.x,py=PP.y,fl=tgFlick(dt);tgLayRail=L.rail;pzWall(L);const Z=pzLayers(L);
 g.save();
 if(tiSh>0){const s=tiSh*tiSh*6;g.translate(R(-1,1)*s,R(-1,1)*s);g.scale(1.01,1.01);g.translate(-W*.005,-H*.005)}
 tgWall(L,tm,px,py,fl);
 g.drawImage(Z.bk,-px*9,-py*5,W,H);
 // the one drip that keeps coming off the slab
 if(Z.dp){const dT=(tm*.22)%1,ln=(L.feet-Z.dp.dy)*Math.min(1,dT*2.2),dx=Z.dp.dx-px*9,dy=Z.dp.dy-py*5;g.fillStyle=PZ.blood;g.fillRect(dx-1.5,dy,3,Math.max(0,ln));if(ln>2){g.beginPath();g.arc(dx,dy+ln,3,0,7);g.fill()}}
 for(const e of Z.eyes)pzEyeLive(e,tm,px,py,0);
 pzGranny(L,tm);
 tgLight(L,tm,fl);
 g.drawImage(Z.fr,-W*.012-px*14,-H*.012-py*8,W*1.024,H*1.024);
 tgRail(L,tm);
 grainDraw(.05);
 g.restore();
 {const u=mAnTick();if(u>0){g.fillStyle='rgba(4,7,9,'+.74*u+')';g.fillRect(0,0,W,H)}
  if(u<1)pzTitle(L,tm,1-u)}
 if(!mh&&!bg.off&&(!AC_||AC_.state!='running')){const t=(TC.on?'TAP':'CLICK')+' ANYWHERE FOR SOUND',fz=clamp(VW/70,10,13);g.save();g.font='600 '+fz+'px GRLabel';try{g.letterSpacing='2px'}catch(_){}g.globalAlpha=.5+.4*Math.sin(tm*3);g.textAlign='left';g.fillStyle='#9fb0b6';g.fillText(t,(IL||0)+10,VH-(IB||0)-24);g.restore()}
 if(!TC.on){g.save();g.globalAlpha=.5;g.font='600 10px GRLabel';try{g.letterSpacing='1.5px'}catch(_){}g.textAlign='left';g.fillStyle='#8a979d';g.fillText(BUILD,(IL||0)+10,VH-(IB||0)-8);g.restore()}};