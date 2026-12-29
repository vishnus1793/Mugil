// Lightweight procedural liquid field, rendered behind the existing content.
export function mountLiquid(root, options={}) {
  const config={enabled:true,strength:.72,speed:.32,...options};
  if(!config.enabled)return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const layers=[...root.querySelectorAll('.split,.work')].map(section=>{
    const canvas=document.createElement('canvas');canvas.className='liquid-field';canvas.setAttribute('aria-hidden','true');section.prepend(canvas);
    const ctx=canvas.getContext('2d',{alpha:true});return {section,canvas,ctx,x:.5,y:.5,tx:.5,ty:.5,active:0,target:0,visible:false};
  }).filter(l=>l.ctx);
  let frame=0,last=0,disposed=false;
  const observer=new IntersectionObserver(entries=>{for(const e of entries){const l=layers.find(l=>l.section===e.target);if(l)l.visible=e.isIntersecting;}wake();});
  const resize=new ResizeObserver(()=>{for(const l of layers){const r=l.section.getBoundingClientRect();l.canvas.width=Math.max(1,Math.min(420,Math.round(r.width*.32)));l.canvas.height=Math.max(1,Math.min(360,Math.round(r.height*.32)));draw(l,0);}wake();});
  function draw(l,t){
    const {canvas,ctx}=l,w=canvas.width,h=canvas.height;
    const img=ctx.createImageData(w,h),d=img.data,aspect=w/h;
    const split=l.section.classList.contains('split'),time=t*config.speed;
    for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++,k+=4){
      const x=i/w,y=j/h,dx=(x-l.x)*aspect,dy=y-l.y,r=Math.hypot(dx,dy);
      const wave=Math.sin(r*35-time*7)*Math.exp(-r*3.8)*l.active;
      const u=x*5+Math.sin(y*5+time)*1.4+wave*.65;
      const v=y*5+Math.cos(x*5-time*.8)*1.3+wave*.65;
      const f=Math.sin(u+Math.sin(v+time)*1.5)+Math.cos(v+Math.cos(u-time)*1.4);
      const fold=Math.sin(f*3.4+time*.6);
      const highlight=Math.pow(Math.max(0,fold),9);
      const shadow=Math.pow(Math.max(0,-fold),3);
      const light=split&&x<.5;
      const value=light?(highlight>shadow?255:42):(highlight>shadow?235:0);
      d[k]=value;d[k+1]=value;d[k+2]=value;
      d[k+3]=Math.round(Math.min(125,(highlight*(light?100:92)+shadow*(light?43:65)+Math.abs(wave)*35)*config.strength));
    }
    ctx.putImageData(img,0,0);
  }
  function wake(){if(!disposed&&!frame&&!document.hidden&&!motion.matches&&layers.some(l=>l.visible))frame=requestAnimationFrame(tick);}
  function tick(now){frame=0;if(disposed||document.hidden||motion.matches)return;if(now-last>=33){last=now;for(const l of layers){if(!l.visible)continue;l.x+=(l.tx-l.x)*.13;l.y+=(l.ty-l.y)*.13;l.active+=(l.target-l.active)*.09;draw(l,now/1000);}}wake();}
  const handlers=layers.map(l=>{const move=e=>{const r=l.section.getBoundingClientRect();l.tx=(e.clientX-r.left)/r.width;l.ty=(e.clientY-r.top)/r.height;l.target=1;};const leave=()=>{l.target=0;};l.section.addEventListener('pointermove',move,{passive:true});l.section.addEventListener('pointerleave',leave);l.section.addEventListener('pointerup',leave);l.section.addEventListener('pointercancel',leave);observer.observe(l.section);resize.observe(l.section);return ()=>{l.section.removeEventListener('pointermove',move);l.section.removeEventListener('pointerleave',leave);l.section.removeEventListener('pointerup',leave);l.section.removeEventListener('pointercancel',leave);};});
  const change=()=>{if(motion.matches||document.hidden){cancelAnimationFrame(frame);frame=0;if(motion.matches)layers.forEach(l=>{l.active=0;draw(l,0);});}else wake();};motion.addEventListener('change',change);document.addEventListener('visibilitychange',change);
  return ()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();handlers.forEach(fn=>fn());motion.removeEventListener('change',change);document.removeEventListener('visibilitychange',change);layers.forEach(l=>l.canvas.remove());};
}
