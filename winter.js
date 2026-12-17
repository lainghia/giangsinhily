const day=state.christmas??={visits:[],beds:[null,null,null],basket:[],images:[],stars:[],light:true,weather:0}
const town=[17,8,21,23,11,29],labels=['Vườn hoa','Phòng ký ức','Tiệm bánh','Hồ trăng','Nhà mình','Chỗ hẹn'],points=[[15,35],[47,22],[79,30],[72,62],[26,57],[50,79]]
const done=()=>[day.bundle,day.images.length,day.cake,day.stars.length||state.wish,day.visits.includes(11),day.date]
const titleOf=i=>labels[town.indexOf(i)]||place(i)
const panorama=i=>({0:bg(4),8:bg(3),16:bg(0),17:art('work1'),21:art('work2'),23:art('work0'),29:bg(4)})[i]
function intro(){
 show('<div class="label">25 · 12 · 2026</div><h1>Giáng sinh đầu tiên<br>của <em>chúng mình</em></h1><div class="stage">'+animal(0)+'<div class="speech">Ơ, em đến sớm thế?</div></div><div class="ask">Hoài ơi, anh còn thiếu chút nứaa…<br><em>Cùng anh chuẩn bị nốt cho buổi hẹn này nhooo.</em></div>'+yes('Cùng anh chuẩn bị nhenn','beginDay()')+(day.visits.length||D.last!==16?btn('Về chỗ mình đang chơi','resumeTrip()'):'')+'<br><button class="quiet" onclick="go(1)">Mở khóa bằng ngày yêu nhau</button>','','hero')
 after(()=>$('.speech').textContent='Anh vẫn chưa chuẩn bị xong…',2100)
 after(()=>$('.speech').textContent='👉👈',5100)
}
function beginDay(){if(!ac)music(true);ding();go(16)}
function menu(){mapList()}
function mapList(){pop('<h2>Hẹn em đêm Giáng sinh</h2><p>Em muốn bắt đầu ở đâu nàa?</p><div class="menu">'+town.map((i,j)=>route(i,(done()[j]?'♥ ':'')+labels[j])).join('')+'</div>'+route(16,'Ngắm thị trấn')+btn('Sổ tay của gấu','journal()')+btn(reduce?'Bật chuyển động':'Giảm chuyển động','less()')+btn('Xóa tiến trình','resetData()'))}
function journal(){pop('<h2>Mấy việc gấu định làm</h2><p>'+['Cắm hoa lên bàn','Treo ảnh hai đứa','Nướng bánh','Thắp sao bên hồ','Sưởi ấm căn nhà','Đón em đến chỗ hẹn'].map((n,j)=>'<button class="journal" onclick="go('+town[j]+')">'+(done()[j]?'♥':'○')+'　'+n+'</button>').join('')+'</p><small>Thiếu vài món cũng được. Có em là đựt ♥️.</small><div id="wishBook"></div>'+btn('Mở hộp kỷ niệm','inventory()')+btn('Những trò của gấu','extras()'));$('#wishBook').textContent=state.wish?'Điều ước của em · '+state.wish:''}
function extras(){pop('<h2>Trong ngăn bàn của anh</h2>'+[3,5,9,10,6,7,18,22,25,26,19,20,28,4,2,24,32].map(i=>route(i)).join('')+btn('Túi đồ','inventory()'))}
let switching=0
function go(i,back=false){
 if(!Number.isInteger(i)||i<0||i>34)return
 let ticket=++switching
 let run=()=>{
 if(ticket!==switching)return
 if(town.includes(i)&&!day.visits.includes(i))day.visits.push(i)
 renderRoom(i,back)
 if(sc!==i)return
 let sky=$('#sky');sky.style.transform='';if(panorama(i)){sky.style.backgroundImage='url('+panorama(i)+')';sky.style.backgroundSize='cover';sky.style.filter='brightness('+(i===17?.82:i===16?.86:.63)+')'}
 if(i===0)new Image().src=art('map')
 if(i===16){document.querySelector('nav').innerHTML=btn('Sổ tay của gấu','journal()')+btn('Vào buổi hẹn','go(29)','yes')}
 else if(i>=2){$('nav').innerHTML='<button aria-label="Quay lại" onclick="backRoom()">↶</button><button onclick="go(16)">Thị trấn</button><button onclick="journal()">Sổ tay</button><button onclick="go(11)">Về nhà</button>'}
 if(i===8)memoryRoom()
 if(i===11)furnish()

 if([17,21,23].includes(i))$('#sky').style.filter='brightness(.38) blur(12px)'





 if(i===25&&day.bundle)$('.train').insertAdjacentHTML('beforeend',vase())
 if(i===13&&day.bundle)$('.paper').insertAdjacentHTML('beforeend','<p>À, bó hoa em gói ấy… anh xin ép một bông vào cuối lá thư này nhé.<br>Sau này nhìn lại, chắc hai đứa mình sẽ zui nhắm.</p>'+flower(day.bundle.ids[0],3))
 if(i>=2&&i!==16&&!reduce)play($('article'),[{opacity:0,translate:'0 9px'},{opacity:1,translate:'0 0'}],460)
 save()
 }
 if(!main.children.length||reduce||sc===i){run();return}
 modal.close()
 let img=new Image();img.src=panorama(i)||bg(backs[i]||0)
 const veil=document.createElement('div');veil.className='veil';document.body.append(veil)
 const fade=veil.animate([{opacity:0},{opacity:1}],{duration:300,fill:'forwards'})
 Promise.all([fade.finished,Promise.race([img.decode().catch(()=>{}),new Promise(r=>setTimeout(r,680))])]).then(()=>{try{run()}finally{veil.animate([{opacity:1},{opacity:0}],{duration:450,fill:'forwards'}).onfinish=()=>veil.remove()}})
}
function backRoom(){if(sc===17&&$('.workshop'))return gardenView();go(trail.pop()??16,true)}
const heartRoad='M50 79 Q42 72 26 57 Q14 47 15 35 C15 14 34 10 47 22 C60 7 81 14 79 30 Q84 46 72 62 Q65 71 50 79Z'
function roads(){return '<svg class="roadLight" viewBox="0 0 100 100"><path d="'+heartRoad+'" fill="none" pathLength="1"/></svg>'}
function island(){
 mapCamera()
 let land=$('#land');all('.pin,.portal').forEach(e=>e.remove())
 land.insertAdjacentHTML('beforeend',roads()+points.map(([x,y],j)=>'<button style="left:'+x+'%;top:'+y+'%" class="pin '+(done()[j]?'seen':'')+'" onclick="travel('+j+')"><i></i>'+labels[j]+'</button>').join(''))
 let j=done().findIndex(x=>!x)
 $('.mapTitle').innerHTML='<small>25 · 12 · 2026</small><strong>Thị trấn của hai đứa</strong><span>'+(j<0?'Về nhad với anh nhé ♥️':['Mình trồng vài bông hoa cho chiếc bàn cạnh cửa sổ nhen','Tường nhà còn trống. Em chọn một tấm ảnh nhaa','Anh xin nhận phần nếm thử bánh!','Mình ra hồ thắp vài vì sao nhó','Về nhà xem những thứ em vừa làm nào. Lét goo!!!','Anh giữ cho em chỗ cạnh cửa sổ rồi đếyy.'][j])+'</span>'
 walkTo(...(day.pos||[49,48]))
}
function walkTo(x,y){let w=$('#walk');if(!w)return;w.style.left=Math.max(11,Math.min(88,x))+'%';w.style.top=Math.max(14,Math.min(80,y))+'%';day.pos=[x,y];if(!reduce)play(w,[{translate:'-50% -70%'},{translate:'-50% -88%',offset:.3},{translate:'-50% -70%',offset:.5},{translate:'-50% -83%',offset:.7},{translate:'-50% -70%'}],640)}
function travel(j){
 if(lockTrip){timers.forEach(clearTimeout);return go(town[j])}lockTrip=true
 let [x,y]=points[j],l=$('#land');walkTo(x,y-3);tone(660);new Image().src=panorama(town[j])||bg(4)
 if(reduce)return go(town[j])
 l.style.transition='transform 1.22s cubic-bezier(.32,0,.24,1)';l.style.transform='scale(1.85) translate('+(50-x)+'%,'+(50-y)+'%)';l.style.setProperty('--a','0deg')
 after(()=>go(town[j]),940)
}
const varieties=['Hồng đỏ','Hồng phấn','Tulip','Hướng dương','Cúc trắng','Baby','Lavender','Cẩm tú cầu','Mẫu đơn','Lưu ly']
const hues=['#c42047','#f48ea6','#ff6d8c','#ffc830','#fffbe6','#fff','#a082e8','#9eb8f5','#f69fb5','#67b6ec']
const petals=['Có câu này chỉ ba chữ thôi mà lần nào nói với em anh cũng thấy hồi hộp. Anh yêu em.','Hoa này giống hai má anh lúc em nhìn anh lâu quá.','Em thử giữ bông này sát má xem. Ừ, anh chọn người cầm hoa.','Hướng dương tìm nắng, còn anh tìm em :v','Hôm nay chẳng cần có dịp gì đâu chỉ là anh muốn tặng em đóa hoa.','Anh thích những chuyện bé xíu em kể, nhờ chúng mà anh được ở trong ngày của em lâu hơn một chút.','Nếu hôm nay dài quá, tựa vào vai anh. Mình cứ ngồi im một lúc.','Từng cánh nhỏ xíu ghép thành cả một mùa hoa.','Anh định chọn bông đẹp nhất để tặng em, mà cuối cùng anh chỉ chọn được bông đẹp thứ hai.','Mai này nếu hai đứa bận rộn, mình vẫn nhớ dành cho nhau một buổi hẹn nhé.']
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function flower(k,s=3){
 if(s===3&&k!==5&&k!==9)return item([8,9,10,11,12,12,13,14,15][k],'stem')
 let color=hues[k],n=[16,14,5,23,19,5,6,4,25,5][k],cluster=[5,6,7,9].includes(k)
 function head(x,y,r){return '<g transform="translate('+x+' '+y+') scale('+r+')">'+many(n,j=>'<g transform="rotate('+(j*137.5)+')"><path class="petal" style="animation-delay:'+j*.022+'s" transform="scale('+(k===0||k===1||k===8?1-.64*j/n:1)+')" fill="'+(j%3?color:'url(#petal'+k+')')+'" fill-opacity="'+(j%3?1:.82)+'" stroke="'+color+'" d="M0 2 Q-'+(k===3||k===4?7:21)+' -16 '+(k===2?'-8 -32':'1 -24')+' Q'+(k===3||k===4?7:19)+' -14 0 2"/></g>')+'<circle r="'+(k===3?12:5)+'" fill="'+(k===3?'#7b4228':k<2?color:'#ffca55')+'"/></g>'}
 return '<svg viewBox="0 0 100 142" class="stem"><defs><radialGradient id="petal'+k+'" cy="100%" r="99%"><stop stop-color="'+color+'"/><stop offset="1" stop-color="#ffe6dc"/></radialGradient></defs><path d="M50 139Q42 100 50 '+[127,91,55,50][s]+'" stroke="#558039" stroke-width="4" fill="none"/>'+ (s?'<g class="leaf" fill="#66984c"><path d="M48 121Q19 119 14 91Q43 96 48 121"/><path d="M47 105 Q58 79 85 82Q77 105 47 105"/></g>':'<ellipse cx="50" cy="132" rx="6" ry="4" fill="#ffcf96"/>')+(s===2?'<ellipse cx="50" cy="52" rx="9" ry="14" fill="'+color+'"/>':s===3?cluster?many(14,j=>head(50+(k===6?(j%2?6:-6):Math.cos(j*2.4)*Math.sqrt(j)*7),k===6?17+j*4:46+Math.sin(j*2.4)*Math.sqrt(j)*7,k===6?.29:k===5?.24:.46)):head(50,43,1.42):'')+'</svg>'
}
function vase(b=day.bundle){if(!b)return obj(5,'fallback')
 return florist(b)}
let draft
function arrange(){if(!day.basket.length)return toast('Mình hái ít nhất một bông nhé.');draft={ids:[],rot:[],y:[],paper:'#f1acac',bow:'#ae2349',note:''};day.basket.slice(-5).forEach(k=>draft.ids.push(k));fan();bench()}
function fan(){draft.rot=draft.ids.map((_,j)=>(j-(draft.ids.length-1)/2)*Math.min(28,110/draft.ids.length))}
function bench(){show(heading('Gói hoa cho iemm','Chọn thêm hoa trong giỏ')+'<div class="workshop">'+vase(draft)+'</div><div class="sprigs">'+day.basket.map((k,j)=>'<button aria-label="'+varieties[k]+'" onclick="addStem('+j+')">'+flower(k)+'</button>').join('')+'</div>'+btn('Bớt cành','draft.ids.pop();draft.y.length=draft.ids.length;fan();bench()')+btn('Xoay cành','if(draft.ids.length){let j=draft.ids.length-1;draft.rot[j]=draft.rot[j]>=56?-60:draft.rot[j]+12;refreshVase()}')+btn('Nâng cành','lift()')+'<p>Giấy <input type="color" value="'+draft.paper+'" oninput="draft.paper=this.value;refreshVase()"> Nơ <input type="color" value="'+draft.bow+'" oninput="draft.bow=this.value;refreshVase()"></p><input maxlength="90" placeholder="Lời nhắn nhỏ" oninput="draft.note=this.value"><br>'+yes('Thắt nơ','tie()')+btn('Về vườn','gardenView()'),'','place');$('article input[maxlength]').value=draft.note;dragStems()}
function lift(){let j=draft.ids.length-1;draft.y[j]=((draft.y[j]||0)+5)%25;refreshVase()}
function refreshVase(){$('.workshop').innerHTML=vase(draft);dragStems()}
function addStem(j){let k=day.basket[j];if(draft.ids.filter(i=>i===k).length>=day.basket.filter(i=>i===k).length)return toast('Bông này đã nằm trong bó rồi.');draft.ids.push(k);fan();bench()}
function tie(){if(!draft.ids.length)return toast('Thêm một cành vào bó nhé.');day.bundle=structuredClone(draft);save();ding();show(heading('Tặng lại em này','Bó hoa hai đứa cùng làm nàa')+vase()+'<p>Em trồng hoa đẹp thật đấy… Nhưng anh vẫn thấy người trồng hoa xinh hơn♥️</p>'+route(11,'Mang hoa về nhà')+route(21,'Qua tiệm bánh')+btn('Lưu bó hoa','saveFlowers()')+btn('Gói lại','draft=structuredClone(day.bundle);bench()'),'','place')}
function memoryRoom(){
 $('article .fine').textContent='Em chọn ảnh treo lên tường nhé. Anh hứa sẽ treo thẳng. Còn nếu hơi nghiêng… thì tại anh mải nhìn em.'
 $('article').insertAdjacentHTML('beforeend','<div>'+yes('Làm trang ảnh','editPhoto(day.images[0]??0)')+route(20,'Xem phim cùng anh')+'</div>')
}
function pinPhoto(i){let j=day.images.indexOf(i);if(j<0)day.images.push(i);else day.images.splice(j,1);save();ding();photo(i)}
const pageData=i=>(day.pages??={})[i]??={ink:[],filter:0,paper:'#fff1df',angle:0,zoom:1,note:'',sticker:false}
const effects=['none','sepia(.65)','grayscale(1)','saturate(1.4)']
let pictures={}
async function paintPhoto(c,i){
 let d=pageData(i),p=C.memories[i],load=async s=>{let a=pictures[s]??=new Image();if(!a.src)a.src=s;await a.decode();return a}
 let [a,b,t]=await Promise.all([p.src,ch(1),ch(2)].map(load))
 let g=c.getContext('2d');g.fillStyle=d.paper;g.fillRect(0,0,640,800);g.save();g.beginPath();g.rect(26,26,588,619);g.clip();g.translate(320,335);g.rotate(d.angle*.01745);g.filter=effects[d.filter];let z=Math.min(588/a.width,619/a.height)*d.zoom;g.drawImage(a,-a.width*z/2,-a.height*z/2,a.width*z,a.height*z);g.restore()
 if(d.sticker){g.drawImage(b,12,514,140,155);g.drawImage(t,483,502,142,166)}
 g.fillStyle='#773750';g.font='italic 34px Play';g.textAlign='center';g.fillText(d.note||p.title,320,710,580);g.font='20px N';g.fillText('Nghĩa   ♡   Hoài     ·     25.12.2026',320,763)
 g.strokeStyle='#d84464';g.lineJoin=g.lineCap='round';g.lineWidth=6;for(let line of d.ink){g.beginPath();line.forEach(([x,y])=>g.lineTo(x,y));g.stroke()}
}
function editPhoto(i){
 modal.close();i=((i%C.memories.length)+C.memories.length)%C.memories.length;let d=pageData(i)
 show(heading('Một trang của hai đứa','Ảnh '+(i+1)+' / '+C.memories.length)+'<canvas class="studio" width="640" height="800"></canvas><small>Vẽ trực tiếp lên ảnh bằng ngón tay</small><div><input maxlength="48" placeholder="Ghi một dòng nhé"><input aria-label="Màu giấy" type="color" value="'+d.paper+'"></div><div class="tools">'+choice(['←','→','Xoay','Thu phóng','Màu ảnh','Gấu & Thỏ','Xóa nét','Lưu PNG','Treo ở nhà'],'pageTool')+'</div>'+route(8,'Về dây ảnh'),'','place')
 let c=$('.studio'),pen,redraw=()=>{save();paintPhoto(c,i)};redraw();noise(.26);play(c,[{transform:'perspective(850px) rotateY(-60deg)',opacity:.25},{}],540)
 let input=$('article input');input.value=d.note;input.oninput=()=>{d.note=input.value;redraw()};$('article input[type=color]').oninput=e=>{d.paper=e.target.value;redraw()}
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);if(d.ink.length>=36)d.ink.shift();d.ink.push(pen=[])}
 c.onpointermove=e=>{if(pen&&pen.length<300){let r=c.getBoundingClientRect();pen.push([Math.round((e.clientX-r.left)*640/r.width),Math.round((e.clientY-r.top)*800/r.height)]);paintPhoto(c,i)}}
 c.onpointerup=c.onpointercancel=()=>{pen=null;save()}
 window.pageTool=n=>{if(n<2)return editPhoto(i+(n?1:-1));if(n===2)d.angle=d.angle===12?-12:d.angle+6;if(n===3)d.zoom=d.zoom>=1.6?.8:d.zoom+.2;if(n===4)d.filter=(d.filter+1)%4;if(n===5)d.sticker=!d.sticker;if(n===6)d.ink.pop();if(n===7)return png();if(n===8){if(!day.images.includes(i))day.images.push(i);save();go(11);return}redraw()}
}
function icing(){
 bakery();$('article').insertAdjacentHTML('beforeend',btn('Bắt kem','frost()')+yes('Mang bánh về nhà','keepCake()')+btn('Nướng mẻ mới','day.step=0;day.baked=false;D.cake=null;day.recipe=null;kitchen()'))
 let c=$('.studio'),drag=c.onpointermove
 c.onpointermove=e=>{if(c.frost&&e.buttons){let r=c.getBoundingClientRect(),x=(e.clientX-r.x)*720/r.width,y=(e.clientY-r.y)*760/r.height;if(c.getContext('2d').isPointInPath(new Path2D(cakeSurface(D.cake)),x*2,y*2)&&D.cake.items.length<450){D.cake.items.push({i:18,x,y});paintGift()}}else drag(e)}
}
function frost(){let c=$('.studio');c.frost=!c.frost;toast(c.frost?'Vẽ kem lên bánh nhé. Chạm Bắt kem lần nữa để dừng.':'Em có thể kéo dâu và nến rồi.')}
function keepCake(){day.cake=structuredClone(D.cake);save();ding();show(heading('Anh nếm thử một tí thôi…','Bánh đã đặt trên bàn')+pair()+'<p>Ơ, sao em biết? Lau mũi giúp anh với!</p>'+route(11,'Về nhà')+route(23,'Ra hồ ngắm sao'),'','place');$('.pair .bear').classList.add('dab');$('.pair .bear').onclick=e=>{e.currentTarget.classList.remove('dab');$('.pair .bunny').classList.add('dab');$('article p').textContent='Giờ thì có hai đứa cùng dính kem rồi nè';burst()}}
function skyLines(){return '<polyline fill="none" stroke="#ffedb5" stroke-width=".45" points="'+day.stars.join(' ')+'"/>'+day.stars.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="1.1" fill="#fffbe2"/>').join('')}
let framePage=0
function frameStrip(){
 return day.images.slice(framePage*6,framePage*6+6).map((i,j)=>'<canvas width="640" height="800" style="rotate:'+(j%2?7:-6)+'deg" data-photo="'+i+'"></canvas>').join('')
}
function frameButton(){
 return day.images.length>6?btn('Đổi ảnh treo · '+(framePage+1)+'/'+Math.ceil(day.images.length/6),'cycleFrames()','frame-shelf'):''
}
function cycleFrames(){
 framePage=(framePage+1)%Math.max(1,Math.ceil(day.images.length/6))
 const shelf=$('.hanging');if(!shelf)return
 shelf.innerHTML=frameStrip();shelf.querySelectorAll('[data-photo]').forEach(c=>paintPhoto(c,+c.dataset.photo))
 all('.frame-shelf').forEach(b=>b.textContent='Đổi ảnh treo · '+(framePage+1)+'/'+Math.ceil(day.images.length/6))
 if(!reduce)play(shelf,[{opacity:.1},{}],350)
}
function piecesOfUs(){
 framePage=Math.max(0,Math.ceil(day.images.length/6)-1)
 return '<svg class="nightWindow" viewBox="0 0 100 100">'+skyLines()+'</svg><div class="hanging">'+frameStrip()+'</div><div class="flowersHere">'+vase()+'</div>'+(day.cake?'<canvas class="dessert" width="720" height="760"></canvas>':obj(9,'dessert'))
}
function fillKeepsakes(){
 all('[data-photo]').forEach(c=>paintPhoto(c,+c.dataset.photo))
 if(day.cake&&$('.dessert'))paintGift(day.cake,$('.dessert'))
}
function furnish(){
 let room=$('#room');room.insertAdjacentHTML('beforeend',piecesOfUs());fillKeepsakes()
 if(day.lamps?.length)room.insertAdjacentHTML('beforeend',item(6,'savedLamp'));if(day.lights)decorate();if(day.cover)blanket();if(day.top)$('#topper').classList.add('placed');if(day.closed)room.classList.add('closed');if(day.dim)room.classList.add('dim')
 room.addEventListener('click',rememberHome);room.addEventListener('pointerup',()=>after(rememberHome,20))
 $('.roomBtns').insertAdjacentHTML('beforeend',frameButton()+btn('Ngăn bàn','extras()')+route(22,'Thay đồ')+yes('Hẹn hò thôi','go(29)'))
 $('.roomBtns').addEventListener('click',rememberHome)
 msg(day.bundle?'Bó hoa em gói hợp với góc này ghê. Em thử bật dây đèn xem.':'Kéo chăn lên đắp cho hai đứa, hoặc thử mở rèm nhé.')
}
function rememberHome(){if(!$('#room'))return;Object.assign(day,{lights:!!$('#fairy i'),top:$('#topper').classList.contains('placed'),cover:$('#cover').classList.contains('covered'),closed:$('#room').classList.contains('closed'),dim:$('#room').classList.contains('dim')});save()}
function dinner(){
 show(heading('Em nhắm mắt lại một chút nhé…','Một cuộc hẹn cho hai người')+pair()+yes('Em nhắm rồi','openNight()')+route(16,'Chờ em một chút'),'','place')
}
function openNight(){
 day.date=true;save();$('#sky').style.filter='brightness(.34) blur(14px)'
 show('<div class="tableau">'+piecesOfUs()+pair(true)+'<div class="linen"></div><button class="candle" aria-label="Nến" onclick="fireHeart()"></button></div><div id="spoken" class="storyLine"></div>'+frameButton()+yes('Xem lại ngày hôm nay','replayDay()')+route(13,'Đọc thư anh'),'','place')
 fillKeepsakes();let el=$('.tableau');if(day.lamps?.length)el.insertAdjacentHTML('beforeend',item(6,'savedLamp'));if(day.lights)el.classList.add('litRoom');if(day.top)el.insertAdjacentHTML('beforeend',obj(12,'littleStar'))
 if(day.cover)el.insertAdjacentHTML('beforeend',obj(11,'blanketed'))
 noise(.25);after(()=>noise(.3),390);after(()=>{noise(.45);tone(523,2)},960)
 play(el,[{opacity:0,scale:1.12,filter:'brightness(0)'},{opacity:.4,filter:'brightness(.18)',offset:.44},{opacity:1,scale:1,filter:'brightness(1)'}],2700)
 play($('.tableau .bear'),[{translate:'-84% 0'},{translate:'0 0'}],2250)
 let lines=['Mở mắt đi em. Anh chuẩn bị chỗ này riêng cho hai đứa mình đấy.',day.bundle?'Bó hoa em vừa làm anh đặt trên bàn rồi. Em thấy đẹp hong?':'Anh đặt một bó hoa ở đây. Lần tới mình đi chọn hoa thật nhen.',day.cake?'Anh đợi em để cắt bánh cùng đấy. Anh hong ăn vụng đâu nhé!':'Hai cốc nóng, hai đứa mình. Chừng này là đủ ấm roài.',day.images.length?'Nhìn mấy tấm ảnh của hai đứa treo ở đây, tự nhiên anh muốn được gặp em quá.':'Em ngồi gần anh thêm chút nữa được không?', 'Anh làm cái này lâu hơn anh nghĩ, nhưng cứ tưởng tượng em mở ra rồi cười là anh lại muốn làm tiếp. Yêu Thu Hoài quáaaa']
 $('#spoken').textContent=reduce?lines.join(' '):lines[0]
 if(!reduce){let wait=0;lines.forEach((s,i)=>{if(i)after(()=>{if($('#spoken')){$('#spoken').textContent=s;play($('#spoken'),[{opacity:0},{}],580)}},wait);wait+=Math.max(4900,s.length*55+800)})}
}
function replayDay(){
 let list=[]
 for(let n of day.visits){
 if(n===17&&day.bundle)list.push([vase(),'Em gói hoa, còn anh gói con tim mình làm quà :v'+(day.bundle.note?' · '+day.bundle.note:'')])
 if(n===8)for(let i of day.images)list.push(['<canvas data-photo="'+i+'" width="640" height="800"></canvas>',pageData(i).note||C.memories[i].note])
 if(n===21&&day.cake)list.push(['<canvas class="dessert" width="720" height="760"></canvas>','Anh ăn miếng to nhé 😋'+(day.cake.note?' · '+day.cake.note:'')])
 if(n===23&&day.lamps?.length)list.push([item(6),'Mong điều ước em gửi lúc nãy sẽ thành hiện thực ạ.'+(day.lamps.at(-1).note?' · '+day.lamps.at(-1).note:'')])
 if(n===23&&day.stars.length)list.push(['<svg viewBox="0 0 100 74">'+skyLines()+'</svg>','Tối nay có cả một khoảng trời mang nét chữ của em.'])
 if(n===11)list.push([pic(bg(4)),'Anh mong có một ngày hai đứa cũng có một góc nhỏ của riêng mình như thế này ạ.'])
 }
 if(state.wish)list.push([pic(art(6)),state.wish])
 list.push([pair(true),'Xong ròi nà, cảm ơn em đã dành thời gian đi hết một vòng cùng anh.'])
 let ix=0,t
 function slide(j){
 clearTimeout(t);ix=j
 show('<div class="label">Giáng sinh của mình　'+(j+1)+' / '+list.length+'</div><div class="reprise">'+list[j][0]+'</div><p class="storyLine"></p>'+(j?btn('←','daySlide(-1)'):'')+(j<list.length-1?btn('→','daySlide(1)'):'')+yes('Mở thư của anh','go(13)'),'','place')
 $('.storyLine').textContent=list[j][1];fillKeepsakes();play($('.reprise'),[{opacity:.05,scale:.92},{}],850)
 if(!reduce&&j+1<list.length){t=setTimeout(()=>{if($('.reprise'))slide(j+1)},Math.max(5300,list[j][1].length*55+1000));timers.push(t)}
 }
 window.daySlide=n=>slide(ix+n);slide(0)
}
function reveal(){
 timers.forEach(clearTimeout);timers=[];$('#sky').style.filter='brightness(.62)'
 show('<div class="label">05 · 09 · 2026</div><h1>Nguyễn Thu Hoài</h1><div class="birdview">'+pic(art('map'),'terrain')+roads()+day.visits.map((id,i)=>{let [x,y]=points[town.indexOf(id)];return '<i style="left:'+x+'%;top:'+y+'%;animation-delay:'+i*.66+'s"></i>'}).join('')+'</div><p class="storyLine">Em có biết vì sao anh lại để em đi qua nhiều nơi như vậy không?</p>'+yes('Nhìn kỹ một chút','constellationEnd()'),'','place')
 play($('.birdview'),[{scale:1.6,opacity:0},{scale:1,opacity:1}],3000)
 if(!reduce)after(()=>{if($('.birdview'))constellationEnd()},6900)
}
function constellationEnd(){
 if(!$('.birdview'))return
 show('<div class="label">Anh yêu em</div><h1>Nguyễn Thu Hoài</h1><canvas class="heart"></canvas>'+yes('Gấp cuốn sổ lại','go(15)'),'','place')
 heart($('.heart'),true);ding();for(let i=0;i<9;i++)after(()=>burst(W*(.1+.8*R()),H*(.17+.5*R()),low?36:86,''),i*540)
}
function credits(){
 show('<h2>Cảm ơn em đã chơi đến tận đây cùng anh.</h2>'+animal()+'<p>Đã khám phá '+Math.round(day.visits.length/6*100)+'% thị trấn.</p><div id="ps"></div>'+btn('Giữ lại tấm thiệp','downloadCard(-1)')+btn('Xem '+C.memories.length+' tấm ảnh','end()')+route(16,'Về thị trấn'),'','place')
 after(()=>{if(!$('#ps'))return;play($('.bear'),[{translate:'-60% 0'},{translate:'5% 0'},{}],780);$('#ps').innerHTML='<h2>Còn nhiều điều anh muốn làm cho em mà một trang web không kể hết được.</h2><p>Để những ngày sau này anh từ từ làm cùng em nhaa bé.</p>'+pair(true)+(C.voice?yes('Nghe cuộc gọi','callLove()'):'');ding()},reduce?1:3300)
}
function dragStems(){all('.workshop [data-stem]').forEach((s,i)=>{let start
 s.onpointerdown=e=>{start=[e.clientX,e.clientY,draft.rot[i]||0,draft.y[i]||0];s.setPointerCapture(e.pointerId)}
 s.onpointermove=e=>{if(!start)return;draft.rot[i]=Math.max(-68,Math.min(68,start[2]+(e.clientX-start[0])*.5));draft.y[i]=Math.min(24,Math.max(-4,start[3]+(start[1]-e.clientY)*.4));s.setAttribute('transform',poseStem(draft,i))}
 s.onpointerup=s.onpointercancel=()=>start=null
})}


