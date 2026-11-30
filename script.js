const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cards=[['01','Contabilidade empresarial','Escrituração e balanços que mostram a saúde real do negócio.','M4 4h16v16H4zM8 8h8M8 12h8M8 16h4'],['02','Planejamento tributário','Escolha do regime e redução legal da carga de impostos.','M3 17l6-6 4 4 8-8M15 7h6v6'],['03','Abertura e regularização de empresas','Do CNPJ às licenças, com a empresa em dia desde o início.','M12 3v18M5 10l7-7 7 7'],['04','Departamento fiscal','Apuração e conferência de notas e tributos sem surpresas.','M6 3h9l4 4v14H6zM9 12h7M9 16h7'],['05','Departamento pessoal','Folha, admissões, férias e encargos da sua equipe.','M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6'],['06','Consultoria financeira','Indicadores e análises para decidir com segurança.','M3 20h18M6 20V10M12 20V4M18 20v-7'],['07','Fluxo de caixa','Previsão de entradas e saídas para evitar apertos.','M3 12h4l3-8 4 16 3-8h4'],['08','Organização financeira','Processos simples para separar e controlar suas finanças.','M4 7h16v12H4zM4 11h16M8 15h3'],['09','Declarações e obrigações acessórias','Prazos cumpridos e entregas sem multas.','M5 3h14v18H5zM9 8h6M9 12h6M9 16h3'],['10','Contabilidade para profissionais liberais','Atendimento sob medida para autônomos, clínicas e escritórios.','M12 3l9 5-9 5-9-5zM3 13l9 5 9-5'],['11','Consultoria para pequenas e médias empresas','Estratégia na medida da fase em que sua empresa está.','M3 21V9l9-6 9 6v12zM9 21v-7h6v7']];
$('#cards').innerHTML=cards.map(c=>`<article class="card"><span class="card-index">${c[0]}</span><svg viewBox="0 0 24 24"><path d="${c[3]}"/></svg><h3>${c[1]}</h3><p>${c[2]}</p><a href="#contato" aria-label="Saber mais sobre ${c[1]}">Saber mais ↗</a></article>`).join('')+`<article class="card card-cta"><h3>Não encontrou o que procura?</h3><p>Conte seu cenário e montamos uma solução sob medida.</p><a href="#form">Falar com a Vértice ↗</a></article>`;
const diffs=['Atendimento próximo e humanizado','Comunicação clara e objetiva','Tecnologia para simplificar processos','Informações precisas para decidir','Planejamento personalizado','Acompanhamento contínuo','Redução de riscos','Visão além da contabilidade tradicional'];
$('#diffs').innerHTML=diffs.map(d=>`<li><i></i><span>${d}</span></li>`).join('');
const nav=$('#nav'),toggle=$('.menu-toggle');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('menu-open');document.body.classList.toggle('menu-open',open);toggle.setAttribute('aria-expanded',open)});
$$('#main-nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('menu-open');document.body.classList.remove('menu-open');toggle.setAttribute('aria-expanded','false')}));
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>30),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);if(t.classList.contains('diffs')){$$('li',t).forEach((li,i)=>setTimeout(()=>li.classList.add('on'),i*70))}else t.classList.add('on');if(t.matches('.stats'))count()}),{threshold:.2});
$$('.reveal,.diffs,.stats').forEach(el=>io.observe(el));
function count(){$$('[data-to]').forEach(b=>{const to=+b.dataset.to,pre=b.dataset.pre||'',suf=b.dataset.suf||'',start=performance.now();(function f(now){const k=Math.min((now-start)/1000,1),v=Math.round(to*(1-Math.pow(1-k,3)));b.textContent=pre+v+suf;if(k<1)requestAnimationFrame(f)})(start)})}
const tl=$('#tl'),steps=$$('li',tl);function tlScroll(){const r=tl.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.65-r.top)/r.height));tl.style.setProperty('--p',p*100+'%');steps.forEach(li=>li.classList.toggle('on',li.getBoundingClientRect().top<innerHeight*.72))}addEventListener('scroll',tlScroll,{passive:true});tlScroll();
/* ===== v2: contato, efeitos imersivos e instantâneos ===== */
const CONTATO={email:'contato@verticecontabilidade.com.br',whats:'5511999999999'};/* troque pelos dados reais */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
$('#yr').textContent=new Date().getFullYear();
$$('[data-wa]').forEach(a=>a.href='https://wa.me/'+CONTATO.whats+'?text='+encodeURIComponent('Olá! Gostaria de agendar uma conversa com a Vértice.'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('menu-open'))toggle.click()});
/* cards em sequência */
new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);$$('.card',e.target).forEach((c,i)=>setTimeout(()=>c.classList.add('on'),calm?0:i*45))}),{threshold:.08}).observe($('#cards'));
/* faq: um aberto por vez */
$$('.faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('.faq details').forEach(o=>o!==d&&(o.open=false))}));
/* link ativo no menu */
const links=$$('#main-nav a[href^="#"]:not(.btn)');
const so=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&links.forEach(a=>a.classList.toggle('act',a.hash==='#'+e.target.id))),{rootMargin:'-45% 0px -50% 0px'});
['topo','sobre','solucoes','jornada','diferenciais','faq','contato'].forEach(id=>so.observe($('#'+id)));
/* progresso e parallax de rolagem */
const bar=$('.progress'),glow=$('.hero-glow'),bgc=$('#bg'),shapes=$$('.shape'),orbs=$$('.orbit');
function onScroll(){const h=document.documentElement;bar.style.transform=`scaleX(${scrollY/Math.max(1,h.scrollHeight-innerHeight)})`;
 if(calm)return;if(scrollY<innerHeight){glow.style.translate=`0 ${scrollY*.25}px`;bgc.style.translate=`0 ${scrollY*.1}px`;shapes.forEach((s,i)=>s.style.translate=`0 ${scrollY*(.18+i*.1)}px`)}}
addEventListener('scroll',onScroll,{passive:true});onScroll();
/* brilho que segue o cursor (toque: pisca onde tocou) */
const cg=$('.cursor-glow');let gx=-500,gy=-500,tx=gx,ty=gy,gon=false;
function gl(){gx+=(tx-gx)*.35;gy+=(ty-gy)*.35;cg.style.transform=`translate(${gx}px,${gy}px)`;requestAnimationFrame(gl)}
if(fine&&!calm){addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;if(!gon){gon=true;gx=tx;gy=ty;cg.classList.add('on');gl()}});document.addEventListener('pointerleave',()=>cg.classList.remove('on'))}
/* inclinação 3D com destaque que acompanha o mouse */
function tilt(el,max){el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||calm)return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');el.style.setProperty('--rx',(.5-y)*max+'deg');el.style.setProperty('--ry',(x-.5)*max+'deg')});
 el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})}
$$('.card').forEach(c=>tilt(c,7));tilt($('.hero-panel'),6);tilt($('.about-visual'),5);
/* botões magnéticos */
$$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||calm)return;const r=b.getBoundingClientRect();b.style.setProperty('--bx',(e.clientX-r.left-r.width/2)*.12+'px');b.style.setProperty('--by',(e.clientY-r.top-r.height/2)*.18+'px')});b.addEventListener('pointerleave',()=>{b.style.setProperty('--bx','0px');b.style.setProperty('--by','0px')})});
/* feedback imediato ao clicar ou tocar */
document.addEventListener('pointerdown',e=>{const t=e.target.closest('.card,.stat,.btn,.faq summary');if(!t)return;t.classList.add('tap');setTimeout(()=>t.classList.remove('tap'),350);
 if(t.classList.contains('btn')){const r=t.getBoundingClientRect(),s=document.createElement('span'),z=Math.max(r.width,r.height)/4;s.className='rip';s.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;t.appendChild(s);setTimeout(()=>s.remove(),450)}
 if(e.pointerType==='touch'){cg.style.display='block';gx=tx=e.clientX;gy=ty=e.clientY;cg.style.transform=`translate(${gx}px,${gy}px)`;cg.classList.add('flash');setTimeout(()=>cg.classList.remove('flash'),300)}});
/* índice do painel conta ao carregar */
(function(){const el=$('.panel-value strong').firstChild,s=performance.now()+350;(function f(n){const k=Math.max(0,Math.min((n-s)/1200,1));el.nodeValue=(84.6*(1-Math.pow(1-k,3))).toFixed(1).replace('.',',');if(k<1&&!calm)requestAnimationFrame(f);else el.nodeValue='84,6'})(performance.now())})();
/* formulário */
$('[data-eval]').addEventListener('click',()=>{$('#assunto').value='Avaliação da minha empresa';setTimeout(()=>$('#nome').focus({preventScroll:true}),450)});
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);let ok=true;
 ['nome','email'].forEach(n=>{const i=e.target.elements[n],v=i.value.trim(),good=n==='email'?/^\S+@\S+\.\S+$/.test(v):v.length>1;i.classList.toggle('bad',!good);if(!good)ok=false});
 if(!ok)return;const body=`Nome: ${f.get('nome')}\nE-mail: ${f.get('email')}\nWhatsApp: ${f.get('tel')}\nAssunto: ${f.get('assunto')}\n\n${f.get('msg')}`;
 $('.form-ok').classList.add('on');location.href=`mailto:${CONTATO.email}?subject=${encodeURIComponent('Contato pelo site - '+f.get('assunto'))}&body=${encodeURIComponent(body)}`});
/* fundo do hero: linhas ascendentes, pontos e conexões que reagem ao mouse e ao toque */
const cv=$('#bg'),cx=cv.getContext('2d'),hero=$('.hero');let W,H,pts=[],vis=true,run=false,dpr=Math.min(devicePixelRatio||1,2),mouse={x:-999,y:-999};
function size(){const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);pts=Array.from({length:Math.round(Math.min(80,W/16))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.2,vy:-.12-Math.random()*.25,r:Math.random()*1.5+.5}))}
addEventListener('resize',size);size();
['pointermove','pointerdown'].forEach(ev=>hero.addEventListener(ev,e=>{const r=cv.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top};hero.style.setProperty('--px',(mouse.x/W-.5).toFixed(3));hero.style.setProperty('--py',(mouse.y/H-.5).toFixed(3))}));
hero.addEventListener('pointerleave',()=>mouse={x:-999,y:-999});
function draw(t){cx.clearRect(0,0,W,H);cx.lineWidth=1.1;
 for(let i=0;i<3;i++){cx.beginPath();cx.strokeStyle=i===1?'rgba(189,138,85,.22)':'rgba(142,170,157,.18)';
  for(let x=0;x<=W;x+=24){const bend=mouse.y>0?-26*Math.exp(-Math.pow((x-mouse.x)/150,2)):0,y=H*(.84-i*.13)-x*(.26+i*.05)*(H/W)*.8+Math.sin(x/110+t/1900+i)*11+bend*(i+1)/2;x?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}
 pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.y<-8){p.y=H+8;p.x=Math.random()*W}if(p.x<0||p.x>W)p.vx*=-1;const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.hypot(dx,dy);if(d<130&&d>0){p.x+=dx/d*(130-d)*.03;p.y+=dy/d*(130-d)*.03}});
 for(let i=0;i<pts.length;i++){const a=pts[i];
  for(let j=i+1;j<pts.length;j++){const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<100){cx.strokeStyle=`rgba(212,170,125,${.2*(1-d/100)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
  const dm=Math.hypot(a.x-mouse.x,a.y-mouse.y);if(dm<170){cx.strokeStyle=`rgba(142,170,157,${.55*(1-dm/170)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(mouse.x,mouse.y);cx.stroke()}
  cx.fillStyle='rgba(212,170,125,.75)';cx.beginPath();cx.arc(a.x,a.y,a.r,0,7);cx.fill()}}
function loop(t){if(!vis){run=false;return}draw(t);requestAnimationFrame(loop)}
function start(){if(calm){draw(0);return}if(!run){run=true;requestAnimationFrame(loop)}}
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)start()}).observe(cv);start();
