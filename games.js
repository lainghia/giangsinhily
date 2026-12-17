function road(){
 show(heading('Trời lạnh quá…','Em có thể chạy về phía anh không?')+`<div class="road">${animal()}${animal(2)}</div><div id="meet"><progress max="100" value="100"></progress><p>Kéo bé thỏ về phía gấu, hoặc chạm để chạy nhé.</p>${btn('Chạy đến ôm anh','meet()')}</div>`)
 let b=$('.bunny'),r=$('.road'),drag=false,last=100
 b.onpointerdown=e=>{drag=true;b.setPointerCapture(e.pointerId)}
 b.onpointermove=e=>{if(!drag)return;let rect=r.getBoundingClientRect(),x=Math.max(20,Math.min(76,(e.clientX-rect.left)/rect.width*100-12))
 b.style.left=x+'%';$('progress').value=(x-20)*100/56
 if(Math.abs(last-x)>5){last=x;noise();burst(e.clientX,e.clientY,4);r.insertAdjacentHTML('afterbegin','<i style="left:'+(x+18)+'%"></i>')}
 if(x<25){drag=false;meet()}}
 b.onpointerup=b.onpointercancel=()=>drag=false;b.onclick=meet
}
function meet(){
 if(!$('.road'))return
 $('.road').outerHTML='<div class="together">'+pair(true)+'<i id="scarf"></i></div>';rain();ding()
 $('#meet').innerHTML='<p>Trời lạnh như này mà được ôm em thì thích biết mấy.</p>'+['Ôm anh một cái','Thơm anh một cái','Xoa đầu anh','Giận anh','Đòi anh mua trà sữa'].map((s,i)=>btn(s,'reactTo('+i+')')).join('')+'<p id="reply"></p>'
}
function reactTo(i){
 let el=$('.together .bear')
 $('#reply').innerHTML=(i===3?obj(5,'mini')+obj(4,'mini'):i===4?obj(4,'mini'):'')+['Ôm rồi là không cho buông đâu đấy!','Hệ thống Hiếu Nghĩa đã ngừng hoạt động vì quá hạnh phúc.','Ngoan thế này được xoa thêm lần nữa hong zạa','Anh xin lỗi em bé màaaa!','Dạ, có ngay một ly thêm thêm nhiều kem ạ!'][i]
 play(el,[{},...[[{translate:'25px',rotate:'20deg'}],[{filter:'saturate(2.8)'},{filter:'saturate(3)'},{rotate:'-88deg'}],[{scale:'1 .82'},{scale:'1 .99'},{scale:'1 .83'}],[{translate:'-70vw'},{translate:'-70vw'}],[{translate:'0 -35px'}]][i],{}],i===1?3200:1200);burst()
}
function jar(){
 show(heading('111 điều anh thích ở em','111 reasons why I love you')+'<button aria-label="Rút trái tim" onclick="draw(1)">'+obj(1)+'</button><p>111 ngày từ khi mình yêu nhau đến Giáng sinh đầu tiên. Mỗi ngày, anh cất vào đây một điều.</p>'+yes('Rút một lời','draw(1)')+btn('Rút 5 lời','draw(5)')+'<p><button id="history" onclick="historyList()">Xem lại · '+state.read.length+'/111</button></p>','Đo thử tình yêu')
}
function notes(ids){return ids.map(i=>'<p class="fine">♡　'+(i+1)+' / 111</p><p>'+reasons[i].replaceAll('\n','<br>')+'</p>').join('')}
function historyList(){pop('<h2>Những lời đã mở</h2>'+(notes([...state.read].reverse())||'<p>Em rút một trái tim trước nhé.</p>'))}
function draw(n){
 let list=reasons.map((_,i)=>i).filter(i=>!state.read.includes(i)),ids=[]
 if(!list.length)list=reasons.map((_,i)=>i)
 while(ids.length<n&&list.length){let i=list.splice(Math.floor(R()*Math.max(1,list.length-1)),1)[0];ids.push(i);if(!state.read.includes(i))state.read.push(i)}
 save();$('#history').textContent='Xem lại · '+state.read.length+'/111'
 play($('.obj'),[{}, {rotate:'-12deg'},{rotate:'17deg'},{}],400);noise();burst()
 after(()=>{pop(obj(2,'mini')+notes(ids)+yes('Thêm một lời','draw(1)'));play($('section'),[{transform:'scale(.15) rotate(-10deg)'},{}]);ding()},400)
}
function meter(){
 show(heading('Em có muốn biết anh yêu em bao nhiêu không?')+'<div class="machine"><div id="reading">0%</div><button class="hold" aria-label="Giữ ba giây">'+obj(2,'')+'</button><p>Đặt tay lên tim và giữ 3 giây</p></div><p class="fine">Chỉ là trò chơi thôi, máy không đọc dấu vân tay đâu.</p>')
 let prev=-1
 hold($('.hold'),f=>{let n=Math.floor(f*10);if(n===prev)return;prev=n;$('#reading').textContent=[0,10,30,70,99,100,150,500,999,9999,9999][n]+'%';$('.machine').classList.toggle('shake',n>5);tone(240+n*72,.38)},()=>{
 noise(.6,.35);$('.machine').innerHTML='<h2>ERROR 143</h2>Không thể đo được!<p>Lượng tình yêu của Hiếu Nghĩa dành cho '+B+' đã vượt quá giới hạn cho phép.</p>'+animal()+'<p>Thôi chịu rồi, máy nào đo nổi chờiiii</p>';after(()=>{$('.machine h2').textContent='∞';ding();rain()},2300)})
}
let toys=[],busy=false
const toySrc=i=>i===2?ch(1):i===7?ch(2):deco([4,7,2,5,6,2,7,2,3,12][i])
function claw(){
 busy=false;toys=C.vouchers.map((_,i)=>i).filter(i=>!state.won.includes(i))
 if(!toys.length)toys=C.vouchers.map((_,i)=>i)
 toys=toys.slice(0,5)
 show(heading('Gắp một cuộc hẹn','Nghĩa ♡ Hoài')+`<div class="machine arcade"><div class="glass"><div id="grab"><svg width="62" height="60" viewBox="0 0 60 60" fill="none" stroke="#965262" stroke-width="5" stroke-linejoin="round"><path d="M30 0V18L7 38L17 55M30 18L53 38L43 55"/><circle cx="30" cy="17" r="8" fill="#ffd89d"/></svg></div>${toys.map((n,i)=>`<button aria-label="Chọn thú ${i+1}" onclick="aim(${10+i*20})" style="left:${10+i*20}%">${pic(toySrc(n))}</button>`).join('')}</div><input type="range" min="10" max="90" value="50" oninput="aim(+this.value)" aria-label="Di chuyển cần gắp">${yes('Gắp!','grabToy()')}</div><p>Trượt cần hoặc chạm vào món em thích.</p>${btn('Túi phiếu hẹn · '+state.won.length,'bag()')}`)
 aim(10+20*Math.floor(toys.length/2))
 let g=$('.glass');g.onpointermove=e=>{if(e.buttons)aim(100*(e.clientX-g.getBoundingClientRect().left)/g.clientWidth)}
}
function aim(v){if(busy)return;let x=Math.max(10,Math.min(10+(toys.length-1)*20,v));$('#grab').style.left=x+'%';$('.arcade input').value=x}
function grabToy(){
 if(busy)return
 let i=Math.round(($('.arcade input').value-10)/20),n=toys[i];aim(i*20+10);busy=true;tone(310)
 let toy=all('.glass button')[i]
 play($('#grab'),[{translate:'0 0'},{translate:'0 126px',offset:.48},{translate:'0 126px',offset:.6},{translate:'0 0'}],1700)
 after(()=>{tone(590);play(toy,[{}, {translate:'0 -126px',opacity:.1}],730)},960)
 after(()=>{if(!state.won.includes(n))state.won.push(n);save();claw();ticket(n);ding()},1760)
}
function ticket(i){pop(`<div class="ticket"><small>NH · 0509 · ${String(i+1).padStart(3,'0')}</small>${pic(toySrc(i),'mini')}<h2>${C.vouchers[i]}</h2>Dành riêng cho ${B}<p><em style="color:#a73b5c">Hiếu Nghĩa ♡</em></p></div>`+yes('Lưu phiếu PNG','downloadCard('+i+')'))}
function bag(){pop('<h2>Túi phiếu hẹn</h2>'+(state.won.map(i=>btn(C.vouchers[i],'ticket('+i+')')).join('')||'Gắp một món quà để nhận phiếu nhé.'))}
let galleryPage=0
const gallerySize=6
function memoryWall(n){
 const count=C.memories.length,last=Math.max(0,Math.ceil(count/gallerySize)-1)
 galleryPage=Math.min(last,Math.max(0,n))
 const begin=galleryPage*gallerySize,stop=Math.min(begin+gallerySize,count)
 const wall=$('#memory-wall');if(!wall)return
 wall.innerHTML=C.memories.slice(begin,stop).map((p,j)=>`<button class="pol" onclick="photo(${begin+j})"><img class="real-photo" src="${p.src}" alt="" decoding="async" loading="lazy" draggable="false">${p.title}</button>`).join('')
 $('#gallery-count').textContent=(begin+1)+'–'+stop+' / '+count+' ảnh'
 $('#gallery-prev').disabled=!galleryPage
 $('#gallery-next').disabled=galleryPage===last
 if(!reduce)play(wall,[{opacity:.15,transform:'translateY(7px)'},{}],360)
}
function album(){
 show(heading('Những khoảnh khắc của chúng mình','Bảo tàng tình yêu')+
 '<div class="gallery-nav"><button class="btn" id="gallery-prev" aria-label="Trang ảnh trước" onclick="memoryWall(galleryPage-1)">←</button><span id="gallery-count" aria-live="polite"></span><button class="btn" id="gallery-next" aria-label="Trang ảnh sau" onclick="memoryWall(galleryPage+1)">→</button></div><div class="line" id="memory-wall"></div><p class="fine">'+C.memories.length+' khoảnh khắc anh muốn giữ mãi.</p>'+btn('Mở album','photo(0)')+btn('Những cuộc hẹn trong mơ','photo('+C.memories.length+')')+(C.video?'<video controls playsinline preload="none" src="'+C.video+'"></video>':''),'Ký một lời hẹn')
 memoryWall(galleryPage)
}
function photo(i){
 let a=C.photos;i=((i%a.length)+a.length)%a.length;let p=a[i],real=i<C.memories.length,first=real?0:C.memories.length,count=real?C.memories.length:a.length-C.memories.length
 const step=n=>first+((i-first+n+count)%count)
 if(real)collectPhoto(i);noise(.4)
 pop(`<button class="pol large" onclick="flip(this)"><span>${pic(p.src,real?'real-photo':'')}${p.title}<br>${p.date||''}</span><span hidden>${p.note}</span></button><p class="fine">Chạm để lật · Vuốt để chuyển ảnh</p>${btn('←','photo('+step(-1)+')')} ${i-first+1} / ${count} ${btn('→','photo('+step(1)+')')}`)
 if(real)$('section').insertAdjacentHTML('beforeend','<div>'+btn(day.images.includes(i)?'Gỡ khỏi tường':'Treo ở nhà','pinPhoto('+i+')')+btn('Trang trí ảnh','editPhoto('+i+')')+'</div>')
 let el=$('.large'),x;
 if(p.src.endsWith('/0.webp')){el.insertAdjacentHTML('beforeend','<i id="bite" aria-label="Bánh dâu"></i>');$('#bite').onclick=e=>{e.stopPropagation();e.target.classList.add('bit');noise();tone(520)}}
 play(el,[{transform:'perspective(700px) rotateY(72deg) scale(.75)'},{}])
 el.onpointerdown=e=>{x=e.clientX;if(e.target.id!=='bite')el.setPointerCapture(e.pointerId)};el.onpointerup=e=>{if(Math.abs(x-e.clientX)>40){e.preventDefault();photo(step(x>e.clientX?1:-1))}}
}
function flip(el){play(el,[{transform:'rotateY(90deg)'},{}],400);[...el.children].forEach(s=>s.hidden=!s.hidden);noise()}
function pen(c,ink,done){
 let g=c.getContext('2d'),down=false,points=[]
 function point(e){let r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]}
 c.onpointerdown=e=>{down=true;c.setPointerCapture(e.pointerId);points=[point(e)];g.beginPath();g.moveTo(...points[0]);g.lineWidth=ink?4:18;g.lineCap='round';g.strokeStyle='#883354';if(!ink)g.globalCompositeOperation='destination-out'}
 c.onpointermove=e=>{if(!down)return;let p=point(e);points.push(p);g.lineTo(...p);g.stroke()}
 c.onpointerup=c.onpointercancel=()=>{down=false;if(points.length>2)done(points)}
}
let signed=false
function contract(){
 signed=false
 show(`<div class="paper"><center>♡　♡　♡</center><h2>Hợp đồng yêu đương vô thời hạn</h2><p>Bên A · ${A}<br>Bên B · ${B}<br>Ngày bắt đầu · ${date}</p>${terms.map((s,i)=>`<p><b>Điều ${i+1}.</b> ${s}</p>`).join('')}<p><i>“${promiseText}”</i></p><center>${pair()}Vẽ một trái tim hay ký tên vui thôi nhé.<canvas id="sign" width="800" height="200"></canvas><div id="stamp"></div>${btn('Xóa nét','clearPen()')}${yes('Đóng dấu','seal()')}</center></div>`,'Mở tủ thư')
 pen($('#sign'),true,()=>signed=true)
}
function clearPen(){signed=false;$('#sign').width=800;$('#sign').style.pointerEvents='';$('#stamp').innerHTML=''}
function seal(){
 if(!signed)return toast('Em vẽ một nét vào ô trước nhé.')
 $('#sign').style.pointerEvents='none';$('.pair').classList.add('hug');rain();ding()
 $('#stamp').innerHTML='<div class="seal">♥</div><p>Xác nhận thành công!</p>'+yes('Lưu hợp đồng PNG','downloadCard(-2)')
}
async function downloadCard(i){
 let c=document.createElement('canvas'),g=c.getContext('2d'),end=i===-1,pact=i===-2,ticket=i>=0
 c.width=1080;c.height=pact?2250:end?1920:1250
 g.fillStyle='#fff3e9';g.fillRect(0,0,1080,c.height)
 async function imageAt(src,x,y,w,h){let a=new Image();a.src=src;await a.decode();g.drawImage(a,x,y,w,h)}
 g.textAlign='center';g.fillStyle='#883554'
 function line(s,y,n=44,f='N'){g.font=n+'px '+f;g.fillText(s,540,y,920)}
 try{
 if(end){await imageAt(bg(0),-975,0,3030,1920);g.fillStyle='#fff1d9';line('Merry Christmas, my love',276,66,'Play');line(B,426,89,'Play');await document.fonts.ready;let photo=new Image();photo.src=C.memories[day.images[0]??0].src;await photo.decode();let scale=Math.min(820/photo.width,820/photo.height),pw=photo.width*scale,ph=photo.height*scale;g.fillStyle='#fff9f1';g.fillRect(96,510,888,880);g.drawImage(photo,(1080-pw)/2,510+(880-ph)/2,pw,ph);g.fillStyle='#261748bd';g.fillRect(36,1400,1008,484);g.fillStyle='#fff1d9';line('Nghĩa ♡ Hoài',1540,84,'Play');line(date+'  —  ∞',1640);line('From your Nghĩa, with all my heart.',1770)}
 if(pact){line('Hợp đồng yêu đương vô thời hạn',144,66,'Play');line(A+'   ♡   '+B,240);line(date,320);g.textAlign='left';g.font='38px N';let y=440
 for(let [j,s] of [...terms,promiseText].entries()){let words=(j<7?'Điều '+(j+1)+'. ':'♡ ')+s,row='';for(let w of words.split(' ')){if(g.measureText(row+w).width>885){g.fillText(row,92,y);y+=53;row=''}row+=w+' '}g.fillText(row,92,y);y+=85}
 g.drawImage($('#sign'),140,1840,800,200);g.textAlign='center';line('♥   Nghĩa  &  Hoài   ♥',2160,50,'Play')}
 if(ticket){line('PHIẾU HẸN   ·   NH 0509 '+String(i+1).padStart(3,'0'),165);await imageAt(toySrc(i),320,235,440,440);line(C.vouchers[i],790,60,'Play');line('Dành riêng cho '+B,925);line('Hiếu Nghĩa ♡',1110,65,'Play')}
 g.strokeStyle=end&&day.bundle?hues[day.bundle.ids[0]]:'#e9ad95';g.lineWidth=4;g.strokeRect(36,36,1008,c.height-72)
 let a=document.createElement('a');a.download=(end?'Noel':pact?'Hop-dong':'Phieu-'+(i+1))+'-Nghia-Hoai.png';a.href=c.toDataURL('image/png');document.body.append(a);a.click();a.remove()
 if(!modal.open)pop(pic(a.href)+'<p>Nếu máy chưa tải, em nhấn giữ ảnh để lưu nhé.</p>');else $('section').insertAdjacentHTML('beforeend',pic(a.href))
 }catch{if(modal.open)modal.close();toast('Trình duyệt chặn xuất ảnh. Em thử mở bằng Safari hoặc Chrome nhé.')}
}


