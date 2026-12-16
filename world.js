const names=['Đảo tình yêu','Vườn hoa','Công viên','Lâu đài ký ức','Rạp phim','Tiệm bánh','Tiệm gấu bông','Hồ điều ước','Đài thiên văn','Tàu thời gian','Rừng bí mật','Nhà Giáng sinh','Hành tinh nỗi nhớ','Trái tim của anh','Phía sau mặt trăng','Phòng bí mật','Căn nhà của thỏ','Đường hầm','Cuộc gọi']
const links=[[ ],[23,21],[22,20],[25,27],[19,18],[17,22],[18,27],[24,17],[28,25],[19,26],[27,23],[26,21],[24,29],[19,28],[29,16],[19,20],[33,17],[20,32],[16]]
const clues=['Chạm vào một địa điểm, hoặc chạm xuống đất để dẫn thỏ đi dạo. Kéo để xoay, dùng hai ngón để thu phóng.','Hái ba bông để gói hoa. Tìm bông hoa vàng ở mép vườn.','Lên đỉnh đu quay để ngắm đèn thành phố.','Bức tranh ở rạp phim dẫn tới chiếc chìa khóa.','Chạm vào bức tranh phía trên màn chiếu.','Đặt một ngọn nến trước khi hoàn thành.','Mặc thử đồ cho cả hai nhé.','Tìm chú cá vàng đang bơi.','Nối hết các chấm trên kính theo thứ tự.','Ghé ga cuối của hành trình.','Chạm một ô thông đường để đi. Dấu chân vàng chỉ bước tiếp theo.','Chìa khóa trong phòng sau bức tranh sẽ mở rương trên gác.','Chạm vào xích đu để nghe lời thì thầm.','Mở trái tim để đọc thư bất cứ lúc nào. Ghép bảy mảnh trong túi để gặp một tương lai khác.']
const pieces=['Gặp gỡ','Rung động','Quan tâm','Tin tưởng','Đồng hành','Hạnh phúc','Tương lai'],targets=[26,18,17,24,25,21,23]
const D=state.island??={seen:[],bits:[],coins:0,flowers:[],pictures:[],wear:[[],[]],pos:[50,53],plots:[0,0,0],seeds:[0,1,2],flags:[],last:16}
let trail=[],camera,lockTrip=false
const art=n=>'world/'+n+'.webp',icon=(i,k='token')=>pic(art('i'+i),k),place=i=>names[i-16]||titles[i],route=(i,n=place(i))=>btn(n,'go('+i+')'),wrap=(h,b)=>show(heading(h,place(sc))+b,'','place'),flag=s=>D.flags.includes(s),mark=s=>{if(!flag(s)){D.flags.push(s);D.coins+=2;save();ding()}},choice=(items,f)=>items.map((n,i)=>btn(n,f+'('+i+')')).join('')
function outfit(n){return D.wear[+(n===2)].map(i=>icon(i,'wear w'+i)).join('')}
function collectPhoto(i){if(!D.pictures.includes(i)){D.pictures.push(i);save()}}
function resumeTrip(){if(!ac)music(true);go(D.last||16)}
function go(i,back=false){
 if(!Number.isInteger(i)||i<0||i>34)return
 if(i===30&&!D.key)return inventory()
 if(i===34&&!secretReady())return toast('Tìm chiếc rương, vì sao và bông hoa bí mật nhé.')
 if(sc!==i&&sc>=2&&!back)trail.push(sc)
 if(i<2||i===16)trail=[]
 lockTrip=false;modal.close();document.querySelector('nav')?.remove();$('.paths')?.remove();$('.surprise')?.remove()
 document.body.classList.toggle('island',i===16)
 document.body.classList.toggle('explore',i>=2)
 document.body.dataset.room=i
 if(i<16)legacy(i)
 else{
 timers.forEach(clearTimeout);timers=[];motion=null;particles=[];sc=i;scrollTo(0,0);toast('',1)
 document.body.classList.remove('cabin','skyway')
 main.innerHTML='<article></article>'
 const image=i===26?'d0':i===27?null:i>=17&&i<=25?i-17:i===32?5:i===33?3:i===31?2:null
 Object.assign($('#sky').style,{backgroundImage:'url('+(image!==null?art(image):bg(i===27?4:0))+')',backgroundSize:'cover',filter:i===16?'':'brightness(.6) blur(2px)',transform:'scale(1.025)'})
 if(i>=17&&i<=29)D.pos=locations[i-17];if(i>=17&&i<=29&&!D.seen.includes(i)){D.seen.push(i);D.coins++}
 ;[island,garden,park,castle,cinema,bakery,shop,lake,observatory,station,forest,house,moon,crystal,dream,hidden,rabbitHome,tunnel,callLove][i-16]()
 tone(260*2**((i%12)/12),1.4,.045)
 }
 if(i>=2){
 D.last=i;state.page=i;save()
 document.body.insertAdjacentHTML('beforeend',`<nav><button aria-label="Quay lại" onclick="go(trail.pop()??16,true)">↶</button><button onclick="go(16)">Về đảo</button><button class="miniMap" aria-label="Bản đồ" onclick="mapList()">${pic(art('map'))}<i style="left:${D.pos[0]}%;top:${D.pos[1]}%"></i></button><button aria-label="Gợi ý" onclick="help()">?</button><button class="bag" aria-label="Túi đồ" onclick="inventory()">${pic(ch(2))}${D.bits.length}/7</button></nav>`)
 if(i!==16&&i!==34){let l=i>=16?links[i-16]:[[24,28],[25,17],[26,28],[19,28],[18,22],[18,20],[19,20],[19,27],[28,27],[27,32],[23,24],[29,19],[29],[29,16]][i-2]
 main.insertAdjacentHTML('beforeend','<div class="paths">'+l.map(j=>route(j,'↗ '+place(j))).join('')+'</div>')}
 if(i>=16&&i<30)after(eventTiny,13000+R()*14000)
 }
}
function menu(){if(sc<2)return chapters();mapList()}
function mapList(){pop('<h2>Đảo tình yêu</h2><p>'+D.seen.length+' / 13 nơi đã ghé · '+D.coins+' xu</p><div class="menu">'+names.slice(1,14).map((n,i)=>`<button onclick="go(${i+17})">${D.seen.includes(i+17)?'♥':'◇'} ${n}</button>`).join('')+'</div>'+route(16)+btn('Các cảnh cũ','chapters()')+btn(reduce?'Bật chuyển động':'Giảm chuyển động','less()')+(D.key?route(30):'')+(secretReady()?route(34):''))}
function less(){reduce=D.reduce=!reduce;document.body.classList.toggle('still',reduce);save();mapList()}
if(D.reduce!=null)reduce=D.reduce
document.body.classList.toggle('still',reduce)
function help(){let next=targets.findIndex((_,j)=>!D.bits.includes(j));pop('<h2>Gấu mách nhỏ</h2><p>'+(clues[sc-16]||'Chọn một lối đi bên dưới hoặc mở bản đồ để tới bất kỳ đâu.')+'</p>'+(next>=0?'<p>Mảnh '+pieces[next]+' đang ở '+place(targets[next])+'.</p>'+route(targets[next]):btn('Ghép tim','inventory()'))+route(29,'Tới thư tình'))}
function shard(j){
 if(D.bits.includes(j))return
 D.bits.push(j);D.coins+=5;save();ding();burst()
 let e=document.createElement('div');e.className='shard';e.innerHTML=obj(2,'');document.body.append(e);play(e,[{scale:0},{scale:1.3},{transform:'translate(29vw,42vh) scale(.1)'}],1500).onfinish=()=>e.remove()
 if($('.bag'))$('.bag').lastChild.textContent=D.bits.length+'/7'
 toast('♥ '+pieces[j]+' · '+['Đi lạc mà tìm thấy em, anh thấy mình lời quá.','Tim anh vẫn lỡ một nhịp mỗi khi thấy em cười.','Anh muốn nhớ cả những điều bé xíu em thích.','Em cứ là em. Có anh ở đây.','Chuyến này anh muốn ngồi cạnh em thật lâu.','Anh thích nhất phần mình được chia đôi.','Trong những điều anh ước, bao giờ cũng có em.'][j],4400)
}
function inventory(){
 pop('<h2>Túi của Bé Hoài</h2><p>'+D.coins+' xu · '+D.bits.length+' / 7 mảnh tim</p><div class="bits">'+pieces.map((n,j)=>`<button onclick="go(${targets[j]})" style="opacity:${D.bits.includes(j)?1:.48}">${obj(2,'')}${n}</button>`).join('')+'</div>'+(D.key?route(30):D.bits.length===7?yes('Ghép bảy mảnh','assemble()'):'')+'<p>'+[btn('Phiếu hẹn · '+state.won.length,'bag()'),route(17,'Hoa · '+D.flowers.length),route(22,'Trang phục'),route(8,'Ảnh · '+D.pictures.length),route(10,'Thư'),flag('key')?route(19,'Chìa khóa lâu đài'):'',flag('chest')?btn('Thư giấu trong rương','chest()'):''].sort((a,b)=>D.reverse?b.localeCompare(a):a.localeCompare(b)).join('')+'</p>'+btn('Đảo thứ tự','D.reverse=!D.reverse;save();inventory()'))
}
function assemble(){
 pop('<h2>Ghép tim theo thứ tự</h2><div id="puzzle">'+[4,1,6,2,0,5,3].map(i=>btn(i+1,'joinPiece(this,'+i+')')).join('')+'</div><div class="restore">'+obj(2,'')+'</div>');D.joined=0
}
function joinPiece(el,i){if(i!==D.joined)return play(el,[{},{rotate:'10deg'},{}]);el.disabled=true;el.style.opacity=.3;D.joined++;tone(300+i*75);$('.restore img').style.clipPath='inset(0 '+(100-D.joined*100/7)+'% 0 0)';if(D.joined===7){D.key=true;save();ding();$('#puzzle').innerHTML=route(30,'Mở cổng sau mặt trăng')}}
function secretReady(){return ['chest','bloom','stars'].every(flag)}
function eventTiny(){if(modal.open||document.hidden||reduce)return
 let e=document.createElement('button');e.className='surprise';let k=Math.floor(R()*6);e.innerHTML=[obj(5,'mini'),obj(7,'mini'),obj(3,'mini'),animal(0),icon(1),obj(2,'mini')][k]+'<span>'+['Hoa tặng em','Quà từ trên mây','Một ngôi sao lạc','Gấu nhắn em','Mưa hoa','Anh yêu em'][k]+'</span>';e.onclick=()=>{D.coins++;save();rain(k===4?'❀':'♡');toast(pick(miss));e.remove()};document.body.append(e);after(()=>e.remove(),7500)}

const locations=[[15,34],[20,16],[50,16],[82,50],[66,30],[44,70],[68,62],[85,39],[77,13],[15,53],[21,63],[20,81],[68,82]]
function island(){
 show(`<div class="atlas"><div id="land">${pic(art('map'),'terrain')}<div class="water"></div>${locations.map(([x,y],j)=>`<button class="pin ${D.seen.includes(j+17)?'seen':''}" style="left:${x}%;top:${y}%" onclick="travel(${j})"><i></i>${place(j+17)}</button>`).join('')}<div id="walk">${pair()}</div>${D.key?'<button class="portal" onclick="go(30)">☾ Cổng ước mơ</button>':''}</div></div><div class="mapTitle"><strong>Love Island</strong><small>Every path leads me to you.</small></div><div class="zoom"><button onclick="camera(-.25)">−</button><button onclick="camera(0)">◎</button><button onclick="camera(.25)">+</button></div>`,'','atlasPage')
 let land=$('#land'),scale=1,angle=0,x=0,y=0,pt=new Map(),dist=0,moved=false
 function paint(){land.style.transform=`translate(${x}px,${y}px) scale(${scale}) rotate(${angle}deg)`;land.style.setProperty('--a',-angle+'deg')}
 camera=n=>{if(!n){x=y=angle=0;scale=1}else scale=Math.min(2.5,Math.max(.8,scale+n));paint()}
 walkTo(...D.pos)
 land.onpointerdown=e=>{if(lockTrip)return;pt.set(e.pointerId,[e.clientX,e.clientY]);moved=false;if(!e.target.closest('button'))land.setPointerCapture(e.pointerId)}
 land.onpointermove=e=>{if(!pt.has(e.pointerId)||lockTrip)return;let [a,b]=pt.get(e.pointerId),dx=e.clientX-a,dy=e.clientY-b;if(!moved&&Math.abs(dx)+Math.abs(dy)<4)return;moved=true;pt.set(e.pointerId,[e.clientX,e.clientY])
 if(pt.size===2){let [[u,v],[m,n]]=[...pt.values()],d=Math.hypot(u-m,v-n);if(dist&&dist!==d)camera((d-dist)/180);dist=d}
 else if(scale>1){x=Math.max(-W*.48,Math.min(W*.48,x+dx));y=Math.max(-H*.4,Math.min(H*.4,y+dy))}
 else angle=Math.max(-30,Math.min(30,angle+dx*.22));paint()}
 land.onpointerup=land.onpointercancel=e=>{pt.delete(e.pointerId);dist=0}
 land.addEventListener('click',e=>{if(moved){e.stopImmediatePropagation();moved=false;return}if(!e.target.closest('button')){let r=land.getBoundingClientRect(),a=-angle*Math.PI/180,u=e.clientX-r.left-r.width/2,v=e.clientY-r.top-r.height/2,l=land.offsetWidth*scale/100;walkTo(50+(u*Math.cos(a)-v*Math.sin(a))/l,50+(v*Math.cos(a)+u*Math.sin(a))/l)}},true)
 land.onwheel=e=>{e.preventDefault();camera(e.deltaY>0?-.1:.1)}
}
function walkTo(x,y){let w=$('#walk');D.pos=[Math.min(89,Math.max(11,x)),Math.min(73,Math.max(14,y))];let dot=$('.miniMap i');if(dot){dot.style.left=D.pos[0]+'%';dot.style.top=D.pos[1]+'%'}w.style.left=D.pos[0]+'%';w.style.top=D.pos[1]+'%';noise(.12);save()}
function travel(j){if(lockTrip)return;lockTrip=true;let [x,y]=locations[j];walkTo(x,y);ding();let l=$('#land');all('.pin')[j].classList.add('seen');after(()=>{l.style.transition='transform .88s ease-in';l.style.transform='scale(2.6) translate('+(50-x)+'%,'+(50-y)+'%)';l.style.setProperty('--a','0deg')},430);after(()=>go(j+17),reduce?20:1280)}
function gateway(title,ls,extra=''){wrap(title,'<div class="scenery">'+extra+'</div><div class="doors">'+ls.map(([n,f])=>btn(n,typeof f==='number'?'go('+f+')':f)).join('')+'</div>')}
function castle(){gateway('Lâu đài ký ức',[['Phòng ảnh',8],['Phòng phim',20],['Thư tình',13],['111 điều',5],['Ngày sau','futureNote()'],['Cửa pha lê',flag('key')?9:"toast('Lật bức tranh trong rạp phim nhé.')"]],pair(true))}
function futureNote(){pop('<h2>Điều anh muốn cùng em làm</h2>'+pic(art('d'+(1+Math.floor(R()*8))))+'<p>'+pick(reasons.slice(20,36))+'</p>'+route(25))}
function hidden(){gateway('Căn phòng sau tranh',[['Lấy chìa khóa','mark("key");hidden()'.replaceAll('"',"'")],['Cửa lâu đài',flag('key')?9:19],['Gác mái',27]],obj(0)+(flag('key')?'Chìa khóa đã ở trong túi của em.':''))}
function rabbitHome(){gateway('Nhà của một bé thỏ',[['Mở tủ gỗ',33],['Đổi váy',22]],animal(2))}
function tunnel(){gateway('Cuối đường hầm có ánh đèn',[['Theo ánh đèn',20],['Quay về vườn',17]],pair())}
function house(){gateway('Căn nhà Giáng sinh',[['Phòng khách',11],['Bếp',21],['Phòng ngủ','bed()'],['Ban công',24],['Gác mái','chest()'],['Sân vườn',17]],pair())}
function bed(){wrap('Ngủ ngon, em bé',pic(art('d8'),'dreamPic')+btn('Đắp chăn','go(11)')+btn('Nghe hộp nhạc','lullaby()'))}
function chest(){if(!flag('key'))return pop(obj(0)+'<p>Chìa khóa ở sau bức tranh trong rạp phim.</p>'+route(20));mark('chest');pop('<h2>Thư trên gác mái</h2><p>Anh để dành cho em một cuộc gọi giữa những vì sao. Tìm cả bông hoa vàng và chòm sao trên đồi để nghe máy nhé.</p>'+(secretReady()?route(34):route(24)))}
function lullaby(){if(!on)music(true);[523,659,784,880,784,659,587,523].forEach((f,i)=>tone(f,1.8,.055,i*.36))}
function moon(){gateway('Khi em nhớ anh',[['Nhớ anh','emergency()'],['Tủ thư',10],['Ôm từ xa',4],['Hộp nhạc','lullaby()'],['Ngủ ngon','bed()']],'<div class="swing" onclick="toast(pick(miss));lullaby()">'+pair(true)+'</div>')}
function crystal(){wrap('Trái tim của anh','<button class="gem" onclick="go(13)">'+obj(0)+D.seen.map((n,i)=>`<img style="transform:rotate(${i*360/D.seen.length}deg) translateY(-112px)" src="${art(n<=25?n-17:n===26?'d0':'map')}">`).join('')+'</button><p>'+D.seen.length+' nơi mình đã đi qua</p>'+yes('Mở thư của anh','go(13)')+btn('Ghép mảnh tim','inventory()')+(D.key?route(30):'')+(secretReady()?route(34):''))}
const future=['Đi thật xa','Ngắm biển','Nấu ăn','Đi siêu thị','Nuôi một chú mèo','Xem phim','Đón thêm nhiều mùa Noel','Một ngày bình thường']
function dream(i=0){
 wrap('The world I dream of with you','<p>Thế giới mà anh mong được cùng em bước tới.</p>'+pic(art('d'+(i+1)),'dreamPic')+'<p>'+future[i]+'</p>'+btn('Xoay','spinDream()')+btn('Phóng to','pop(pic(art(\'d'+(i+1)+'\')))')+'<div>'+choice(future,'dream')+'</div>'+yes('Điều anh mong','dreamEnd()'))
 $('.dreamPic').onclick=spinDream
}
function spinDream(){play($('.dreamPic'),[{},{transform:'perspective(600px) rotateY(360deg)' }],1400);burst()}
function dreamEnd(){mark('dream');fireHeart();wrap('Những ngày sau này',pair(true)+'<p>Anh chẳng biết tương lai sẽ như thế nào. Nhưng nếu được phép mong ước…</p><p>Anh mong trong những ngày bình thường nhất của mình vẫn luôn có em.</p>'+route(15,'Xem phim của chúng mình'))}
function callLove(){show('<h2>Hết thật rồi…</h2>','','closing');after(()=>{show(animal()+'<h1>Anh người yêu</h1><p>Đang gọi cho Bé Hoài…</p>'+yes('Nghe máy','answerLove()')+route(16,'Để sau'),'');if(on)lullaby()},1600)}
function answerLove(){show((C.voice?'<audio controls autoplay src="'+C.voice+'"></audio>':animal(0)+'<p>Hoài ơi, cho anh xin một phút để nói là… anh nhớ em.</p>')+btn('Kết thúc cuộc gọi','lastSecret()'),'')}
function lastSecret(){mark('call');show(pic('images/couple/2.webp','planetEnd')+'<p>Chúc mừng em đã khám phá hết thế giới của anh.</p><p>Nhưng có một nơi mà em vẫn chưa khám phá hết đâu…</p><button onclick="this.textContent=\'Là tình yêu anh dành cho em. Vì cái này thì chẳng có điểm kết thúc đâu, em bé ạ.\';fireHeart()">'+obj(2,'mini')+'</button>','')}

