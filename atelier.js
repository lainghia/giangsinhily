const item=(i,c='ingredient')=>pic(art('item'+i),c)
const clampUnit=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
function xy(e,el){let r=el.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
function stageView(label,name,content,hint,actions){
 show('<div class="label">'+label+'</div><h1>'+name+'</h1><div class="set">'+content+'</div><div class="cue" role="status">'+hint+'</div><div class="tools">'+actions+'</div>','','place workshopScene')
}
function cue(s){if($('.cue'))$('.cue').textContent=s}
function transient(where,html,ms){let box=document.createElement('div');box.className='transient';box.innerHTML=html;where.append(box);setTimeout(()=>box.remove(),ms)}
let mode='seed',species=2,rainId
while(day.beds.length<24)day.beds.push(null)
function gardenView(){
 clearInterval(rainId)
 stageView('Vườn của Thu Hoài','Một mùa hoa của em','<div class="climate"></div><div class="field"></div><button class="skyDial" onclick="changeSky()"></button><button class="harvest" onclick="if(day.basket.length)clearInterval(rainId);arrange()"></button>',
 'Kéo dọc luống đất để gieo hạt. Mỗi ô đất có thể trồng một loài khác nhau.',
 btn('Hạt · '+varieties[species],'chooseSeed()')+btn(item(5)+' Tưới','toolMode(1)')+btn('Hái hoa','toolMode(2)')+btn('Gói hoa','if(day.basket.length)clearInterval(rainId);arrange()'))
 let field=$('.field')
 field.innerHTML=many(24,i=>'<button class="plot" style="--delay:-'+i*.31+'s"></button>')
 day.beds.forEach((_,i)=>renderPlot(i))
 let handled=null
 function sweep(e){let el=document.elementFromPoint(e.clientX,e.clientY)?.closest('.plot');if(!el||handled.has(el))return;handled.add(el);cultivate([...field.children].indexOf(el))}
 field.onpointerdown=e=>{field.setPointerCapture(e.pointerId);handled=new Set();sweep(e)}
 field.onpointermove=e=>{if(handled)sweep(e)}
 field.onpointerup=field.onpointercancel=()=>handled=null
 field.onclick=e=>{if(e.detail===0&&e.target.closest('.plot'))cultivate([...field.children].indexOf(e.target.closest('.plot')))}
 toolMode(['seed','water','cut'].indexOf(mode));changeSky(day.weather);basketCount()
}
function renderPlot(i){
 let el=$('.field').children[i],p=day.beds[i]
 el.setAttribute('aria-label',(p?varieties[p.k]+' · '+['Hạt','Mầm','Nụ','Đã nở'][p.s]:'Đất trống')+' · '+(i+1))
 el.innerHTML=p?flower(p.k,p.s):'<i></i>';el.className='plot phase'+(p?p.s:'Empty')
}
function basketCount(){$('.harvest').textContent=day.beds.filter(x=>x?.s===3).length+' đang nở · Giỏ '+day.basket.length}
function toolMode(n){
 mode=['seed','water','cut'][n];all('.tools .btn').forEach((b,i)=>b.classList.toggle('yes',i===n))
 cue(['Kéo trên đất để gieo '+varieties[species].toLowerCase()+'. Chạm tên hoa để đổi hạt.','Lướt bình trên các mầm cây. Mỗi lượt tưới, cây lớn thêm một chút.','Lướt qua những bông đã nở để hái. Anh giữ giỏ cho em.'][n])
}
function chooseSeed(){pop('<h2>Hôm nay mình trồng gì?</h2><div class="packs">'+varieties.map((n,i)=>'<button onclick="pickSeed('+i+')">'+flower(i)+n+'</button>').join('')+'</div>')}
function pickSeed(k){species=k;modal.close();$('.tools button').textContent='Hạt · '+varieties[k];toolMode(0)}
function cultivate(i,wet=false){
 if(i<0)return
 let p=day.beds[i],el=$('.field').children[i]
 if(!p){if(wet)return;if(mode!=='seed')return cue('Ở đây chưa có cây. Chọn hạt giống trước nhé.');day.beds[i]={k:species,s:0};noise(.16);renderPlot(i);play(el.firstChild,[{translate:'0 -44px',opacity:.1},{}],370)}
 else if(p.s<3){
 if(!wet&&mode!=='water')return cue('Mầm '+varieties[p.k].toLowerCase()+' cần nước. Em chọn bình tưới hoặc đổi trời sang mưa nhé.')
 p.s++;renderPlot(i);transient(el,many(5,j=>'<i class="drip" style="left:'+(20+j*14)+'%;animation-delay:'+j*.05+'s"></i>'),750)
 if(!wet){let r=el.getBoundingClientRect(),can=document.createElement('div');can.innerHTML=item(5);can.className='can';can.style.top=r.top-45+'px';can.style.left=Math.max(0,r.left-35)+'px';document.body.append(can);setTimeout(()=>can.remove(),480)}
 if(!wet)tone(330+p.s*108,.35)
 if(p.s===3){cue(petals[p.k]);mark('bloom');if(!wet)ding()}
 }else if(!wet){
 if(mode!=='cut')return cue(petals[p.k]+' Chọn Hái hoa để cho vào giỏ nhé.')
 let r=el.getBoundingClientRect(),to=$('.harvest').getBoundingClientRect(),f=el.firstChild.cloneNode(true)
 f.classList.add('flight');Object.assign(f.style,{left:r.x+'px',top:r.y+'px',width:r.width+'px'});document.body.append(f)
 play(f,[{},{translate:(to.x-r.x)+'px '+(to.y-r.y)+'px',scale:.15,rotate:'45deg'}],590).onfinish=()=>f.remove()
 day.basket.push(p.k);day.beds[i]=null;renderPlot(i);tone(740,.35);if(day.basket.length>=3)shard(2)
 }else return
 basketCount();save()
}
function changeSky(n=(day.weather+1)%4){
 clearInterval(rainId);day.weather=n;save();$('.set').dataset.weather=n;$('.skyDial').textContent=['Nắng nhẹ','Mưa phùn','Chiều tà','Đom đóm'][n]+'  ↻'
 $('.climate').innerHTML=[1,3].includes(n)?many(34,j=>'<i class="'+(n===1?'drip':'glint')+'" style="top:'+R()*75+'%;left:'+100*R()+'%;animation-delay:-'+R()*3+'s"></i>'):''
 if(n===1){cue('Để mưa tưới giúp em. Mình đứng dưới mái hiên ngắm hoa nhé.');rainId=setInterval(()=>{if(!$('.field'))return clearInterval(rainId);day.beds.forEach((p,i)=>{if(p&&p.s<3)cultivate(i,true)})},1900);timers.push(rainId)}
}
day.lamps??=[]
function lake(){
 stageView('Hồ trăng','Đèn trôi về phía anh','<div class="waterline"></div><svg class="constellation" viewBox="0 0 100 100" preserveAspectRatio="none"></svg><div class="flotilla"></div><button class="moonTouch" aria-label="Nối sao hình tim" onclick="traceHeart()"></button><button class="koi" aria-label="Cá vàng" onclick="fish()"><svg viewBox="0 0 90 45"><path d="M4 21Q26 -5 56 17Q74 22 86 4L81 23L87 40Q72 25 55 27Q25 48 4 21" fill="#ffc362"/><path d="M17 14Q26 8 37 14L29 22Z" fill="#fff3be"/><circle cx="14" cy="21" r="2"/></svg></button>',
 'Chạm mặt hồ để gọi cá. Chạm vào trăng để nối những vì sao.',yes('Gấp một chiếc đèn','paperLamp()')+btn('Vẽ sao','starPen()')+btn('Nhật ký đèn','lampBook()'))
 let s=$('.set');drawLake();floatLamps()
 s.onclick=e=>{if(e.target.closest('button'))return;let [x,y]=xy(e,s)
 if(y<.52){if(day.stars.length<60){day.stars.push([100*x,100*y]);drawLake();save();tone(480+320*x)}return}
 ripple(x,y);$('.koi').style.left=clampUnit(x*100,8,81)+'%';$('.koi').style.top=clampUnit(y*100,54,89)+'%';tone(320,.7,.025)}
}
function drawLake(){$('.constellation').innerHTML=skyLines();$('.set').classList.toggle('silk',day.stars.length>=5)}
function starPen(){day.stars=[];drawLake();save();cue('Mỗi lần chạm lên trời, một ngôi sao sẽ sáng. Chạm trăng để ghép hình tim.')}
function traceHeart(){day.stars=[[50,45],[22,24],[24,12],[39,9],[50,17],[61,9],[76,12],[78,24],[50,45]];drawLake();save();mark('stars');shard(3);cue('Có những lúc anh chẳng cần đi đâu xa. Chỉ cần được ngồi cạnh em như thế này là đủ rồi.')}
function ripple(x,y){transient($('.set'),'<b class="ringlet" style="left:'+x*100+'%;top:'+y*100+'%"></b>',1400)}
function floatLamps(){
 let f=$('.flotilla');f.innerHTML=day.lamps.slice(-9).map((v,j)=>'<button class="lotus" style="left:'+v.x+'%;top:'+v.y+'%;width:'+(v.y*.23)+'%;animation-delay:-'+j*.75+'s;--h:'+v.h+'deg" aria-label="Đèn '+(j+1)+'">'+item(6)+item(6)+'</button>').join('')
 all('.lotus').forEach((b,j)=>b.onclick=()=>{cue(day.lamps.slice(-9)[j].note);tone(650)})
}
function lampBook(){pop('<h2>Những lời gửi theo trăng</h2><div id="lettersAtLake"></div>'+btn('Viết điều ước','paperLamp()')+route(12,'Thả đèn trời'));for(let l of day.lamps.slice().reverse()){let p=document.createElement('p');p.textContent=l.note;$('#lettersAtLake').append(p)}}
function paperLamp(){
 if($('.launch'))return cue('Còn một chiếc đèn bên bờ đang chờ em thả đấy.')
 pop('<h2>Gửi một điều ước</h2><div class="paperLotus"><div class="paperFold"><i></i><i></i><i></i><i></i></div>'+item(6)+'</div><div>'+choice(['Hồng','Tím','Vàng'],'lampColor')+'</div><textarea maxlength="180" rows="3" aria-label="Điều ước" placeholder="Điều em mong cho hai đứa…"></textarea><br>'+yes('Gấp cánh sen','foldLamp(this)'))
 lampColor(0)
}
let lampHue=0
function lampColor(i){lampHue=[0,-60,45][i];$('.paperLotus').style.filter='hue-rotate('+lampHue+'deg)'}
function foldLamp(b){
 let note=$('dialog textarea').value.trim()||'Mong cho hai đứa mình luôn có thời gian ngồi cạnh nhau.'
 b.disabled=true;$('.paperLotus').classList.add('folded');noise(.48);play($('.paperLotus'),[{transform:'perspective(500px) rotateX(70deg)'},{transform:'rotateY(90deg)'},{}],650)
 after(()=>{if(!modal.open||!b.isConnected)return;modal.close();let s=$('.set')
 s.insertAdjacentHTML('beforeend','<button class="launch" aria-label="Thả đèn" style="filter:hue-rotate('+lampHue+'deg)">'+item(6)+'</button>')
 cue('Kéo đèn từ bờ ra mặt hồ rồi buông tay. Hoặc chạm đèn để thả.')
 let l=$('.launch'),pt
 l.onpointerdown=e=>{l.setPointerCapture(e.pointerId);pt=null}
 l.onpointermove=e=>{if(l.hasPointerCapture(e.pointerId)){let [x,y]=xy(e,s);pt=[100*clampUnit(x,.12,.88),100*clampUnit(y,.54,.89)];l.style.left=pt[0]+'%';l.style.top=pt[1]+'%'}}
 function release(){if(!l.isConnected)return;let [x,y]=pt||[20+R()*60,63+R()*20];l.remove()
 let others=day.lamps.slice(-8)
 for(let q=0;q<45&&others.some(a=>Math.hypot((x-a.x)*.84,y-a.y)<14);q++){x=11+19*(q%5);y=55+15*(Math.floor(q/5)%3)}
 day.lamps.push({x,y,h:lampHue,note});state.wish=note;save();ding();ripple(x/100,y/100);floatLamps();cue('Anh để một ngọn đèn giống thế bên cửa sổ. Lát về nhà, em tìm thử nhé.')}
 l.onpointerup=l.onclick=release
 },1050)
}
function kitchen(){
 if(day.baked||day.recipe?.step>=8)return icing()
 const r=day.recipe??={step:0,progress:0}
 const names=['Đập trứng','Đổ 120 ml sữa','Rây 150 g bột','Đánh bột','Rót vào khuôn','Đưa vào lò','Canh bánh','Lấy bánh ra']
 let n=r.step,oven=n>=6,src=[0,1,2,3,4,7][n]
 const tips=['Kéo quả trứng đến mép tô rồi gõ nhẹ để tách vỏ.','Giữ bình nghiêng trên tô đến vạch 120 ml. Thả tay để ngừng.','Kéo túi bột lên tô, lắc qua lại để rây bột.','Xoay phới quanh tâm tô ba vòng. Bột sẽ mịn dần.','Kéo tô bột lên trên khuôn và giữ để rót.','Kéo khuôn bánh lên giá giữa lò.','Chạm núm bên phải để bật lò.','Bánh chín rồi. Chạm khuôn để lấy bánh ra nhé.']
 stageView('Tiệm bánh của hai đứa',names[n],'<div class="stationery">'+(oven?'':many(4,j=>'<span class="'+(j<n?'used':'')+'">'+item(j)+'</span>'))+'</div><div class="targetBowl">'+item(n<4?4:7)+'<div class="mixture"></div></div>'+(n<5?'<button class="held" aria-label="'+names[n]+'">'+item(src)+'<i></i></button>':'')+'<div class="scaleLine"><b></b><span></span></div>',tips[n],btn(['Gõ trứng','Rót thêm','Rây thêm','Khuấy một vòng','Rót thêm','Đặt vào lò','Bật lò','Lấy bánh'][n],'assistBake()')+btn('Làm lại','restartBake()')+btn('Trang trí ngay','startIcing()'))
 let set=$('.set'),tool=$('.held')||$('.targetBowl'),bowl=$('.targetBowl'),lastAngle,lastX,active=false,stream,busy=false
 set.dataset.step=n;set.classList.toggle('ovenScene',n>=5)
 function render(){
 let v=r.progress;set.style.setProperty('--v',n===7?1:v)
 $('.scaleLine b').style.width=v*100+'%';$('.scaleLine span').textContent=n===1?Math.round(v*120)+' / 120 ml':n===2?Math.round(v*150)+' / 150 g':n===3?(v*3).toFixed(1)+' / 3 vòng':n===7?'Bánh đã chín':n===6&&!stream?'160 °C':Math.round(100*v)+'%'
 }
 render()
 function stop(){clearInterval(stream);active=false;tool.classList.remove('pour');lastX=lastAngle=null;save()}
 function advance(d){
 if(busy||!set.isConnected)return
 r.progress=clampUnit(r.progress+d);render()
 if(r.progress<.999)return
 stop();busy=true;set.classList.add('ready');tone(660,.55);noise(.2)
 r.progress=0;r.step++;save()
 if(n===6)ding()
 after(()=>{if(!set.isConnected)return;if(n===7)startIcing();else kitchen()},reduce?1:650)
 }
 function toastBake(){
 if(busy||stream)return
 set.classList.add('baking');cue('Mùi bánh thơm quá… Anh xin miếng ở rìa thôi, phần giữa mềm nhất để cho em.');noise(.43);stream=setInterval(()=>advance(.02),95);timers.push(stream)
 }
 window.assistBake=()=>{if(n===6)return toastBake();if(busy)return
 tool.classList.add('pour');if(n<5){tool.style.left='54%';tool.style.top=n===3?'47%':'33%'}
 if(n===3)play(tool,[{rotate:'0deg',translate:'12% 0'},{translate:'-30% 5%'},{rotate:'360deg',translate:'12% 0'}],420)
 advance([1,.25,.25,1/3,.5,1,1,1][n]);after(()=>tool.classList.remove('pour'),350)}
 if(n===7)transient(set,many(6,i=>'<i class="steamWisp" style="left:'+(34+i*6)+'%;animation-delay:'+i*.25+'s"></i>'),3700)
 if(n===6){set.insertAdjacentHTML('beforeend','<button class="dial" aria-label="Núm nhiệt độ"></button>');$('.dial').onclick=toastBake;return}
 if(n===7){bowl.onclick=()=>advance(1);return}
 let origin
 tool.onpointerdown=e=>{if(busy)return;origin=xy(e,set);active=true;tool.setPointerCapture(e.pointerId)}
 tool.onpointermove=e=>{
 if(!active||busy)return
 let [x,y]=xy(e,set);tool.style.left=clampUnit(x,.11,.89)*100+'%';tool.style.top=clampUnit(y,.18,.88)*100+'%'
 let near=x>.22&&x<.78&&y>.18&&y<.77
 if(!near){clearInterval(stream);stream=null;tool.classList.remove('pour');lastAngle=null;return}
 if(n===3){
 let a=Math.atan2(y-.6,x-.5);if(lastAngle!=null&&Math.hypot(y-.6,x-.5)>.06){let delta=Math.abs(a-lastAngle);advance(Math.min(.53,delta,Math.PI*2-delta)/(Math.PI*6))}lastAngle=a;return}
 if(n===2){tool.classList.add('pour');if(lastX!=null)advance(Math.min(.09,Math.abs(x-lastX)*.58));lastX=x;return}
 if((n===1||n===4)&&!stream){tool.classList.add('pour');stream=setInterval(()=>advance(.02),38);timers.push(stream)}
 }
 tool.onpointerup=e=>{
 if(!active||busy)return
 let [x,y]=xy(e,set);stop();stream=null
 if(Math.hypot(x-origin[0],y-origin[1])<.025)return assistBake()
 if((n===0||n===5)&&x>.18&&x<.82&&y>.24&&y<.84)return advance(1)
 tool.style.left=tool.style.top=''
 }
 tool.onpointercancel=()=>{stop();stream=null;tool.style.left=tool.style.top=''}
 tool.onclick=e=>{if(!e.detail)assistBake()}
}
function restartBake(){day.recipe=null;day.baked=false;day.step=0;save();kitchen()}
function startIcing(){day.baked=true;save();ding();icing()}

