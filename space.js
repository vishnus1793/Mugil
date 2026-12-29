// Selected Work only. Cached procedural nebula texture; no per-frame pixel processing.
export function mountSpace(section) {
 if (!section) return;
 const field=section.querySelector('.constellation'), links=[...field.querySelectorAll('.project')], svg=field.querySelector('.space-lines');
 const canvas=document.createElement('canvas');canvas.className='space-field';canvas.setAttribute('aria-hidden','true');section.prepend(canvas);
 const ctx=canvas.getContext('2d'), motion=matchMedia('(prefers-reduced-motion: reduce)');
 let seed=137;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 const stars=Array.from({length:520},()=>({x:rand(),y:rand(),z:.2+rand()*.8,r:.25+rand()**3*1.25,a:.15+rand()*.65,p:rand()*6.28}));
 const neb=document.createElement('canvas');neb.width=768;neb.height=512;const n=neb.getContext('2d');
 if(n){for(let i=0;i<850;i++){const x=rand()*768,y=256+Math.sin(x/160)*95+(rand()-.5)*210,r=18+rand()*95;const g=n.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${i%3===0?'111,126,151':'42,65,99'},${.012+rand()*.022})`);g.addColorStop(1,'transparent');n.fillStyle=g;n.fillRect(x-r,y-r,r*2,r*2);}}
 const edges=[[0,1],[1,2],[0,3],[3,4],[1,4],[2,4]];const paths=edges.map(()=>{const p=document.createElementNS('http://www.w3.org/2000/svg','line');svg.append(p);return p;});
 let w=1,h=1,frame=0,last=0,t=0,x=0,y=0,tx=0,ty=0,visible=false,dead=false,slow=0,staticMode=!ctx||(navigator.hardwareConcurrency||8)<=2;
 function geometry(){const r=field.getBoundingClientRect();svg.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);const points=links.map(a=>{const b=a.querySelector('.cube');return [a.offsetLeft, a.offsetTop-a.offsetHeight/2+b.offsetTop+b.offsetHeight/2]});paths.forEach((p,i)=>{const [a,b]=edges[i].map(j=>points[j]);p.setAttribute('x1',a[0]);p.setAttribute('y1',a[1]);p.setAttribute('x2',b[0]);p.setAttribute('y2',b[1]);});}
 function draw(){if(!ctx)return;ctx.clearRect(0,0,w,h);if(n){ctx.globalAlpha=.75;ctx.drawImage(neb,-w*.14+x*12+Math.sin(t*.035)*18,-h*.12+y*9,w*1.28,h*1.24);ctx.globalAlpha=1;}for(const s of stars){const px=((s.x*w+x*s.z*22+t*s.z*.65)%w+w)%w,py=((s.y*h+y*s.z*15+t*s.z*.12)%h+h)%h;ctx.globalAlpha=s.a*(.82+.18*Math.sin(t*(.35+s.z*.5)+s.p));ctx.fillStyle='#dce5f2';ctx.beginPath();ctx.arc(px,py,s.r,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;}
 function resize(){const r=section.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);const d=Math.min(devicePixelRatio||1,1.5,Math.sqrt(2200000/(w*h)));canvas.width=Math.ceil(w*d);canvas.height=Math.ceil(h*d);ctx?.setTransform(d,0,0,d,0,0);geometry();draw();}
 function wake(){section.classList.toggle('space-running',visible&&!document.hidden&&!motion.matches&&!staticMode);if(!dead&&!frame&&visible&&!document.hidden&&!motion.matches&&!staticMode){last=0;frame=requestAnimationFrame(tick);}}
 function tick(now){frame=0;if(dead||!visible||document.hidden||motion.matches||staticMode)return;const dt=last?Math.min((now-last)/1000,.05):0;if(last&&now-last>40)slow++;else slow=Math.max(0,slow-1);last=now;if(slow>90){staticMode=true;wake();return;}t+=dt;x+=(tx-x)*(1-Math.exp(-dt*3));y+=(ty-y)*(1-Math.exp(-dt*3));draw();frame=requestAnimationFrame(tick);}
 function move(e){const r=section.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1;}
 function leave(){tx=ty=0;}
 function highlight(i){paths.forEach((p,j)=>p.classList.toggle('lit',edges[j].includes(i)));}
 const clean=[];links.forEach((a,i)=>{const on=()=>highlight(i),off=()=>highlight(-1);for(const [event,fn] of [['pointerenter',on],['pointerleave',off],['focus',on],['blur',off]]){a.addEventListener(event,fn);clean.push(()=>a.removeEventListener(event,fn));}});
 const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(!visible){cancelAnimationFrame(frame);frame=0;}wake();});io.observe(section);const ro=new ResizeObserver(resize);ro.observe(section);ro.observe(field);section.addEventListener('pointermove',move,{passive:true});section.addEventListener('pointerleave',leave);document.addEventListener('visibilitychange',wake);motion.addEventListener('change',wake);resize();
 return ()=>{dead=true;cancelAnimationFrame(frame);io.disconnect();ro.disconnect();clean.forEach(f=>f());section.removeEventListener('pointermove',move);section.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',wake);motion.removeEventListener('change',wake);};
}
