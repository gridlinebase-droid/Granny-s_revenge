// =====================================================================================================================
// v204 TOE TAG, part 3: the goons. Funeral-black clothes, grey skin, sunken sockets with red pupils (red = threat), a toe tag on every belt,
// thinner outlines so the shapes read instead of the ink. Class tells that stay: mohawk (punk), red bandana (runner), swollen sores (bloater),
// cap (gunner), hard hat with a yellow band (heavy), hood and laser (sniper), brimmed hat (thug).
// =====================================================================================================================
let ENM4=0;
const ik0=window.ik,oe0=window.oe,limb0=window.limb,dEn0=window.drawEnemy0;
window.ik=function(f,w){ik0(f,ENM4?(w||2.4)*.6:w)};
window.oe=function(x,y,rx,ry,fill,w){oe0(x,y,rx,ry,fill,ENM4?(w||2.2)*.6:w)};
window.limb=function(x0,y0,x1,y1,w,col){if(!ENM4){limb0(x0,y0,x1,y1,w,col);return}
 g.lineCap='round';g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=w+2.2;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke()};
window.drawEnemy0=function(e){ENM4=1;try{dEn0(e)}finally{ENM4=0}};
function eyesA(ex,ey,y){
 g.fillStyle='#090c0e';g.beginPath();g.ellipse(ex-4,y+ey,3.1,3.5,0,0,7);g.ellipse(ex+4,y+ey,3.1,3.5,0,0,7);g.fill();
 g.fillStyle='#ff2a36';g.beginPath();g.arc(ex-4+ex*.35,y+ey+.3,1.6,0,7);g.arc(ex+4+ex*.35,y+ey+.3,1.6,0,7);g.fill();
 g.fillStyle='rgba(255,214,214,.9)';g.fillRect(ex-4.6+ex*.35,y+ey-.4,.8,.8);g.fillRect(ex+3.4+ex*.35,y+ey-.4,.8,.8);
 g.strokeStyle='#090c0e';g.lineWidth=1.8;g.lineCap='round';g.beginPath();g.moveTo(ex-7.5,y-4.4);g.lineTo(ex-1.4,y-2.2);g.moveTo(ex+7.5,y-4.4);g.lineTo(ex+1.4,y-2.2);g.stroke()}
// health bars: bone for a goon, red for an elite (red is for the thing that can kill you)
function ebar(e){const H=eH(e);if(e.cn>0){g.fillStyle='#ff4d4d';for(let i=0;i<e.cn;i++){g.beginPath();g.arc(e.x-(e.cn-1)*4+i*8,e.y-H-(e.el?32:22),2.8,0,7);g.fill()}}
 const w=clamp(20+e.mhp*.22,28,66),y=e.y-H-(e.el?12:10),c=e.el?'#e5222f':'#b9c4c8';bar(e.x-w/2,y,w,e.el?6:4,e.hp/e.mhp,c);if(e.el)ctext(e.mb?'BRUTE':'ELITE',e.x,y-3,e.mb?12:10,e.mb?'#ff5a4a':'#e6ecee');
 if(e.vl>0&&e.hk&&!MP){const f=clamp(1-e.vl/(e.vlM||1),0,1),yy=y-(e.el?24:15);bar(e.x-18,yy,36,6,f,f>.66?'#e5222f':'#b9c4c8');ctext('LOADING',e.x,yy-3,9,'#dfe7ea')}}
