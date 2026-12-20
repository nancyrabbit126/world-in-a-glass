let freezeAt=null
const $=x=>document.getElementById(x),words=s=>s.split(' '),seq=n=>Array.from({length:n},(_,i)=>i),pick=a=>a[Math.floor(Math.random()*a.length)],sample=(a,n)=>{let b=[...a];return seq(Math.min(n,b.length)).map(()=>b.splice(Math.floor(Math.random()*b.length),1)[0])}
const scenes=words('林间野花 退潮海岸 萤火森林 雪山之巅 雷雨古树 黄昏麦田 沙漠绿洲 火山口 月光湖泊 山间神社 云上浮岛 沉没遗迹 流星陨坑 雾林菌谷 废弃钟楼')
const mats=words('粉色花瓣 嫩绿叶片 珍珠贝壳 蔚蓝海水 萤光粉末 夜光苔藓 六角雪花 千年寒冰 雷电结晶 焦黑树皮 金色麦穗 落日余晖 金色细沙 仙人掌果 熔岩碎片 黑曜石 月光碎片 睡莲 古老铃铛 祈愿纸 柔软云朵 天空之羽 海底宝石 古老珊瑚 星核 星尘 林间菌菇 晨露 铜齿轮 细沙漏')
const verbs=words('轻摘花瓣 采下嫩叶 拾起贝壳 舀取海水 收集微光 剥取苔藓 接住雪花 凿下寒冰 拾取结晶 采下树皮 收割麦穗 留住余晖 捧起细沙 摘取果实 敲下熔岩 拾取黑曜石 捞取月光 摘取睡莲 解下铃铛 拾起祈愿纸 收拢云朵 接住羽毛 挖出宝石 采集珊瑚 拾取星核 收集星尘 采蘑菇 接晨露 拆下齿轮 取走沙漏')
const names=words('春日来信 橘色海岸 雪夜小屋 萤火之森 云端列车 樱花神社 月下鲸歌 世界尽头 时间的花园 浮月水母 港湾雨 沙丘绿洲 极地来客 沉没之城 雷雨之后 麦浪 火山之心 莲池白鹭 菌林午后 林间白鹿')
const bases=words('海蓝琴酒 琥珀威士忌 翡翠苦艾酒 白银伏特加 玫瑰利口酒 暮色朗姆酒'),glasses=words('高脚杯 古典杯 马天尼 球形杯'),ways=words('搅拌 摇晃 加冰 分层'),pets=words('蝴蝶 兔子 白鹿 霓虹鱼 月光水母 星辉鲸 九尾狐 幼龙 企鹅 独角兽 蜜蜂 萤火虫 海马 白鹭 森林精灵')
const tags=words('花园 海岸 冰雪 森林 云海 神社 月海 日食 花园 月海 海岸 沙漠 冰雪 深海 森林 田野 火山 湖泊 森林 森林')
const guest=words('流浪画家 退休航海家 神秘收藏家 无名幽灵 旅行美食家 皇家品酒师 萨克斯手 花艺师')
const wishes=['想看看故乡的春天。','让我再看一眼那片海吧。','有值得我珍藏的风景吗？','梦里有一棵会发光的树。','我要尝尝三种风味的交响。','请让我看见一片有生命的水域。','想为远方的天空写一首曲子。','哪怕只有一片花瓣也好。']
const wants=words('花园或田野 海岸或海洋 至少四星 森林 三份素材 水域与生物 天空或夜景 花卉或湖泊')
const weather=words('绵绵细雨 满月之夜 流星雨 花火大会 突然降温 雨后彩虹 商船靠岸 日食'),effects=words('海岸与湖泊更常见 夜行伙伴更易出现 陨坑与云岛更常见 花卉酒售价增加50% 额外获得寒冰 幻彩生物概率提升 获赠异国素材 日食景观更易出现')
const items=words('潮汐海螺 永恒种子 昆虫放大镜 月亮吊坠 命运骰子 蝴蝶标本 贪婪宝石 双生镜 长明烛 无字天书 罗盘 黑胶唱片 压花书签 怀表 双筒镜 储物柜 精致吧勺 制冰机 酒杯架 旅行背包 高级摇壶 望远镜 温室 豪华酒柜 时光沙漏')
const perks=words('水域售价+50% 植物30%返还 昆虫售价+35% 搅拌附加月光 每晚重掷生物一次 每只生物+20% 只卖一杯额外+80% 首次采集双份 火山售价+80% 新酒奖励+15 探索刷新+1 每杯+5 花卉售价+40% 每晚首杯+10 双生物概率提高 库存+3 生物概率提高 解锁加冰 解锁球形杯 探索刷新+1 摇晃变异率提高 星辰场景更常见 每日赠送植物 解锁暮色与玫瑰 每天多探索一次')
const costs=[80,100,120,150,180,200,250,300,400,600]
let fromRoom=false;let db={wine:{},animals:{},seen:[],partner:-1},r,free=false,view,drink,sel=[],base=0,glass=0,way=0,tab=0,party=false,frame=0,toastTime,audio,muted=false,phase=0
try{db=JSON.parse(localStorage.tideGameV1)||db}catch{}
r=db.run
function save(){db.run=r;try{localStorage.tideGameV1=JSON.stringify(db)}catch{tip('浏览器无法保存，本次进度仅在当前页面有效')}}
function tone(hz,time=.3,vol=.035){if(!audio||muted||freezeAt!==null)return;vol*=volume(time>=2?1:0);let a=audio.createOscillator(),g=audio.createGain();a.frequency.value=hz;a.connect(g);g.connect(audio.destination);g.gain.setValueAtTime(vol,audio.currentTime);g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+time);a.start();a.stop(audio.currentTime+time)}
document.addEventListener('click',()=>{try{audio??=new AudioContext();if(!muted&&freezeAt===null)audio.resume();tone(560,.1)}catch{}},true)
setInterval(()=>{if(document.hidden)return;let f=[196,246.94,293.66,369.99,329.63,246.94,220,293.66,174.61,220,261.63,329.63,293.66,220,196,164.81][phase++%16];tone(f,2,.0255);if(phase%4===1)tone(f/2,3,.0375)},760)
function sound(){muted=!muted;$('sound').textContent=muted?'开启声音':'关闭声音';if(audio)muted?audio.suspend():audio.resume()}
function tip(s){$('toast').hidden=false;$('toast').textContent=s;clearTimeout(toastTime);toastTime=setTimeout(()=>$('toast').hidden=true,2400)}
const btn=(t,act,c='',off=false)=>'<button class="'+c+'" '+(off?'disabled ':'')+'onclick="'+act+'">'+t+'</button>'
function icon(k,i,w=54){let [a,b]=({B1:[5,3],B2:[6,5],D1:[5,3],D2:[4,2],D3:[5,5],F2:[8,6],B3:[6,4]})[k];return '<span class="icon '+(k==='D2'?'portrait':'')+'" style="--w:'+w+'px;background-image:url('+k+'.webp);background-size:'+a*100+'% '+b*100+'%;background-position:'+i%a*100/(a-1)+'% '+Math.floor(i/a)*100/(b-1)+'%"></span>'}
function pop(t){$('modal').innerHTML=t+'<p>'+btn('关闭','closePop()')+'</p>';$('modal').showModal()}
function closePop(){$('modal').close()}
function help(){pop('<h2>值班手册</h2><p>点望远镜探索，点调酒师调酒。点击客人查看喜好，点收藏柜翻看图鉴。白天探索三次，每处二选一。晚上选基酒、杯型和手法，再点入 1 至 3 份素材。点已选素材可取回。</p><p>每晚最多接待三位客人。按偏好上酒多赚 70%，稀有景观和生物也会提高售价。每两天选一件遗物，每两天打烊后交租。第 2 至 14 天依次为 '+rents.join('、')+' 金币。付清第 14 天最高租金后进入无限模式，此后每两天交 350 金币。天气和遗物的售价倍率合计最高为 1.8 倍。</p><p>生物基础出现率 12%，搅拌提高 4 个百分点，球形杯提高 5 个百分点，上限 33%。点击栖息处可逗弄住客。图鉴可查看线索并设置伙伴。自由调酒提供全部原料，不消耗库存。进度自动保存在当前浏览器。</p>'+btn(muted?'开启声音':'关闭声音','muted=!muted;closePop()'))}
const has=i=>!free&&r?.owned.includes(i),cap=()=>6+(has(15)?3:0),rents=[170,205,240,280,315,350,850],rent=(day=r.day)=>rents[Math.ceil(day/2)-1]??350
function rentNotice(after=false){
 let day=Math.ceil((r.day+Number(after))/2)*2,n=rent(day),delta=r.money-n
 return '第 '+day+' 天'+(day===14?' · 最终':'')+'房租 '+n+'　·　'+(delta>=0?'预留后可用 '+delta:'还差 '+(-delta))+(day<14?'　·　第 14 天须付 850':'')
}
function restartAsk(){
 if(!r)return start()
 $('modal').className='paper'
 $('modal').innerHTML='<h2>重新开始营业？</h2><p>确定放弃当前第 '+r.day+' 天的经营进度，从第 1 天重新开始吗？</p><p>本局金币、素材、遗物和升级将清空。酒品和生物图鉴、已解锁的住客会保留。</p><div class="row">'+btn('取消','closePop()')+btn('确认重新开始','restartRun()','red')+'</div>'
 $('modal').showModal()
}
function restartRun(){
 closePop();clearTimeout(pending);cancelQueue();cancelAnimationFrame(frame)
 r=null;db.newbies=[];db.partner=-1;fromRoom=false;shelfPage=0;lastDrink=null;start()
}
function head(){return '<header>'+btn('主菜单','home()','mini')+'<strong>'+(free?'自由调酒':r?'第 '+r.day+' 天　·　'+weather[r.sky]+'　 ·　金币 '+r.money:'潮汐观测所')+'</strong><div class="row">'+btn('图鉴','book()','mini')+btn('手册','help()','mini')+btn('暂停','pauseGame()','mini')+'</div></header>'}
function page(s,h=true){clearTimeout(pending);if(!s.includes('class="mix"'))cancelQueue();if(!mixBusy)cancelAnimationFrame(frame);$('app').innerHTML='<main>'+(h?head():'')+s+'</main>';scrollTo(0,0)}
function home(){cancelQueue();clearTimeout(pending);fromRoom=false;free=false;cancelAnimationFrame(frame);history.replaceState(null,'',location.pathname);$('app').innerHTML='<div class="menu"><div class="home"><nav class="paper"><h1>杯中世界</h1><div class="orn">— 潮汐观测所 —</div>'+btn(r?'继续营业':'开始营业','start()')+(r?btn('重新开始营业','restartAsk()','restart'):'')+btn('自由调酒','studio()')+btn('图鉴','book(true)')+'</nav><img src="bar.webp" alt="夕阳下的潮汐观测所与木雕鲸"></div><div class="tools row"><button id="sound" onclick="sound()">'+(muted?'开启声音':'关闭声音')+'</button>'+btn('手册','help()')+'</div></div>'}
function start(){warmRoom();reset();free=false;if(!r){r={day:0,owned:[],money:0,bag:[]};dawn()}else resume()}
function resume(){free=false;r.stools??=[...r.guests];r.opened??=r.count>=3;({room,reaction,morning,explore,mix:()=>mix(),sell:()=>show(r.cup,'sell'),ledger,choice,shop,over,win})[r.step]()}
function step(s){if(!free){r.step=s;save()}}
function dawn(){r.day++;r.sky=pick(seq(8));r.guests=sample([0,1,2,3,6,7],3);if(r.day%7===0)r.guests[0]=r.day===7?4:5
Object.assign(r,{sold:[],cash:0,count:0,refresh:+has(10)+ +has(19),roll:false,boss:false,gifts:[],last:-1,cup:null})
if(r.sky===4)r.gifts.push(7);if(r.sky===6)r.gifts.push(pick([22,23,24,25]));if(has(22))r.gifts.push(pick([0,1,5,17,26]));r.bag.push(...r.gifts);morning()}
function guestCard(i){return '<div class="row line">'+icon('D2',i,82)+'<div><b>'+guest[i]+' · '+wants[i]+'</b><br>「'+wishes[i]+'」</div></div>'}
function info(){pop('<h2>酒馆记录</h2><div class="barista"></div><p>'+rentNotice()+'</p><p>'+r.guests.map(i=>guest[i]+' · '+wants[i]).join('<br>')+'</p><p>结转容量 '+cap()+' 份 · 当天采集可临时超出</p><p>'+r.bag.map(i=>mats[i]).join('、')+'</p>'+r.owned.map(i=>'<p>'+items[i]+' · '+perks[i]+'</p>').join('')+'<p>伙伴 · '+(pets[db.partner]||'尚未选择')+'</p>')}
function nextScene(){let pool=seq(15);if(r.sky===0)pool.push(1,1,8,8);if(r.sky===2||has(21))pool.push(10,12,12,12);r.scene=pick(pool.filter(x=>x!==r.last));explore()}
function take(j){r.bag.push(j);if(!r.count&&has(7))r.bag.push(j);if(!db.seen.includes(j))db.seen.push(j);r.count++;r.last=r.scene;tone(830);if(r.count<3+ +has(24))nextScene();else{reset();r.opened=true;room()}}
function reset(){sel=[];base=glass=way=0}
function sandbox(){free=true;reset();glass=3;mix('pour')}
const map=[0,19,13,10,3,3,2,12,14,14,15,1,11,11,16,7,9,17,5,5,4,4,13,13,7,6,18,17,8,8],water=[1,6,9,10,12,13,17],fauna=[0,3,1,11,13,6,5,7,9,4,3,10,8,12,14,10,7,13,1,2],stars=[1,2,3,3,4,4,5,5,5,3,2,2,3,3,2,1,4,2,2,4]
const recipes=[[4,0],[1,11],[3,6,9],[2,4],[5,20,21],[4,18,0],[0,16,25],[5,24,15],[4,28,29],[0,16],[0,3],[1,12],[3,7],[0,23],[2,8],[1,10],[1,14],[4,17],[2,26],[2,1]]
function world(a){let b=base,w=way,x=(...ns)=>ns.every(n=>a.includes(n)),moon=x(16)||has(3)&&w===0
if(!a.length)return [10,1,19,2,0,9][b]
if(x(28,29)||x(18,0,12))return 8
if(x(24,15)||(!free&&r.sky===7&&x(24)))return 7
if(moon&&x(25)&&(b===0||x(3)))return 6
if(x(18,0)||x(19,0))return 5
if(x(20,21))return 4
if(x(6,9))return 2
if(w===2)return b===0||x(3)?12:2
if(b===0&&moon)return 9
if(b===2&&moon)return 19
if(x(14))return 16
if(x(23)||x(22))return 13
if(x(25)&&!moon)return 4;if(x(24))return 7;let score=seq(20).map((_,i)=>recipes[i][0]===b?2:0)
a.forEach((m,k)=>score[map[m]]+=3+(w===3?0.4*k:0.2*(3-k)))
if(w===1)score[(b+a[0]*3)%20]+=3.25
return score.indexOf(Math.max(...score))}
const bag=()=>free?seq(30):r.bag,selected=()=>sel.map(i=>bag()[i])
function choose(k,i){if(k===0)base=i;if(k===1)glass=i;if(k===2)way=i;mix(['pour','glass','method'][k])}
function add(i){if(sel.length===3)return tip('每杯最多三份，点已选素材可撤回');sel.push(i);mix('drop')}
function mix(pour=false){if(!$('stock'))mixTab=0;warmMix();let prior=$('cup');step('mix');let a=selected(),wi=world(a),choices=(k,list)=>list.map((v,i)=>btn((k===0?'<img class="bottle" src="bottle'+i+'.webp"><br>':'')+v,'choose('+k+','+i+')',[base,glass,way][k]===i?'on':'',!free&&(k===0&&i>3&&!has(23)||k===1&&i===3&&!has(18)||k===2&&i===2&&!has(17)))).join('')
let top=free?'自由试配 · 素材无限供应':r.guests.map(i=>guest[i]+' · '+wants[i]).join('　/　')
let old=lastDrink;let pos=$('stock')?.scrollTop||0
page('<div class="requests">'+top+'</div><div class="mix" data-tab="'+mixTab+'">'+mixTabs()+'<section class="shelf"><h3>基酒</h3><div class="grid">'+choices(0,bases)+'</div><h3>杯型</h3><div class="grid" style="grid-template-columns:1fr 1fr">'+choices(1,glasses)+'</div><small>'+['天空景观加价','陆地景观加价','海景加价','更易吸引生物'][glass]+'</small></section><section class="center"><div class="stage"><b>'+(a.length?'风景初现 · '+tags[wi]:'选择基酒，加入一至三份素材')+'</b><canvas id="cup" width="480" height="460"></canvas></div><div class="selected row">'+(a.map((j,i)=>btn(mats[j]+' ×','sel.splice('+i+',1);mix()')).join('')||'等待加入素材')+'</div><div class="row">'+btn('完成调制','finish()','',!a.length)+(free?btn('清空','reset();mix()'):btn('回酒馆','room()'))+'</div></section><section class="shelf"><h3>素材架 · '+(free?30:r.bag.length)+'</h3><div class="grid scroll" id="stock">'+bag().map((j,i)=>btn(icon('B2',j,47)+mats[j],'add('+i+')','tile',!free&&sel.includes(i))).join('')+'</div><h3>调制手法</h3><div class="grid" style="grid-template-columns:1fr 1fr">'+choices(2,ways)+'</div><small>'+['平稳 · 吸引生物','旋涡 · 提高变异','冷却 · 形成冰雪','保留后加的风景'][way]+'</small></section></div>'+(!free?btn('查看库存与遗物','info()','mini'):''))
if(prior&&mixBusy&&pour&&prior.nodeType)$('cup').replaceWith(prior);$('stock').scrollTop=pos;playMix({a,b:base,g:glass,w:way,i:wi,p:[]},pour,old)}
function roll(d){let i=d.i,t=d.w===1?.1:.025;if(d.w===1&&has(20))t+=.2;if(!free&&r.sky===5)t+=.28
d.rare=Math.random()<t;let chance=Math.min(.33,.12+(d.g===3?.05:0)+(d.w===0?.04:0)+(has(16)?.05:0)+(!free&&r.sky===1?.04:0)+(d.rare?.03:0))
d.p=Math.random()<chance?[fauna[i]]:[]
if(d.p.length&&Math.random()<(has(14)?.2:.05))d.p.push(water.includes(i)?(fauna[i]===3?12:3):(fauna[i]===0?10:0))
d.level=Math.min(5,stars[i]+ +(d.a.length===3)+ +d.rare)}
function record(d){db.newbies??=[];d.p.forEach(i=>{if(!db.animals[i])db.newbies.push(i)});d.best=Math.max(db.wine[d.i]?.best||0,d.best||0);db.wine[d.i]=d;d.p.forEach(x=>db.animals[x]=1);save()}
function completeDrink(){let a=selected(),i=world(a),d={a,i,b:base,g:glass,w:way,fresh:!db.wine[i],title:names[i]};roll(d)
if(!free){sel.sort((a,b)=>b-a).forEach(k=>{let m=r.bag[k];if(!(has(1)&&[0,1,5,17,26].includes(m)&&Math.random()<.3))r.bag.splice(k,1)});r.cup=d;step('sell')}
let found=d.fresh||d.p.some(i=>!db.animals[i]);record(d);show(d,free?'free':'sell');if(found)discovery(d);[392,494,587,784].forEach((f,i)=>setTimeout(()=>tone(f,.9),200*i))}
function match(i,d){return [[0,8,15].includes(d.i),water.includes(d.i),d.level>=4,[3,14,18,19].includes(d.i),d.a.length===3,water.includes(d.i)&&d.p.length>0,[4,6,7,9].includes(d.i),[0,5,8,17].includes(d.i)||d.a.includes(0)][i]}
function price(j,d){let i=d.i,o=water.includes(i),fl=[0,5,8,17].includes(i)
let n=8+d.a.length*8+d.level*5+d.p.length*6+ +d.rare*16+ +has(11)*5+ +(has(13)&&!r.sold.length)*10
if([ [4,7].includes(i),!o,o,false ][d.g])n+=5
if(d.fresh)n+=has(9)?20:5
let raw=n;if(has(0)&&o)n*=1.5;if(has(2)&&d.p.some(x=>[0,10,11].includes(x)))n*=1.35;if(has(5))n*=1+.2*d.p.length;if(has(8)&&i===16)n*=1.8;if(has(12)&&fl)n*=1.4;if(r.sky===3&&fl)n*=1.5
return Math.round(Math.min(n,raw*1.8)*(match(j,d)?1.7:1)*(db.partner>=0?1.05:1))}
function show(d,mode){drink=d;view=mode;let sale=mode==='sell',shared=mode==='shared'
page('<article class="result"><h2 id="title"></h2><div>'+(d.rare?'幻彩 · ':'')+'★'.repeat(d.level)+'　'+(d.fresh&&sale?'新发现 · ':'')+tags[d.i]+'</div><div class="stage"><canvas id="cup" width="480" height="460"></canvas></div><p>'+bases[d.b]+' · '+glasses[d.g]+' · '+ways[d.w]+'<br>'+d.a.map(x=>mats[x]).join(' ＋ ')+'</p><p>'+(d.p.length?'栖息生物 · '+d.p.map(x=>pets[x]).join('、'):'风平浪静，生物尚未现身')+'</p><div class="row">'+btn('分享酒品','share()')+(!shared?btn('命名','rename()'):'')+(sale&&has(4)&&!r.roll?btn('重掷生物','reroll()'):'')+'</div></article>'+(sale?'<div>选择客人上酒 · 已自动收藏</div><div class="row">'+r.guests.map(j=>btn(icon('D2',j,58)+'<br>'+guest[j]+'<br>'+wants[j]+'<br>'+(match(j,d)?'满意 ×1.7 · ':'')+price(j,d)+' 金币','order('+j+')','tile')).join('')+'</div>':btn(mode==='book'?'返回图鉴':shared?'进入酒馆':'再调一杯',mode==='book'?'book(party)':shared?'home()':'sandbox()')),sale||mode==='free');$('title').textContent=d.title;animate(d,true,false)}
function reroll(){r.roll=true;roll(drink);record(drink);show(drink,'sell')}
function sell(j){let d=r.cup,n=price(j,d);r.sold.push([j,n]);r.guests.splice(r.guests.indexOf(j),1);r.money+=n;r.cash+=n;d.best=Math.max(n,d.best||0);record(d)
if(match(j,d)){if(j===1)r.bag.push(pick([2,3,22]));if(j===4||j===5)r.boss=true}
r.cup=null;r.response={id:j,n,d};reaction()}
function askEnd(){pop('<h2>今晚打烊？</h2><p>未出售的素材最多保留 '+cap()+' 份，优先保留最新采集的素材。</p>'+btn('确认打烊','closePop();end()'))}
function end(){r.bag=r.bag.slice(-cap());r.bonus=r.sold.length===1&&has(6)?Math.round(r.cash*.8):0;r.money+=r.bonus;ledger()}
function pay(){if(r.step!=="ledger")return;if(r.money<r.due)return over();r.money-=r.due;r.paidDay=r.day;if(r.day===14)return win();rewards()}
function rewards(){r.left=+(r.day%2===0)+ +r.boss;offer()}
function offer(){r.options=sample(seq(15).filter(i=>!has(i)),3);if(r.left&&r.options.length)choice();else shop()}
function buy(i){if(r.step!=="shop"||r.money<costs[i-15]||has(i))return;r.money-=costs[i-15];r.owned.push(i);shop()}
function rename(){pop('<h2>为这杯酒命名</h2><input id="custom" maxlength="16"><p>'+btn('保存','named()')+'</p>');$('custom').value=drink.title}
function named(){drink.title=$('custom').value.trim()||names[drink.i];$('title').textContent=drink.title;if(view==='sell')r.cup=drink;record(drink);closePop()}
async function copyURL(){let x=$('url');x.select();try{await navigator.clipboard.writeText(x.value);closePop();tip('已复制酒品链接')}catch{if(document.execCommand('copy')){closePop();tip('已复制')}else tip('请长按选中的链接复制')}}
function postcard(){let c=document.createElement('canvas');c.width=800;c.height=1040;let x=c.getContext('2d');x.fillStyle='#1f362e';x.fillRect(0,0,800,1040);x.strokeStyle='#d4ad73';x.lineWidth=4;x.strokeRect(28,28,744,984);x.textAlign='center';x.fillStyle='#f8dfad';x.font='34px serif';x.fillText('杯 中 世 界　·　潮 汐 观 测 所',400,112);x.drawImage($('cup'),40,130,720,690);x.font='bold 52px serif';x.fillText(drink.title,400,860,680);x.font='27px serif';x.fillText(drink.a.map(i=>mats[i]).join(' · '),400,939);let a=document.createElement('a');a.href=c.toDataURL();a.download='杯中世界.png';a.click()}
function openShared(){try{let d=JSON.parse(decodeURIComponent(location.hash.slice(5))),valid=(i,n)=>Number.isInteger(i)&&i>=0&&i<n
if(valid(d.i,20)&&valid(d.b,6)&&valid(d.g,4)&&valid(d.w,4)&&valid(d.level,6)&&typeof d.title==='string'&&d.title.length<=16&&Array.isArray(d.a)&&d.a.length<=3&&d.a.every(j=>valid(j,30))&&Array.isArray(d.p)&&d.p.length<=2&&d.p.every(j=>valid(j,15)))return show(d,'shared')}catch{}home()}
