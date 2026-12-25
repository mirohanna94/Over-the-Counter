// The choices the character editor offers. The drawing itself is people.js, made from the game's own code.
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

