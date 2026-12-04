(function(){
var $=function(s){return document.querySelector(s)},root=document.documentElement,
cv=$('#cv'),ctx=cv.getContext('2d'),dlg=$('#dlg'),sw=$('#sw'),hint=$('#hint'),
reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,
mode='ai',W=0,H=0,P=[],C=[],t=0,tick=0,mx=-9999,my=-9999,vis=true,CW=14;

/* hero: AI flow field */
function field(x,y){return(Math.sin(x*.0027+t*.6)+Math.cos(y*.0034-t*.45)+Math.sin((x+y)*.0018+t*.3))*1.9}
function aInit(){ctx.fillStyle='#05060F';ctx.fillRect(0,0,W,H);P=[];var n=W<700?800:1700;
 for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,l:Math.random()*200})}
function aStep(){
 ctx.fillStyle='rgba(5,6,15,.075)';ctx.fillRect(0,0,W,H);ctx.lineWidth=1.1;
 for(var i=0;i<P.length;i++){var p=P[i],px=p.x,py=p.y,a=field(p.x,p.y),vx=Math.cos(a)*1.4,vy=Math.sin(a)*1.4,
  dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;
  if(d2<42000){var d=Math.sqrt(d2)+1,f=(1-d/205)*3.2;vx+=(-dy/d)*f+(dx/d)*f*.5;vy+=(dx/d)*f+(dy/d)*f*.5}
  p.x+=vx;p.y+=vy;p.l--;
  if(p.l<0||p.x<0||p.x>W||p.y<0||p.y>H){p.x=Math.random()*W;p.y=Math.random()*H;p.l=120+Math.random()*180;continue}
  ctx.strokeStyle='hsla('+(230+((p.x/W*200+p.y/H*90+t*18+a*14)%360)*.38)+',95%,'+(58+Math.sin(a)*8)+'%,.75)';
  ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(p.x,p.y);ctx.stroke()}
 t+=.004}

/* hero: quant live candle chart */
function qInit(){C=[];var n=Math.ceil(W/CW)+2,p=H*.42;
 for(var i=0;i<n;i++){var o=p;p+=(Math.random()-.5)*H*.05;p+=(H*.42-p)*.04;
  C.push({o:o,c:p,h:Math.max(o,p)+Math.random()*H*.02,l:Math.min(o,p)-Math.random()*H*.02})}}
function qStep(){
 var k=C[C.length-1];k.c+=(Math.random()-.5)*H*.014+(H*.42-k.c)*.003;k.h=Math.max(k.h,k.c);k.l=Math.min(k.l,k.c);
 if(++tick%20===0){C.shift();C.push({o:k.c,c:k.c,h:k.c,l:k.c})}
 ctx.fillStyle='#060B08';ctx.fillRect(0,0,W,H);
 ctx.strokeStyle='rgba(255,255,255,.05)';ctx.lineWidth=1;ctx.beginPath();
 for(var g=1;g<8;g++){ctx.moveTo(0,H*g/8);ctx.lineTo(W,H*g/8)}ctx.stroke();
 for(var i=0;i<C.length;i++){var c=C[i],x=i*CW+CW/2,up=c.c>=c.o;
  ctx.strokeStyle=ctx.fillStyle=up?'#18E38A':'#FF5D5D';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(x,c.h);ctx.lineTo(x,c.l);ctx.stroke();
  ctx.fillRect(x-4.5,Math.min(c.o,c.c),9,Math.max(2,Math.abs(c.c-c.o)))}
 ctx.strokeStyle='rgba(24,227,138,.6)';ctx.setLineDash([4,5]);ctx.beginPath();ctx.moveTo(0,k.c);ctx.lineTo(W,k.c);ctx.stroke();
 if(mx>0){ctx.strokeStyle='rgba(230,255,242,.35)';ctx.beginPath();ctx.moveTo(mx,0);ctx.lineTo(mx,H);ctx.moveTo(0,my);ctx.lineTo(W,my);ctx.stroke()}
 ctx.setLineDash([]);
 ctx.fillStyle='#18E38A';ctx.font='600 12px "JetBrains Mono",monospace';ctx.fillText((1.0800+(H*.5-k.c)/H*.04).toFixed(5),Math.max(8,W-86),Math.max(14,Math.min(H-6,k.c-6)))}

function size(){var d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);init()}
function init(){mode==='ai'?aInit():qInit();if(reduce){for(var i=0;i<(mode==='ai'?260:1);i++)mode==='ai'?aStep():qStep()}}
function loop(){if(vis&&!document.hidden)mode==='ai'?aStep():qStep();requestAnimationFrame(loop)}
function move(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;hint.classList.add('gone')}
cv.addEventListener('pointermove',move);cv.addEventListener('pointerdown',move);
cv.addEventListener('pointerleave',function(){mx=my=-9999});
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv);
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,150)});

/* projects + detail view */
function render(){
 $('#rows').innerHTML=DATA[mode].projects_list.map(function(p,i){
  return '<article class="row" tabindex="0" role="button" data-i="'+i+'"><h3>'+p.name+'</h3><div><p>'+p.desc+'</p><div class="tags">'+
  p.tags.map(function(x){return'<span>'+x+'</span>'}).join('')+'</div><span class="more">View details</span></div></article>'}).join('')}
function arch(L){var h=L.length*82-10,k=['--a','--b','--c','--d'],s='<svg class="arch" viewBox="0 0 720 '+h+'" role="img" aria-label="Architecture diagram">';
 L.forEach(function(l,i){var y=i*82+2,n=l[1].length,w=(570-(n-1)*10)/n;
  s+='<text class="lb" x="0" y="'+(y+31)+'">'+l[0]+'</text>';
  l[1].forEach(function(it,j){var x=125+j*(w+10),q=it.split('|');
   s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="52" rx="12" style="stroke:var('+k[i%4]+')"/><text class="t1" x="'+(x+w/2)+'" y="'+(y+(q[1]?23:31))+'">'+q[0]+'</text>'+
   (q[1]?'<text class="t2" x="'+(x+w/2)+'" y="'+(y+40)+'">'+q[1]+'</text>':'')});
  if(i<L.length-1)s+='<path d="M410 '+(y+55)+'v15m-5-5l5 5l5-5"/>'});
 return s+'</svg>'}
function openP(p){
 dlg.innerHTML='<div class="dl"><div class="dh"><h3>'+p.name+'</h3><button class="x" type="button">Close</button></div><p>'+p.sum+'</p><p style="color:var(--mute)">'+p.status+
 '</p><h4>Architecture</h4><div class="scroll">'+arch(p.layers)+'</div><h4>By the numbers</h4><div class="stats">'+
 p.stats.map(function(s){return'<div class="stat"><b class="grad">'+s[0]+'</b><span>'+s[1]+'</span></div>'}).join('')+
 '</div><h4>Screenshots</h4><div class="shots">'+p.shots.map(function(c,i){var f='images/'+p.slug+'-'+(i+1)+'.png';
  return'<figure data-file="'+f+'"><img src="'+f+'" alt="'+c+'" loading="lazy" onerror="this.parentNode.classList.add(\'missing\')"><figcaption>'+c+'</figcaption></figure>'}).join('')+'</div></div>';
 dlg.querySelector('.x').onclick=function(){dlg.close()};
 dlg.showModal();dlg.scrollTop=0;document.body.style.overflow='hidden'}
dlg.addEventListener('close',function(){document.body.style.overflow=''});
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
function pick(e){var r=e.target.closest('.row');if(r)openP(DATA[mode].projects_list[+r.dataset.i])}
$('#rows').addEventListener('click',pick);
$('#rows').addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(e)}});

/* mode switch */
function setMode(m,url){
 mode=m;root.dataset.mode=m;sw.setAttribute('aria-checked',m==='quant');
 var d=DATA[m];$('#tag').textContent=d.tag;hint.textContent=d.hint;hint.classList.remove('gone');
 $('#projTitle').textContent=d.projects;$('#about2').textContent=d.about;
 document.title=m==='quant'?'DefQuant | Quant & algo trading':'DefQuant | AI Engineer';
 render();if(W)init();
 if(url)history.replaceState(null,'',m==='quant'?'#quant':location.pathname+location.search)}
sw.addEventListener('click',function(){setMode(mode==='ai'?'quant':'ai',true)});
addEventListener('hashchange',function(){if(location.hash==='#quant'&&mode!=='quant')setMode('quant');else if(location.hash==='#ai'&&mode!=='ai')setMode('ai')});
setMode(location.hash==='#quant'?'quant':'ai');
size();if(!reduce)loop();
})();