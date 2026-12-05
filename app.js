const $=s=>document.querySelector(s), plot=$('#plot'), mint='#83dbc5', lime='#d4f492', ivory='#eaf8ec';
let id=2,step=0,timer,drag=null,v={},done=[];
try{done=JSON.parse(localStorage.getItem('royi-geometry-checked')||'[]');if(!Array.isArray(done))done=[]}catch{}
const num=n=>Number(n.toFixed(2)), coord=p=>'('+p.map(num).join(', ')+')',X=x=>260+25*x,Y=y=>150-25*y;
function line(a,b,color,width=2,dash=''){return '<line x1="'+X(a[0])+'" y1="'+Y(a[1])+'" x2="'+X(b[0])+'" y2="'+Y(b[1])+'" stroke="'+color+'" stroke-width="'+width+'" stroke-dasharray="'+dash+'"/>'}
function label(p,msg,color=ivory,dx=8,dy=-10){return '<text x="'+(X(p[0])+dx)+'" y="'+(Y(p[1])+dy)+'" fill="'+color+'" font-size="13" font-weight="600" paint-order="stroke" stroke="#113e34" stroke-width="3">'+msg+'</text>'}
function point(p,name,color,key,dx=8,dy=-10){return '<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="8" fill="'+color+'" opacity=".2"/><circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="4.5" fill="'+color+'"/>'+label(p,name,color,dx,dy)+(key?'<circle data-pt="'+key+'" cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="14" fill="transparent"/>':'')}
function poly(ps,fill,stroke,dashed=false){return '<polygon points="'+ps.map(p=>X(p[0])+','+Y(p[1])).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2" '+(dashed?'stroke-dasharray="5 5"':'')+'/>'}
function grid(){let s='';for(let x=-10;x<=10;x++){s+=line([x,-6],[x,6],'#31584a',.8);if(x&&x%2===0&&Math.abs(x)<10)s+=label([x,0],x,'#9db9ac',-5,16)}for(let y=-6;y<=6;y++){s+=line([-10.4,y],[10.4,y],'#31584a',.8);if(y&&y%2===0&&Math.abs(y)<6)s+=label([0,y],y,'#9db9ac',-18,5)}return s+line([-10.2,0],[10.1,0],'#85a99b',1.4)+line([0,-5.9],[0,5.8],'#85a99b',1.4)+'<path d="M506 147l7 3-7 3 M257 12l3-7 3 7" stroke="#85a99b" fill="none"/>'+label([9.8,0],'x',ivory,0,-9)+label([0,5.5],'y',ivory,9,0)+label([0,0],'O','#a6c0ae',-15,16)}
function straight(k,b,col,dash=''){return line([-12,-12*k+b],[12,12*k+b],col,2.6,dash)}
function curve(k){let s='';for(const sign of [-1,1]){let path='';for(let i=1;i<=500;i++){let x=sign*i/48,y=k/x;if(Math.abs(y)>7)continue;path+=(path?' L':'M')+X(x)+' '+Y(y)}s+='<path d="'+path+'" fill="none" stroke="'+mint+'" stroke-width="2.8"/>'}return s}
function render(){let s=grid(),r='',a=v.a,b=v.b,x=v.x,k=v.k,c=v.c;
if(id===0){let p=[x,v.y];s+=line([x,0],p,lime,2,'5 4')+line([0,v.y],p,mint,2,'5 4')+point(p,'P '+coord(p),lime,'P');r='横坐标 '+x+'　 ·　纵坐标 '+v.y+'　 ·　'+(!x||!v.y?'坐标轴上':'第'+(x>0?(v.y>0?'一':'四'):(v.y>0?'二':'三'))+'象限')}
if(id===1){a=[-2-v.h,-1-v.j];b=[2-v.h,2-v.j];s+=line(a,b,mint,2,'5 4')+point(a,'A 校门',lime)+point(b,'B 书店',mint);r='A '+coord(a)+'　 ·　B '+coord(b)}
if(id===2||id===7){const dx=b[0]-a[0],dy=b[1]-a[1],p=[b[0],a[1]],d=Math.hypot(dx,dy);if(id===2){s+=poly([a,p,b],'#abd77820','transparent')+line(a,p,lime,step===1?4:2,'6 4')+line(p,b,mint,step===1?4:2,'6 4');if(dx&&dy){let sx=Math.sign(dx)*.28,sy=Math.sign(dy)*.28;s+=line([p[0]-sx,p[1]],[p[0]-sx,p[1]+sy],ivory,1)+line([p[0]-sx,p[1]+sy],[p[0],p[1]+sy],ivory,1)+label(p,'C',ivory,7,17)+label([(a[0]+p[0])/2,a[1]],'|Δx| = '+Math.abs(dx),lime,-18,dy>0?21:-10)+label([b[0],(a[1]+b[1])/2],'|Δy| = '+Math.abs(dy),mint,8,0)}s+=line(a,b,lime,3);r='AB = √('+Math.abs(dx)+'² + '+Math.abs(dy)+'²) '+(Number.isInteger(d)?'= ':'≈ ')+num(d)}else{if(dx){k=dy/dx;c=a[1]-k*a[0];s+=straight(k,c,mint);r='k = '+num(k)+'　 ·　b = '+num(c)+(dy?'':'　·　常值函数')}else if(dy){s+=line([a[0],-6],[a[0],6],mint);r='横坐标相同：竖直线 x = '+a[0]}else r='两点重合，无法唯一确定一条直线'}s+=point(a,'A '+coord(a),lime,'A',-65,-12)+point(b,'B '+coord(b),mint,'B',8,-12)}
if(id===3){const p=[[-3,1],[-1,1],[-2,3]],q=p.map(([x,y])=>v.mode==='x'?[x,-y]:v.mode==='y'?[-x,y]:v.mode==='o'?[-x,-y]:[x+v.h,y+v.j]);s+=poly(p,'none',ivory,true)+poly(q,'#a4d37733',lime)+point(p[0],'A',ivory,null,-14,16)+point(q[0],'A′',lime,null,7,-7);r='A '+coord(p[0])+'　 ·　A′ '+coord(q[0])}
if(id===4){for(let i=0;i<=6;i++)s+=point([i,i*2],'',mint);let p=[x,2*x];s+=point(p,'P '+coord(p),lime,'P',10,15);r='支数 x = '+x+'　 ·　总价 y = 2 × '+x+' = '+2*x+' 元'}
if(id===5||id===6){c=id===5?0:c;if(id===6)s+=straight(k,0,'#8cac99','5 5');s+=straight(k,c,mint)+point([0,c],'(0, '+c+')',lime,null,-55,-9)+point([1,k+c],'(1, '+(k+c)+')',mint);r='y = '+k+'x'+(c>0?' + '+c:c<0?' − '+Math.abs(c):'')+'　 ·　'+(k>0?'随 x 增大而增大':'随 x 增大而减小')}
if(id===8){x=(c-1)/2;s+=straight(2,1,mint)+straight(0,c,lime,'6 4')+point([x,c],coord([x,c]),lime);r='2x + 1 = '+c+'　 ·　x = '+x}
if(id===9){let f=1+.5*x;s+=line([0,1],[10,6],mint,3)+line([0,0],[6,6],lime,3)+point([x,f],'A',mint,null,8,16)+point([x,x],'B',lime);r='A：'+100*f+' 元　 ·　B：'+100*x+' 元　 ·　'+(x===2?'费用相同':x<2?'B 更省钱':'A 更省钱')}
if([10,11,12].includes(id)){k=id===11?k:6;let y=k/x,p=[x,y];if(id===11)s+=curve(k)+poly([[0,0],[x,0],p,[0,y]],'#a7d87f20','#76a891',true);else {let ps=id===10?[[0,0],[x,0],p,[0,y]]:[[0,0],[x,0],[0,y]];s+=poly(ps,'#b3d78136',mint);if(id===12)s+=point([x,0],'底端',lime,'P');}if(id!==12)s+=point(p,coord(p),lime,'P',9,16);else s+=point([0,y],'高 '+num(y),mint,null,9,12);r='x = '+x+'　 ·　y '+(Number.isInteger(y*100)?'= ':'≈ ')+num(y)+'　 ·　'+(id===12?'面积 = 3':'xy = '+k)}
plot.innerHTML=s;$('#readout').textContent=r; updateEvidence()}
function updateEvidence(){
 const panel=$('#evidence');
 if(id===4||id===5||id===6||id===11){
  const list=id===4?[0,1,2,3,4]:id===11?[-3,-2,-1,1,2,3]:[-2,-1,0,1,2];
  const fn=x=>id===4?2*x:id===11?v.k/x:v.k*x+(id===6?v.c:0);
  panel.innerHTML='<table><caption>从数表读图像</caption><tr><th>x</th>'+list.map(x=>'<td>'+x+'</td>').join('')+'</tr><tr><th>y</th>'+list.map(x=>'<td>'+(id===11&&!Number.isInteger(fn(x))?v.k+'/'+(x<0?'('+x+')':x):num(fn(x)))+'</td>').join('')+'</tr></table>';
 }else if(id===2){const [x,y]=v.a,[u,w]=v.b;
  panel.textContent='当前图形：AC = |'+u+' − ('+x+')| = '+Math.abs(u-x)+'，BC = |'+w+' − ('+y+')| = '+Math.abs(w-y)+'。';
 }else panel.textContent='';
}
const defs={x:['x',-5,5],y:['y',-4,4],h:['水平',-2,2],j:['竖直',-2,2],k:['k',-3,3],c:['b',-2,2]};
function slider(key,name,min,max,inc=1){return '<label>'+name+' <input aria-label="'+name+'" data-s="'+key+'" type="range" min="'+min+'" max="'+max+'" step="'+inc+'" value="'+v[key]+'"><output>'+v[key]+'</output></label>'}
function controls(){let html='';const sl=(key,...args)=>slider(key,...(args.length?args:defs[key]));
if(id===0)html=sl('x')+sl('y');if(id===1)html=sl('h')+sl('j');if(id===2||id===7)html='<span>拖动 A、B 或选择 </span><select aria-label="点位示例" id="preset"><option>示例点位</option><option>水平两点</option><option>竖直两点</option><option>两点重合</option><option>跨越象限</option></select>';
if(id===3)html='<select aria-label="变换方式" id="mode">'+['平移','关于 x 轴对称','关于 y 轴对称','关于原点对称'].map((t,i)=>'<option value="'+['move','x','y','o'][i]+'">'+t+'</option>').join('')+'</select>'+(v.mode==='move'?sl('h')+sl('j'):'');
if(id===4)html=sl('x','支数',0,2.0);if(id===5||id===6)html=sl('k')+(id===6?sl('c'):'');if(id===8)html=sl('c','c',-4,4);if(id===9)html=sl('x','百张',0,5,.5);if(id===10||id===12)html=sl('x','底长',1.5,7,.5);if(id===11)html=sl('k')+sl('x','x',-6,6);
$('#inputs').innerHTML=html;if($('#mode'))$('#mode').value=v.mode;
document.querySelectorAll('[data-s]').forEach(el=>el.oninput=()=>{stop();let key=el.dataset.s,z=+el.value;if((key==='k'||(id===11&&key==='x'))&&z===0)z=v[key]>0?-1:1;v[key]=z;el.value=z;el.nextElementSibling.value=z;render()});
if($('#preset'))$('#preset').onchange=e=>{stop();let n=e.target.selectedIndex;v.a=[-2,-1];v.b=[[2,2],[3,-1],[-2,3],[-2,-1],[3,3]][n];render()};if($('#mode'))$('#mode').onchange=e=>{stop();v.mode=e.target.value;controls();render()}}
function steps(){let items=lessons[id][4];$('#steps').innerHTML=items.map((t,i)=>{const split=t.indexOf('|'),h=t.slice(0,split),p=t.slice(split+1);return '<div class="step '+(step===i?'active':'')+'"><em>'+(i+1)+'</em><div><strong>'+h+'</strong>'+(step===i?'<p>'+p+'</p>':'')+'</div></div>'}).join('');$('#next').textContent=step===2?'重新推导':'下一步推导';render()}
function stop(){clearInterval(timer);timer=null;$('#play').textContent='▷ 播放演示'}
function reset(){stop();step=0;v={a:[-2,-1],b:[2,2],x:2,y:3,k:2,c:1,h:1,j:1,mode:'move'};controls();steps()}
function navigation(){let l=lessons[id];$('#nav').innerHTML=groups.map((g,j)=>'<h3><b>'+String(24+j)+'</b>'+g+'</h3>'+lessons.map((ll,i)=>ll[0]===j?'<button data-id="'+i+'" class="'+(i===id?'active':'')+'">'+(done.includes(i)?'✓ ':'')+ll[2]+'</button>':'').join('')).join('');$('#count').textContent=done.length+' / '+lessons.length;$('#progress').max=lessons.length;$('#progress').value=done.length}
function openLesson(n){id=n;const [g,p,t,intro,,note,q]=lessons[id];$('#crumb').textContent='学习空间　/　第 '+(24+g)+' 章　/　'+groups[g];$('#title').textContent=t;$('#ref').textContent='教材 PDF 第 '+p+' 页';$('#intro').textContent=intro;$('#note').textContent=note;$('#q').textContent=q;$('#ans').value='';$('#feedback').textContent='';navigation();reset();openPractice(n);$('aside').classList.remove('open');window.scrollTo(0,0)}
$('#nav').onclick=e=>{if(e.target.dataset.id!==undefined)openLesson(+e.target.dataset.id)};$('#catalog').onclick=()=>$('aside').classList.toggle('open');$('#next').onclick=()=>{stop();step=(step+1)%3;steps()};$('#reset').onclick=reset;
$('#play').onclick=()=>{if(timer){stop();return}let frame=0;step=0;steps();$('#play').textContent='Ⅱ 暂停';timer=setInterval(()=>{frame++;step=Math.min(2,Math.floor(frame/3));if([2,7].includes(id)){v.b=[[2,2],[2,2],[3,2],[3,3],[2,3],[1,3],[1,2],[2,2],[2,2]][frame%9]}else if(id===0){v.x=(frame%7)-3;v.y=frame%4}else if(id===1||id===3){v.h=frame%5-2;v.j=frame%3-1;if(id===3)v.mode=['move','x','y','o'][Math.floor(frame/2)%4]}else if(id===4)v.x=frame%3;else if(id===5||id===6){v.k=[1,2,3,-1,-2,-3][frame%6];if(id===6)v.c=frame%5-2}else if(id===8)v.c=frame%7-3;else if(id===9)v.x=frame%6;else if(id===11){v.x=[1,2,3,4,-4,-3,-2,-1][frame%8]}else v.x=1.5+(frame%8)*.5;controls();steps();if(frame===8)stop()},1050)};
plot.onpointerdown=e=>{if(e.target.dataset.pt){drag=e.target.dataset.pt;stop();plot.setPointerCapture(e.pointerId)}};
plot.onpointermove=e=>{if(!drag)return;let p=new DOMPoint(e.clientX,e.clientY).matrixTransform(plot.getScreenCTM().inverse()),x=Math.max(-6,Math.min(6,Math.round((p.x-260)/25))),y=Math.max(-4,Math.min(4,Math.round((150-p.y)/25)));if(drag==='A'||drag==='B')v[drag.toLowerCase()]=[x,y];else if(id===0){v.x=Math.max(-5,Math.min(5,x));v.y=y}else if(id===4)v.x=Math.max(0,Math.min(2,x));else if(id===11)v.x=x||Math.sign(v.x);else v.x=Math.max(1.5,Math.min(7,Math.round((p.x-260)/25*2)/2));controls();render()};plot.onpointerup=plot.onpointercancel=()=>drag=null;
$('#quiz').onsubmit=e=>{e.preventDefault();let a=$('#ans').value.trim().normalize('NFKC').replace('−','-'),ok=a!==''&&Number(a)===Number(lessons[id][7]);$('#feedback').textContent=(ok?'答对了！':'再看一下。')+lessons[id][8];if(ok&&!done.includes(id)){done.push(id);try{localStorage.setItem('royi-geometry-checked',JSON.stringify(done))}catch{}navigation()}};
const practiceTasks = [
  ['到两条轴一样远，可以站在哪里？','沿水平线拖动 P，比较它到两条轴的距离。两段一样长时，点「记录位置」。','把 P 移到 y 轴另一侧的对称位置，两段距离各有什么变化？找齐两处后，点按钮换一条水平线，再试一次。',-5,5,1,0],
  ['底边长了一格，内部整点一定增加吗？','A(0,4)，B 是 x 轴正半轴上的整点。拖动 B，数出 △AOB 内部的整点个数 m（不含边界）。当 m = 3 时，记录 B 的横坐标，找出所有可能的值。','沿每条竖直网格线从下往上数，只数绿色实心点。把 B 向右移一格，留意原来在斜边上的点。内部点数一定会变吗？',1,13,1,2],
  ['到原点同样远，有几个位置？','沿 y = 2 拖动 P，先观察 OP 在哪里最短，再寻找 OP = √13 的位置。','看图下的 OP²，等于 13 时就点「记录位置」。再把 P 移到 y 轴另一侧，看看能不能找到同样的距离。',-5,5,1,0],
  ['两个点一起移动，折线何时最短？','拖动 C，让 D 跟着走。留意图下的 AC + BD，试着让这个数尽可能小。','点「展开辅助线」，观察 A′、C、B′。把两段折线拉成一条直线时，点「记录位置」，看看长度和是多少。',-4,3,0.25,0]
];

function openPractice(lesson) {
  let panel = document.getElementById('coordinate-practice');
  if (!panel) {
    panel = document.createElement('section');
    panel.id = 'coordinate-practice';
    document.querySelector('.columns').after(panel);
  }
  const task = practiceTasks[lesson];
  panel.hidden = !task;
  if (!task) return;
  const [title, instruction, hint, min, max, stepSize, initial] = task;
  const axisTask = lesson === 0, lattice = lesson === 1, shortest = lesson === 3;
  const name = lattice ? 'B 的横坐标' : shortest ? 'C 的横坐标' : 'P 的横坐标';
  panel.style.cssText = 'margin:1.3rem 0;padding:clamp(14px,3vw,28px);background:white;border:1px solid #cbded3;border-radius:16px';
  panel.innerHTML = '<h2>'+title+'</h2><div style="margin:12px 0;padding:12px 16px;background:#eef7f2;border-radius:10px;line-height:1.6"><strong>怎么练</strong><p style="margin:4px 0">'+instruction+'</p><details><summary style="cursor:pointer;color:#11604c">再看一条提示</summary><p style="margin:4px 0">'+hint+'</p></details></div>'+
    '<svg viewBox="0 0 520 300" aria-label="互动练习坐标图" style="display:block;width:100%;max-width:680px;background:#113e34;border-radius:12px;touch-action:none"></svg>'+
    '<p data-read></p><label>'+name+' <input type="range" aria-label="'+name+'" min="'+min+'" max="'+max+'" step="'+stepSize+'"></label> '+
    '<button data-check>记录位置</button> <button data-extra></button> <button data-reset>重新练习</button><p role="status"></p>';
  const svg = panel.querySelector('svg'), range = panel.querySelector('input');
  const feedback = panel.querySelector('[role=status]'), extra = panel.querySelector('[data-extra]');
  let x = initial, height = 2, guides = false, captured = false;
  let interiorCount = 0;
  if (lattice) svg.setAttribute('viewBox','225 16 412 164');
  const found = new Set();
  extra.hidden = !(axisTask || shortest);
  function draw() {
    let shape = grid(), read = '';
    if (lattice) {
      shape = '';
      for (let col=1; col<=max; col++) shape += line([col,0],[col,4],'#547368',1,'3 3')+label([col,0],col,ivory,-4,16);
      for (let row=1; row<=4; row++) shape += line([0,row],[max,row],'#547368',1,'3 3')+label([0,row],row,ivory,-18,4);
      shape += line([0,0],[14,0],ivory)+line([0,0],[0,5],ivory)+label([14,0],'x',ivory,4,4)+label([0,5],'y',ivory,-16,4)+label([0,0],'O',ivory,-16,16);
      shape += poly([[0,0],[0,4],[x,0]],'#d4f49225',lime);
      const counts = [];
      for (let col=0; col<=x; col++) {
        let count=0;
        for (let row=0; row<=4; row++) {
          const side = 4*col+x*row;
          if (side>4*x) continue;
          const inside = col>0 && row>0 && side<4*x;
          if (inside) count++;
          shape += '<circle cx="'+X(col)+'" cy="'+Y(row)+'" r="4" fill="'+(inside?lime:'#113e34')+'" stroke="'+(inside?lime:ivory)+'"/>';
        }
        if (col>0 && col<x) counts.push(count);
      }
      shape += label([0,4],'A(0,4)',mint,6,-9)+label([x,0],'B',mint,7,-6);
      interiorCount = counts.reduce((sum,count)=>sum+count,0);
      read = 'B('+x+', 0)'+'　内部各列（从左到右）：'+(counts.join('、')||'无')+'　内部整点数 m = '+interiorCount;
    } else if (shortest) {
      const A=[0,1], B=[0,3], C=[x,0], D=[x+2,0], mirror=[0,-1], shifted=[-2,3];
      shape += line(A,C,lime)+line(B,D,mint)+line(C,D,ivory,3);
      if (guides) shape += line(mirror,shifted,ivory,2,'5 4')+line(mirror,C,lime,2,'4 3')+line(C,shifted,mint,2,'4 3')+point(mirror,'A′',ivory)+point(shifted,'B′',ivory);
      shape += point(A,'A',lime)+point(B,'B',mint)+point(C,'C',lime,null,-12,23)+point(D,'D',mint,null,6,23);
      read = 'C('+x+', 0)　D('+(x+2)+', 0)　AC + BD ≈ '+(Math.hypot(x,1)+Math.hypot(x+2,3)).toFixed(3);
      if (guides) read += '。B 左移得到 B′，A 翻折得到 A′。当 A′、C、B′ 共线时，两段相加最短。';
      extra.textContent = guides?'收起辅助线':'展开辅助线';
    } else {
      const P=[x,height];
      shape += line([-6,height],[6,height],'#85a99b',1,'5 4');
      if (axisTask) {
        shape += line(P,[x,0],lime,3)+line(P,[0,height],mint,3);
        read = '到 x 轴：'+Math.abs(height)+'　到 y 轴：'+Math.abs(x);
        extra.textContent = height===2?'换到 y = −2':'换到 y = 2';
      } else {
        shape += line([0,0],P,lime,3);
        read = 'OP² = '+x+'² + 2² = '+(x*x+4)+'　OP '+(x===0?'= 2':'≈ '+Math.hypot(x,2).toFixed(2));
        if(x<0) read=read.replace(x+'²','('+x+')²');
      }
      shape += point(P,'P '+coord(P),lime);
    }
    range.value = x;
    svg.innerHTML = shape;
    panel.querySelector('[data-read]').textContent = read;
  }
  function move(value) {
    x = Math.min(max,Math.max(min,Math.round(value/stepSize)*stepSize));
    draw();
  }
  range.oninput = () => move(+range.value);
  const pointerMove = e => {
    const local = new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    move((local.x-260)/25);
  };
  svg.onpointerdown = e => {captured=true;svg.setPointerCapture(e.pointerId);pointerMove(e)};
  svg.onpointermove = e => {if(captured) pointerMove(e)};
  svg.onlostpointercapture = svg.onpointercancel = svg.onpointerup = () => {captured=false};
  panel.querySelector('[data-check]').onclick = () => {
    const target = [2,0,3,0][lesson];
    const correct = lattice ? interiorCount===3 : shortest ? x===-0.5 : Math.abs(x)===target;
    if (!correct) {feedback.textContent = lattice?'再逐列数一遍，目标是 3 个内部整点。':shortest?'再试试，让 C 落在辅助虚线与横轴的交点。':'这个位置还不满足条件，看看图下的距离。';return}
    const duplicate = found.has(x);
    found.add(x);
    const values = [...found].sort((a,b)=>a-b).map(n=>lattice?'B 的横坐标 '+n:'('+n+', '+(shortest?0:height)+')').join('、');
    feedback.textContent = (shortest?'过关！长度和最小为 √20。':found.size===2?'过关！已找齐两种位置。':duplicate?'这个位置已经记录，试试另一个。':'找到一处了，再找另一处。')+' 已记录：'+values;
  };
  extra.onclick = () => {
    if (shortest) guides=!guides;
    if (axisTask) {height=-height;found.clear();x=initial;feedback.textContent='请重新找齐这条线上的两个位置。'}
    draw();
  };
  panel.querySelector('[data-reset]').onclick = () => openPractice(lesson);
  draw();
}

openLesson(2);
