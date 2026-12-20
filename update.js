const bios=['背着画板沿岸写生，画册里留了一页空白，等着画故乡。','在海上生活了四十年，每到满月就回这座港口。','专门收藏正在消失的景色，每只手提箱都装着一段旅行。','想不起名字，只记得小时候在森林里追逐的光。','徒步走过七个港口，随身带着一本写满风味的笔记。','受邀为下一场晚宴挑选酒品，喜欢观察水域中的生命。','夜班乐手，想从云影与星光中找到下一首曲子的旋律。','码头花店的主人，会给每束花写一张小小的故事卡。']
const replies=[
['就是这片颜色！小时候我在这样的田埂上，把整盒颜料都打翻了。','这幅画我想留到秋天再画。今天，我其实想看看家乡的春天。'],
['四十年前的那个夜晚，我也曾在甲板上见过这样的月亮。','好久没上岸了，这一口倒让我有点想念浪花。'],
['我愿意腾出箱子里最后的一个位置。把这片风景留给我好吗？','好看的小景致。要是再有几分罕见，我就要带它远行了。'],
['树叶沙沙响……我想起来了，那棵树下有人在等我回家。','还是没找到那棵树。不过，今晚有人听我说话了。'],
['第三种味道藏在最后一口。容我把它写进旅途的最后一页。','开头很干净，但我还在等第三种味道登场。'],
['看，那水面动了一下。就让这一杯来揭开晚宴的序幕吧。','酒体很稳。若水底有个小生命游过，宾客们一定会屏息。'],
['有了！高处的云是长音，落下的光是几个短音。今晚就吹给你听。','这个节奏适合低音部。我还缺一段像夜空那么开阔的旋律。'],
['闻到了吗？就像清晨掀开花店门帘的那一刻。','挺清爽的。下次我带一枝花来，试试放进杯里吧。']]
let hubTime=0,arrival=false
const seats=[605,834,1061]
function person(x,id,pose,cx,feet,h,flip=false){
 let im=assets['walk'+Math.floor(id/4)];if(!im.naturalWidth)return
 x.save();x.translate(cx,feet);if(flip)x.scale(-1,1)
 x.drawImage(im,pose*280+16,id%4*280+3,250,274,-h*.457,-h,h*.914,h);x.restore()
}
function room(enter=false){warmRoom();
 free=false;r.stools??=[...r.guests];r.opened??=r.count>=3;step('room')
 let spots=(name,l,t,fn,cl='')=>'<button class="spot '+cl+'" style="left:'+l+'%;top:'+t+'%" onclick="'+fn+'">'+name+'</button>'
 let fresh=db.newbies||[]
 page('<div class="due">'+rentNotice()+'</div><div class="pan"><section id="hall"><canvas id="pub" width="1672" height="941"></canvas>'+spots('收藏柜 · 图鉴',14,23,'tab=0;book(true,true)')+spots('望远镜 · 探索',85,35,'travel()',!r.opened?'next':'')+spots('调酒师 · 调酒',50,35,'work()',r.opened?'next':'')+r.guests.map(i=>spots(guest[i],seats[r.stools.indexOf(i)]/16.72,80,'profile('+i+')','client')).join('')+'</section></div>'+touchHall()+'<section class="dock"><div><b>'+((!r.guests.length||!r.bag.length&&r.opened)?'今晚已结束，请点击打烊':!r.opened?'点击望远镜，出发探索':'点击调酒师，开始调酒')+'</b>　'+effects[r.sky]+'　·　背包 '+r.bag.length+' 份</div><div class="row">'+btn('经营详情','info()','mini')+btn('常驻生物 '+Object.keys(db.animals).length,'tab=1;book(true,true)','mini')+(r.opened?btn('打烊','askEnd()','mini red'):'')+'</div></section>')
 let hall=$('hall')
 if(hall.parentElement&&hall.parentElement.classList.contains('pan'))hall.parentElement.scrollLeft=(hall.offsetWidth-hall.parentElement.clientWidth)/2
 residentButtons();if(fresh.length){tip('新住客 · '+fresh.map(i=>pets[i]).join('、')+' 加入酒馆');db.newbies=[];save()}
 let c=$('pub'),x=c.getContext('2d'),start=performance.now(),last=-100
 if(c.clientWidth&&c.clientWidth<850){c.width=1168;c.height=657;x.scale(c.width/1672,c.height/941)}
 function draw(now){
 frame=requestAnimationFrame(draw);if(freezeAt!==null)return;if(now-last<42)return;last=now
 let t=now-start,im=assets.room
 if(!im.naturalWidth||!assets.staff.naturalWidth){start=now;return}
 x.drawImage(im,0,0,1672,941)
 let phase=[0,0,1,1,2,3,2,3,2,3,1,4,4,4,5,5,5,0][Math.floor(t/230)%18]
 x.drawImage(assets.staff,phase*362,151,362,413,770,372+Math.sin(t/170)*3,146,166)
 drawResidents(x,t,now)
 r.guests.forEach((id,j)=>{
 let idx=r.stools.indexOf(id),p=enter?Math.min(1,Math.max(0,(t-j*560)/2000)):1
 if(!p)return
 let left=idx!==2,h=p<1?232:219,foot=(idx===1?707:689),cx=seats[idx]+(left?14:-14)
 person(x,id,p<1?Math.floor(t/175)%2:2,(left?245:1450)*(1-p)+cx*p,p<1?915+(foot-886)*p+5*Math.sin(t/55):foot+Math.sin(t/560+j)*2,h,!left)
 })
 }
 draw(start)
}
function travel(){if(r.opened)return tip('今日采集已结束，请点击调酒师');nextScene()}
function work(){if(!r.guests.length||!r.bag.length&&r.opened)return askEnd();if(!r.opened)return tip('先点击望远镜，收集今日素材');mix('pour')}
function profile(id){pop(icon('D2',id,135)+'<h2>'+guest[id]+'</h2><p>'+bios[id]+'</p><p>「'+wishes[id]+'」</p><b>偏爱 · '+wants[id]+'</b><p>'+btn(r.opened?'去调酒':'去探索','closePop();'+(r.opened?'work()':'travel()'))+'</p>')}
function reaction(){
 let {id,d,n}=r.response,ok=match(id,d)
 step('reaction')
 let line=replies[id][ok?0:1]
 if(id===1&&ok&&![6,9].includes(d.i))line='有股海风的咸味。听，甲板底下的浪又拍上来了。'
 page('<article class="paper compact"><h2>'+guest[id]+'</h2><canvas id="sip" width="760" height="385"></canvas><p id="reply">「'+wishes[id]+'」</p><p id="reward">正在品尝…</p>'+btn('继续','afterSip()')+'</article>',false)
 let x=$('sip').getContext('2d'),start=performance.now(),said=false,clink=false
 function act(now){
 let t=now-start;frame=requestAnimationFrame(act)
 if(!assets.room.naturalWidth)return
 x.drawImage(assets.room,344,215,950,480,0,0,760,385)
 x.fillStyle='#14241e80';x.fillRect(0,0,760,385)
 let pose=t<340?2:t<860?3:t<2050?4:3
 person(x,id,pose,330,688+Math.sin(t/320)*4,695)
 x.fillStyle='#754733';x.fillRect(0,356,760,30);x.fillStyle='#b68154';x.fillRect(0,356,760,5)
 if(t>810&&!clink){tone(1100,.25);clink=true}
 if(t>2100&&!said){said=true;$('reply').textContent='「'+line+'」';$('reward').textContent='《'+d.title+'》 · '+(ok?'非常满意 · 小费 +70%':'已收下')+' · ＋'+n+' 金币'+(ok&&id===1?' · 获赠海洋素材':'');tone(880,.5)}
 }
 act(start)
}
function afterSip(){if(!r.response)return;r.response=null;reset();if(!r.guests.length||!r.bag.length){if(db.newbies?.length){room();return}end()}else room()}
let pending,lastDrink,mixBusy=false,queue=[],queueTimer
function cancelQueue(){queue=[];mixBusy=false;clearTimeout(queueTimer)}
function playMix(d,action){
 if(!action){cancelQueue();animate(d,false,false,lastDrink);return}
 if(mixBusy){queue.push([d,action]);return}
 mixBusy=true;animate(d,false,action,lastDrink)
 queueTimer=setTimeout(()=>{mixBusy=false;let next=queue.shift();if(next==='finish')finish();else if(next)playMix(...next)},({pour:860,drop:930,method:1150,glass:120})[action])
}
function noise(freq,len,vol,delay=0){
 if(!audio||muted)return
 let n=Math.floor(audio.sampleRate*len),buffer=audio.createBuffer(1,n,audio.sampleRate),data=buffer.getChannelData(0)
 for(let i=0;i<n;i++)data[i]=Math.random()*2-1
 let src=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain(),t=audio.currentTime+delay
 src.buffer=buffer;filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=1.5
 src.connect(filter);filter.connect(gain);gain.connect(audio.destination)
 gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(vol*volume(0),t+.024);gain.gain.exponentialRampToValueAtTime(.0001,t+len);src.start(t)
}
function glug(freq,delay,up=true){
 if(!audio||muted)return
 let a=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay
 a.connect(g);g.connect(audio.destination);a.frequency.setValueAtTime(freq,t);a.frequency.exponentialRampToValueAtTime(freq*(up?2.1:.65),t+.09)
 g.gain.setValueAtTime(.045*volume(0),t);g.gain.exponentialRampToValueAtTime(.0001,t+.13);a.start(t);a.stop(t+.13)
}
function fx(action,d){
 if(action==='pour'){noise(1150,1.2,.26);seq(9).forEach(i=>glug(150+Math.random()*130,.08*i))}
 if(action==='drop'){let m=d.a.at(-1);noise(1550,.45,.22,.32);glug(240,.33);glug(420,.43);if([6,7,18,22,28].includes(m))setTimeout(()=>tone(1350,.55,.055),320)}
 if(action==='glass')tone(960,.45)
 if(action==='method'){
 if(d.w===0)seq(4).forEach(i=>{noise(720,.4,.15,.23*i);setTimeout(()=>tone(1160,.16),i*230)})
 if(d.w===1)seq(8).forEach(i=>{noise(i%2?2200:4300,.19,.42,.125*i);noise(600,.18,.19,.125*i)})
 if(d.w===2)seq(3).forEach(i=>{setTimeout(()=>{tone(1420+240*i,.46,.075);tone(2330,.28)},i*225+150);noise(950,.32,.23,i*.225+.15)})
 if(d.w===3)seq(3).forEach(i=>{noise(560,.62,.15,.3*i);glug(180+i*75,.3*i)})
 }
}
function finish(){
 if(!sel.length||!$('cup'))return
 let d={a:selected(),i:world(selected()),g:glass,b:base,w:way,p:[]}
 document.querySelectorAll('main button').forEach(b=>b.disabled=true)
 if(mixBusy){queue.push('finish');return}
 animate(d,false,'method',d)
 pending=setTimeout(completeDrink,1230)
}

const volume=k=>db.vol?.[k]??1
// x, supporting surface, furnishing, furnishing width, occupant width, foot inset
const homes=[
 [385,526,-1,0,64,0],[415,738,4,148,92,35],[1217,802,6,186,139,36],
 [246,457,1,125,67,20],[1404,609,1,110,35,19],[248,551,1,131,80,15],
 [1480,654,5,131,97,26],[990,265,11,96,76,34],[1165,689,7,110,67,26],
 [1385,808,6,137,98,27],[1280,566,8,91,55,49],[294,712,10,125,51,33],
 [599,521,0,139,39,30],[1135,492,3,135,92,96],[473,601,9,112,76,63]]
const rooms=words('橄榄枝 藤编窝 窗边草甸 收藏柜鱼缸 桌上水箱 玻璃海湾 沙发软垫 木鲸上的巢 冰台 苔原花盆 窗边花篮 萤火罩 吧台鱼缸 橡木栖架 苔藓凳')
const taps={}
function residentButtons(){
 for(let i of Object.keys(db.animals)){
 let [x,y,,,w,f]=homes[i],s=Math.max(82,w)
 $('hall').insertAdjacentHTML('beforeend','<button class="resident" aria-label="'+pets[i]+'" title="'+pets[i]+' · '+rooms[i]+'" style="left:'+x/16.72+'%;top:'+(y-f-w*.42)/9.41+'%;width:'+s/16.72+'%;height:'+s/9.41+'%" onclick="petTap('+i+')"></button>')
 }
}
function petTap(i){taps[i]=performance.now();tip(pets[i]+' · '+rooms[i]);tone(690+i*20,.24);setTimeout(()=>tone(970+i*20,.35),125)}
function drawResidents(x,t,now){
 x.imageSmoothingEnabled=false
 for(let id of Object.keys(db.animals)){
 let i=+id,[cx,cy,k,size,w,f]=homes[i],u=(now-taps[i])/1350,active=u>=0&&u<1
 if(k>=0&&assets.habitat.naturalWidth)x.drawImage(assets.habitat,k%4*240,Math.floor(k/4)*240+6,240,228,cx-size*.625,cy-size*1.09,size*1.25,size*1.25)
 let j=active?[0,1,2,3,2,1,2,3,2,1,0][Math.floor(u*11)]:[0,3,4,10,11,12].includes(i)?[0,1,2,1][Math.floor(t/480+i)%4]:[2,6,14].includes(i)?[0,1,2,3,2,1][Math.floor(t/1700+i)%6]:0
 let im=assets['pet'+(4*i+j)];if(!im.naturalWidth)continue
 let sway=Math.sin(t/480+i),a=active?Math.sin(u*Math.PI):0
 let h=Math.min(w*1.13,w*im.naturalHeight/im.naturalWidth),ww=h*im.naturalWidth/im.naturalHeight
 if(i===0){h=38;ww=h*im.naturalWidth/im.naturalHeight}
 if(i===13&&active){ww+=a*22;h+=a*10}
 x.save();x.translate(cx,cy-f-a*([3,4,5,11,12].includes(i)?4:19))
 x.rotate(active?.12*Math.sin(u*19):sway*.022)
 x.scale(1,1+.026*sway);x.drawImage(im,-ww/2,-h,ww,h);x.restore()
 }
 x.imageSmoothingEnabled=true
}
const cups=[
 [635,31,239,209,'M-80 29 Q0 36 80 29 C125 152 104 213 20 237 Q0 243 -20 237 C-105 211 -122 144 -80 29Z'],
 [986,124,334,240,'M-119 121 Q0 132 119 121 L119 317 Q108 335 0 335 Q-105 335 -119 317Z'],
 [1343,64,234,300,'M-150 61 Q0 67 150 61 L10 231 Q0 238 -10 231Z'],
 [250,170,349,231,'M-69 163 Q0 181 69 163 C153 296 117 343 0 351 C-117 343 -153 296 -69 163Z']]
const clamp=n=>Math.min(1,Math.max(0,n)),smooth=n=>clamp(n)**2*(3-2*clamp(n))
function animate(d,done,action,old){warmMix();
 cancelAnimationFrame(frame);let c=$('cup'),x=c.getContext('2d'),start=performance.now(),last=-100
 c.width=c.height=360; x.imageSmoothingEnabled=false
 if(!old||done||!action||!d.a.length)old=d
 lastDrink=d;fx(action,d)
 let [cx,top,bot,W,path]=cups[d.g],clip=new Path2D(path),height=bot-top
 let ink=['#45606b','#986134','#5c7149','#95a8a5','#955856','#60465d'][d.b]
 function sprite(key,X,Y,w,h,rotate=0){
 let im=assets[key];if(!im?.naturalWidth)return
 h=h||w*im.naturalHeight/im.naturalWidth
 x.save();x.translate(Math.round(X),Math.round(Y));x.rotate(rotate);x.drawImage(im,-w/2,-h/2,w,h);x.restore()
 }
 function draw(now){
 frame=requestAnimationFrame(draw);if(freezeAt!==null)return;if(now-last<42)return;last=now
 let t=now-start,s=t/1000,v=action==='pour'?clamp(t/860):1,q=action==='drop'?clamp(t/930):1,m=action==='method'?clamp(t/1150):1,L=Math.sin(m*Math.PI)
 if(!(d.g===3?assets.round:art.C1).naturalWidth){start=now;return}
 x.save()
 if(d.g===3){x.scale(.8,.8);x.translate(-25,-50);x.drawImage(assets.round,0,0);x.translate(250,0)}
 else{
 x.drawImage(art.C1,cx-180,0,360,10,0,0,360,50)
 x.drawImage(art.C1,cx-180,0,360,385,0,50,360,385)
 x.translate(180,50)
 }
 let y0=d.g===3?50:-50
 let p=action==='drop'?smooth((q-.36)/.64):action==='method'?smooth(m):smooth(v)
 let depth=n=>n ? .54+.125*n:.34
 let fill=(depth(old.a.length)*(1-p)+p*depth(d.a.length))*smooth((v-.1)/.78)
 if(done)fill=depth(d.a.length)+(.94-depth(d.a.length))*smooth(t/620)
 let line=bot-height*fill
 let wave=(X)=>Math.sin(X*.042+s*4)*(1.4+L*4+Math.sin(q*Math.PI)*3)+Math.cos(X*.09-s*6)*.8
 function surface(Y){x.beginPath();for(let j=-160;j<=160;j+=3)x.lineTo(j,Y+wave(j));x.lineTo(162,bot+4);x.lineTo(-160,bot+4);x.closePath()}
 x.save();x.clip(clip)
 if(d.g!==3){
 x.fillStyle='#303e36';x.fillRect(-159,top-6,318,height+14)
 for(let j=-130;j<160;j+=72){x.fillStyle='#27362e';x.fillRect(j,top-3,3,height+6);x.fillStyle='#465049';x.fillRect(j+3,top-3,1,height+6)}
 }
 x.save();surface(line);x.clip();x.fillStyle=ink;x.fillRect(-160,top,320,height+6)
 function land(z,k){
 if(!z.a.length||k<=0)return
 let i=z.i===9?6:z.i,im=assets['land'+(i>=10?1:0)]
 if(!im.naturalWidth)return
 x.globalAlpha=k*(done?1:.49+z.a.length*.16)
 let b=Math.max(W,height+3),j=i%10
 x.drawImage(im,j%5*300+2,Math.floor(j/5)*300+2,296,296,-b/2,bot-b+(1-fill)*height*.43,b,b)
 x.globalAlpha=1
 }
 land(old,1);land(d,p)
 if(!done){x.fillStyle=ink+'32';x.fillRect(-157,line,314,height)}
 if(d.w===3)for(let j=0;j<3;j++){let Y=bot-(bot-line)*(j+1)*smooth(m*1.6-j*.3)/3;x.fillStyle=['#b6804559','#c29a5950','#deb06a34'][j];x.fillRect(-150,Y,300,(bot-line)/3);x.fillStyle='#ffdfaa72';x.fillRect(-150,Y,300,2)}
 for(let j=0;j<24;j++){
 let X=((j*59)%W)-W/2+3*Math.sin(s+j),Y=bot-(t*.018+j*19)%height
 x.fillStyle=j%3?'#eadaba59':'#fff6ce91';x.fillRect(X,Y,j%4?1:3,2)
 }
 if(done&&t>430)d.p.forEach((i,k)=>{
 let j=[0,1,2,3,2,1][Math.floor(t/285)%6],b=W*(i===5?.42:.26)*smooth((t-430)/390),im=assets['pet'+(4*i+j)]
 if(im.naturalWidth){let h=Math.min(b,b*im.naturalHeight/im.naturalWidth)
 sprite('pet'+(4*i+j),(k?1:-1)*(d.p.length>1?W*.13:0),bot-height*(d.g===2?.52:.32)+Math.sin(s*2)*2,h*im.naturalWidth/im.naturalHeight,h)}
 })
 x.restore()
 x.fillStyle='#f6e7c280';for(let j=-140;j<140;j+=2)x.fillRect(j,line+wave(j),2,1.7)
 if(v<1||q<1||m<1){sprite('ring',0,line+6,42+100*Math.max(1-v,1-q,L),22)}
 x.restore()
 if(v<1){
 let off=100*(1-smooth(v*7)+smooth((v-.8)*5)),Y=y0+41-off
 sprite('pour',91,Y-29,199,119)
 if(v>.1&&v<.87)for(let j=Y;j<Math.min(line,Y+(v-.1)*1000);j+=2){
 let X=8-13*Math.sin(clamp((j-Y)/60)*1.57)+1.5*Math.sin(j*.12-t*.023)
 x.fillStyle=ink;x.fillRect(X,j,9,3);x.fillStyle='#f3e8cf96';x.fillRect(X+2,j,2,3)}
 if(v>.32&&v<.88)sprite('splash',0,line-7,46+Math.sin(s*35)*9,20)
 }
 if(q<.77){
 let a=clamp(q/.39),u=clamp((q-.39)/.38)
 if(u<1)sprite('mat'+d.a.at(-1),-23*(1-a),y0-25+(line-y0+25)*a*a+u*33,58*(1-u),0,q*2-1)
 if(u>0){sprite('splash',0,line-10,32+80*u,42*Math.sin(u*Math.PI))
 for(let j=-4;j<=4;j++){x.fillStyle='#e8dfbe';x.fillRect(j*u*17,line-(40+5*j)*Math.sin(u*Math.PI),3,3)}}
 }
 if(m<1){
 if(d.w===0){let X=Math.sin(m*19)*W*.18,Y=line+12+Math.cos(m*19)*8-180*(1-smooth(m*6)+smooth((m-.82)*6))
 sprite('eddy',0,line+9,135,34);sprite('spoon',X+27,Y-89,199,25,-1.28)}
 if(d.w===1){let X=(W/2-12)+12*Math.cos(m*46);sprite('shaker',X,top+60+25*Math.sin(m*46),65,132,.3*Math.sin(m*46));sprite('eddy',0,line+7,112,33)}
 if(d.w===2)for(let j=0;j<3;j++){let u=clamp((m-j*.19)*3);if(!u)continue;sprite('mat7',(j-1)*31,y0+(line-y0+10)*u*u,39,39,u+j);if(u>.85&&m<.49+j*.19)sprite('splash',(j-1)*31,line-6,48,24)}
 if(d.w===3){sprite('spoon',65,line-20,177,23,-.21);x.fillStyle='#e2ad67';x.fillRect(-9,y0,5,line-y0-7)}
 }
 x.save();x.clip(clip)
 for(let j of [-1,1]){
 x.save();x.scale(j,1)
 let X=d.g===1?105:d.g===2?116:d.g===3?65:73
 x.translate(X,top+3);x.rotate([-.25,0,.68,-.41][d.g])
 x.fillStyle=j<0?'#fff1ca52':'#f9ebcc26';x.fillRect(-10,2,12,52);x.fillRect(5,1,3,80);x.fillStyle='#ffeccb80';x.fillRect(-10,2,10,14);x.restore()}
 x.restore();x.restore()
 }
 draw(start)
}
function board(key,body){return '<section data-scene="'+key+'" class="board '+(key.startsWith('G')?'widepic':'')+'" style="background-image:url('+key+'.webp)">'+body+'</section>'}
function block(l,t,w,h,body,cl='leaf'){return '<div class="'+cl+'" style="left:'+l+'%;top:'+t+'%;width:'+w+'%;height:'+h+'%">'+body+'</div>'}
function sheet(s){let a=$('modal');a.className='artbox';a.innerHTML=s;a.showModal();a.onclose=()=>{a.className='paper';a.onclose=null}}
function cover(txt,fn){return btn(txt,fn,'cover')}
function morning(){warmRoom();
 r.opened=false;r.stools=[...r.guests];step('morning')
 let i=r.guests[0]
 page(board('E1-1',block(27,20,23,60,icon('D2',i,130)+'<b>'+guest[i]+'</b>'+wants[i])+block(54,20,26,15,'第 '+r.day+' 天','leaf big')+block(54,36,26,41,'<b>'+weather[r.sky]+'</b>'+effects[r.sky]+btn('开门营业','room(true)'))))
}
function explore(){if(r.count>=1)warmMix();
 step('explore');let i=r.scene
 page('<b>探索 '+(r.count+1)+' / '+(3+ +has(24))+'　·　'+guest[r.guests[0]]+'偏爱'+wants[r.guests[0]]+'</b>'+board('E1-2',block(32,10,37,13,scenes[i],'leaf big')+(i||compact()?block(16,23,41,67,icon('B1',i,324)):'')+block(59,26,28,57,[2*i,2*i+1].map(j=>btn(''+spriteTag('mat',j)+''+verbs[j]+'<small>'+mats[j]+' · '+tags[map[j]]+'</small>','take('+j+')')).join('')))+'<div>背包 · '+(r.bag.map(j=>mats[j]).join(' / ')||'空')+'</div>'+(r.refresh?btn('换个地点 ×'+r.refresh,'r.refresh--;r.last=r.scene;nextScene()'):''))
}
function order(j){
 let d=r.cup
 let figure='<span class="customer" style="background-image:url(walk'+Math.floor(j/4)+'.webp);background-position:75% '+(j%4)*100/3+'%"></span>'
 sheet(board('scene-2',block(3,0,53,71,figure,'guestScene')+block(57,25,27,59,'<b>'+guest[j]+'</b><small>偏爱 · '+wants[j]+'</small><span>'+(match(j,d)?'满意 · ':'')+price(j,d)+' 金币</span>'+btn('上酒','closePop();sell('+j+')'),'leaf ticket'))+btn('换一位客人','closePop()','mini'))
}
function discovery(d){
 sheet(board('scene-3',block(12,14,36,67,'<img class="cutGlass" src="glass'+d.i+'.webp">','illustration')+block(49,16,37,69,'<small>❦　新发现　❦</small><b>'+names[d.i]+'</b><span>'+tags[d.i]+' · '+'★'.repeat(d.level)+'</span>'+(d.p.length?d.p.map(i=>pets[i]).join(' · '):'')+btn('收藏','closePop()','red'),'entry')))
}
function ledger(){
 r.due=r.day%2===0?rent():0
 step('ledger')
 let delta=r.money-r.due
 page(board('scene-3',block(13,16,36,65,'<b>营业结算</b>'+ (r.sold.map(([i,n])=>guest[i]+'　+'+n).join('<br>')||'今晚没有售出酒品')+'<small>收入 '+r.cash+'　奖励 '+r.bonus+'</small>','entry')+block(50,19,36,62,'<b>余额 '+r.money+'</b>'+(r.due?'今日房租 '+r.due+'<br>'+(delta<0?'欠缺 '+(-delta):'交租后剩余 '+delta):rentNotice())+btn(delta<0?'余额不足 · 歇业':r.due?'支付房租':'收好账本','pay()'),'entry ruled'))+'留存 '+r.bag.length+' 份素材')
}
function choice(){
 step('choice');page(board('E2-1',seq(3).map(j=>{let i=r.options[j];return block(14.7+25.5*j,29,21,54,i===undefined?'—':'<img class="relic" src="item'+i+'.webp">'+'<b>'+items[i]+'</b><small>'+perks[i]+'</small>'+btn('选择','r.owned.push('+i+');r.left--;offer()'))}).join('')))
}
let shelfPage=0
function shop(){
 step('shop')
 let list=[[17,22,16,21,19],[15,18,20,23,24]][shelfPage]
 page('<b>余额 '+r.money+' 金币　·　'+rentNotice(true)+'</b>'+board('scene-1',block(31,7,38,14,'酒 馆 升 级','shopSign')+list.map((i,j)=>{
 let n=costs[i-15],left=2+j*19.4
 return block(left,27,18.4,45,'<img src="item'+i+'.webp">','ware')+block(left,77,18.4,18,btn(items[i]+'<br>'+(has(i)?'已购':n+' 金币'),'buy('+i+')','',has(i)||r.money<n),'priceTag')
 }).join(''))+'<div class="row">'+list.map(i=>'<small>'+items[i]+' · '+perks[i]+'</small>').join('')+'</div><div class="row">'+btn('换一层货架','shelfPage=1-shelfPage;shop()')+btn('迎接第 '+(r.day+1)+' 天','dawn()')+'</div>')
}
function win(){step('win');page(board('E2-3',block(38,74,41,18,cover('继续经营','rewards()'),'hit'))+'第 14 天房租已付清　·　已收藏 '+Object.keys(db.wine).length+' 款酒 · '+Object.keys(db.animals).length+' 种生物　·　进入无限模式')}
function over(){step('over');page(board('G5-2',block(36,77,34,17,cover('重新开店','r=null;start()'),'hit'))+'第 '+r.day+' 天 · 余额不足以支付租金，已保留图鉴。')}
let pickId=0
function book(full=false,via=false){
 if(via)fromRoom=true
 party=full
 let list=tab?pets:names,dict=tab?db.animals:db.wine
 if(pickId>=list.length)pickId=0
 let i=pickId,d=dict[i],per=tab?12:9,start=Math.floor(i/per)*per
 let thumb=k=>tab?spriteTag('pet',k*4):'<img src="glass'+k+'.webp" alt="'+list[k]+'">'
 let detailText=tab?(d?rooms[i]+btn(db.partner===i?'正在同行':'设为伙伴','db.partner='+i+';save();book(party)'):'出没于「'+names[fauna.indexOf(i)]+'」'):(d?d.a.map(j=>mats[j]).join(' · ')+(party?btn('查看酒品','show(db.wine['+i+'],&quot;book&quot;)'):''):recipes[i].map((j,n)=>n?mats[j]:bases[j]).join(' ＋ '))
 let body='<div class="row">'+btn('酒品 '+Object.keys(db.wine).length+'/20','tab=0;pickId=0;book(party)')+btn('生物 '+Object.keys(db.animals).length+'/15','tab=1;pickId=0;book(party)')+'</div>'+board('scene-0',block(12,13,35,74,list.slice(start,start+per).map((n,j)=>btn((dict[start+j]?thumb(start+j):'？')+'<small>'+(dict[start+j]?n:'未发现')+'</small>','pickId='+(start+j)+';book(party)',i===start+j?'on':'')).join(''),'leaf atlas '+(tab?'four':''))+block(53,13,35,74,'<b>'+list[i]+'</b>'+(d?thumb(i):'')+detailText,'leaf specimen'))+'<div class="row">'+btn('上一页','pickId='+(start-per)+';book(party)','mini',!start)+btn('下一页','pickId='+(start+per)+';book(party)','mini',start+per>=list.length)+btn(full?(fromRoom?'回酒馆':'主菜单'):'关闭',full?(fromRoom?'room()':'home()'):'closePop()')+'</div><small>'+(tab?'点击酒馆里的住客和它玩耍 · 同行伙伴使收入增加 5%':'点未发现的格子查看配方')+'</small>'
 if(full)page(body,false);else sheet(body)
}
function share(){
 sheet(board('E3-3',(drink.i===6?'':block(18,6,31,83,'<canvas id="printCup"></canvas>','leaf print'))+block(54,13,32,40,'<b id="drinkName"></b><div>'+drink.a.map(i=>''+spriteTag('mat',i)+'').join('')+'</div>')+block(56,54,28,15,cover('保存图片','postcard()'),'hit')+block(56,75,28,15,cover('复制链接','copyURL()'),'hit'))+'<input id="url" readonly onclick="this.select()">'+btn('返回','closePop()','mini'))
 let c=$('printCup');if(c){c.width=c.height=360;c.getContext('2d').drawImage($('cup'),0,0)}
 $('drinkName').textContent=drink.title;$('url').value=location.origin+location.pathname+'#cup='+encodeURIComponent(JSON.stringify(drink))
}
function pauseGame(){
 if(mixBusy)return tip('请等这一步调制结束再暂停')
 freezeAt=performance.now()
 db.vol??=[1,1]
 sheet(board('G5-3',[0,1].map(i=>block(30,27+15*i,48,13,'<input type="range" aria-label="'+(i?'音乐':'音效')+'" value="'+volume(i)*100+'" oninput="db.vol['+i+']=this.value/100;save()">')).join('')+block(24,67,12,16,cover('保存','save();closePop();tip(&quot;已保存&quot;)'),'hit')+block(46,67,31,17,cover('继续','closePop()'),'hit')))
 if(audio)audio.suspend()
 $('modal').onclose=()=>{$('modal').className='paper';$('modal').onclose=null;freezeAt=null;if(audio&&!muted)audio.resume()}
}
function studio(){warmMix();
 free=true;page(board('E3-0',block(40,85,21,14,cover('开始调酒','sandbox()'),'hit'))+btn('开始自由调酒','sandbox()'))
}
if(location.hash.startsWith('#cup='))openShared();else home()
