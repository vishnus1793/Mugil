export {workReference} from './work-reference.js?v=1.9';
export function mountWorkReference(section){
 if(!section)return;
 const svg=section.querySelector('svg'), motion=matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false,frame=0,x=0,y=0,tx=0,ty=0;
 const nodes=[...svg.querySelectorAll('.work-node')];
 const move=e=>{if(e.pointerType==='touch')return;const r=svg.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5};
 const leave=()=>{tx=ty=0};
 function tick(){frame=0;if(!visible||document.hidden||motion.matches)return;x+=(tx-x)*.045;y+=(ty-y)*.045;nodes.forEach((n,i)=>{n.style.setProperty('--px',`${x*(3+i*.6)}px`);n.style.setProperty('--py',`${y*(3+i*.6)}px`)});frame=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(frame);frame=0;const running=visible&&!document.hidden&&!motion.matches;section.classList.toggle('work-animate',running);if(running)frame=requestAnimationFrame(tick);else nodes.forEach(n=>{n.style.removeProperty('--px');n.style.removeProperty('--py')})}
 const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()});observer.observe(section);
 section.addEventListener('pointermove',move);section.addEventListener('pointerleave',leave);document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);
 return()=>{observer.disconnect();cancelAnimationFrame(frame);section.removeEventListener('pointermove',move);section.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',sync);motion.removeEventListener('change',sync)};
}
