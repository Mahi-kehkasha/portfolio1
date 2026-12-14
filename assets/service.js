/* Shared behaviour for service pages: same motion language as the homepage. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hover=matchMedia('(hover:hover)').matches;
const page=document.body.dataset.page;
const WA='https://wa.me/919364862647?text=';
const wa=t=>WA+encodeURIComponent('Hi Maheen! I found your portfolio and I would like a custom quote for '+t+'.');
requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('go')));

/* split headings into words + reveal on scroll */
$$('.split').forEach(h=>{const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(t);return}const w=document.createElement('span');w.className='w';const i=document.createElement('span');i.textContent=t;w.append(i);f.append(w)});c.replaceWith(f)}else walk(c)})};walk(h);h.querySelectorAll('.w>span').forEach((s,i)=>s.style.transitionDelay=i*55+'ms')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target)}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.reveal,.split').forEach((el,i)=>{if(el.classList.contains('reveal')&&!el.style.transitionDelay)el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});

/* full-screen menu */
const menu=$('#menu'),mbtn=$('#mbtn');
const setMenu=(open,kb)=>{
 if(open){const r=mbtn.getBoundingClientRect();menu.style.setProperty('--mx',(r.left+r.width/2)+'px');menu.style.setProperty('--my',(r.top+r.height/2)+'px')}
 menu.classList.toggle('open',open);document.body.classList.toggle('menu-open',open);mbtn.setAttribute('aria-expanded',open);$('#mbl').textContent=open?'Close':'Menu';
 document.documentElement.style.overflow=open?'hidden':'';
 if(open&&kb)setTimeout(()=>menu.querySelector('a').focus({preventScroll:true}),450);
};
mbtn.addEventListener('click',e=>setMenu(!menu.classList.contains('open'),e.detail===0));
menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);mbtn.focus({preventScroll:true})}
 if(e.key==='Tab'&&menu.classList.contains('open')){const f=[mbtn,...menu.querySelectorAll('a')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});

/* cursor, magnetic buttons, glows */
const cur=$('#cur'),curd=$('#curd');let cx=-100,cy=-100,rx=-100,ry=-100,mxn=0,myn=0;
addEventListener('pointermove',e=>{document.body.classList.add('moved');cx=e.clientX;cy=e.clientY;mxn=cx/innerWidth-.5;myn=cy/innerHeight-.5;curd.style.transform=`translate(${cx}px,${cy}px)`},{passive:true});
document.addEventListener('pointerover',e=>cur.classList.toggle('big',!!e.target.closest('a,button,summary,input')));
if(hover&&!reduce){
 $$('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.32}px)`});b.addEventListener('pointerleave',()=>{b.style.transform=''})});
 document.addEventListener('pointermove',e=>{const g=e.target.closest('.gl,.btn');if(!g)return;const r=g.getBoundingClientRect();const x=(e.clientX-r.left)+'px',y=(e.clientY-r.top)+'px';if(g.classList.contains('btn')){g.style.setProperty('--bx',x);g.style.setProperty('--by',y)}else{g.style.setProperty('--gx',x);g.style.setProperty('--gy',y)}},{passive:true});
}

/* Mahi chat with service-aware quick replies */
const mw=$('#mw'),mpanel=$('#mpanel'),mfab=$('#mfab'),mbody=$('#mbody');let chatted=false;
const opts=JSON.parse(mw.dataset.opts||'[]');
const say=t=>{const m=document.createElement('div');m.className='msg';m.textContent=t;mbody.append(m)};
const openChat=()=>{mpanel.classList.add('open');mfab.setAttribute('aria-expanded','true');if(chatted)return;chatted=true;say("Hi, I'm Mahi! Maheen's little helper.");say(mw.dataset.intro||'What do you need help with?');const q=document.createElement('div');q.className='qr';q.innerHTML=opts.map(o=>`<a href="${wa(o)}" target="_blank" rel="noopener">${o[0].toUpperCase()+o.slice(1)}</a>`).join('');mbody.append(q)};
const closeChat=()=>{mpanel.classList.remove('open');mfab.setAttribute('aria-expanded','false')};
mfab.addEventListener('click',()=>mpanel.classList.contains('open')?closeChat():openChat());
$('#mclose').addEventListener('click',closeChat);
addEventListener('scroll',()=>mw.classList.toggle('show',scrollY>innerHeight*.5||mpanel.classList.contains('open')),{passive:true});

/* copy email */
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.querySelector('b').textContent='Copied!';setTimeout(()=>b.querySelector('b').textContent='Copy email',1800)}catch(e){location.href='mailto:'+b.dataset.copy}}));

/* videos: play muted in view, tap for sound */
const vids=$$('video[data-autoplay]');
if(vids.length){const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&!reduce)v.play().catch(()=>{});else v.pause()}),{threshold:.35});vids.forEach(v=>vio.observe(v));
 $$('[data-snd]').forEach(p=>p.addEventListener('click',()=>{const v=p.querySelector('video'),on=v.muted;vids.forEach(o=>{o.muted=true;const s=o.parentElement.querySelector('.snd');if(s)s.textContent='\u{1F507}'});v.muted=!on;const s=p.querySelector('.snd');if(s)s.textContent=on?'\u{1F50A}':'\u{1F507}';v.play().catch(()=>{})}))}

/* ---------- page modules ---------- */
const every=(ms,fn,host)=>{if(reduce)return;let t=null,vis=false;const run=()=>{if(vis&&!t)t=setInterval(fn,ms)},stop=()=>{clearInterval(t);t=null};new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;vis?run():stop()})).observe(host);};
const cycle=(items,cls,ms,host,onStep)=>{let i=0;const set=k=>{items.forEach((el,j)=>el.classList.toggle(cls,j===k));onStep&&onStep(k)};set(0);every(ms,()=>{i=(i+1)%items.length;set(i)},host);return set};

const modules={
 wp(){
  // interactive "what is included": list highlights regions of the browser mock
  const list=$$('.inc-list button'),mock=$('.mock');
  if(list.length){let user=false;const set=k=>{list.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));mock.dataset.hl=list[k].dataset.k};
   list.forEach((b,i)=>b.addEventListener('click',()=>{user=true;set(i)}));set(0);let i=0;every(3200,()=>{if(user)return;i=(i+1)%list.length;set(i)},mock)}
  $$('.dev button').forEach(b=>b.addEventListener('click',()=>{$$('.dev button').forEach(x=>x.setAttribute('aria-pressed',x===b));mock.dataset.dev=b.dataset.dev}));
 },
 seo(){
  const q=$('.sbar .q');if(q){const words=JSON.parse(q.dataset.words);let wi=0,ci=0,del=false;
   if(reduce)q.textContent=words[0];else{const tick=()=>{const w=words[wi];if(!del){ci++;q.textContent=w.slice(0,ci);if(ci===w.length){del=true;return setTimeout(tick,1600)}}else{ci--;q.textContent=w.slice(0,ci);if(ci===0){del=false;wi=(wi+1)%words.length}}setTimeout(tick,del?28:62)};tick()}}
  const g=$('.crawl');if(g){const edges=$$('.crawl .ed'),nodes=$$('.crawl .nd');let k=0;every(650,()=>{const e=edges[k%edges.length];edges.forEach(x=>x.classList.remove('live'));e.classList.add('live');const n=nodes[+e.dataset.to];n&&n.classList.add('lit');k++;if(k%(edges.length+4)===0)nodes.forEach((n,i)=>i&&n.classList.remove('lit'))},g)}
  const ring=$('.mring');if(ring)cycle($$('.mring li'),'on',2200,ring,k=>ring.style.setProperty('--k',k));
 },
 ads(){
  const feed=$('.feed');if(feed){const cards=$$('.feed .ad');let o=0;const place=()=>cards.forEach((c,i)=>c.style.setProperty('--o',(i-o+cards.length)%cards.length));place();every(2800,()=>{o=(o+1)%cards.length;place()},feed)}
  const flow=$('.aflow');if(flow)cycle($$('.aflow .fn'),'on',1500,flow,k=>flow.style.setProperty('--k',k));
  const cv=$('#radar');if(cv&&!reduce){const x=cv.getContext('2d');let W,H,a=0,raf=0,vis=false;const dots=Array.from({length:46},()=>({r:Math.random()*.92+.08,t:Math.random()*Math.PI*2,l:0,c:Math.random()<.3}));
   const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)};size();addEventListener('resize',size);
   const draw=()=>{x.clearRect(0,0,W,H);const cx=W/2,cy=H/2,R=Math.min(W,H)/2-4;a+=.018;
    x.strokeStyle='rgba(255,255,255,.08)';for(let i=1;i<=4;i++){x.beginPath();x.arc(cx,cy,R*i/4,0,7);x.stroke()}
    const g=x.createConicGradient?x.createConicGradient(a-.9,cx,cy):null;if(g){g.addColorStop(0,'rgba(255,158,199,0)');g.addColorStop(.14,'rgba(255,158,199,.28)');g.addColorStop(.145,'rgba(255,158,199,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,R,0,7);x.fill()}
    x.strokeStyle='rgba(255,158,199,.8)';x.lineWidth=1.5;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);x.stroke();x.lineWidth=1;
    for(const d of dots){const diff=((a-d.t)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);if(diff<.05)d.l=1;d.l*=.985;const px=cx+Math.cos(d.t)*d.r*R,py=cy+Math.sin(d.t)*d.r*R;x.fillStyle=d.c?`rgba(198,244,50,${.15+d.l*.85})`:`rgba(220,220,255,${.1+d.l*.6})`;x.beginPath();x.arc(px,py,d.c?3:2,0,7);x.fill()}
    if(vis)raf=requestAnimationFrame(draw)};
   new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;cancelAnimationFrame(raf);if(vis)raf=requestAnimationFrame(draw)})).observe(cv)}
 },
 social(){
  const cal=$('.cal');if(cal)cycle($$('.cal .wk'),'on',2000,cal);
 },
 maint(){
  const con=$('.console');if(con){const rows=$$('.console .row');let k=0;const step=()=>{rows.forEach((r,i)=>r.classList.toggle('ok',i<k));rows.forEach((r,i)=>r.classList.toggle('run',i===k));k=(k+1)%(rows.length+2)};if(reduce)rows.forEach(r=>r.classList.add('ok'));else{step();every(1100,step,con)}}
  const ba=$('.ba');if(ba){const r=$('.ba input');const set=v=>ba.style.setProperty('--pos',v+'%');r.addEventListener('input',()=>set(r.value));set(r.value)}
 }
};
modules[page]&&modules[page]();

/* scroll loop: progress bar, nav hide, cursor follow, steps progress, hero tilt, footer name */
let lastY=scrollY;const nav=$('#nav'),prog=$('#prog'),bigName=$('.big-name'),tilt=$('[data-tilt]'),steps=$$('.steps');
const loop=()=>{
 const y=scrollY,dy=y-lastY;lastY=y;
 const max=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${max>0?y/max:0})`;
 if(Math.abs(dy)>2)nav.classList.toggle('hide',dy>0&&y>400&&!document.body.classList.contains('menu-open'));
 rx+=(cx-rx)*.15;ry+=(cy-ry)*.15;cur.style.transform=`translate(${rx}px,${ry}px)`;
 if(tilt&&!reduce&&y<innerHeight){tilt.style.setProperty('--rx',(-myn*8).toFixed(2)+'deg');tilt.style.setProperty('--ry',(mxn*12).toFixed(2)+'deg');tilt.style.setProperty('--sy',(y/innerHeight).toFixed(3))}
 for(const s of steps){const r=s.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0){const p=Math.min(1,Math.max(0,(innerHeight*.75-r.top)/(r.height*.9+40)));s.style.setProperty('--p',reduce?1:p.toFixed(3));const li=s.children,n=li.length;for(let i=0;i<n;i++)li[i].classList.toggle('on',reduce||p>=(i+.4)/n)}}
 if(bigName&&!reduce){const br=bigName.getBoundingClientRect();if(br.top<innerHeight&&br.bottom>0){const k=Math.min(1,Math.max(0,(innerHeight-br.top)/(br.height+innerHeight*.3)));bigName.style.transform=`perspective(900px) rotateX(${(1-k)*65}deg) rotateY(${mxn*8}deg)`}}
 requestAnimationFrame(loop)};
requestAnimationFrame(loop);
})();
