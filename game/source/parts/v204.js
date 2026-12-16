// =====================================================================================================================
// v204 TOE TAG. A cold morgue wall: steel plates, manila tags on strings, grease-pencil numbers. Red is spent ONLY on the live thing
// (the main action, a wound, danger). This block loads after the main script and replaces its skin functions by name.
//   skin:      buPlate buRed guShadow guDrips bar gpanel ctext fm ft        title: landing mBtns mTF mItem        screens: result, pause, perks
// =====================================================================================================================
Object.assign(BU,{bg0:'#10161a',bg1:'#070a0c',line:'rgba(160,174,180,.45)',lineHi:'#e5222f',bone:'#e6ecee',dim:'#9aa6ac',blood:'#c8101e',bloodHi:'#e5222f',bloodLo:'#5a070d'});
const T4={gun:'#12181c',gun2:'#1a2227',steel:'#9aa6ac',steelHi:'#dbe4e8',bone:'#e6ecee',red:'#c8101e',redHi:'#e5222f',redLo:'#5a070d',manila:'#d9c9a0',manilaLo:'#bfae84',ink:'#1b1a17',wall:'#0b1013'};
// brushed steel: fine horizontal grain, baked once into a tile
let STP4=null;
function steelPat(){if(STP4)return STP4;const c=document.createElement('canvas');c.width=96;c.height=24;const x=c.getContext('2d');
 for(let i=0;i<24;i++){x.fillStyle='rgba(255,255,255,'+(sr(i*7+3)*.055).toFixed(3)+')';x.fillRect(0,i,96,1)}
 for(let i=0;i<44;i++){x.fillStyle='rgba(0,0,0,'+(sr(i+90)*.12).toFixed(3)+')';x.fillRect(sr(i+10)*96,sr(i+50)*24,6+sr(i+30)*40,1)}
 return STP4=gMain.createPattern(c,'repeat')}
function rivet4(cx,cy,r,hi){g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.arc(cx,cy+.7,r,0,7);g.fill();g.fillStyle=hi||'#5d6a71';g.beginPath();g.arc(cx,cy,r*.82,0,7);g.fill();g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.arc(cx-r*.25,cy-r*.28,r*.3,0,7);g.fill()}
function guShadow(x,y,w,h,r,a,c){c=c||'0,0,0';
 g.fillStyle='rgba('+c+','+(.2*a).toFixed(3)+')';rr(x-1,y+2,w+2,h+3,r+1);g.fill();
 g.fillStyle='rgba('+c+','+(.32*a).toFixed(3)+')';rr(x,y+3,w,h,r);g.fill()}
function guDrips(){}   // no drips on plates any more: the blood on this screen is deliberate, not wallpaper
// a steel plate: flat gunmetal, a hairline of light on its top edge, grain, two rivets on the longer ones
function buPlate(x,y,w,h,r,a,hi,thin){
 r=Math.min(3.5,h*.16);const lit=!!hi;
 guShadow(x,y,w,h,r,a);
 g.fillStyle=lit?'rgba(42,19,22,'+a+')':'rgba(19,26,31,'+a+')';rr(x,y,w,h,r);g.fill();
 if(h>=14){g.save();rr(x,y,w,h,r);g.clip();
  if(h>=20){g.globalAlpha=lit?.5:.8;g.fillStyle=steelPat();g.fillRect(x,y,w,h);g.globalAlpha=1}
  g.fillStyle='rgba(222,232,236,'+(lit?.16:.1)+')';g.fillRect(x,y,w,1);
  g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x,y+h-1,w,1);
  if(thin!==2&&w>=96&&h>=28){rivet4(x+h*.26,y+h*.5,Math.max(1.6,h*.05),lit?'#8a3a40':null);rivet4(x+w-h*.26,y+h*.5,Math.max(1.6,h*.05),lit?'#8a3a40':null)}
  g.restore()}
 if(lit){g.strokeStyle='rgba(229,34,47,.62)';g.lineWidth=1.2;rr(x+.6,y+.6,w-1.2,h-1.2,r);g.stroke()}}
// the red plate: the one thing on a screen worth doing
function buRed(x,y,w,h,r,hv,thin,zn){
 r=Math.min(3.5,h*.16);
 guShadow(x,y,w,h,r,1,'60,0,6');
 g.fillStyle=hv?T4.redHi:T4.red;rr(x,y,w,h,r);g.fill();
 g.save();rr(x,y,w,h,r);g.clip();
 g.globalAlpha=.35;g.fillStyle=steelPat();g.fillRect(x,y,w,h);g.globalAlpha=1;
 g.fillStyle='rgba(255,210,210,.28)';g.fillRect(x,y,w,1);g.fillStyle='rgba(60,0,6,.55)';g.fillRect(x,y+h-1,w,1);
 if(w>=96&&h>=28){rivet4(x+h*.26,y+h*.5,Math.max(1.6,h*.05),'#7a1018');rivet4(x+w-h*.26,y+h*.5,Math.max(1.6,h*.05),'#7a1018')}
 g.restore()}
function gpanel(x,y,w,h,a,r,ac){r=Math.min(r||8,4);a=a==null?.85:a;
 {const mt=g.getTransform(),sc=Math.hypot(mt.a,mt.b),RS=sc<=1?1:sc>3?3:Math.round(sc*2)/2,wr=Math.round(w*2)/2,hr=Math.round(h*2)/2,aq=Math.round(a*50)/50;
  enp('GP'+wr+'|'+hr+'|'+aq,-4,-4,wr+10,hr+14,RS,()=>{buPlate(0,0,wr,hr,r,aq,null,2)},x,y)}
 if(ac){const pu=.5+.5*Math.sin(performance.now()*.0032);g.save();g.strokeStyle=ac;g.globalAlpha=.55+pu*.4;g.lineWidth=1.5;rr(x+.75,y+.75,w-1.5,h-1.5,r);g.stroke();g.restore()}}
// bars: a dark slot, a flat fill, a ghost of what was just lost, ticks at the quarters
function bar(x,y,w,h,f,c){const qbig=h>=12;
 {const mt=g.getTransform(),sc=Math.hypot(mt.a,mt.b),RS=sc<=1?1:sc>3?3:Math.round(sc*2)/2,wr=Math.max(4,Math.round(w));
  enp((qbig?'BN4':'Bs4')+wr+'|'+h,-3,-3,wr+6,h+(qbig?9:6),RS,()=>{
   g.fillStyle='rgba(0,0,0,.4)';rr(0,1.5,wr,h,2);g.fill();
   g.fillStyle='#070b0d';rr(0,0,wr,h,2);g.fill();
   g.fillStyle='rgba(222,232,236,.08)';g.fillRect(0,0,wr,1);
   if(qbig){g.fillStyle='rgba(222,232,236,.12)';for(let i=1;i<4;i++)g.fillRect(Math.round(wr*i/4)-.5,2,1,h-4)}
  },x,y)}
 f=clamp(f,0,1);
 if(!qbig){if(f>.01){g.fillStyle=c;rr(x,y,Math.max(2,w*f),h,2);g.fill()}return}
 const T=performance.now()*.001;if(f<HPGF-.0015)HPGT=T;HPGF=f;
 if(f>HPGV)HPGV=f;else if(f<HPGV&&T-HPGT>.26)HPGV=Math.max(f,HPGV-(HPGV-f)*.14-.005);
 if(HPGV>f+.004){g.fillStyle='rgba(230,236,238,'+(.5-Math.min(.3,(T-HPGT)*.15)).toFixed(3)+')';rr(x,y,Math.max(2,w*HPGV),h,2);g.fill()}
 if(f>.004){g.fillStyle=c;rr(x,y,Math.max(3,w*f),h,2);g.fill();g.fillStyle='rgba(255,255,255,.2)';g.fillRect(x+1,y+1,Math.max(1,w*f-2),1)}}
function ctext(t,x,y,s,c,mw,ff){s=Math.round(s*2)/2;g.font=(ff?'':'bold ')+s+'px '+(ff||FF);g.textAlign='center';mw=mw||VW-24;c=c||'#fff';const dk=darkHex(c),lw=dk?0:Math.max(1.5,s*.11);g.fillStyle=c;
 if(txDraw(t,x,y,lw,mw))return;if(!dk){g.lineJoin='round';g.lineWidth=lw;g.strokeStyle=INK;g.strokeText(t,x,y,mw)}g.fillStyle=c;g.fillText(t,x,y,mw)}
function fm(t,x,y,mw){if(txDraw(t,x,y,2.2,mw||0))return;g.lineJoin='round';g.lineWidth=2.2;g.strokeStyle=INK;g.strokeText(t,x,y,mw);g.fillText(t,x,y,mw)}
function ft(t,x,y){if(txDraw(t,x,y,2.2,0))return;g.lineJoin='round';g.lineWidth=2.2;g.strokeStyle=INK;g.strokeText(t,x,y);g.fillText(t,x,y)}

// ---------- the DOM screens (online lobby, room browser, name box): same morgue skin, flat steel plates, one red button ----------
(function(){const s=document.createElement('style');s.id='v204css';s.textContent=`
#olUI,#lbEd{--bone:#e6ecee;--cream:#dfe7ea;--mut:#97a3a9;--redH:#e5222f;--line:rgba(160,174,180,.38);--gold:#d9c9a0;--grn:#a9c9b0;--amb:#d9c9a0;--card:rgba(19,26,31,.97)}
#lbEd{background:rgba(3,6,8,.82)}
#lbEd .lbc{border-radius:3px;border:1px solid rgba(160,174,180,.35);background:#12181c;box-shadow:0 1em 3em rgba(0,0,0,.75),inset 0 1px 0 rgba(222,232,236,.1)}
#lbEd input,.rp-me .nin,.cd,.hs .rin{border-radius:3px;background:#070a0c;color:#e6ecee;border:1px solid rgba(160,174,180,.4);box-shadow:none}
#lbEd input:focus,.rp-me .nin:focus,.cd:focus,.hs .rin:focus{border-color:#e5222f;box-shadow:none}
.rp{background:radial-gradient(90% 55% at 50% -10%,rgba(150,185,200,.1),transparent 62%),#070a0c}
.rp-dr{display:none}
.rp-ti h1{text-shadow:none;letter-spacing:.05em}
.rp-st{color:#d9c9a0;text-shadow:none}
.gb{border-radius:3px;border:1px solid rgba(160,174,180,.32);background:#141b20;color:#dfe7ea;font-weight:700;letter-spacing:.05em;text-shadow:none;box-shadow:inset 0 1px 0 rgba(222,232,236,.1),0 .1em .5em rgba(0,0,0,.5)}
.gb:hover{border-color:#e5222f;filter:none;background:#1a2227}
.gb:active{transform:translateY(1px);box-shadow:none}
.gb.pri{border-color:#e5222f;background:#c8101e;color:#fff;text-shadow:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 .1em .5em rgba(0,0,0,.5)}
.gb.pri:hover{background:#e5222f}
.gb.pri:active{box-shadow:none}
.gb.pri.busy{background:#8c0a14}
.gb.gh{background:transparent;border-color:rgba(160,174,180,.3)}
.gb.sm,.gb.xl,.gb.lg{border-radius:3px}
.ch{border-radius:3px;background:rgba(255,255,255,.05);border-color:rgba(160,174,180,.3);color:#dfe7ea}
.ch.g{color:#a9c9b0;border-color:rgba(169,201,176,.4);background:rgba(169,201,176,.08)}
.ch.y{color:#d9c9a0;border-color:rgba(217,201,160,.45);background:rgba(217,201,160,.08)}
.rp-me,.rp-r,.lb-h,.hs{border-radius:3px;border:1px solid rgba(160,174,180,.3);box-shadow:none}
.rp-me{border-color:rgba(217,201,160,.45)}
.rm,.sl,.js{border-radius:3px;border:1px solid rgba(160,174,180,.3);background:#141b20}
.rm:hover{border-color:#e5222f}
.rm .go{border-radius:3px;background:#c8101e;border:1px solid #e5222f;text-shadow:none}
.cc{border-radius:3px;border:1px dashed rgba(217,201,160,.7);background:rgba(217,201,160,.08);color:#d9c9a0}
.sl.me{border-color:#d9c9a0;background:#1a1d1a;box-shadow:none}
.sl.me .t b,.rp-me .nm b,.lb-h .rn{color:#d9c9a0}
.js{border-color:rgba(217,201,160,.5);background:#1a1d1a}
.js .t{color:#cfd7d9}
.vsn b,.js .t b,.js .go{color:#d9c9a0}
.av{border-radius:3px;background:var(--c,#aab6bb);border:1px solid rgba(255,255,255,.25);box-shadow:none}
.sk{border-radius:3px}
/* ---- 1 v 1 (MULTIPLAYER RAMPAGE): one ONLINE plate, the rules on a manila tag, the rival card while it searches ---- */
#olV .vsw{width:min(26em,100%);gap:.7em}
.rp-me .av.vi{display:grid;place-items:center;width:2.4em;height:2.4em;background:#d9c9a0;color:#1b1a17;border:0;border-radius:2px;font:800 1.15em/1 GRDisplay,Impact,sans-serif}
#olV .rp-me{background:#12181c;border-color:rgba(160,174,180,.3)}
#olV .rp-me .nm b{color:#e6ecee}
#olV .gb.xl{min-height:4.4em;justify-content:center;text-align:center}
#olV .gb.xl .tx b{font:800 1.7em/1 GRDisplay,Impact,sans-serif;letter-spacing:.06em}
#olV .gb.xl .tx small{opacity:.85;letter-spacing:.1em;text-transform:uppercase}
.vst{display:flex;gap:0;align-items:stretch;justify-content:stretch;font-size:1em}
.vst span{flex:1;text-align:center;padding:.6em .2em;background:#0d1114;border:1px solid rgba(160,174,180,.3);border-left-width:0;color:#e6ecee;font:800 1em/1 GRDisplay,Impact,sans-serif;letter-spacing:.09em}
.vst span:first-child{border-left-width:1px}
.wins{display:grid;grid-template-columns:auto repeat(4,1fr);align-items:stretch;background:#12181c;border:1px solid rgba(160,174,180,.3)}
.wins h4{margin:0;display:grid;place-items:center;padding:0 .8em;background:#c8101e;color:#fff;font:800 1.05em/1 GRDisplay,Impact,sans-serif;letter-spacing:.1em}
.wins div{padding:.5em .2em .45em;text-align:center;border-left:1px solid rgba(160,174,180,.22)}
.wins div:nth-of-type(1){border-left:0}
.wins b{display:block;font:800 1.5em/1 GRDisplay,Impact,sans-serif;color:#e6ecee}
.wins small{display:block;margin-top:.25em;font:700 .66em/1 GRLabel,sans-serif;letter-spacing:.14em;color:#97a3a9}
.vsn{position:relative;background:#d9c9a0;color:#1b1a17;padding:.75em 1em .8em;border-radius:2px;text-align:left;font-size:.9em;line-height:1.35;clip-path:polygon(0 0,100% 0,100% 100%,3% 100%,0 94%)}
.vsn i{display:block;font:normal 1.05em/1 GRHand,'Covered By Your Grace',cursive;color:#8c0a14;margin-bottom:.35em}
.vsn ol{margin:0;padding-left:1.2em}
.vsn li{margin:.12em 0}
.vsn b{color:#8c0a14}
@media (max-height:440px){.vsn{display:none}#olV .vsw{gap:.55em}}
#olCn .vsm{display:none;width:min(30em,94vw);flex-direction:column;gap:1em;align-items:stretch}
#olCn.vs .spin{display:none}
#olCn.vs .vsm{display:flex}
#olCn.vs #olCnT{font-size:1.1em;letter-spacing:.1em;color:#d9c9a0}
.vsl{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:.6em}
.vtag{position:relative;display:flex;flex-direction:column;justify-content:center;gap:.3em;min-height:5.8em;padding:1.2em .6em .8em;background:#d9c9a0;color:#1b1a17;text-align:center;clip-path:polygon(10% 0,90% 0,100% 16%,100% 100%,0 100%,0 16%)}
.vtag::before{content:'';position:absolute;top:.4em;left:50%;width:.7em;height:.7em;margin-left:-.35em;border-radius:50%;background:#12181c}
.vtag small{font:700 .68em/1 GRLabel,sans-serif;letter-spacing:.18em;color:rgba(27,26,23,.62)}
.vtag b{font:800 1.3em/1.05 GRDisplay,Impact,sans-serif;letter-spacing:.03em;color:inherit;overflow-wrap:anywhere}
.vtag.foe{background:#1a2227;color:#97a3a9;animation:vsp 1s ease-in-out infinite}
.vtag.foe small{color:#6d7a80}
.vtag.foe.found{background:#d9c9a0;color:#1b1a17;animation:vsf .32s ease-out}
.vtag.foe.found small{color:#8c0a14}
.vvs{font:800 2.1em/1 GRDisplay,Impact,sans-serif;color:#e5222f}
.vld{position:relative;width:4.6em;height:4.6em;margin:0 auto}
.vld i{position:absolute;inset:0;border-radius:50%;border:.3em solid transparent}
.vld i:nth-child(1){border-top-color:#e5222f;border-right-color:rgba(229,34,47,.35);animation:vsr 1s linear infinite}
.vld i:nth-child(2){inset:.75em;border-bottom-color:#aab6bb;border-left-color:rgba(170,182,187,.3);animation:vsr 1.7s linear infinite reverse}
.vld i:nth-child(3){inset:1.7em;border:0;background:#e5222f;animation:vsb 1s ease-in-out infinite}
.vsm.found .vld i{animation-play-state:paused;opacity:.3}
@keyframes vsr{to{transform:rotate(360deg)}}
@keyframes vsb{50%{transform:scale(.55);opacity:.6}}
@media (prefers-reduced-motion:reduce){.vld i,.vtag.foe{animation-duration:3.5s}}
.rp{font-size:clamp(12px,min(3.7vw,1.9vh + 8px),21px)}
@keyframes vsp{50%{opacity:.6}}
@keyframes vsf{from{transform:scale(.9) rotate(-2.5deg)}to{transform:none}}
`;document.head.appendChild(s)})();