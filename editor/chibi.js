// Shared character builder for Over the Counter. makeBuilder(THREE) returns {build(recipe), random(), OPTIONS, blank()}.
export const OPTIONS={
 skin:['#f6d7bd','#f0c8a8','#e6b58c','#d9a882','#c98e62','#a9714a','#8a5a3c','#5e3a26'],
 hairColor:['#1a1410','#3a2418','#6b4a2a','#a8703a','#c0532a','#e0c060','#d0d0d8','#f2f2f6','#e36fa8','#5c8fc9','#4fb08a','#8a5fd0'],
 hair:['short','long','bob','bun','ponytail','pigtails','braids','curly','afro','mohawk','balding','bald'],
 hat:['none','cap','toque','fedora','tophat','sunhat','headscarf','hood','headphones','helmet'],
 top:['tshirt','jumper','jacket','coat','dress','hoodie'],
 pattern:['plain','striped','spotted','checked'],
 color:['#e3574f','#f0954a','#f6c64a','#9fd6a6','#5cc3b4','#8fc3ee','#5c8fc9','#a67fd6','#ee8fb0','#fffdf7','#8a8a92','#3a3a4a','#7a5030','#2f6b4f'],
 pants:['#3f5b8c','#3a3a4a','#7a5aa6','#5a8a6a','#8a6a4a','#c9b89a','#2a2a30','#a04a4a'],
 shoes:['#3a2a22','#fffdf7','#e3574f','#2a2a30','#5c8fc9','#f6c64a'],
 height:['short','medium','tall'],build:['slim','medium','round'],
 expr:['smile','neutral','grumpy','worried'],brows:['none','thin','thick'],
 eye:['#1e1410','#5a3a1e','#3f6fa5','#3f8a5a','#7a7a86'],
 glasses:['none','round','square','sunglasses'],facial:['none','moustache','beard'],
 items:['backpack','handbag','tote','shopping','scarf','umbrella','stick','frame','sling','coffee','phone','newspaper','dog','plant','baguette','flowers','balloon','guitar','yogamat','skateboard','pizza','baby','parrot'],
 patience:['short','normal','long'],speed:['slow','normal','fast'],role:['customer','pharmacist']};
// one item per slot; 'both' also blocks 'hand'
export const SLOT={backpack:'back',guitar:'back',yogamat:'back',handbag:'sideL',newspaper:'sideL',skateboard:'sideL',tote:'sideR',baguette:'sideR',dog:'sideR',shopping:'hand',umbrella:'hand',stick:'hand',coffee:'hand',flowers:'hand',balloon:'hand',frame:'both',plant:'both',pizza:'both',sling:'armL',phone:'armL',scarf:'neck',baby:'chest',parrot:'shoulder'};
export const LABEL={tshirt:'T-shirt',tophat:'top hat',toque:'toque',sunhat:'sun hat',headscarf:'headscarf',shopping:'shopping bag',stick:'walking stick',frame:'walking frame',sling:'arm in sling',coffee:'coffee cup',phone:'phone at ear',dog:'small dog',plant:'houseplant',baguette:'baguette bag',guitar:'guitar case',yogamat:'yoga mat',pizza:'pizza box',baby:'baby carrier',balding:'balding',coat:'long coat'};
export function fixItems(items){const used={},out=[];for(const it of [...items].reverse()){const s=SLOT[it];if(!s||used[s])continue;if(s==='both'&&used.hand)continue;if(s==='hand'&&used.both)continue;if((s==='both'||s==='hand')&&false)continue;used[s]=1;out.unshift(it)}
 if(out.includes('sling')&&out.some(i=>SLOT[i]==='both'))return out.filter(i=>i!=='sling');return out}
export function blank(){return{id:'',first:'',last:'',role:'customer',patience:'normal',speed:'normal',height:'medium',build:'medium',stoop:false,skin:OPTIONS.skin[2],hair:'short',hairColor:OPTIONS.hairColor[1],hat:'none',hatColor:OPTIONS.color[0],top:'jumper',topColor:OPTIONS.color[5],pattern:'plain',pattern2:OPTIONS.color[9],pants:OPTIONS.pants[0],shoes:OPTIONS.shoes[0],expr:'smile',brows:'thin',wrinkles:false,freckles:false,eye:OPTIONS.eye[0],glasses:'none',facial:'none',nosering:false,items:[],accent:OPTIONS.color[0]}}
const pick=(a,r=Math.random)=>a[Math.floor(r()*a.length)];
export function randomGroup(c,grp,r=Math.random){
 if(grp==='body'){c.height=pick(OPTIONS.height,r);c.build=pick(OPTIONS.build,r);c.stoop=r()<.15;c.skin=pick(OPTIONS.skin,r)}
 if(grp==='hair'){c.hair=pick(OPTIONS.hair,r);c.hairColor=pick(OPTIONS.hairColor.slice(0,r()<.8?8:12),r)}
 if(grp==='hat'){c.hat=r()<.55?'none':pick(OPTIONS.hat.slice(1),r);c.hatColor=pick(OPTIONS.color,r)}
 if(grp==='clothes'){c.top=pick(OPTIONS.top,r);c.topColor=pick(OPTIONS.color,r);c.pattern=r()<.55?'plain':pick(OPTIONS.pattern.slice(1),r);c.pattern2=pick(OPTIONS.color.filter(x=>x!==c.topColor),r);c.pants=pick(OPTIONS.pants,r);c.shoes=pick(OPTIONS.shoes,r)}
 if(grp==='face'){c.expr=pick(OPTIONS.expr,r);c.brows=pick(OPTIONS.brows,r);c.wrinkles=r()<.25;c.freckles=r()<.2;c.eye=pick(OPTIONS.eye,r);c.glasses=r()<.6?'none':pick(OPTIONS.glasses.slice(1),r);c.facial=r()<.75?'none':pick(OPTIONS.facial.slice(1),r);c.nosering=r()<.1}
 if(grp==='items'){const n=r()<.3?0:r()<.7?1:2,it=[];for(let i=0;i<n;i++)it.push(pick(OPTIONS.items,r));c.items=fixItems(it);c.accent=pick(OPTIONS.color,r)}
 if(grp==='traits'){c.patience=pick(OPTIONS.patience,r);c.speed=pick(OPTIONS.speed,r)}
 return c}
export function randomAll(r=Math.random){const c=blank();for(const g of['body','hair','hat','clothes','face','items','traits'])randomGroup(c,g,r);return c}

export function makeBuilder(THREE){
 const SC={},TC={};
 const MS=c=>SC[c]||(SC[c]=new THREE.MeshStandardMaterial({color:c,roughness:.62,metalness:0}));
 const dark=(c,k=.78)=>'#'+new THREE.Color(c).multiplyScalar(k).getHexString();
 function patMat(c,p,c2){if(p==='plain')return MS(c);const k=c+p+c2;if(TC[k])return TC[k];const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.fillStyle=c;g.fillRect(0,0,128,128);g.fillStyle=c2;
  if(p==='striped')for(let y=0;y<128;y+=32)g.fillRect(0,y,128,14);
  if(p==='spotted')for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.beginPath();g.arc(x*32+(y%2?24:8),y*32+16,8,0,7);g.fill()}
  if(p==='checked'){g.globalAlpha=.55;for(let i=0;i<128;i+=32){g.fillRect(i,0,12,128);g.fillRect(0,i,128,12)}g.globalAlpha=1}
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,2);return TC[k]=new THREE.MeshStandardMaterial({map:t,roughness:.62})}
 const mesh=(geo,mat)=>{const m=new THREE.Mesh(geo,typeof mat==='string'?MS(mat):mat);m.castShadow=true;m.receiveShadow=true;return m};
 const add=(p,geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{const m=mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.set(sx,sy,sz);p.add(m);return m};
 const Sp=(r,w=14,h=12)=>new THREE.SphereGeometry(r,w,h),Cap=(r,l)=>new THREE.CapsuleGeometry(r,l,5,10),Cyl=(a,b,h,s=14)=>new THREE.CylinderGeometry(a,b,h,s),Box=(w,h,d)=>new THREE.BoxGeometry(w,h,d),Tor=(r,t,arc=Math.PI*2,rs=6,ts=18)=>new THREE.TorusGeometry(r,t,rs,ts,arc);
 const PI=Math.PI;
 function build(o){o=Object.assign(blank(),o);const items=fixItems(o.items||[]),has=i=>items.includes(i);
  const g=new THREE.Group(),body=new THREE.Group();g.add(body);
  const sy={short:.86,medium:1,tall:1.14}[o.height]||1,sx={slim:.86,medium:1,round:1.24}[o.build]||1;
  const longSleeve=!['tshirt','dress'].includes(o.top),topMat=patMat(o.topColor,o.pattern,o.pattern2),sleeve=longSleeve?MS(o.topColor):MS(o.skin);
  // legs
  const legs=[];for(const s of[-1,1]){const lg=new THREE.Group();lg.position.set(s*.12*sx,.32*sy,0);add(lg,Cap(.075,.16*sy),o.pants,0,-.14*sy,0);add(lg,Sp(.1,10,8),o.shoes,0,-.3*sy,.04,0,0,0,1,.6,1.4);body.add(lg);legs.push(lg)}
  const hipY=.42*sy,up=new THREE.Group();up.position.y=hipY;body.add(up);if(o.stoop)up.rotation.x=.24;
  const Y=y=>y*sy-hipY; // game-space y -> upper-local y
  const tor=add(up,new THREE.CapsuleGeometry(.22,.22*sy,6,14),topMat,0,Y(.62),0,0,0,0,sx,1,.85*sx);
  const fz=.19*sx; // front of torso
  if(o.top==='jacket'){add(up,Box(.1,.34*sy,.03),'#fffdf7',0,Y(.62),fz+.005);for(const s of[-1,1])add(up,Box(.07,.14,.03),dark(o.topColor,.85),s*.07,Y(.8),fz+.01,0,0,s*.5)}
  if(o.top==='coat'){add(up,Cyl(.25*sx,.3*sx,.42*sy,16),topMat,0,Y(.36),0,0,0,0,1,1,.88);for(let i=0;i<3;i++)add(up,Sp(.022,8,6),dark(o.topColor,.6),0,Y(.74-i*.13),fz+.02)}
  if(o.top==='dress'){add(up,Cyl(.2*sx,.36*sx,.46*sy,16),topMat,0,Y(.36),0,0,0,0,1,1,.9)}
  if(o.top==='hoodie'){add(up,Sp(.16,12,10),o.topColor,0,Y(.9),-.2,0,0,0,1.2,.8,.7);add(up,Box(.22,.1,.03),dark(o.topColor,.88),0,Y(.5),fz+.005);for(const s of[-1,1])add(up,Cyl(.008,.008,.14,5),'#fffdf7',s*.05,Y(.8),fz+.01)}
  if(o.role==='pharmacist'){add(up,new THREE.CapsuleGeometry(.235,.22*sy,6,14),'#fffdf7',0,Y(.62),-.01,0,0,0,sx,1,.84*sx);add(up,Cyl(.25*sx,.27*sx,.3*sy,16,1,true),'#fffdf7',0,Y(.38),0,0,0,0,1,1,.88);add(up,Box(.1,.42*sy,.04),topMat,0,Y(.6),fz+.02)}
  // arms
  const arms=[];for(const s of[-1,1]){const ag=new THREE.Group();ag.position.set(s*(.05+.22*sx),Y(.78),0);const am=o.role==='pharmacist'?MS('#fffdf7'):sleeve;add(ag,Cap(.065,.18*sy),am,0,-.14*sy,0);if(!longSleeve&&o.role!=='pharmacist')add(ag,Cap(.072,.04),o.topColor,0,-.05,0);add(ag,Sp(.075,10,8),o.skin,0,-.29*sy,0);ag.rotation.z=s*.18;up.add(ag);arms.push(ag)}
  const handY=-.29*sy,AL=arms[0],AR=arms[1];
  // head
  const head=new THREE.Group();head.position.y=Y(.84)+.38;up.add(head);add(head,Sp(.38,22,18),o.skin);
  const hc=o.hairColor,hat=o.hat,covers=['headscarf','hood'].includes(hat),topHat=['cap','toque','fedora','tophat','sunhat','helmet'].includes(hat);
  let hs=o.hair;if(topHat){if(['afro','curly','bun'].includes(hs))hs='short';if(hs==='mohawk')hs='bald'}
  const capHair=()=>add(head,new THREE.SphereGeometry(.405,22,16,0,PI*2,0,PI*.52),hc,0,.03,0,-.32);
  if(!covers){
   if(['short','long','bob','bun','ponytail','pigtails','braids','curly'].includes(hs))capHair();
   if(hs==='long')add(head,Cap(.3,.3),hc,0,-.2,-.12,0,0,0,1.2,1,.8);
   if(hs==='bob')add(head,Cap(.33,.08),hc,0,-.06,-.1,0,0,0,1.2,1,.86);
   if(hs==='bun')add(head,Sp(.15,12,10),hc,0,.4,-.12);
   if(hs==='ponytail'){add(head,Sp(.09,10,8),hc,0,.12,-.4);add(head,Cap(.08,.3),hc,0,-.1,-.5,.35)}
   if(hs==='pigtails')for(const s of[-1,1]){add(head,Sp(.07,8,8),hat==='none'?'#e3574f':hc,s*.37,.1,-.08);add(head,Cap(.09,.2),hc,s*.47,-.06,-.08,0,0,s*.45)}
   if(hs==='braids')for(const s of[-1,1]){for(let i=0;i<5;i++)add(head,Sp(.07-i*.005,8,8),hc,s*.3,-.1-i*.1,-.22);add(head,Sp(.04,8,6),'#f6c64a',s*.3,-.62,-.22)}
   if(hs==='curly')for(let i=0;i<9;i++){const a=i/9*PI*2;add(head,Sp(.14,10,8),hc,Math.cos(a)*.3,.24+Math.sin(i*1.7)*.05,Math.sin(a)*.3-.05)}
   if(hs==='afro')add(head,Sp(.47,20,16),hc,0,.2,-.12);
   if(hs==='mohawk')for(let i=0;i<7;i++){const a=-.75+i*.33;add(head,Sp(.1,10,8),hc,0,Math.cos(a)*.42,-Math.sin(a)*.42,0,0,0,.45,1.5,1.1)}
   if(hs==='balding')add(head,new THREE.SphereGeometry(.405,22,10,PI/2+1.0,PI*2-2.0,PI*.26,PI*.3),hc,0,.02,0,-.12);
  }
  // face
  const eyes=[];for(const s of[-1,1]){const iris=o.eye!==OPTIONS.eye[0];const e=new THREE.Mesh(Sp(.055,10,8),MS(iris?o.eye:'#1e1410'));e.scale.set(1,1.4,.5);e.position.set(s*.13,-.02,.35);head.add(e);
   if(iris){const p=new THREE.Mesh(Sp(.03,8,6),MS('#1e1410'));p.scale.set(1,1.3,.5);p.position.set(s*.13,-.02,.368);head.add(p)}
   const hl=new THREE.Mesh(Sp(.018,6,6),new THREE.MeshBasicMaterial({color:'#fff'}));hl.position.set(s*.13+.015,.02,.385);head.add(hl);
   const bl=new THREE.Mesh(new THREE.CircleGeometry(.06,12),new THREE.MeshBasicMaterial({color:'#f08a8a',transparent:true,opacity:.55}));bl.position.set(s*.22,-.12,.31);bl.rotation.y=s*.5;head.add(bl);
   if(o.brows!=='none'){const tilt=o.expr==='grumpy'?-s*.45:o.expr==='worried'?s*.4:0;add(head,Box(.1,o.brows==='thick'?.035:.018,.02),dark(hc==='#f2f2f6'||hc==='#d0d0d8'?'#9a9aa2':hc,.9),s*.13,.1,.36,-.15,0,tilt)}
   if(o.freckles)for(let i=0;i<4;i++){const f=new THREE.Mesh(new THREE.CircleGeometry(.011,6),new THREE.MeshBasicMaterial({color:dark(o.skin,.62)}));f.position.set(s*(.17+(i%2)*.05),-.09-(i>>1)*.035,.325-(i%2)*.012);f.rotation.y=s*.5;head.add(f)}
   if(o.wrinkles){add(head,Box(.07,.008,.01),dark(o.skin,.72),s*.24,-.04,.3,0,s*.6,s*.5);add(head,Box(.07,.008,.01),dark(o.skin,.72),s*.24,-.0,.3,0,s*.6,-s*.3)}
   if(o.glasses==='round')add(head,Tor(.08,.012,PI*2,6,16),'#2b1c14',s*.13,-.02,.37);
   if(o.glasses==='square')add(head,Tor(.095,.012,PI*2,4,4),'#2b1c14',s*.13,-.02,.37,0,0,PI/4);
   if(o.glasses==='sunglasses')add(head,Cyl(.085,.085,.02,16),'#1a1a22',s*.13,-.02,.37,PI/2);
   if(o.glasses!=='none')add(head,Box(.2,.012,.012),'#2b1c14',s*.3,-.01,.26,0,s*1.0,0);
  }
  if(o.glasses!=='none')add(head,Box(.07,.012,.012),'#2b1c14',0,-.01,.375);
  if(o.wrinkles)for(let i=0;i<2;i++)add(head,Box(.2,.008,.01),dark(o.skin,.72),0,.17+i*.045,.335-i*.02,-.45);
  const mc='#7a2f2a';
  if(o.expr==='smile')add(head,Tor(.065,.013,PI,6,12),mc,0,-.14,.345,.25,0,PI);
  if(o.expr==='neutral')add(head,Box(.09,.016,.012),mc,0,-.18,.335,.4);
  if(o.expr==='grumpy')add(head,Tor(.06,.013,PI,6,12),mc,0,-.23,.32,.5);
  if(o.expr==='worried')add(head,Tor(.028,.012,PI*2,6,12),mc,0,-.19,.335,.4);
  if(o.facial==='moustache')for(const s of[-1,1])add(head,Cap(.028,.07),hc,s*.06,-.115,.365,0,0,s*1.15);
  if(o.facial==='beard'){add(head,new THREE.SphereGeometry(.392,20,10,PI/2-1.75,3.5,PI*.6,PI*.4),hc);add(head,Cap(.03,.2),hc,0,-.115,.355,0,0,PI/2)}
  if(o.nosering)add(head,Tor(.022,.007,PI*2,5,10),'#f2c94c',.035,-.085,.372,0,.3,0);
  // headwear
  const hcol=o.hatColor,hd=dark(hcol,.75);
  if(hat==='cap'){add(head,new THREE.SphereGeometry(.415,20,10,0,PI*2,0,PI*.45),hcol,0,.04,0,-.2);add(head,Cyl(.2,.2,.03,16),hcol,0,.17,.42,.25,0,0,1,1,1.1);add(head,Sp(.03,8,6),hd,0,.45,-.07)}
  if(hat==='toque'){add(head,new THREE.SphereGeometry(.42,20,10,0,PI*2,0,PI*.5),hcol,0,.06,0,-.22);add(head,Tor(.4,.05,PI*2,8,22),hd,0,.1,-.02,PI/2-.22);add(head,Sp(.09,10,8),'#fffdf7',0,.5,-.1)}
  if(hat==='fedora'){add(head,Cyl(.56,.56,.03,24),hcol,0,.2,0,-.08);add(head,Cyl(.27,.3,.26,20),hcol,0,.34,0,-.08);add(head,Cyl(.305,.305,.06,20),'#2b1c14',0,.25,0,-.08)}
  if(hat==='tophat'){add(head,Cyl(.48,.48,.03,24),hcol,0,.22,0,-.06);add(head,Cyl(.28,.27,.5,20),hcol,0,.48,-.015,-.06);add(head,Cyl(.285,.285,.07,20),'#e3574f',0,.28,0,-.06)}
  if(hat==='sunhat'){add(head,Cyl(.7,.72,.025,28),'#ecd9a0',0,.2,0,-.1);add(head,Sp(.33,18,12),'#ecd9a0',0,.24,-.01,-.1,0,0,1,.7,1);add(head,Cyl(.335,.335,.06,20),hcol,0,.25,-.005,-.1)}
  if(hat==='helmet'){add(head,new THREE.SphereGeometry(.44,20,10,0,PI*2,0,PI*.5),hcol,0,.06,-.01,-.14,0,0,1,.86,1.14);for(const x of[-.16,0,.16])add(head,Box(.05,.04,.5),'#2a2a30',x,.4-Math.abs(x)*.5,-.04,-.14);for(const s of[-1,1])add(head,Box(.02,.3,.03),'#2a2a30',s*.37,-.12,.05,0,0,s*.1)}
  if(hat==='headphones'){add(head,Tor(.43,.03,PI,6,18),'#2a2a30',0,.02,0,0,0,0);for(const s of[-1,1])add(head,Cyl(.11,.11,.09,14),hcol,s*.41,-.02,0,0,0,PI/2)}
  if(covers){const col=hat==='hood'?o.topColor:hcol;add(head,new THREE.SphereGeometry(.425,22,12,0,PI*2,0,PI*.56),col,0,.03,0,-.36);add(head,Cap(.33,.24),col,0,-.2,-.12,0,0,0,1.18,1,.78);if(hat==='hood')add(head,Sp(.12,8,8),col,0,.3,-.36,0,0,0,1,1,1.3);else add(head,Sp(.1,8,8),col,0,-.36,.2,0,0,0,1.6,.7,1)}
  // items
  const ac=o.accent,paper='#e2c28f',tz=-.19*sx-.02;
  if(has('backpack')){add(up,Box(.36,.38,.17),ac,0,Y(.66),tz-.07);add(up,Box(.3,.12,.04),dark(ac,.8),0,Y(.56),tz-.17);for(const s of[-1,1])add(up,Box(.05,.3,.03),dark(ac,.7),s*.13,Y(.72),fz+.005)}
  if(has('guitar')){const gc='#2a2a30';add(up,Sp(.5,16,12),gc,0,Y(.5),tz-.07,0,0,0,.46,.54,.16);add(up,Sp(.5,16,12),gc,.03,Y(.82),tz-.07,0,0,0,.34,.38,.15);add(up,Box(.1,.6,.09),gc,.14,Y(1.22),tz-.07,0,0,-.25);add(up,Box(.04,.6,.02),ac,-.1,Y(.7),fz+.01,0,0,-.5)}
  if(has('yogamat')){add(up,Cyl(.075,.075,.56,14),ac,0,Y(.7),tz-.08,0,0,.95);add(up,Tor(.078,.012,PI*2,5,12),'#2a2a30',-.1,Y(.63),tz-.08,0,PI/2,.95);add(up,Box(.035,.6,.02),'#2a2a30',0,Y(.7),fz+.005,0,0,.6)}
  if(has('scarf')){add(up,Tor(.2,.07,PI*2,8,20),ac,0,Y(.9),.0,PI/2,0,0,1,1,.8);add(up,Box(.1,.26,.04),ac,.1,Y(.74),fz+.04,0,0,-.1)}
  if(has('baby')){add(up,Box(.3,.3,.13),ac,0,Y(.64),fz+.05);add(up,Sp(.115,12,10),'#f0c8a8',0,Y(.86),fz+.08);add(up,new THREE.SphereGeometry(.122,12,8,0,PI*2,0,PI*.5),'#fffdf7',0,Y(.87),fz+.075,-.4);for(const s of[-1,1]){add(up,Box(.045,.3,.03),dark(ac,.75),s*.14,Y(.78),fz+.0);add(up,Sp(.04,8,6),'#f0c8a8',s*.17,Y(.6),fz+.11)}}
  if(has('parrot')){const p=new THREE.Group();p.position.set(.2+.24*sx,Y(.92),.02);p.scale.setScalar(1.5);p.rotation.y=-.3;up.add(p);AR.rotation.z=.5;add(p,Sp(.08,10,8),'#3fae5a',0,.06,0,0,0,0,1,1.35,1);add(p,Sp(.06,10,8),'#3fae5a',0,.19,.03);add(p,new THREE.ConeGeometry(.025,.06,6),'#f6c64a',0,.18,.09,PI/2);add(p,Box(.05,.16,.02),'#e3574f',0,-.06,-.07,.5);for(const s of[-1,1])add(p,Sp(.012,6,6),'#1e1410',s*.035,.21,.075)}
  if(has('handbag')){add(AL,Box(.1,.16,.22),ac,-.02,handY-.16,0);add(AL,Tor(.07,.012,PI,5,10),dark(ac,.7),-.02,handY-.08,0,0,PI/2,0)}
  if(has('newspaper')){AL.rotation.z=-.05;add(up,Cyl(.06,.06,.4,10),'#e8e6df',-(.07+.25*sx),Y(.58),.06,PI/2);add(up,Cyl(.062,.062,.05,10),'#9a978c',-(.07+.25*sx),Y(.58),.1,PI/2)}
  if(has('skateboard')){AL.rotation.z=-.05;const b=new THREE.Group();b.position.set(-(.1+.24*sx),Y(.56),0);b.rotation.x=.25;up.add(b);add(b,Box(.035,.66,.19),ac);for(const y of[-.22,.22])for(const z of[-.07,.07])add(b,Cyl(.035,.035,.03,10),'#fffdf7',-.04,y,z,0,0,PI/2)}
  if(has('tote')){add(up,Box(.06,.3,.28),ac,.07+.25*sx,Y(.5),0);add(up,Box(.03,.36,.03),dark(ac,.75),.05+.24*sx,Y(.8),.05,0,0,.12)}
  if(has('baguette')){add(up,Box(.1,.26,.22),paper,.08+.25*sx,Y(.46),0);for(const z of[-.04,.05])add(up,Cap(.035,.4),'#d9a45a',.08+.25*sx,Y(.72),z,z*3,0,-.12)}
  if(has('dog')){AR.rotation.z=.5;const d=new THREE.Group();d.position.set(.1+.24*sx,Y(.6),.06);up.add(d);const dc='#c98e52';add(d,Cap(.09,.16),dc,0,0,0,PI/2);add(d,Sp(.09,10,8),dc,0,.07,.2);add(d,Sp(.04,8,6),'#fffdf7',0,.05,.28);add(d,Sp(.016,6,6),'#1e1410',0,.06,.315);for(const s of[-1,1]){add(d,Sp(.045,8,6),dark(dc,.7),s*.07,.13,.18,0,0,0,.6,1.2,1);add(d,Sp(.012,6,6),'#1e1410',s*.035,.1,.275)}add(d,Cap(.02,.08),dc,0,.06,-.2,-.8)}
  const raise=(a,x,z=null)=>{a.rotation.x=x;if(z!==null)a.rotation.z=z};
  if(has('shopping')){add(AR,Box(.22,.26,.12),paper,.02,handY-.2,0);add(AR,Tor(.06,.01,PI,5,10),'#fffdf7',.02,handY-.06,0)}
  if(has('umbrella')){const u=new THREE.Group();u.position.set(.03,handY,.04);AR.add(u);add(u,Cyl(.014,.014,.62,6),'#2a2a30',0,-.18,0);add(u,new THREE.ConeGeometry(.06,.46,10),ac,0,-.22,0,PI);add(u,Tor(.04,.014,PI,5,10),'#7a5030',.04,.13,0)}
  if(has('stick')){const u=new THREE.Group();u.position.set(.03,handY,.04);AR.add(u);const L=.36*sy+.12;add(u,Cyl(.022,.022,L,6),'#7a5030',0,-L/2+.04,0);add(u,Tor(.04,.02,PI,5,10),'#7a5030',.04,.04,0)}
  if(has('coffee')){raise(AR,-1.15);add(AR,Cyl(.06,.045,.14,12),'#fffdf7',0,handY-.03,.08,PI/2+.15);add(AR,Cyl(.062,.062,.03,12),'#7a5030',0,handY-.03,.16,PI/2+.15);add(AR,Cyl(.058,.052,.05,12),ac,0,handY-.03,.08,PI/2+.15)}
  if(has('flowers')){raise(AR,-1.0);const f=new THREE.Group();f.position.set(0,handY-.02,.06);f.rotation.x=PI/2-.5;AR.add(f);add(f,new THREE.ConeGeometry(.09,.26,10),'#fffdf7',0,.1,0,PI);[['#e3574f',0,.3,0],['#f6c64a',.07,.27,.03],['#ee8fb0',-.07,.27,.02],['#a67fd6',0,.26,-.07],[ac,.03,.26,.08]].forEach(([c,x,y,z])=>add(f,Sp(.055,8,6),c,x,y,z));add(f,Sp(.05,8,6),'#3fae5a',-.04,.21,-.05)}
  if(has('balloon')){raise(AR,-.5);const top=Y(.84)+.38+.95;add(up,Cyl(.006,.006,top-Y(.6),4),'#fffdf7',.12+.3*sx,(top+Y(.6))/2,.14);add(up,Sp(.24,18,14),ac,.12+.3*sx,top+.2,.14,0,0,0,1,1.15,1);add(up,new THREE.ConeGeometry(.04,.05,8),ac,.12+.3*sx,top-.06,.14)}
  if(has('phone')){AL.rotation.z=-2.85;AL.rotation.x=-.2;add(AL,Box(.05,.14,.02),'#2a2a30',.06,handY-.02,.03)}
  if(has('sling')){AL.rotation.x=-1.15;AL.rotation.z=.55;add(up,Box(.3,.2,.12),'#fffdf7',-.08,Y(.6),fz+.06,0,0,.12);add(up,Box(.04,.36,.03),'#fffdf7',.04,Y(.8),fz+.03,0,0,-.6)}
  const both=()=>{raise(AL,-1.15,.25);raise(AR,-1.15,-.25)};
  if(has('plant')){both();add(up,Cyl(.12,.09,.16,12),'#c96f4a',0,Y(.56),fz+.22);for(let i=0;i<6;i++){const a=i/6*PI*2;add(up,Sp(.09,8,6),i%2?'#3fae5a':'#2f8a4a',Math.cos(a)*.09,Y(.74)+(i%3)*.07,fz+.22+Math.sin(a)*.09,0,0,0,.7,1.5,.7)}}
  if(has('pizza')){both();add(up,Box(.5,.05,.5),'#e8d5ae',0,Y(.52),fz+.3);add(up,Cyl(.12,.12,.01,16),'#e3574f',0,Y(.548),fz+.3)}
  if(has('frame')){raise(AL,-.75,.1);raise(AR,-.75,-.1);const fr=new THREE.Group();fr.position.set(0,-hipY,.42);up.add(fr);const sc='#b8bcc6',H=.62*sy;for(const s of[-1,1]){for(const z of[-.14,.14])add(fr,Cyl(.02,.02,H,6),sc,s*.26,H/2,z);add(fr,Cyl(.02,.02,.3,6),sc,s*.26,H,0,PI/2);add(fr,Cyl(.03,.03,.14,8),'#2a2a30',s*.26,H+.01,-.12,PI/2)}add(fr,Cyl(.02,.02,.52,6),sc,0,H*.7,.14,0,0,PI/2);fr.rotation.x=o.stoop?-.24:0}
  g.userData={legs,arms,body,head,up,t:Math.random()*10,speed:0,carry:false,recipe:o};return g}
 return{build,MS}}
