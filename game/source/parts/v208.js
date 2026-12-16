// ==================== v208 QUICK PLAY: a quiet start, then squads from different sides; the gunmen hang back ====================
// Solo Quick Play only (qpOnly): the 1v1 and the story keep their goons as they were.
const QG={t:0};   // seconds to the next squad wave
const reset8=window.reset;window.reset=function(){QG.t=0;return reset8.apply(this,arguments)};
// how far the camera sees from Granny, in world units, towards (c,s)
const seenR=(c,s)=>Math.min(VW/(2*ZM)/(Math.abs(c)||1e-3),VH/(2*ZY)/(Math.abs(s)||1e-3));
// how far a pistol, SMG or rifle man stays from her: most of his gun's reach, but never off the screen (0 = not one of them)
window.qpKeep=function(e,t,dx,dy){if(!qpOnly()||!t.w||t.spec||e.t==='heavy'||e.t==='rkt')return 0;
 const d=Math.hypot(dx,dy)||1;return Math.max(150,Math.min(t.rng*.8,seenR(dx/d,dy/d)-60))};
// the field: a handful for the first 30 s, then back up to the usual crowd by the fifth minute
window.qpHerd=function(full){const s=1200-CK20;return s<30?Math.min(full,3+Math.floor(s/12)):Math.round(Math.min(full,5+(full-5)*clamp((s-60)/240,0,1)))};
// from 30 s on: squads walk in together from different sides, with a pistol man and a rifleman among them
function qpSquads(s){
 const sides=s<300?3:4,size=3+Math.min(3,Math.floor((s-30)/90)),a0=R(0,6.28);
 let room=HCAP-cntE(q=>!q.dead&&!q.ctl&&!q.boss),guns=Math.min(8,2+Math.floor(s/60))-cntE(q=>!q.dead&&(q.t==='thug'||q.t==='gun'||q.t==='snip'));
 for(let i=0;i<sides;i++){const a=a0+i*6.283/sides+R(-.2,.2);
  for(let j=0;j<size&&room>0;j++){const k=j===0&&i<2&&guns>0?(i?'snip':s>150&&Math.random()<.5?'gun':'thug'):'punk';
   for(let n=0;n<10;n++){   // a side that is off the map or walled in: swing round a little
    const b=a+(n%2?1:-1)*Math.ceil(n/2)*.3,r=clamp(seenR(Math.cos(b),Math.sin(b))+70,320,620),
     x=clamp(PL.x+Math.cos(b)*r+R(-45,45),40,WW-40),y=clamp(PL.y+Math.sin(b)*r+R(-45,45),40,WH-40);
    if(Math.hypot(x-PL.x,y-PL.y)<260||!spotOK(x,y,14)||crowded(x,y,16))continue;
    if(vSpawn(x,y,k)){room--;if(k!=='punk')guns--}break}}}}
const hordeTick8=window.hordeTick;
window.hordeTick=function(dt){hordeTick8(dt);
 if(!qpOnly()||st!=='play'||CIN.on||!PL||PL.dead||bossLive())return;
 const s=1200-CK20;if(s<30)return;
 QG.t-=dt;if(QG.t<=0){QG.t=Math.max(10,16-s/60);qpSquads(s)}};
