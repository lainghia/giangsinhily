const main=$('main'),modal=$('dialog'),C=config,A=C.sender,B=C.recipient,date=C.start.split('-').reverse().join('.'),bg=n=>'images/backgrounds/'+n+'.webp',deco=n=>'images/decorations/'+n+'.webp',ch=n=>'images/characters/'+n+'.webp',pic=(src,cl='')=>`<img class="${cl}" alt="" draggable="false" src="${src}">`,obj=(n,cl='obj')=>pic(deco(n),cl),btn=(s,f,k='')=>`<button class="btn ${k}" onclick="${f}">${s}</button>`,yes=(s,f)=>btn(s,f,'yes'),heroName=`<strong onclick="rain('Anh yêu em')">${B}</strong>`
const titles=['Lạc vào thế giới của chúng mình','Mật mã trái tim','Vũ trụ của anh','Đồng hồ tình yêu','Về phía anh','111 điều anh thích','Máy đo độ yêu','Gắp một cuộc hẹn','Album hai đứa','Hợp đồng yêu','Khi em cần anh','Nhà của hai đứa','Điều ước','Thư gửi em','Lời chào','Món quà cuối']
const key='hoai-love-26'
let state={read:[],won:[],page:0},tt,clicks=0,clicked=0
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{}
const returning=state.seen
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{toast('Em giữ trang mở nhé, trình duyệt này chưa cho lưu tiến trình.')}}
function toast(s,d=3100){clearTimeout(tt);$('aside').textContent=s;tt=setTimeout(()=>$('aside').textContent='',d)}
function pop(html){$('section').innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()}
function animal(n=1){return `<button class="animal ${n===2?'bunny':'bear'}" aria-label="${n===2?'Thỏ Hoài':'Gấu Nghĩa'}" onclick="pet(this,event)">${pic(ch(n))}${outfit(n)}<i></i></button>`}
const pair=(hug=false)=>`<span class="pair ${hug?'hug':''}">${animal()}${animal(2)}</span>`
function pet(el,e){
 let bun=el.classList.contains('bunny'),special=e.target.tagName==='I',now=Date.now()
 if(!bun){clicks=now-clicked<800?clicks+1:1;clicked=now}
 tone(bun?920:420,.29);tone(bun?1130:670,.28,.06,.11)
 play(el,[{}, {rotate:'-10deg',translate:'0 -13px',filter:'sepia(.4) saturate(1.8)'},{}])
 if(!bun&&clicks>=4){clicks=0;pop(animal()+obj(5)+'<p>Hoa cho cô gái kiên trì nhất vũ trụ!</p>');return}
 if(special&&!bun){noise();toast('Hắt… xì! Ai cù mũi anh thế?')}
 else if(!modal.open)toast(bun?'Tai thỏ nóng lên rồi kìa…':pick(miss))
 burst(e.clientX,e.clientY,12)
}
document.addEventListener('touchstart',e=>{if(e.touches.length>1&&new Set(Array.from(e.touches,t=>t.target.closest('.animal')).filter(Boolean)).size>1){$('.pair')?.classList.add('hug');burst()}},{passive:true})
function hello(){let h=new Date(Date.now()+25200000).getUTCHours();return h<5||h>=23?'Muộn rồi đó công chúa nhỏ, nhớ nghỉ ngơi nhé!':h<11?'Chào buổi sáng em bé của anh!':h<14?'Em đã ăn trưa chưa đấyyyy?':'Hôm nay của em thế nào rồi?'}
function chapters(){
 pop(`<h2>Nghĩa ♡ Hoài</h2><p>${hello()}</p>${state.page?yes('Đọc tiếp · '+place(state.page),'resumeTrip()'):''}<div class="menu">${titles.map((t,i)=>`<button onclick="go(${i})">${String(i+1).padStart(2,'0')} · ${t}</button>`).join('')}</div><p class="fine">${state.read.length} lời đã mở · ${state.won.length} phiếu hẹn</p>${btn('Xóa dữ liệu','resetData()')}${window.DeviceOrientationEvent?btn('Nghiêng bầu trời','tilt()'):''}`)
}
async function tilt(){try{if(DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted')throw 0;window.ondeviceorientation=e=>{if(!reduce)$('#sky').style.transform='scale(1.04) translateX('+Math.min(1,Math.max(-1,e.gamma/40))+'%)'};modal.close();toast('Nghiêng điện thoại thật nhẹ nhé!')}catch{modal.close();toast('Em vẫn có thể chạm vào bầu trời nhé.')}}
function resetData(){pop('<p>Xóa tiến trình, phiếu hẹn, lời đã đọc và điều ước trên máy này?</p>'+btn('Giữ lại','modal.close()')+yes('Xóa và chơi lại','erase()'))}
function erase(){try{localStorage.removeItem(key)}catch{}location.reload()}
function emergency(){pop('<h2>Em nhớ anh rồi đúng không?</h2>'+pair()+yes('Dạ nhớ nhiều lắm','missMe(1)')+btn('Nhớ một xíu thôi','missMe(0)'))}
function missMe(m){pop((m?pair(true):'<h2>⚲</h2>Để anh xem một xíu là bao nhiêu nào…'+obj(2))+'<h2>'+(m?'Anh cũng nhớ em nhiều lắmmmm!':'Ơ, một xíu của em cũng to ghê ha!')+'</h2><p>'+pick(miss)+'</p>');play($('section .bear,section img'),[{transform:m?'translateX(-230px)':'scale(.1)'},{}],1100);ding()}
const backs=[0,0,0,1,2,0,0,0,3,3,3,4,2,3,0,0]
function legacy(i){
 if(i<0||i>15)return
 modal.close();timers.forEach(clearTimeout);timers=[];motion=null;particles=[];sc=i;toast('',1)
 if(i>0)state.page=i;state.seen=true;save()
 let b=backs[i],sky=$('#sky');sky.style.backgroundImage='url('+bg(b)+')';sky.style.backgroundSize=b?'cover':'';sky.style.filter=b?'brightness(.59)':''
 skyChange()
 document.body.classList.toggle('cabin',i===11)
 document.body.classList.toggle('skyway',i===2)
 if(i<15)new Image().src=bg(backs[i+1])
 if(ac&&on&&!reduce){output.gain.setTargetAtTime(.18,ac.currentTime,.1);after(()=>output.gain.setTargetAtTime(1,ac.currentTime,.45),320)}
 scrollTo(0,0);main.innerHTML='<article></article>'
 ;[intro,lock,space,clockScene,road,jar,meter,claw,album,contract,drawers,home,wish,readLetter,reveal,credits][i]()
}
function show(html,next='Đi tiếp cùng anh',cl=''){
 $('.starSecret')?.remove()
 if([0,2,12,14,15].includes(sc))document.body.insertAdjacentHTML('beforeend','<button aria-label="Sao nhỏ" class="starSecret" onclick="starNote()">✦</button>')
 let a=$('article');a.className=cl;a.innerHTML=html+(next?`<button class="next" onclick="go(${sc===1?16:sc+1})">${next}　→</button>`:'')
}
const heading=(s,small=titles[sc])=>`<div class="label">${small}</div><h1>${s}</h1>`
let noCount=0
function originalIntro(){
 noCount=0
 show(`<h1>Lạc vào thế giới của chúng mình</h1><div class="stage">${animal(0)}<div class="speech">Ơ…</div></div><div class="label"><svg width="14" height="17" viewBox="0 0 16 19" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="8" width="12" height="10" rx="2"/><path d="M5 8V5a3 3 0 0 1 6 0v3M8 12v3"/></svg>Khu vực bảo mật cấp độ trái tim</div><div class="ask">Bạn có phải là ${heroName},<br>em bé đáng yêu nhất của Hiếu Nghĩa không?</div><div id="choices">${yes('<b>♥</b> Dạ đúng là emmmm!','accept()')}${btn('Không phải đâu','decline(this)')}</div>${returning&&state.page?'<button class="next" onclick="resumeTrip()">Đọc tiếp từ lần trước　→</button>':''}`,'','hero')
 after(()=>{if(!noCount)$('.speech').textContent=returning?'Ơ, em lại nhớ anh rồi à?':'Cuối cùng em cũng đến rồi à?'},750)
 after(()=>{if(!noCount)$('.speech').textContent='Anh chờ em mãi đấyyyy!'},3400)
}
function decline(el){
 noCount=noCount%3+1;$('.speech').textContent=['','Ơ kìa, anh nhận nhầm người yêu à?','Em suy nghĩ kỹ lại xem nào…','Thế người yêu anh đâu mất rồi?'][noCount]
 el.style.translate=noCount===1?'-25px 40px':'';el.style.scale=noCount===2?.84:1
 $('.bear img').src=ch(noCount===1?1:0);$('.bear').style.rotate=noCount*5+'deg';$('.bear').classList.toggle('sleep',noCount===3);tone(290/noCount)
 if(noCount===2)$('.bear').insertAdjacentHTML('beforeend','<span id="tear"></span>')
 if(noCount===3){$('#choices').innerHTML=yes('Cho em chọn lại','go(0)')+btn('Không phải đâu','rest()')}
}
function accept(){
 noCount=4;$('#tear')?.remove();$('.bear').classList.remove('sleep');if(!ac)music(true);ding();burst();$('.bear').classList.add('jump');$('.speech').textContent='Xác nhận thành công!';$('#choices').innerHTML='<p>Đúng là em bé mà anh thích nhất thế giới rồi!</p>';after(()=>go(1),2000)
}
function lock(){
 show(heading('Có một ngày mà anh muốn nhớ mãi…')+obj(0)+'<p>Em còn nhớ ngày chúng mình bắt đầu yêu nhau không?</p><form onsubmit="unlock();return false"><input aria-label="Ngày yêu nhau" placeholder="DD / MM / YYYY" maxlength="10" inputmode="numeric" autocomplete="off"><button class="btn yes">Mở khóa ♡</button></form><p id="hint" role="status"></p><button onclick="$(\'#hint\').textContent=\'Ngày mùng 5 tháng 9 năm 2026, em bé ơi!\'">Cho em một gợi ý nhé?</button>','')
}
function unlock(){
 if($('input').value.trim().replace(/[-/]/g,'')!==date.replaceAll('.','')){
 $('#hint').innerHTML=animal()+'<br>Ơ kìa, anh tưởng em nhớ chứ… Cho em thêm một cơ hội đó!';play($('.obj'),[{}, {translate:'-15px'},{translate:'15px'},{}],350);tone(180);return}
 ding();burst(W/2,H*.6,low?100:500);show(obj(2)+'<h1>'+date+'</h1><p>Ngày mà thế giới của anh có thêm một người đặc biệt.</p>','Đến thị trấn của mình')
}
const planets=['Kỷ niệm','Nỗi nhớ','Hạnh phúc','Cái ôm','Tương lai']
function space(){
 let lines=['Người ta nói vũ trụ này rộng lớn lắm.','Có hàng tỷ ngôi sao.','Có hàng tỷ người.','Vậy mà chẳng hiểu sao…','Cả thế giới của anh lại vừa vặn trong một người.','Người ấy tên là '+B+'.',C.greeting]
 show(heading('Trong vũ trụ của anh,<br>có một nàng <em>Thu Hoài.</em>','A little universe for my love')+'<canvas class="heart"></canvas><p class="fine">Kéo để xoay trái tim · Chạm vào một hành tinh</p><p id="lines">'+lines[0]+'</p><div class="planets">'+planets.map((s,i)=>`<button onclick="secret(${i})" style="filter:hue-rotate(${i*42}deg)">${obj(3,'')}${s}</button>`).join('')+'</div>','Xem đồng hồ của hai đứa')
 heart($('.heart'));lines.slice(1).forEach((s,i)=>after(()=>{$('#lines').textContent=s;play($('#lines'),[{opacity:0},{}])},(i+1)*2700))
}
function secret(i){pop(obj(3)+'<h2>'+planets[i]+'</h2><p>'+['Ngày '+date+' là ngôi sao đầu tiên trên bản đồ của hai đứa.','Ở đây một phút xa em dài bằng một vòng quanh Mặt Trời.','Anh đặt tên hành tinh này theo tiếng cười của em.','Trọng lực ở đây kéo em thẳng vào lòng anh.','Còn nhiều khoảng trống cho những nơi mình sẽ đi cùng nhau.'][i]+'</p>');ding()}
const startDate=Date.parse(C.start+'T00:00:00+07:00')
function clockScene(){
 show(heading('Chúng mình đã cùng nhau đi qua…','Nghĩa ♡ Hoài')+'<div class="swing">'+pair()+'</div><button class="time" onclick="toast(pick(miss))">'+['ngày','giờ','phút','giây'].map(t=>'<span><b></b>'+t+'</span>').join('')+'</button><p>Từng ấy thời gian vẫn chưa đủ để anh hết thích em.</p><p>Và anh mong chiếc đồng hồ này sẽ còn chạy thật lâu, thật lâu nữa.</p>'+btn('Những cột mốc của mình','milestones()'),'Chạy về phía anh')
 function tick(){let s=Math.max(0,Math.floor((Date.now()-startDate)/1000));all('.time b').forEach((b,i)=>{let n=String([Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60][i]).padStart(2,'0');if(n!==b.textContent){b.textContent=n;play(b,[{transform:'rotateX(70deg)'},{}],300)}})}
 tick();repeat(tick,500)
}
function milestones(){let d=new Date(C.start),m=n=>new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,d.getUTCDate())).toISOString().slice(0,10)
 pop('<h2>Ngày của chúng mình</h2>'+[C.start,new Date(+d+8640000000).toISOString().slice(0,10),'2026-12-25',m(6),m(12)].map((s,i)=>'<p>'+(Date.now()>=Date.parse(s+'T00:00:00+07:00')?'♥ ':'♡ ')+s.split('-').reverse().join('.')+' · '+['Ngày đầu yêu nhau','100 ngày','Giáng sinh đầu tiên','Nửa năm','Một năm'][i]+'</p>').join(''))}

function rest(){show(animal(0)+'<h2>Vậy anh ngồi đây đợi Bé Hoài nhé.</h2>'+btn('Quay lại','go(0)'),'')}
function skyChange(){
 if(backs[sc]===0)$('#sky').style.backgroundImage='url('+ (matchMedia('(max-aspect-ratio:1/1)').matches?'images/backgrounds/mobile.webp':bg(0))+')'
}
addEventListener('resize',skyChange)
document.addEventListener('pointermove',e=>{
 if(!reduce&&e.pointerType==='mouse'&&!window.ondeviceorientation&&backs[sc]===0)$('#sky').style.transform='scale(1.025) translate('+((e.clientX/W-.5)*1.5)+'%,'+((e.clientY/H-.5)*1.5)+'%)'
})

