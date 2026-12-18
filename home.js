function drawers(){
 show(heading('Khi em cần anh','Tám lá thư nhỏ')+'<div class="cabinet">'+Object.keys(letters).map((s,i)=>`<button onclick="openDrawer(this,${i})">Mở khi em ${s}</button>`).join('')+'</div>','Về nhà thôi em')
}
function openDrawer(el,i){
 noise(.5);play(el,[{},{translate:'0 9px',scale:1.06},{}])
 let s=Object.keys(letters)[i]
 after(()=>pop('<h2>Khi em '+s+'</h2><p style="text-align:left;line-height:1.8">'+letters[s].replaceAll('\n','<br><br>')+'</p><i>'+(i<4?'Yêu em, Hiếu Nghĩa ♡':'Thương em, Nghĩa ♡')+'</i>'),300)
}
function home(){
 show(heading('Nhà của hai đứa','Đêm Giáng sinh')+`<div id="room">
 <button class="spot fireplace" aria-label="Lò sưởi" onclick="fire(this)"></button>
 <button class="spot curtain" aria-label="Rèm cửa" onclick="curtains()"></button>
 <button class="spot window" aria-label="Vẽ trên kính" onclick="fog()"></button>
 <button class="spot tree" aria-label="Trang trí cây" onclick="decorate()"></button>
 <div id="fairy"></div>${pair()}<button id="cover" aria-label="Đắp chăn">${obj(11,'')}</button>
 <button id="pillow" aria-label="Gối" onclick="pillow()">${obj(10,'')}</button>
 <button id="cocoa" aria-label="Chocolate nóng" onclick="drink(this)">${obj(9,'')}</button>
 <button id="box" aria-label="Hộp nhạc" onclick="musicBox()">${obj(8,'')}</button>
 <button id="light" aria-label="Bật tắt đèn" onclick="lights()">☼</button>
 <button id="topper" aria-label="Đặt sao">${obj(12,'')}</button></div>
 <p id="roomMsg">Thử kéo chăn lên cho hai đứa, hoặc vẽ lên cửa kính nhé.</p>
 <div class="roomBtns">${btn('Vẽ lên kính','fog()')}${btn('Kéo rèm','curtains()')}${btn('Trang trí','decorate()')}${btn('Hộp nhạc','musicBox()')}</div>`,'Thả một điều ước')
 draggable($('#cover'),blanket);draggable($('#topper'),()=>{$('#topper').classList.toggle('placed');ding();msg('Ngôi sao sáng nhất vừa tìm được nhà rồi.')})
}
function draggable(el,action){
 let pos=null
 el.onpointerdown=e=>{pos=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(pos)el.style.translate=(e.clientX-pos[0])+'px '+(e.clientY-pos[1])+'px'}
 el.onpointerup=()=>{pos=null;el.style.translate='';action()}
 el.onpointercancel=()=>{pos=null;el.style.translate=''}
 el.onclick=e=>{if(!e.detail)action()}
}
function msg(s){$('#roomMsg').textContent=s}
function lights(){$('#room').classList.toggle('dim');tone(430,.25)}
function fire(el){el.classList.toggle('lit');noise(.7,.4,800);msg('Lạnh hong em? Lại gần anh nào.')}
function curtains(){$('#room').classList.toggle('closed');noise(.7);msg('Mình ngồi trong nhà ngắm tuyết một lát nhé.')}
function decorate(){
 let f=$('#fairy')
 f.innerHTML=f.innerHTML?'':Array.from({length:15},(_,i)=>`<i style="left:${i*7}%;top:${5+4*Math.sin(i*.75)}%;animation-delay:-${i*.2}s"></i>`).join('')
 ding()
}
function blanket(){
 let sleep=$('#cover').classList.toggle('covered')
 $('#room .pair').classList.toggle('hug',sleep);all('#room .animal').forEach(e=>e.classList.toggle('sleep',sleep));noise()
 msg(sleep?'Sau này, anh cũng muốn có những buổi tối bình yên như thế này cùng em.':'Em bé dậy nào, tuyết rơi rồi kìa!')
}
function pillow(){
 play($('#pillow'),[{},{translate:'-140% -120%',rotate:'120deg'},{translate:'-320% -60%',rotate:'300deg'},{}],1200)
 all('#room .animal').forEach((a,i)=>after(()=>{play(a,[{},{translate:'0 -20px'},{}]);noise()},300+i*260));msg('Á! Anh đầu hàng, thỏ thắng rồi!')
}
let cup=0
function drink(el){
 if(!$('#steam'))el.insertAdjacentHTML('beforeend','<span id="steam">♡</span>')
 play(el,[{},{translate:(cup++%2?'-100%':'-245%')+' -145%',rotate:'-18deg'},{}],1500)
 msg('Một ngụm cho gấu, một ngụm cho thỏ.');let r=el.getBoundingClientRect();burst(r.x,r.y,15,'♡')
}
function musicBox(){if(!on)music(true);[0,4,7,12,11,7,4,2,0].forEach((n,i)=>tone(660*2**(n/12),1.6,.05,.3*i));play($('#box'),[{},{rotate:'360deg'}],2700);msg('Một điệu nhạc nhỏ dành cho công chúa của anh.')}
function fog(){
 $('#room').classList.remove('closed')
 pop('<h2>Cửa sổ mùa đông</h2><p>Vẽ một trái tim lên lớp sương nhé.</p><canvas id="fog" width="500" height="420"></canvas>'+btn('Làm mờ lại','fog()')+btn('Thử bằng một chạm','clearFog()'))
 let c=$('#fog'),g=c.getContext('2d');g.fillStyle='#e0edf9da';g.fillRect(0,0,500,420)
 pen(c,false,p=>{
 let x=p.map(a=>a[0]),y=p.map(a=>a[1]),w=Math.max(...x)-Math.min(...x),h=Math.max(...y)-Math.min(...y),mid=(Math.max(...x)+Math.min(...x))/2
 let bottom=p[y.indexOf(Math.max(...y))],gap=Math.hypot(x[0]-x.at(-1),y[0]-y.at(-1))
 if(w>65&&h>60&&gap<.55*w&&Math.abs(bottom[0]-mid)<w*.32)clearFog()
 })
}
function clearFog(){modal.close();$('#room .pair').classList.add('hug');let r=$('.window').getBoundingClientRect();fireHeart(r.left+r.width/2,r.top+r.height/2,4);msg('Anh nhìn thấy rồi. Em vừa vẽ đúng thứ anh muốn tặng em.');ding()}
function fireHeart(x=W/2,y=H*.42,s=Math.min(W/45,11)){
 noise(.5,.22,800)
 for(let i=0;i<170;i++){let a=i/27;particles.push({x,y,u:s*16*Math.sin(a)**3/38,v:-s*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/38-1.3,c:pick(palette),s:3,type:'',life:1.35})}
}
function wish(){
 show(heading('Nếu được ước một điều cho hai đứa mình, em sẽ ước điều gì?','Điều ước của chúng mình')+pair()+'<textarea maxlength="240" rows="3" placeholder="Em ước…" aria-label="Điều ước"></textarea><br>'+yes('Thả đèn trời','releaseWish()')+'<p class="fine">Điều ước chỉ được lưu trên trình duyệt này.</p>','Đọc thư của anh')
 $('textarea').value=state.wish||''
}
function releaseWish(){
 let s=$('textarea').value.trim();if(!s)return toast('Viết một điều bé xíu thôi cũng được.')
 state.wish=s;save();ding()
 show('<div class="lanterns"></div><div id="wishLight"></div>'+pair(true)+'<div id="myWish"><h2>Còn điều ước của anh đơn giản lắm…</h2><p>Anh mong những năm tháng sau này, trong những khoảnh khắc hạnh phúc của anh vẫn luôn có em.</p></div>','Đọc thư của anh')
 $('#wishLight').textContent=s
 $('.lanterns').innerHTML=Array.from({length:low?24:115},()=>`<i style="left:${R()*100}%;animation-delay:-${R()*9}s;animation-duration:${10+R()*8}s;scale:${R()+.35}"></i>`).join('')
 play($('#myWish'),[{opacity:0},{opacity:0,offset:.7},{opacity:1}],3800);after(()=>fireHeart(),2600)
}
function readLetter(){
 show(`<div class="paper letter"><center><button class="candle" aria-label="Nến" onclick="this.classList.toggle('love');burst(event.clientX,event.clientY,12)"></button><button aria-label="Bó hồng" onclick="rain('❀')">${obj(5,'mini')}</button></center>
 ${C.voice?'<audio controls src="'+C.voice+'"></audio>':''}
 ${letter.replaceAll('Nguyễn Thu Hoài',B).replaceAll('Lại Như Hiếu Nghĩa',A).split('\n').map((s,i)=>`<p style="animation-delay:${i*.32}s">${s}</p>`).join('')}<div style="text-align:right;color:#d85378">♡　❧</div></div>`,'Gấp thư lại')
 noise(.55,.16,2500)
}
function bye(){
 show('<h1>Hết rồi đó…</h1><p>Cảm ơn em đã xem hết nha!</p>'+pair(),'','goodbye')
 if(ac&&on)output.gain.setTargetAtTime(.04,ac.currentTime,.7)
 $('#sky').style.filter='brightness(.18)'
 after(()=>{
 $('#sky').style.filter='';if(ac&&on)output.gain.setTargetAtTime(1,ac.currentTime,.3)
 show('<h1>KHOAN ĐÃ!!!</h1><p>Anh quên mất một điều quan trọng nhất…</p><button class="hold" aria-label="Giữ trái tim">'+obj(2,'')+'</button><p>Em đặt tay lên đây và giữ thật lâu nhé.</p>'+btn('Chạm thay cho giữ','finale()'),'')
 main.insertAdjacentHTML('beforeend','<i class="paw"></i>');play($('article'),[{transform:'translateY(-100vh)'},{}],900);ding()
 let n=0;hold($('.hold'),f=>{if(f===0)n=0;if(f*5>n){n++;tone(77,.38,.2);tone(62,.22,.15,.17);play($('.hold img'),[{},{scale:1.15},{}],470)}},finale)
 },3100)
}
function finale(){
 $('.paw')?.remove()
 ding();fireHeart();show('<div class="label">I LOVE YOU</div><h1>'+heroName+'</h1><canvas class="heart"></canvas><p>Anh mong em nhớ điều này cả vào những ngày chẳng có dịp đặc biệt nào: anh thương em nhiều lắm.</p><h2 id="forever"></h2><button class="next" onclick="go(15)">Một điều cuối nữa　→</button>','')
 heart($('.heart'),true);for(let i=0;i<12;i++)after(()=>burst(W*(.1+.8*R()),H*(.15+.52*R()),100,''),i*550)
 after(()=>{$('#forever').innerHTML='Nghĩa ♡ Hoài<br><small>'+date+' — ∞</small>'},3800)
}
function end(){
 show(`<h2>Nếu cuộc đời này là một cuốn sách…</h2><p>Thì em chính là chương mà anh muốn đọc đi đọc lại nhiều lần nhất.</p><div class="memory-film" aria-label="Cuộn phim kỷ niệm"><div class="film-reel" id="reel"></div><p id="film-note" aria-live="polite"></p><div class="film-controls"><button class="btn" aria-label="Ảnh trước" onclick="filmStep(-1)">←</button><button class="btn" id="film-toggle" onclick="filmToggle()">Tạm dừng</button><button class="btn" aria-label="Ảnh sau" onclick="filmStep(1)">→</button></div><div id="film-count" aria-live="off"></div><div id="film-dots"></div></div><div class="planetEnd">${pic('images/couple/2.webp')}</div><h2><em>Merry Christmas, my love.</em></h2><p>From your Nghĩa, with all my heart.</p>${yes('Lưu lại kỷ niệm','downloadCard(-1)')}<div>${btn('Xem video của hai đứa','go(20)')}${btn('Đọc lại thư của anh','go(13)')}${btn('Mở những lời yêu thương','go(5)')}${btn('Về nhà mình','go(11)')}${btn('Chơi lại từ đầu','state.page=0;go(0)')}</div>`,'')
 if(secretReady())$('article').insertAdjacentHTML("beforeend",route(34,"Cuộc gọi bí mật"));filmIndex=0;filmPlaying=!reduce;filmRender();filmSchedule()
}


let filmIndex=0,filmPlaying=false,filmTimer;
function filmRender(){
 const p=C.memories[filmIndex],reel=$('#reel');if(!reel)return;
 const img=document.createElement('img');img.src=p.src;img.alt=p.title;img.decoding='async';img.className='film-photo';
 const frame=document.createElement('div');frame.className='film-frame';frame.appendChild(img);
 reel.replaceChildren(frame);$('#film-note').textContent=p.note;
 $('#film-toggle').textContent=filmPlaying?'Tạm dừng':'Phát lại';
 $('#film-count').textContent=(filmIndex+1)+' / '+C.memories.length+' khoảnh khắc';
 $('#film-dots').innerHTML=C.memories.map((m,i)=>'<button aria-label="Ảnh '+(i+1)+'" aria-current="'+(i===filmIndex?'true':'false')+'" class="'+(i===filmIndex?'active':'')+'" onclick="filmSelect('+i+')"></button>').join('');
 if(filmIndex+1<C.memories.length){const next=new Image();next.decoding='async';next.src=C.memories[filmIndex+1].src}
 if(!reduce)play(frame,[{opacity:0,transform:'translateX(16px)'},{opacity:1,transform:'translateX(0)'}],700);
}
function filmSchedule(){clearTimeout(filmTimer);if(filmPlaying&&[15,20].includes(sc))filmTimer=setTimeout(()=>{if(!$('#reel'))return;if(filmIndex===C.memories.length-1){filmPlaying=false;filmRender();return}filmIndex++;filmRender();filmSchedule()},4500);timers.push(filmTimer)}
function filmSelect(i){filmIndex=i;filmRender();filmSchedule()}
function filmStep(n){filmSelect((filmIndex+n+C.memories.length)%C.memories.length)}
function filmToggle(){filmPlaying=!filmPlaying;if(filmPlaying&&filmIndex===C.memories.length-1)filmIndex=0;filmRender();filmSchedule()}


