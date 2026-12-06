(()=>{const d=document,$=(s,r=d)=>r.querySelector(s),$$=(s,r=d)=>[...r.querySelectorAll(s)];
const mk=(t,id,h)=>{const e=d.createElement(t);if(id)e.id=id;if(h)e.innerHTML=h;d.body.appendChild(e);return e};
const bar=mk('div','bx-progress'),top=mk('button','bx-top','<i class="fa-solid fa-arrow-up"></i>');top.setAttribute('aria-label','بازگشت به بالا');
top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
const hd=$('header');
addEventListener('scroll',()=>{const y=scrollY,h=d.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?y/h*100:0)+'%';top.classList.toggle('show',y>500);hd&&hd.classList.toggle('scrolled',y>20)},{passive:true});
// cursor glow
if(matchMedia('(hover:hover)').matches){const g=mk('div','bx-glow');addEventListener('mousemove',e=>{g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'},{passive:true})}
// ripple
d.addEventListener('click',e=>{const b=e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),p=d.createElement('span');p.className='bx-rip';p.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.appendChild(p);setTimeout(()=>p.remove(),600)});
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
const rv=()=>$$('.section-head,.game,.feature,.panel,.stat,.step,.cta,.post,.card,article').forEach(e=>{if(!e.dataset.bx){e.dataset.bx=1;e.classList.add('bx-reveal');io.observe(e)}});rv();
new MutationObserver(rv).observe(d.body,{childList:true,subtree:true});
// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,n=+el.dataset.count,t=performance.now();(function f(now){const p=Math.min((now-t)/1400,1);el.firstChild.nodeValue=Math.round(n*(1-Math.pow(1-p,3))).toLocaleString('fa-IR');p<1&&requestAnimationFrame(f)})(t)}));
$$('[data-count]').forEach(e=>co.observe(e));
// live stats from supabase (graceful fallback)
(async()=>{try{if(typeof supabaseClient==='undefined')return;for(const [k,tb] of [['posts','posts'],['members','profiles']]){const {count}=await supabaseClient.from(tb).select('*',{count:'exact',head:true});const el=$(`[data-live="${k}"]`);if(el&&count!=null){el.dataset.count=Math.max(count,1);co.observe(el)}}}catch(e){}})();
// games: search + filter
const games=$$('.game.searchable');let cat='all';
const apply=()=>{const q=(($('#gameSearch')||{}).value||'').trim().toLowerCase();let n=0;games.forEach(g=>{const ok=(cat==='all'||g.dataset.genre===cat)&&(!q||g.textContent.toLowerCase().includes(q));g.classList.toggle('hide',!ok);ok&&n++});const m=$('#noGame');if(m)m.style.display=n?'none':'block'};
$$('.chip').forEach(c=>c.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');cat=c.dataset.cat;apply()});
const si=$('#gameSearch');if(si){si.addEventListener('input',()=>{apply();if(si.value)$('#games')?.scrollIntoView({behavior:'smooth'})});addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA/.test(d.activeElement.tagName)){e.preventDefault();si.focus()}})}
// countdown to next Friday 21:00
const cd=$('#countdown');if(cd){const tick=()=>{const n=new Date(),t=new Date(n);t.setHours(21,0,0,0);t.setDate(n.getDate()+((5-n.getDay()+7)%7));if(t<=n)t.setDate(t.getDate()+7);let s=Math.floor((t-n)/1e3);const v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];$$('b',cd).forEach((b,i)=>b.textContent=String(v[i]).padStart(2,'0'))};tick();setInterval(tick,1000)}
// tilt
if(matchMedia('(hover:hover)').matches)$$('.hero-main,.feature').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*4}deg) rotateX(${-y*4}deg)`});c.addEventListener('mouseleave',()=>c.style.transform='')});
})();
