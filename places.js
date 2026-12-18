const flowers=['Tulip','Hồng','Cúc','Anh đào'],wearNames=['Mũ Noel','Khăn','Kính','Nơ','Áo đôi','Váy','Đồ ngủ','Áo khoác','Vương miện','Túi']
let seed=0,petId=1
function garden(){
 wrap('Vườn hoa của Hoài','<div class="seeds">'+flowers.map((n,i)=>`<button class="${seed===i?'selected':''}" onclick="seed=${i};garden()">${icon(i)}${n}</button>`).join('')+'</div><div class="beds">'+D.plots.map((v,i)=>`<button onclick="plant(${i})">${v>=2?icon(D.seeds[i],v===2?'sprout':'token'):'<b>✧</b>'}${['Đào đất','Gieo hạt','Tưới nước','Hái hoa'][v]}</button>`).join('')+'</div>'+yes('Gói hoa · '+D.flowers.length,'bouquet()')+'<button class="goldFlower" aria-label="Hoa phát sáng" onclick="bloom()">'+icon(2)+'</button>'+btn('Vén bụi lá','go(32)'))
}
function plant(i){let v=D.plots[i];if(v===1)D.seeds[i]=seed;if(v===3){D.flowers.push(D.seeds[i]);D.coins++;toast(pick(reasons));ding()}D.plots[i]=(v+1)%4;save();garden();if(D.flowers.length>=3)shard(2)}
function bloom(){mark('bloom');burst(W/2,H/2,40,'❦');let h=$('h1');h.textContent='Hoài';play(h,[{letterSpacing:'30px',opacity:0},{}],1300)}
function bouquet(){if(D.flowers.length<3)return toast('Hái ba bông hoa để gói nhé.');wrap('Bó hoa tặng em','<canvas class="studio" width="720" height="760"></canvas><p>Giấy gói <input type="color" value="'+(D.paper||'#eb9fae')+'" oninput="D.paper=this.value;paintGift()"> Dây nơ <input type="color" value="'+(D.ribbon||'#a33155')+'" oninput="D.ribbon=this.value;paintGift()"></p>'+yes('Lưu bó hoa','png()')+route(17,'Trồng tiếp'));paintGift()}
function png(){let a=document.createElement('a');a.download='Thu-Hoai.png';a.href=$('.studio').toDataURL();a.click();pop(pic(a.href)+'<p>Em cũng có thể nhấn giữ ảnh để lưu.</p>')}
let stock={}
async function paintGift(cake,canvas){
 let c=canvas||$('.studio');if(!c)return;save();cake=cake||D.cake
 let f=sc===17,imgs=f?D.flowers.slice(-9):cake.items.map(a=>a.i)
 await Promise.all([...new Set(imgs.filter(i=>i<17))].map(async i=>{let img=stock[i]??=new Image();if(!img.src)img.src=i===16?deco(2):art('i'+i);await img.decode()}))
 if(!c.isConnected||(!f&&cake.items.some(a=>a.i<17&&!stock[a.i]?.naturalWidth)))return;if(!f)return iceCake(c,cake,!canvas);let g=c.getContext('2d');g.fillStyle='#fff0e6';g.fillRect(0,0,720,760);g.textAlign='center';g.font='italic 48px Play';g.fillStyle='#8e3554';if(!canvas)g.fillText(B,360,85)
 if(f){
 g.fillStyle=D.paper||'#eb9fae';g.fill(new Path2D('M100 260 L620 260 L405 710 L315 710 Z'))
 imgs.forEach((i,k)=>{let a=k*2.4,r=Math.sqrt(k)*64;g.drawImage(stock[i],249+r*Math.cos(a),190+r*.67*Math.sin(a),218,218)})
 g.fillStyle=D.ribbon||'#a33155';g.fill(new Path2D('M360 540 Q170 400 220 580 Q280 630 360 540 Q550 400 500 580 Q440 630 360 540'))
 
 }}
function bakery(){
 D.cake??={color:'#ffaeca',shape:0,note:'Yêu em',items:[]};let k=D.cake
 wrap('Tiệm bánh của em',choice(['Tròn','Vuông','Trái tim','Hai tầng','Gấu','Thỏ'],'shapeCake')+'<input type="color" aria-label="Màu kem" value="'+k.color+'" oninput="D.cake.color=this.value;paintGift()"><canvas class="studio torte" width="1440" height="1520"></canvas><input maxlength="30" aria-label="Lời chúc" oninput="D.cake.note=this.value;paintGift()"><div>'+choice(['Dâu','Chocolate','Tim','Nến'],'addCake')+btn('Hoàn tác','D.cake.items.pop();paintGift()')+'</div>'+yes('Thổi nến','blow()')+btn('Lưu bánh','png()')+'<div id="party"></div>')
 $('article input[maxlength]').value=k.note;let c=$('.studio'),drag
 function point(e){let r=c.getBoundingClientRect();return [(e.clientX-r.x)*720/r.width,(e.clientY-r.y)*760/r.height]}
 c.onpointerdown=e=>{let [x,y]=point(e);drag=[...k.items].reverse().find(a=>Math.hypot(x-a.x,y-a.y)<65);c.setPointerCapture(e.pointerId)}
 c.onpointermove=e=>{if(drag){let [x,y]=point(e);drag.x=Math.max(50,Math.min(670,x));drag.y=Math.max(152,Math.min(562,y));paintGift()}}
 c.onpointerup=c.onpointercancel=()=>drag=null;paintGift()
}
function shapeCake(i){D.cake.shape=i;paintGift()}
function addCake(i){let k=D.cake,a=k.items.length*2.4;k.out=false;k.items.push({i:i+14,x:360+172*Math.sin(a),y:(i===3?307:353)-114*Math.cos(a)});paintGift()}
function blow(){if(!D.cake.items.some(a=>a.i===17))return toast('Thêm nến vào bánh trước nhé');D.cake.out=true;paintGift();noise(.7);rain();$('#party').innerHTML=pair(true)+'<p>Ơ kìa, má thỏ dính kem rồi!</p>';$('.bunny').classList.add('cream');shard(5)}
function shop(){
 wrap('Tủ đồ đôi',pair()+btn('Gấu','petId=0;shop()')+btn('Thỏ','petId=1;shop()')+'<p>Đang mặc cho '+(petId?'thỏ':'gấu')+'</p><div class="rack">'+wearNames.map((n,i)=>`<button class="${D.wear[petId].includes(i+4)?'selected':''}" onclick="dress(${i+4})">${icon(i+4)}${n}</button>`).join('')+'</div>'+btn('Cất đồ','D.wear[petId]=[];save();shop()'))
}
function dress(i){let a=D.wear[petId],slot=n=>[4,7,12].includes(n)?4:n>=8&&n<=11?8:n;D.wear[petId]=a.filter(n=>slot(n)!==slot(i));if(!a.includes(i))D.wear[petId].push(i);save();shop()}
function park(){gateway('Hẹn hò trên mây',[['Gắp thú',7],['Máy đo',6],['Vòng may mắn','wheel()'],['Ném vòng','toss()'],['Ghép tim','tiles()'],['Tìm cặp','matches()'],['Bắt tim','catching()'],['Ngồi đu quay','ride()']],'<button class="wheel" onclick="ride()">♡</button>')}
function prize(i=Math.floor(R()*10)){if(!state.won.includes(i))state.won.push(i);D.coins++;save();ding();ticket(i)}
function wheel(){wrap('Vòng quay may mắn','<div>▼</div><button class="wheel" onclick="spinWheel(this)">Quay</button>'+route(18))}
function spinWheel(b){b.disabled=true;let n=Math.floor(R()*10);play(b,[{rotate:'0deg'},{rotate:(1440+36*n)+'deg'}],2200);after(()=>{b.disabled=false;prize(n)},2200)}
function toss(){wrap('Ném vòng vào quà','<div id="lane">'+obj(7,'mini')+'<b>◯</b></div>'+yes('Ném vòng','throwRing()')+route(18))}
function throwRing(){let b=$('#lane b'),r=b.getBoundingClientRect();if(reduce||Math.abs(r.x+r.width/2-W/2)<65)prize();else toast('Đợi vòng tới giữa rồi thử lại nhé!')}
function tiles(){
 wrap('Ghép trái tim','<p>Chạm hai ô để đổi chỗ cho nhau.</p><div id="tiles"></div>'+route(18))
 let a=[2,0,3,1],sel=-1
 function drawTiles(){$('#tiles').innerHTML=a.map(n=>`<button style="background-position:${n%2*100}% ${Math.floor(n/2)*100}%"></button>`).join('');all('#tiles button').forEach((b,i)=>b.onclick=()=>{if(sel<0){sel=i;b.style.opacity=.45}else{[a[i],a[sel]]=[a[sel],a[i]];sel=-1;drawTiles();if(a.join('')==='0123')prize()}})}
 drawTiles()
}
function matches(){
 let a=[0,1,2,3,0,1,2,3].sort(()=>R()-.5),last=null,wait=false,count=0
 wrap('Đôi nào của nhau?','<div class="cards">'+a.map(()=>'<button>♡</button>').join('')+'</div>'+route(18))
 all('.cards button').forEach((b,i)=>b.onclick=()=>{if(wait||b.disabled)return;b.disabled=true;b.innerHTML=obj(a[i],'');if(!last){last=[i,b];return}let [j,o]=last;last=null;if(a[i]===a[j]){ding();if(++count===4)prize()}else{wait=true;after(()=>{b.disabled=o.disabled=wait=false;b.innerHTML=o.innerHTML='♡'},720)}})
}
function catching(){
 wrap('Bắt 5 trái tim','<div id="fall"></div><p id="score">0 / 5</p>'+route(18));let n=0
 let id=setInterval(()=>{let f=$('#fall');if(!f)return clearInterval(id);let b=document.createElement('button');b.innerHTML=obj(2,'');b.style.left=R()*82+'%';f.append(b);b.onclick=()=>{b.remove();$('#score').textContent=++n+' / 5';tone(540);if(n===5){clearInterval(id);f.innerHTML='';prize()}};after(()=>b.remove(),3200)},670);timers.push(id)
}
function ride(){wrap('Lên cao cùng anh','<div class="cabinRide">'+pair(true)+'</div><h2 id="skyline"></h2>'+route(18));play($('.cabinRide'),[{translate:'0 120px',scale:.5},{}],3100);after(()=>{$('#skyline').textContent='I LOVE YOU HOÀI';fireHeart();shard(1)},3100)}
const cinemaFilms=()=>[...C.videos,{title:'Gấu gặp thỏ',poster:'images/couple/1.webp',duration:'Hoạt hình'}]
let cinemaIndex=0,cinemaTicket=[0,0,0],movieDispose=null
function movieSelect(i){
 cinemaIndex=i
 all('.movie-choice').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
 const status=$('#film-selected');if(status)status.textContent=cinemaFilms()[i].title
 noise(.2)
}
function cinema(){
 const films=cinemaFilms()
 cinemaIndex=Math.max(0,Math.min(films.length-1,cinemaIndex))
 wrap('Rạp phim của hai đứa',
 '<div class="cinema-filmstrip" role="group" aria-label="Chọn phim">'+films.map((f,i)=>`<button type="button" class="movie-choice" aria-pressed="${i===cinemaIndex}" onclick="movieSelect(${i})"><span class="movie-poster"><img src="${f.poster}" alt="" loading="lazy" decoding="async" draggable="false"></span><span class="movie-title">${f.title}</span><small>${f.duration}</small></button>`).join('')+'</div>'+
 '<div class="ticketForm"><p class="cinema-ticket">Vé của Hoài · <strong id="film-selected">'+films[cinemaIndex].title+'</strong></p>'+[['Ghế đôi','A05','B09','C26'],['Ăn nhẹ','Bắp bơ','Chocolate'],['Nước','Trà sữa','Soda']].map(([n,...a],j)=>'<label>'+n+' <select aria-label="'+n+'">'+a.map((s,k)=>'<option'+(k===cinemaTicket[j]?' selected':'')+'>'+s+'</option>').join('')+'</select></label>').join('')+'</div>'+yes('Vào rạp','screening()')+'<div class="cinema-portrait"><button class="portrait" aria-label="Bức tranh trong rạp" onclick="go(31)">'+pic('images/couple/1.webp')+'</button></div>')
}
function screening(i=cinemaIndex){
 const films=cinemaFilms(),f=films[i];if(!f)return
 const fields=all('.ticketForm select')
 if(fields.length)cinemaTicket=fields.map(x=>x.selectedIndex)
 if(movieDispose)movieDispose()
 cinemaIndex=i
 const isVideo=!!f.src
 // The frame follows the file's native aspect ratio, constrained by viewport height.
 const content=isVideo
 ?`<div class="screen movie-screen" style="--movie-cap:${(f.width/f.height*59).toFixed(4)}svh;--movie-fallback:${(f.width/f.height*59).toFixed(4)}vh;--movie-ratio:${f.width} / ${f.height}"><video playsinline webkit-playsinline controls preload="metadata" poster="${f.poster}" aria-label="${f.title}"></video></div>`
 :'<div class="screen"><div class="meetMovie">'+pair()+'</div></div>'
 const snacks=[['A05','B09','C26'],['Bắp bơ','Chocolate'],['Trà sữa','Soda']].map((a,j)=>a[cinemaTicket[j]]).join(' · ')
 const controls='<div class="movie-controls">'+(i>0?btn('← Phim trước','screening('+(i-1)+')'):'')+route(20,'Đổi vé')+(i<films.length-1?btn('Phim sau →','screening('+(i+1)+')'):'')+'</div>'
 wrap(f.title,content+'<p class="movie-seat">'+snacks+'</p>'+controls)
 $('#sky').style.filter='brightness(.18)'
 if(isVideo){
  const v=$('.movie-screen video')
  let resume=false,disposed=false
  function restore(){if(resume&&!on)music(true);resume=false}
  function dispose(){if(disposed)return;disposed=true;observer.disconnect();v.onplay=v.onpause=v.onended=v.onerror=null;v.pause();v.removeAttribute('src');v.load();restore();if(movieDispose===dispose)movieDispose=null}
  const observer=new MutationObserver(()=>{if(!v.isConnected)dispose()})
  movieDispose=dispose
  observer.observe(main,{childList:true,subtree:true})
  v.onplay=()=>{if(on){resume=true;music(false)}}
  v.onpause=restore
  v.onended=restore
  v.onerror=()=>{restore();toast('Phim chưa tải được. Em thử mở lại vé nhé.')}
  v.src=f.src
  v.play().catch(()=>{if(v.isConnected&&!v.error)toast('Chạm nút phát để xem phim nhé.')})
  return
 }
 if(on)lullaby()
 let p=$('.meetMovie');p.insertAdjacentHTML('beforeend','<p>Hồi ấy có một chú gấu đang đi một mình…</p>');after(()=>{if(!p.isConnected)return;p.style.backgroundImage='url('+bg(1)+')';p.querySelector('p').textContent='Rồi một hôm, gấu gặp được thỏ.'},2600);after(()=>{if(!p.isConnected)return;p.style.backgroundImage='url('+bg(0)+')';p.querySelector('p').textContent='Từ hôm đó, gấu có thêm một người để thương và để nhớ.';p.querySelector('.pair').classList.add('hug');rain()},5500)
}

function oldLake(){
 wrap('Hồ điều ước','<div class="pond"></div>'+route(12,'Viết điều ước')+btn('Thả hoa đăng','floatBoat(0)')+btn('Thuyền giấy','floatBoat(1)')+btn('Ngồi cạnh gấu','floatBoat(2)'))
 $('.pond').onclick=e=>{let r=e.currentTarget.getBoundingClientRect(),i=document.createElement('i');i.style.left=e.clientX-r.left+'px';i.style.top=e.clientY-r.top+'px';e.currentTarget.append(i);after(()=>i.remove(),1200)}
}
function floatBoat(i){let b=document.createElement('div');b.className='boat';b.innerHTML=[icon(3),'<svg width="90" viewBox="0 0 90 60"><path fill="#fff0dd" d="M0 31L24 54H68L90 31L49 38L42 4L23 35Z"/><path fill="#f69caa" d="M0 31L48 40L24 54Z"/></svg>',pair(true)][i];$('.pond').append(b);after(()=>b.remove(),9000)}
function observatory(n=0){
 let shapes=['♥','H','N','05.09.2026','∞']
 wrap('Nối sao trên đồi',choice(shapes,'observatory')+'<div id="scope"><canvas width="660" height="350"></canvas></div><p id="countStars"></p>'+btn('Kính +','zoomStars(1.2)')+btn('Kính −','zoomStars(1)')+route(2,'Vũ trụ của anh'))
 let c=$('#scope canvas'),g=c.getContext('2d'),a=[[[50,87],[17,45],[20,22],[34,15],[50,30],[66,15],[80,22],[83,45],[50,87]],[[27,15],[27,50],[27,85],null,[27,50],[73,50],[73,15],null,[73,50],[73,85]],[[24,85],[24,15],[76,85],[76,15]],Array.from(shapes[3],(_,i)=>[10+i*9,50+15*Math.sin(i*.7)]),[[49,50],[30,20],[12,36],[13,67],[30,80],[51,50],[70,20],[88,36],[87,67],[70,80],[49,50]]][n],j=0
 g.strokeStyle='#ffdc94';g.lineWidth=4;g.fillStyle='#fff6d8';g.font='bold 32px N';g.textAlign='center'
 function next(){
 if(j===a.length){mark('stars');shard(3);$('#countStars').innerHTML=route(28,'Khám phá hành tinh nỗi nhớ');return}
 if(!a[j])j++
 let [x,y]=a[j],b=document.createElement('button');b.textContent=n===3?shapes[n][j]:'✦';b.style.left=x+'%';b.style.top=y+'%';$('#scope').append(b);$('#countStars').textContent='Chạm sao sáng · '+(j+1)+' / '+a.length
 b.onclick=()=>{tone(410+j*36);b.remove();if(j&&a[j-1]&&n!==3){g.beginPath();g.moveTo(a[j-1][0]*6.6,a[j-1][1]*3.5);g.lineTo(x*6.6,y*3.5);g.stroke()}g.fillText(n===3?shapes[n][j]:'✦',x*6.6,y*3.5+10);j++;next()}
 }next()
}
function zoomStars(v){$('#scope').style.scale=v}
function station(i=0){
 let nights=['05.09.2026 · Ngày đầu yêu','14.12.2026 · 100 ngày','25.12.2026 · Noel đầu tiên','05.09.2027 · Một năm','05.09 · Nhiều năm']
 wrap('Chuyến tàu thời gian','<div class="train" style="background-image:url('+[art(0),bg(1),bg(2),art(6),bg(0)][i]+')">'+pair()+'</div><div class="railTicket">'+B+' ♡ '+A+'<br>05/09/2026 → Những ngày tháng sau này</div><p>'+nights[i]+'</p><p>'+['Nơi chuyến đi bắt đầu.','Một trăm ngày có em.','Anh mong được đón Noel cùng em.','Anh mong cùng em ngắm hoa mùa xuân.','Mình cùng viết tiếp những ngày tháng sau này nha ️'][i]+'</p>'+choice(['Khởi hành','100 ngày','Noel','Một năm','Nhiều năm'],'station')+route(3,'Đồng hồ tình yêu'));noise(.6);if(i===4)shard(4)
}
const maze=['00010000000','11010111110','00000100100','01110101101','00010100001','11011111010','01000001000','01101101110','00001000010','01111011010','00000010000']
let loc=0
function forest(){
 loc=D.loc??0
 wrap('Tìm anh giữa rừng','<div id="maze"></div><p id="pulse"></p>'+choice(['←','↑','↓','→'],'moveMaze')+btn('Gợi ý đường','hintMaze()'))
 renderMaze()
 let m=$('#maze'),x,y;m.onpointerdown=e=>{x=e.clientX;y=e.clientY};m.onpointerup=e=>{let u=e.clientX-x,v=e.clientY-y;if(Math.max(Math.abs(u),Math.abs(v))>24)moveMaze(Math.abs(u)>Math.abs(v)?u<0?0:3:v<0?1:2)}
}
function pathMaze(start,end){
 let q=[[start]],seen=new Set([start])
 for(let path of q){let v=path.at(-1);if(v===end)return path
 for(let n of [v-1,v+1,v-11,v+11])if(!seen.has(n)&&Math.abs(n%11-v%11)<2&&maze[Math.floor(n/11)]?.[n%11]==='0'){q.push([...path,n]);seen.add(n)}}
 return []
}
function renderMaze(){
 $('#maze').innerHTML=Array.from(maze.join(''),(v,i)=>v==='1'?'<i></i>':`<button aria-label="Ô ${i}" onclick="walkMaze(${i})">${i===loc?pic(ch(2)):i===120?pic(ch(1)):[6,44,77,115].includes(i)&&!flag('loot'+i)?'✦':''}</button>`).join('')
 let n=pathMaze(loc,120).length;$('#pulse').innerHTML='<b style="animation-duration:'+Math.max(.24,n*.055)+'s">♥</b> Chạm ô đường mòn để thỏ bước tới.'
}
function hintMaze(){let n=pathMaze(loc,120)[1];if(n!=null)$('#maze').children[n].classList.add('hintStep')}
function moveMaze(i){let v=loc+[-1,-11,11,1][i];if(pathMaze(loc,v).length===2)walkMaze(v)}
function walkMaze(v){let a=pathMaze(loc,v);if(a.length<2)return;loc=a[1];D.loc=loc;noise(.12);save()
 if([6,44,77,115].includes(loc)&&!flag('loot'+loc)){mark('loot'+loc);toast(pick(miss))}
 if(loc===120){D.loc=0;save();wrap('Tìm thấy anh rồi!',pair(true)+'<p>Anh dễ lạc đường nhắm…nên em luôn nắm tay anh nhooooo</p>'+route(26,'Đi lại')+route(4,'Ôm anh'));shard(0);return}renderMaze()
}
document.addEventListener('keydown',e=>{let i=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].indexOf(e.key);if(i>=0&&$('#maze')&&!modal.open){e.preventDefault();moveMaze(i)}})




