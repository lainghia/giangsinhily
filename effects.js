let $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],R=Math.random,pick=a=>a[Math.floor(R()*a.length)],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,low=reduce||navigator.hardwareConcurrency<5
let ac,on=false,beat=0,track,output,sc=0,timers=[],particles=[],motion=null
const after=(f,t)=>timers.push(setTimeout(f,t)),repeat=(f,t)=>timers.push(setInterval(f,t))
function music(state){
 on=state
 $('#sound').innerHTML='<svg width="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 17V6L21 3V14M9 9L21 6"/><ellipse cx="6" cy="17" rx="3" ry="2.5"/><ellipse cx="18" cy="14" rx="3" ry="2.5"/>'+(on?'':'<path d="M2 2L22 22"/>')+'</svg>'
 try{
 if(on&&!ac){ac=new(window.AudioContext||window.webkitAudioContext)();output=ac.createGain();output.connect(ac.destination);if(config.music){track=new Audio(config.music);track.loop=true;track.volume=.32}setInterval(song,520)}
 if(on){ac.resume();output.gain.setTargetAtTime(1,ac.currentTime,.18);if(track)track.play().catch(()=>track=null);song()}
 else if(ac){output.gain.setTargetAtTime(0,ac.currentTime,.05);track?.pause()}
 }catch{}
}
music(false)
function tone(hz,d=.6,v=.07,delay=0,type='sine'){
 if(!on||!ac||document.hidden)return
 let t=ac.currentTime+delay,g=ac.createGain(),o=ac.createOscillator();o.type=type;o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(output);o.start(t);o.stop(t+d)
}
function noise(d=.2,v=.04,h=550){
 if(!on||!ac)return
 let b=ac.createBuffer(1,Math.ceil(ac.sampleRate*d),ac.sampleRate),a=b.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=(R()-.5)*(1-i/a.length)
 let s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();s.buffer=b;g.gain.value=v;f.frequency.value=h;s.connect(f).connect(g).connect(output);s.start()
}
function song(){
 if(!on||track||document.hidden)return
 let i=beat++%32,k=[261.63,293.66,329.63,392,440,493.88,523.25,587.33,659.25],n=[2,3,4,6,5,3,2,-1,1,2,3,5,4,2,1,-1,0,2,4,6,7,6,4,3,2,3,1,2,0,-1,-1,-1][i],p=sc===13||sc===20||sc===29?.5:sc>=16?2**(([0,2,5,-3,7][sc%5])/12):1
 if([13,29].includes(sc)&&i%2===1)return
 if([3,4,5,6,7].includes(sc)&&n>=0)n=(n+2)%9
 if(sc===14&&n>=0)n=[0,2,4,6,7,6,4,3][i%8]
 if(n>=0){tone(k[n]*p,2.9,.042);tone(k[n]*2*p,1,.012);if([1,8,11,12].includes(sc))tone(k[n]*3,.9,.009)}
 if(i%4===0)tone([130.8,98,110,82.4,87.3,110,98,130.8][i/4]*(p<1?1:p),3.6,.065)
 if(sc===4||sc===12)noise(1.4,.035,300);if(sc===11&&R()<.45)noise(.12,.09,1350)
}
function ding(){[523,659,784,1046].forEach((h,i)=>tone(h,1,.06,i*.09))}
const ctx=$('#dust').getContext('2d'),stars=Array.from({length:low?160:510},()=>[R(),R(),R(),R()*6]),palette=['#ffe7b6','#ffd1e0','#fff','#fb89b6']
let W,H,last=0
function size(){W=ctx.canvas.width=innerWidth;H=ctx.canvas.height=innerHeight}
size();addEventListener('resize',size)
function burst(x=W/2,y=H/2,num=66,type='♥'){
 if(!type)noise(.65,.26,770)
 for(let i=0;i<(reduce?5:num);i++){let a=R()*6.28,v=R()*6+1;particles.push({x,y,u:v*Math.cos(a),v:v*Math.sin(a)-2,c:pick(palette),life:1,type,s:10+R()*16})}
}
function rain(type='♥'){for(let i=0;i<42;i++)particles.push({x:R()*W,y:-R()*H*.4,u:R()-.5,v:2+R()*3,life:1,c:pick(palette),s:12+R()*12,type,rain:true})}
function frame(t){
 requestAnimationFrame(frame);if(document.hidden||t-last<(reduce?100:low?32:15))return
 let dt=Math.min(3,(t-last)/16.7);last=t;ctx.clearRect(0,0,W,H)
 let snow=[3,4,12].includes(sc)
 ctx.fillStyle='#fff4d5'
 for(let [u,v,s,a] of stars){
 if(snow&&s<.75)continue
 let x=u*W,y=v*H
 if(snow&&!reduce){x+=18*Math.sin(t*.001+a);y=(y+t*.035*(s+a*.2))%H}
 ctx.globalAlpha=.48+.36*Math.sin(a+(reduce?0:t*.001*s*2))
 if(s>.983&&!snow){ctx.fillRect(x-4,y,9,1);ctx.fillRect(x,y-5,1,11)}
 else{let l=snow?3:s*1.7;if(sc===3){ctx.fillStyle='#ffccd8';ctx.beginPath();ctx.ellipse(x,y,5,2.6,a+t*.001,0,6.29);ctx.fill()}else ctx.fillRect(x,y,l,l)}
 }
 for(let p of particles){p.x+=p.u*dt;p.y+=p.v*dt;p.v+=.066*dt;p.life-=dt*(p.rain?.006:.014);ctx.globalAlpha=Math.max(p.life,0);ctx.fillStyle=p.c;if(p.type){ctx.font=p.s+'px N';ctx.fillText(p.type,p.x,p.y)}else ctx.fillRect(p.x,p.y,3,3)}
 particles=particles.filter(p=>p.life>0&&p.y<H+30);ctx.globalAlpha=1;motion?.(t)
}
requestAnimationFrame(frame)
let prev=0
document.addEventListener('pointermove',e=>{if(!reduce&&e.pointerType==='mouse'&&performance.now()-prev>90){prev=performance.now();burst(e.clientX,e.clientY,1,'✧')}})
document.addEventListener('pointerdown',e=>{
 let x=e.clientX,y=e.clientY
 if(e.target.closest('button'))tone(840,.2,.025)
 if(e.target===document.body||e.target.tagName==='ARTICLE'){
 if(y<H*.32&&x>W*.72){smile();toast('Trăng cũng cười với em rồi kìa!')}
 else if(y>H*.72)rain()
 else burst(x,y,65,'')
 }
 if(!reduce){let r=document.createElement('span');r.style='position:fixed;pointer-events:none;border:1px solid #fff9;border-radius:50%;width:24px;height:24px;left:'+(x-12)+'px;top:'+(y-12)+'px;z-index:8';document.body.append(r);r.animate([{scale:0},{scale:3,opacity:0}],450).onfinish=()=>r.remove()}
})
function heart(canvas,final=false){
 let c=canvas.getContext('2d'),a=0,start=performance.now(),scatter=-5000,drag=0
 canvas.width=760;canvas.height=440
 c.textAlign='center';c.font='bold 66px N';c.fillText(config.recipient.toUpperCase(),380,239,730)
 let data=c.getImageData(0,0,760,440).data,txt=[]
 for(let y=140;y<270;y+=2)for(let x=0;x<760;x+=2)if(data[4*(x+760*y)+3]>60)txt.push([x,y])
 let pts=Array.from({length:low?1150:3300},(_,i)=>{
 let t=R()*6.283,b=R()*6.283,r=Math.sqrt(R()),x=16*Math.sin(t)**3,y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)
 return [x*r*13,-y*r*12,76*Math.sin(b)*Math.sqrt(1-r*r),R(),...(txt[i%txt.length]||[380,220])]
 })
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e.clientX}
 canvas.onpointermove=e=>{if(e.buttons){a+=(e.clientX-drag)*.012;drag=e.clientX}}
 canvas.onclick=e=>{scatter=performance.now();burst(e.clientX,e.clientY,70,'')}
 motion=t=>{
 let age=t-start,k=reduce||final?1:Math.max(0,Math.min(1,(age-2600)/1300)),z=reduce?0:Math.sin(Math.min(1,(t-scatter)/1200)*Math.PI)
 c.clearRect(0,0,760,440);let angle=a+(reduce?0:Math.sin(age*.00064)*.48)
 for(let [x,y,b,s,tx,ty] of pts){
 let m=(1+z*s*2)*(1+.025*Math.sin(t*.004)),xx=380+(x*Math.cos(angle)+b*Math.sin(angle))*m,yy=196+y*m,l=1.4+s*3
 c.fillStyle=s>.9?'#fff4c8':b>0?'#ffacc7':'#fa669ecc'
 let f=reduce?0:Math.max(0,1-age/1100)
 c.fillRect((tx+(tx-380)*f*4)*(1-k)+xx*k,(ty+(s-.5)*f*540)*(1-k)+yy*k,l,l)
 }
 }
}
function hold(el,step,done){
 let start=0,id,finished=false
 const stop=()=>{cancelAnimationFrame(id);if(!finished){start=0;step(0);el.style.setProperty('--p','0deg')}}
 function run(){let f=Math.min(1,(performance.now()-start)/3000);el.style.setProperty('--p',f*360+'deg');step(f);if(f<1)id=requestAnimationFrame(run);else{finished=true;done()}}
 function begin(e){if(start||finished)return;e.preventDefault();if(e.pointerId!=null)el.setPointerCapture(e.pointerId);start=performance.now();run()}
 el.oncontextmenu=e=>e.preventDefault();el.onpointerdown=begin;el.onpointerup=el.onpointercancel=el.onlostpointercapture=stop;el.onkeydown=e=>{if(e.key===' '||e.key==='Enter')begin(e)};el.onkeyup=stop
}
function play(el,frames,d=600){return el?.animate(frames,{duration:reduce?1:d,easing:'ease-in-out'})}

function starNote(){pop('<h2>✧</h2><p>'+pick(miss)+'</p><i>Gửi '+pick(config.nicknames).toLowerCase()+' của anh</i>');ding()}
function smile(){if($('#smile'))return;let el=document.createElement('span');el.id='smile';el.textContent='◡';document.body.append(el);setTimeout(()=>el.remove(),2300)}

