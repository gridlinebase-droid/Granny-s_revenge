// ==================== v207 AUTO BEAT + FEEL ====================
// Auto beat: Granny swings (or fires the gun in her hand) at the nearest goon in reach on her own. A manual attack (mouse, Space, the beat stick)
// always wins. The beat stick is opt-in in Settings; it also shows while auto beat is off, so a touch player is never left unable to hit.
const beatManual=()=>!!(opt.bs||!opt.ab);
const ABR={pistol:330,smg:270,shotgun:180,rifle:450,missile:380,mg:330};   // how far a gun is worth firing by itself
function abTarget(q){const w=WP[q.cur];if(!w)return null;
 let b=null,bd=w.m?w.rng*(1+.1*pkv(q,'reach'))-4:ABR[q.cur]||320;
 for(const e of E){if(e.dead||e.shd>0||e.kdsh>0)continue;const d=Math.hypot(e.x-q.x,e.y-q.y)-(w.m?e.r||12:0);if(d<bd&&!(w.ms&&d<130)){bd=d;b=e}}
 return b}
// what Granny q does by herself this frame: {a: angle, fire: attack now}, or null (leave the controls alone)
window.autoAim=function(q){
 if(!opt.ab||!q||q.dead||st!=='play'||CIN.on||OPN.on)return null;
 const e=abTarget(q);
 if(q.sw>.05&&q.abA!=null)return{a:q.abA,fire:!!e};   // a swing in flight keeps its direction
 q.abA=e?Math.atan2(e.y-q.y,e.x-q.x):null;
 return e?{a:q.abA,fire:true}:null};
const li7=window.localIn;
window.localIn=function(){const I=li7();if(!I.atk){const a=autoAim(P);if(a){I.aim=a.a;I.atk=a.fire}}return I};

// ==================== v207 TOUCH CONTROLS ====================
// move stick on one side (it appears under the thumb); on the hit side the buttons arc out of the corner, or around the beat stick when it is shown
window.TL=function(){
 const ts=clamp(Math.min(VH/360,VW/700),.85,1.3),t=[.85,1,1.2][opt.cs]*ts,jr=54*t,m=Math.max(10,12*ts),stick=beatManual(),s=opt.lh?-1:1;
 const dr=stick?Math.max(23,30*t*.82):30*t,ar=jr*.9,cr=stick?ar:dr*1.12;   // cr: the corner disc, either the beat stick or the DASH button
 const cx=opt.lh?IL+m+cr+(stick?6*ts:0):VW-IR-m-cr-(stick?6*ts:0);
 let bar=null;try{const W=WL();bar={l:IL+W.x0*US,r:IL+(W.x0+W.p*WN()-6)*US,t:IT+W.y*US}}catch(_){}
 // lift a disc above the weapon bar only as far as the bar really cuts into it
 const lift=(x,y,r)=>{if(!bar)return y;const dx=Math.max(0,bar.l-x,x-bar.r),k=r+5;return dx<k?Math.min(y,bar.t-Math.sqrt(k*k-dx*dx)):y};
 const cy=lift(cx,VH-IB-m-cr-4*ts,cr),L={t,dr,jr,ar,stick,ax:cx,ay:cy};
 if(stick){const rr=ar+dr+9,step=2*Math.asin(Math.min(.95,(2*dr+8)/(2*rr)));
  ['d','b','v'].forEach((k,i)=>{const a=.14+i*step;L[k+'x']=cx-s*Math.cos(a)*rr;L[k+'y']=cy-Math.sin(a)*rr})}
 else{L.dx=cx;L.dy=cy;L.bx=cx-s*(cr+dr+12);L.by=cy+cr-dr;L.vx=cx+s*(cr-dr);L.vy=cy-cr-dr-12}
 for(const k of['d','b','v'])L[k+'y']=lift(L[k+'x'],L[k+'y'],dr);
 return L};
// the cane on the beat stick (authored, not a glyph)
function glCane(x,y,r,c){g.strokeStyle=c;g.lineCap='round';g.lineWidth=Math.max(2.5,r*.2);g.beginPath();g.moveTo(x-r*.38,y+r*.48);g.lineTo(x+r*.18,y-r*.26);g.bezierCurveTo(x+r*.34,y-r*.56,x+r*.66,y-r*.36,x+r*.5,y-r*.1);g.stroke();g.lineCap='butt'}
window.touchUI=function(){if(!TC.on||st!='play')return;const L=TL(),now=performance.now();g.save();
 const disc=(x,y,r,fill,line,lw,al)=>{g.globalAlpha=al;g.fillStyle=fill;g.beginPath();g.arc(x,y,r,0,7);g.fill();if(line){g.strokeStyle=line;g.lineWidth=lw;g.stroke()}g.globalAlpha=1};
 const knob=(x,y,r,fill,al)=>{disc(x+1,y+2.5,r,'rgba(0,0,0,.4)',null,0,al);disc(x,y,r,fill,'rgba(219,228,232,.5)',1.2,al)};
 const base=(x,y,r,al,hot)=>disc(x,y,r,'rgba(7,10,12,.34)',hot?'#e5222f':'rgba(219,228,232,.4)',hot?2.5:1.8,al);
 // move stick: floating, only there while the thumb is down
 if(TC.jid!==null){const a=clamp((now-TC.jt)/110,0,1),s=.7+.3*a*(2-a);base(TC.jx,TC.jy,L.jr*s,.35+.65*a);knob(TC.jx+(TC.kx-TC.jx)*s,TC.jy+(TC.ky-TC.jy)*s,L.jr*.36*s,'#e6ecee',.92)}
 else if(TC.jf&&now-TC.jf<170){const a=(now-TC.jf)/170;base(TC.fx,TC.fy,L.jr*(1-.06*a),1-a)}
 // beat stick: fixed, only when switched on in Settings (or auto beat is off); red only while it is swinging
 if(L.stick){const on=TC.aid!==null&&TC.az,ang=on&&TC.am?TC.aa:null,r=L.ar*.46,kx=L.ax+(ang===null?0:Math.cos(ang)*L.ar*.52),ky=L.ay+(ang===null?0:Math.sin(ang)*L.ar*.52);
  base(L.ax,L.ay,L.ar,1,on);knob(kx,ky,r,on?'#c8101e':'#1a2227',1);glCane(kx,ky,r,on?'#fff':'#e6ecee')}
 // buttons: gunmetal discs with a steel rim; red only while pressed or active (and a red rim on the one thing that can save you now)
 const btn=(x,y,r,lab,on,rim,wedge,dim,gl)=>{g.save();g.translate(x,y);
  disc(0,2.5,r,'rgba(0,0,0,.42)',null,0,1);disc(0,0,r,on?'#c8101e':'rgba(19,26,31,.9)',on?'#e5222f':rim,rim==='#e5222f'?2.4:1.6,1);
  if(wedge>0){g.fillStyle=on?'rgba(255,150,156,.35)':'rgba(0,0,0,.55)';g.beginPath();g.moveTo(0,0);g.arc(0,0,r-1,-1.5708,-1.5708+6.283*wedge);g.closePath();g.fill()}
  g.globalAlpha=dim?.45:1;gl(r,on);ctext(lab,0,r*.58,Math.max(11,11.5*L.t),on?'#fff':'#e6ecee',r*1.8,'GRLabel');g.restore()};
 const steel='rgba(154,166,172,.45)',bone='rgba(230,236,238,.8)',r=L.dr,dR=L.stick?r:r*1.12;
 {const cd=P.dcd>0?P.dcd/dcdMax(P):0,ready=dng()&&P.dcd<=0&&(now/160|0)%2;btn(L.dx,L.dy,dR,'DASH',TC.dash,ready?'#e5222f':cd?steel:bone,cd,false,glDash)}
 {const bm=(WS().bm|0);btn(L.bx,L.by,r,'BOMB x'+bm,false,bm?bone:steel,0,!bm,glBomb)}
 if(!MP){const on=VAC.t>0,cd=VAC.cd>0?VAC.cd/VAC.CD:0;btn(L.vx,L.vy,r,'VAC',on,cd?steel:bone,on?VAC.t/VAC.T:cd,false,glVac)}
 else{const rdy=!!snTarget(PL),cd=PL&&PL.snc>0?PL.snc/SNT.CD:0,pr=now-SNPT<170;btn(L.vx,L.vy,r,'SNATCH',pr,rdy?((now/190|0)%2?'#e5222f':bone):steel,cd,!rdy&&!cd,glSnatch)}
 g.restore()};

// ==================== v207 SETTINGS: auto beat (on) and the beat stick (off) ====================
function setBtns(){const armed=eraseT>performance.now(),fs=fsOn(),
 R=[['ab','Auto Beat: '+onoff(opt.ab),opt.ab],['bs','Beat Stick (touch): '+onoff(opt.bs),opt.bs],['cs','Touch Buttons: '+['SMALL','MEDIUM','LARGE'][opt.cs]],['lh','Left-Handed: '+onoff(opt.lh),opt.lh],
  ['shk','Screen Shake: '+onoff(opt.shk),opt.shk],['dn','Floating Text: '+onoff(opt.dn),opt.dn],['map','Minimap: '+onoff(opt.map),opt.map],['qual','Graphics: '+QN[opt.q]],['gore','Blood: '+onoff(opt.gore),opt.gore],
  window.GR_APP?['priv','Privacy Policy']:['full',needFull()?'Open Full Page':fsOK()?'Fullscreen: '+onoff(fs):'Fullscreen: Auto',fs],['erase',armed?'TAP AGAIN TO ERASE':'Erase Saved Game']]
  .map(([id,t,on])=>({id,t,on}));
 R[9].dis=!window.GR_APP&&!fsOK()&&!needFull();R[10].dis=!hasSave;
 const tall=VW<VH*.95;   // a phone held upright: one wide column
 R.forEach((b,i)=>Object.assign(b,tall?{x:150,y:54+i*46,w:340,h:40}:{x:i<6?25:325,y:54+(i%6)*44,w:290,h:38}));
 return R.concat(tall?{id:'back',x:215,y:54+R.length*46+8,w:210,h:44,t:'BACK',p:1}:{id:'back',x:215,y:328,w:210,h:38,t:'BACK',p:1})}
const inSet=()=>mh===3&&st!=='over'&&st!=='tut'&&st!=='intro';
const mb7=window.mBtns;window.mBtns=function(){return inSet()?setBtns():mb7.apply(this,arguments)};
const mdh7=window.mDH;window.mDH=function(){return inSet()?(VW<VH*.95?[20,620]:[20,368]):mdh7.apply(this,arguments)};
const tf7=window.mTF;window.mTF=function(){if(inSet()&&VW<VH*.95){const AW=VW-IL-IR,AH=VH-IT-IB,k=clamp(Math.min(AW/372,AH/614),.5,1.7);return{k,ox:IL+AW/2-320*k,oy:IT+AH/2-320*k}}return tf7.apply(this,arguments)};
const ma7=window.mAct;window.mAct=function(id){if(id==='priv'){window.GR_APP.privacy();return}if(id==='ab'||id==='bs'){opt[id]=opt[id]?0:1;saveOpt();sfx('pickup');return}return ma7.apply(this,arguments)};

// ==================== v207 HITS AND KILLS ====================
// an impact burst replaces the POW / WHAM / KAPOW text: a bone star on every hit, a wider one for the finisher, a red one with a ring for a kill
const BURSTS=[],FLASHED=new WeakMap();
function hitBurst(x,y,k){if(BURSTS.length>24)BURSTS.shift();BURSTS.push({x,y,k,t:performance.now(),a:Math.random()*6.28})}
window.hitFx=function(e,cb){for(let i=0;i<3;i++){const a=R(0,6.28);F.push({x:e.x,y:e.y,vx:Math.cos(a)*280,vy:Math.sin(a)*280,l:.22,c:'#fff7b0'})}};   // the finisher's ring is in the burst
function drawBursts(){
 // any goon that just flashed (stick, bullet, bomb) gets one burst
 for(const e of E){const f=e.fl>0;if(f&&!e.dead&&!FLASHED.get(e))hitBurst(e.x+R(-5,5),e.y-16+R(-5,5),e.stun>.5?1:0);FLASHED.set(e,f)}
 if(!BURSTS.length)return;const now=performance.now();
 for(let i=BURSTS.length-1;i>=0;i--){const q=BURSTS[i],u=(now-q.t)/(q.k?240:170);if(u>=1){BURSTS.splice(i,1);continue}
  const S=[16,26,32][q.k],ro=S*(.5+.7*(1-Math.pow(1-u,3))),n=q.k?8:6;
  g.save();UP(q.x,q.y);g.translate(q.x,q.y);g.rotate(q.a);g.globalAlpha=u<.5?1:(1-u)*2;
  g.fillStyle=q.k==2?'#e5222f':'#fff6dc';g.beginPath();
  for(let j=0;j<n*2;j++){const r=j&1?ro*.26:ro*(j&2?.62:1),a=j*Math.PI/n;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
  g.closePath();g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(0,0,S*.34*(1-u),0,7);g.fill();
  if(q.k==2){g.globalAlpha=(1-u)*.6;g.strokeStyle='#fff6dc';g.lineWidth=.6+2.2*(1-u);g.beginPath();g.arc(0,0,S*(.45+.6*u),0,7);g.stroke()}   // one thin, fading ring, on kills only
  g.restore()}
 g.globalAlpha=1}
const daf7=window.drawAmbFx;window.drawAmbFx=function(tm){daf7(tm);drawBursts()};
// one damage number per goon that grows and pops, instead of a new one on every hit
window.dmgTxt=function(e,d){const n=e.dmgN;
 if(n&&n.l>.45&&T.includes(n)){n.v+=d;n.t=Math.round(n.v);n.l=.8;n.x=e.x;n.y=e.y-18;return}
 txt(e.x,e.y-18,Math.round(d),'#fff');const q=T[T.length-1];if(q){q.v=d;e.dmgN=q}};
// the goon squashes on the hit
const de7=window.drawEnemy;window.drawEnemy=function(e){const f=e.fl>0&&!e.dead?Math.min(1,e.fl*10):0;if(!f)return de7(e);
 g.save();g.translate(e.x,e.y+14);g.scale(1+.16*f,1-.13*f);g.translate(-e.x,-e.y-14);de7(e);g.restore()};
// health bars only once a goon is hurt (elites and bosses always)
const eb7=window.ebar;window.ebar=function(e){if(e.hp<e.mhp||e.el||e.boss||e.cn>0||(e.vl>0&&e.hk))eb7(e)};

// ==================== v207 SOUND: the harder she plays, the higher it sings ====================
// every kill in a streak steps one note up the game's own scale (D phrygian, the key of the BGM); blood drops tick upward as she soaks them up
const PHR=[0,1,3,5,7,8,10],note=i=>36+12*Math.floor(i/7)+PHR[i%7];
let KTN={n:0,t:0,snd:0},BTK={n:0,t:0};
function killTone(){const now=performance.now();KTN.n=now-KTN.t<2500?Math.min(KTN.n+1,14):0;KTN.t=now;if(now-KTN.snd<60)return;KTN.snd=now;
 const f=kf(note(KTN.n));tn(f,f,.17,'triangle',.17,.03,.25);tn(f*2,f*2,.09,'sine',.063,.03,.2);if(KTN.n>=7){const h=kf(note(KTN.n)+7);tn(h,h,.15,'triangle',.085,.07,.25)}}
window.bloodTick=function(){const now=performance.now();if(now-BTK.t<45)return;BTK.n=now-BTK.t<600?Math.min(BTK.n+1,10):0;BTK.t=now;const f=kf(note(BTK.n)+12);tn(f,f,.06,'sine',.1)};
const k7=window.kill;window.kill=function(e){const was=e.dead;k7(e);if(was||!e.dead||e.nofx)return;hitBurst(e.x,e.y-14,2);
 if(!e.kg||e.kg===PL){killTone();if(!MP&&PL&&(e.el||e.t==='heavy'))PL.hs=Math.max(PL.hs||0,.05)}};
// the third swing of a combo lands with a thud under it
const at7=window.attack;window.attack=function(){const was=P.cd;at7.apply(this,arguments);
 if(was<=0&&P.cd>0&&P===PL&&P.fin&&WP[P.cur].m){tn(kf(-12),kf(-24),.3,'sine',.6);ns(.22,'bandpass',420,2600,.2,0,1.6);buzz(18);if(!MP)shake=Math.max(shake,5)}};
