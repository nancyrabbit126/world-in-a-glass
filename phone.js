const slices={"pet":[[2,42,160,79],[166,20,160,124],[352,4,116,155],[494,37,160,90],[658,32,160,100],[822,28,160,108],[986,21,160,122],[1150,30,160,103],[2,198,160,95],[166,194,160,104],[330,182,160,128],[494,174,160,143],[658,213,160,66],[822,211,160,69],[986,212,160,68],[1150,212,160,67],[13,330,137,160],[182,330,127,160],[341,330,137,160],[504,330,140,160],[658,379,160,61],[822,358,160,103],[986,347,160,125],[1150,371,160,78],[2,530,160,87],[166,525,160,97],[330,500,160,147],[494,512,160,124],[658,540,160,68],[822,526,160,95],[986,521,160,105],[1150,513,160,121],[8,658,147,159],[169,658,154,159],[330,659,160,157],[494,659,160,158],[658,670,160,136],[822,674,160,127],[986,678,160,120],[1150,675,160,126],[2,822,160,159],[166,843,160,117],[330,847,160,109],[494,829,160,145],[658,849,160,106],[822,850,160,104],[986,843,160,117],[1150,838,160,127],[9,986,146,160],[172,986,148,160],[336,986,147,160],[500,986,148,160],[658,998,160,136],[822,1010,160,112],[986,998,160,135],[1150,1005,160,121],[2,1166,160,128],[166,1166,160,128],[330,1168,160,123],[494,1173,160,113]],"mat":[[2,15,160,134],[166,13,160,137],[330,9,160,146],[519,2,110,160],[659,9,157,146],[822,14,160,136],[6,166,151,160],[190,166,111,160],[362,166,96,160],[507,166,134,160],[664,166,148,160],[833,166,138,160],[6,330,152,160],[166,346,160,127],[330,341,160,137],[499,331,150,157],[678,330,120,160],[822,347,160,126],[32,494,99,160],[200,494,91,160],[330,522,160,103],[507,494,134,160],[658,507,160,133],[822,494,159,160],[2,667,160,142],[200,658,91,160],[331,658,158,160],[494,668,160,139],[660,660,156,155],[849,658,105,160]]}
const images=Object.create(null)
function asset(key){
 if(images[key])return images[key]
 const prefix=key.slice(0,3)
 if(!key.endsWith('Sheet')&&(prefix==='pet'||prefix==='mat')){
  let atlas=asset(prefix+'Sheet')
  if(!atlas.naturalWidth)return atlas
  let [x,y,w,h]=slices[prefix][Number(key.slice(3))]
  let tile=document.createElement('canvas')
  tile.width=tile.naturalWidth=w;tile.height=tile.naturalHeight=h
  tile.getContext('2d').drawImage(atlas,x,y,w,h,0,0,w,h)
  return images[key]=tile
 }
 let im=new Image()
 im.decoding='async'
 im.src=key.replace('Sheet','')+'.webp'
 return images[key]=im
}
const assets=new Proxy(images,{get:(o,k)=>asset(k)}),art=assets
function warmRoom(){
 for(let k of ['room','staff','walk0','walk1'])asset(k)
 if(Object.keys(db.animals).length){asset('habitat');asset('petSheet')}
}
function warmMix(){
 for(let k of ['C1','round','pour','splash','ring','matSheet','spoon','eddy','shaker','land0','land1'])asset(k)
}
function spriteTag(type,i){
 let cols=type==='pet'?8:6,rows=type==='pet'?8:5
 return '<span aria-hidden="true" class="sprite '+type+'" style="background-image:url('+type+'.webp);background-size:'+cols*100+'% '+rows*100+'%;background-position:'+(i%cols)*100/(cols-1)+'% '+Math.floor(i/cols)*100/(rows-1)+'%"></span>'
}
let mixTab=0
function switchMix(k){
 mixTab=k
 document.querySelector('.mix').dataset.tab=k
 document.querySelectorAll('.mixTabs button').forEach((b,i)=>b.classList.toggle('on',i===k))
}
function mixTabs(){
 return '<div class="mixTabs">'+['基酒与杯型','加入素材','调制手法'].map((t,i)=>btn(t,'switchMix('+i+')',i===mixTab?'on':'')).join('')+'</div>'
}
function touchHall(){
 return '<div class="touchHall"><small>左右滑动查看酒馆，轻点住客与它互动</small><div class="row">'+r.guests.map(i=>btn(guest[i],'profile('+i+')')).join('')+'</div><div class="row">'+btn('收藏柜','tab=0;book(true,true)')+btn('望远镜 · 探索','travel()','',r.opened)+btn('调酒师 · 调酒','work()','',!r.opened)+'</div></div>'
}
document.addEventListener('visibilitychange',()=>{
 if(typeof audio==='undefined'||!audio||muted||freezeAt!==null)return
 if(document.hidden)audio.suspend();else audio.resume().catch(()=>{})
})
function compact(){return typeof matchMedia!=='undefined'&&matchMedia('(max-width:740px)').matches}
