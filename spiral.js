import { spiral } from './content.js?v=1.5';
export function mountSpiral(hero) {
  if (!hero) return () => {};
  const canvas = hero.querySelector('.reference-orbit');
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let w=0,h=0,dpr=1,frame=0,visible=true,disposed=false,last=0,time=0,x=0,y=0,tx=0,ty=0;
  const rings=Array.from({length:spiral.rings},(_,i)=>{
    const a=i*Math.PI/spiral.rings, r=0.68+0.32*i/(spiral.rings-1), b=0.36+0.22*i/(spiral.rings-1);
    return Array.from({length:spiral.segments+1},(_,j)=>{
      const t=j*2*Math.PI/spiral.segments, u=r*Math.cos(t),v=b*Math.sin(t);
      return [u*Math.cos(a)-v*Math.sin(a),u*Math.sin(a)+v*Math.cos(a),v*Math.sin(a*2)*0.65];
    });
  });
  function draw(){
    if(!w||!h)return;
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    const scale=Math.min(w,h)*.46, a=time*spiral.speed+x*.22,b=time*spiral.speed*.61+y*.22;
    const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    ctx.beginPath();
    for(const ring of rings){let first=true;for(const [u,v,z] of ring){
      const X=u*ca+z*sa,Z=-u*sa+z*ca,Y=v*cb-Z*sb,D=v*sb+Z*cb,p=3.8/(3.8-D);
      const px=w/2+X*scale*p,py=h/2+Y*scale*p;
      if(first){ctx.moveTo(px,py);first=false;}else ctx.lineTo(px,py);
    }}
    ctx.lineWidth=spiral.strokeWidth;
    const mobile=matchMedia('(max-width:700px)').matches;
    for(let i=0;i<2;i++){
      ctx.save();
      // Clip via a separate Path2D so both halves share identical projected geometry.
      const clip=new Path2D();
      if(mobile){if(i===1){ctx.restore();continue;}clip.rect(0,0,w,h);}else clip.rect(i*w/2,0,w/2,h);
      ctx.clip(clip);ctx.strokeStyle=i?spiral.darkStroke:spiral.lightStroke;ctx.stroke();ctx.restore();
    }
  }
  function wake(){if(!frame&&!disposed&&visible&&!document.hidden&&!motion.matches){last=0;frame=requestAnimationFrame(tick);}}
  function tick(now){frame=0;const dt=last?Math.min((now-last)/1000,.05):0;last=now;time+=dt;const ease=1-Math.exp(-dt*5);x+=(tx-x)*ease;y+=(ty-y)*ease;draw();if(!disposed&&visible&&!document.hidden&&!motion.matches)frame=requestAnimationFrame(tick);}
  function stop(){cancelAnimationFrame(frame);frame=0;last=0;}
  function resize(){const r=canvas.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);draw();wake();}
  function move(e){if(e.pointerType!=='mouse'&&e.pointerType!=='pen')return;const r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1;}
  function leave(){tx=ty=0;}
  function change(){if(document.hidden||motion.matches){stop();if(motion.matches){time=x=y=0;draw();}}else wake();}
  const ro=new ResizeObserver(resize);ro.observe(canvas);
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)wake();else stop();});io.observe(hero);
  hero.addEventListener('pointermove',move,{passive:true});hero.addEventListener('pointerleave',leave);document.addEventListener('visibilitychange',change);motion.addEventListener('change',change);resize();
  return ()=>{disposed=true;stop();ro.disconnect();io.disconnect();hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',change);motion.removeEventListener('change',change);};
}
