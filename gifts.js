function tint(hex,t){
 return '#'+hex.slice(1).match(/../g).map(v=>Math.round(parseInt(v,16)*(1-Math.abs(t))+255*Math.max(0,t)).toString(16).padStart(2,'0')).join('')
}
let serialGift=0
function poseStem(b,i){
 return 'translate(250 376) rotate('+Math.min(68,Math.max(-68,b.rot[i]||0))+') translate(0 '+(-Math.min(24,b.y[i]||0)*2.45+(i%2?23:0))+')'
}
function florist(b){
 let p=b.paper,r=b.bow,id='fl'+(++serialGift),url=n=>'url(#'+id+n+')'
 function gradient(n,c,levels,angle=0){return '<linearGradient id="'+id+n+'" gradientTransform="rotate('+angle+' .5 .5)">'+levels.map((t,i)=>'<stop offset="'+i/(levels.length-1)+'" stop-color="'+tint(c,t)+'"/>').join('')+'</linearGradient>'}
 let back=gradient('paper',p,[.72,.28,-.08,.52,.15,-.24],12)+gradient('fold',p,[-.29,.04,.6,.11,-.14],-20)+gradient('tail',r,[-.37,.2,.56,.05,-.2,.26,-.4],14)+gradient('bow',r,[-.32,.16,.56,.16,-.14,.24,-.25],70)+gradient('leaf','#577951',[-.35,.24,.04])
 function side(sign){return '<g transform="translate(250 0) scale('+sign+' 1)">'+
 '<path fill="'+url('paper')+'" stroke="#ffe9c3" d="M-10 410L-198 205L-104 94L33 205Z"/><path fill="#fff6e7" opacity=".84" d="M-8 400L-214 229L-178 160L27 254Z"/>'+
 many(4,i=>'<g transform="translate(0 384) rotate('+(-55+i*14)+')"><path d="M0 0Q-10 -150 0 -238" stroke="#608062" fill="none" stroke-width="3"/>'+many(6,j=>'<path transform="translate(-3 '+(-130-j*18)+') scale('+(j%2?1:-1)+' 1)" d="M0 0Q-41 -5 -33 -49Q5 -33 0 0" fill="'+url('leaf')+'"/>')+'</g>')+'</g>'}
 function wrapSide(s){return `<g transform="translate(250 0) scale(${s} 1)">
 <path d="M-46 390L-96 507L-48 502L-28 523L45 500L30 393Z" fill="${url('fold')}"/>
 <path d="M-50 398Q-124 357 -214 248Q-121 276 19 366L42 407Z" fill="${url('paper')}" stroke="#fff4d8" stroke-width="3"/>
 <path d="M-45 395L-173 265L-130 278L15 389" fill="#fff9ee" opacity=".58"/>
 <path d="M-44 395Q-112 364 -176 281Q-104 331 40 370L28 407Z" fill="${url('fold')}" stroke="#ffefd1" stroke-width="2"/>
 <path d="M-25 385L-63 494L-47 485L-32 510L-10 390" fill="#fff7e6" opacity=".36"/></g>`}
 function ribbon(s){return `<g transform="translate(250 389) scale(${s} 1) rotate(${s*5})">
 <path fill="${url('tail')}" d="M-6 -4C-65 24 -27 76 -119 100L-84 105L-83 130C-18 106 -49 55 10 10Z"/>
 <path fill="${tint(r,-.48)}" d="M-4 3Q-94 -64 -107 -1Q-89 37 -4 3"/>
 <path fill="${url('bow')}" stroke="${tint(r,.36)}" d="M-3 -8C-76 -80 -118 -55 -107 0C-82 -36 -34 18 -5 12Z"/>
 <path fill="${url('tail')}" d="M-107 0Q-94 34 -11 6Q-109 52 -107 0"/>
 <path d="M-12 0Q-38 -22 -76 -30Q-43 -18 -15 8" fill="${tint(r,-.35)}" opacity=".65"/>
 <path d="M-14 -6Q-51 -44 -85 -45" fill="none" stroke="#fff" opacity=".47" stroke-width="2"/></g>`}
 return `<div class="vase florist"><svg viewBox="0 0 500 550" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bó hoa của Thu Hoài"><defs>${back}</defs>${side(-1)+side(1)}
 ${b.ids.map((k,i)=>`<g data-stem="${i}" transform="${poseStem(b,i)}"><path d="M0 80Q-12 -122 0 -215" stroke="#557547" stroke-width="6" fill="none"/>${k===5||k===9?flower(k).replace('<svg ','<svg style="width:152px;height:216px" x="-76" y="-296" width="152" height="216" '):'<image x="-83" y="-294" width="166" height="180" href="'+art('item'+[8,9,10,11,12,12,13,14,15][k])+'"/>'}</g>`).join('')}
 <g pointer-events="none">${many(13,i=>'<g transform="translate(250 388) rotate('+((i-6)*8)+')"><path d="M0 0 Q-28 -86 0 '+(-132-22*Math.sin(i*3.7))+' Q27 -115 0 0" fill="'+url('leaf')+'"/><path d="M0 -25L0 -120" stroke="#cfe7a8" opacity=".38"/></g>')}
 ${many(7,i=>'<g transform="translate(250 385) rotate('+(i-3)*17+')"><path d="M0 0L0 -144" stroke="#879260" stroke-width="2"/>'+many(9,j=>'<circle cx="'+Math.sin(j*5)*22+'" cy="'+(-139+Math.cos(j*2)*18+Math.sin(i*4)*18)+'" r="'+(3+j%3)+'" fill="#fffaf1" stroke="#e9d3b1"/>')+'</g>')}
 ${wrapSide(1)+wrapSide(-1)}
 <g style="filter:drop-shadow(0 5px 4px #43102d55)"><rect x="199" y="374" width="102" height="28" rx="9" fill="${url('bow')}"/>${ribbon(1)+ribbon(-1)}<rect x="232" y="369" width="36" height="40" rx="12" transform="rotate(9 250 389)" fill="${url('tail')}"/></g></g></svg></div>`
}
async function saveFlowers(){
 const svg=$('.florist svg').cloneNode(true)
 svg.setAttribute('width',1000);svg.setAttribute('height',1100)
 await Promise.all([...svg.querySelectorAll('image')].map(async el=>{
 const pic=new Image();pic.src=el.getAttribute('href');await pic.decode()
 let cv=document.createElement('canvas');cv.width=pic.width;cv.height=pic.height;cv.getContext('2d').drawImage(pic,0,0);el.setAttribute('href',cv.toDataURL())
 }))
 let img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));await img.decode()
 let cv=document.createElement('canvas');cv.width=1080;cv.height=1350
 const c=cv.getContext('2d');c.fillStyle='#fff4ea';c.fillRect(0,0,1080,1350);c.fillStyle='#853551';c.textAlign='center';c.font='italic 66px Play';c.fillText(B,540,116);c.drawImage(img,40,104)
 c.font='34px N';let lines=[''];for(let word of (day.bundle.note||'Tặng em một chút mùa xuân.').split(' ')){if(c.measureText(lines.at(-1)+word).width>940&&lines.at(-1))lines.push('');lines[lines.length-1]+=word+' '}
 lines.forEach((l,i)=>c.fillText(l,540,1225+i*43,960));downloadGift(cv)
}
function downloadGift(c){let a=document.createElement('a');a.download='Thu-Hoai.png';a.href=c.toDataURL();a.click();pop(pic(a.href)+'<p>Em cũng có thể nhấn giữ ảnh để lưu.</p>')}
function cakeSurface(k){
 let d=['M110 353a250 180 0 1 0 500 0a250 180 0 1 0 -500 0Z','M167 185H553Q600 185 600 228V475Q600 520 550 520H170Q120 520 120 475V228Q120 185 167 185Z','M360 561C-139 324 256 70 360 252C464 70 859 324 360 561Z'][k.shape]||'M110 353a250 180 0 1 0 500 0a250 180 0 1 0 -500 0Z'
 return d
}
function cakeBase(k,card){
 let cv=document.createElement('canvas');cv.width=1440;cv.height=1520
 let g=cv.getContext('2d');g.scale(2,2)
 const grad=(a,b,c,d,...colors)=>{let v=g.createLinearGradient(a,b,c,d);colors.forEach((s,i)=>v.addColorStop(i/(colors.length-1),s));return v}
 function fill(path,color){g.fillStyle=color;g.fill(path)}
 function oval(x,y,w,h,c){let path=new Path2D();path.ellipse(x,y,w,h,0,0,7);fill(path,c)}
 if(card){
 g.fillStyle=grad(0,0,720,760,'#ffebeb','#fff7ec','#f2d5d2');g.fillRect(0,0,720,760)
 g.fillStyle='#823854';g.textAlign='center';g.font='italic 44px Play';g.fillText(B,360,71)
 g.strokeStyle='#c29058';g.lineWidth=1;for(let s of [-1,1]){g.beginPath();g.moveTo(360+s*210,56);g.lineTo(360+s*280,56);g.stroke()}
 }
 g.save();g.shadowColor='#61243955';g.shadowBlur=52;g.shadowOffsetY=27;oval(360,464,317,223,'#be8551');g.restore()
 oval(360,456,317,223,grad(40,460,680,490,'#b77548','#fffce4','#d0a261','#ffeaac','#ad6e46'))
 oval(360,455,311,216,'#fff9ef');oval(360,454,296,205,'#d7a768');oval(360,454,294,203,'#fff8ed')
 function tier(d,c,h,num){
 let path=new Path2D(d),edge=document.createElementNS('http://www.w3.org/2000/svg','path');edge.setAttribute('d',d)
 let length=edge.getTotalLength(),side=grad(110,0,610,0,...[-.35,-.11,.22,.09,-.04,-.18,-.41].map(i=>tint(c,i)))
 g.save();g.translate(0,h+4);g.shadowBlur=34;g.shadowColor='#62162c88';fill(path,tint(c,-.3));g.restore()
 for(let j=h;j>0;j--){g.save();g.translate(0,j);fill(path,j>h-5?tint(c,-.31):side);g.restore()}
 function around(n,f){for(let i=0;i<n;i++){let {x,y}=edge.getPointAtLength(length*i/n);f(x,y,i)}}
 around(num*2,(x,y)=>{oval(x,y+h,9,7,'#94405a44');oval(x,y+h-2,8,7,grad(x-3,y+h-8,x+5,y+h+5,'white','#fff6df','#cb927e'))})
 let glaze=tint(c,.42)
 around(num,(x,y,i)=>{if(y<360)return;let t=12+12*(1+Math.sin(i*4.7));oval(x,y+3,16,t+3,'#63263832');oval(x,y,16,t,grad(x-14,y,x+15,y,tint(c,.18),glaze,tint(c,.22)))})
 fill(path,grad(220,169,425,543,tint(c,.76),glaze,tint(c,.24)))
 around(num,(x,y,i)=>{
 oval(x,y+6,21,14,'#7e2f4130')
 for(let j=0;j<9;j++){
 let a=j*.698+i,r=10-j*.52,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r*.73-j*.85
 g.save();g.translate(px,py);g.rotate(a+.72)
 oval(0,0,9,13,grad(-9,0,9,0,'#c98e81','#ffebd7','#fffef6','#e6baa8'));g.restore()
 }
 oval(x-1,y-7,7,6,'#fffbee')
 if(i%7===2){
 g.save();g.translate(x,y-9);g.rotate(.32*Math.sin(i))
 for(let m of [-1,1]){g.save();g.rotate(m*.92);oval(0,-14,6,14,grad(-5,-20,5,-10,'#406536','#bbce6c'));g.restore()}
 let berry=g.createRadialGradient(-5,-6,1,0,0,17);berry.addColorStop(0,'#ffb3a4');berry.addColorStop(.36,'#fa4851');berry.addColorStop(1,'#a00630');oval(0,0,14,14,berry);oval(-5,-6,3,2,'#fff9e8');g.restore()
 }else if(i%3===0)oval(x-2,y-8,5,5,grad(x-5,y-12,x+2,y-4,'#fff7cb','#edbd59','#985325'))
 })
 }
 if(k.shape>=4)for(let s of [-1,1]){
 g.save();g.translate(360+s*(k.shape===4?160:106),205);g.rotate(s*.26)
 let h=k.shape===4?67:106;oval(0,11,64,h,tint(k.color,-.28));oval(0,0,64,h,grad(-60,0,63,0,k.color,tint(k.color,.7),k.color));oval(0,4,40,h*.75,grad(0,-h,0,h,'#ce6276','#ffbaba','#fff5db'));g.restore()
 }
 tier(cakeSurface(k),k.color,103,42)
 if(k.shape===3)tier('M195 315a165 115 0 1 0 330 0a165 115 0 1 0 -330 0Z','#ffe4c9',69,28)
 if(k.shape>=4){
 for(let s of [-1,1]){oval(360+s*82,306,15,19,'#532b26');oval(356+s*82,299,5,5,'white');oval(360+s*120,339,29,14,'#f47f8c99')}
 oval(360,333,53,34,'#fff1da');oval(360,321,15,10,'#60362a');g.strokeStyle='#643228';g.lineWidth=4;g.stroke(new Path2D('M360 325v11q-9 15 -20 3M360 336q9 15 20 3'))
 }
 return cv
}
function iceCake(c,k,card){
 const g=c.getContext('2d'),key=[k.shape,k.color,card].join()
 if(c.baseKey!==key){c.base=cakeBase(k,card);c.baseKey=key}
 g.setTransform(c.width/720,0,0,c.height/760,0,0);g.clearRect(0,0,720,760);g.drawImage(c.base,0,0,720,760)
 for(let {i,x,y} of k.items){
 g.save();g.translate(x,y)
 if(i===18){let cream=g.createRadialGradient(-4,-5,1,0,0,14);cream.addColorStop(0,'white');cream.addColorStop(.68,'#fff1dc');cream.addColorStop(1,'#c88a7c');g.fillStyle=cream;g.beginPath();g.arc(0,0,14,0,7);g.fill()}
 else if(i===17){
 const wax=g.createLinearGradient(-10,0,10,0);['#bd315f','#fff1f1','#ec6090','#a62a55'].forEach((s,i)=>wax.addColorStop(i/3,s));g.fillStyle=wax;g.fillRect(-10,-36,20,82)
 g.strokeStyle='#fff6d9';g.lineWidth=5;for(let j=-24;j<46;j+=16){g.beginPath();g.moveTo(-10,j);g.lineTo(10,j-10);g.stroke()}
 g.fillStyle='#593425';g.fillRect(-2,-48,4,12)
 if(!k.out){g.shadowBlur=38;g.shadowColor='#ff912d';g.fillStyle='#ffa52e';g.fill(new Path2D('M0 -41Q-24 -45 5 -88Q4 -72 12 -63Q19 -42 0 -41'));g.fillStyle='#fffbe2';g.fill(new Path2D('M0 -42Q-12 -48 2 -69Q15 -43 0 -42'))}
 }else{g.shadowBlur=10;g.shadowOffsetY=7;g.shadowColor='#6a213e66';g.rotate(.15*Math.sin(x));g.drawImage(stock[i],-39,-39,78,78)}
 g.restore()
 }
 g.save();g.textAlign='center';g.font='italic 600 39px Play';g.fillStyle='#682b35';g.shadowColor='#fff9e9';g.shadowBlur=4;g.shadowOffsetY=2
 let lines=[k.note];if(k.note.length>15){let n=k.note.lastIndexOf(' ',Math.ceil(k.note.length/2)+2);if(n<5)n=Math.ceil(k.note.length/2);lines=[k.note.slice(0,n),k.note.slice(n).trim()]}
 lines.forEach((l,j)=>g.fillText(l,360,(k.shape===3?327:k.shape>=4?414:368)+42*(j-(lines.length-1)/2),k.shape===3?224:284));g.restore()
}
