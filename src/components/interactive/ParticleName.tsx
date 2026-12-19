"use client";
import {useEffect,useRef,useState} from "react";
import {usePrefersReducedMotion} from "@/hooks/usePrefersReducedMotion";
interface Dot {x:number;y:number;tx:number;ty:number;vx:number;vy:number;delay:number}
export function ParticleName({text}:{text:string}){
 const heading=useRef<HTMLHeadingElement>(null);const canvas=useRef<HTMLCanvasElement>(null);const [ready,setReady]=useState(false);const reduced=usePrefersReducedMotion();
 useEffect(()=>{
  const el=heading.current,c=canvas.current;if(!el||!c)return;const ctx=c.getContext('2d');if(!ctx)return;
  let disposed=false,raf=0,dots:Dot[]=[],w=0,h=0,visible=true;const pointer={x:-1000,y:-1000};let start=0,last=0;
  const draw=(now:number)=>{if(disposed)return;raf=requestAnimationFrame(draw);if(!visible||document.hidden)return;if(now-last<28)return;const dt=Math.min(2,(now-last)/16.67||1);last=now;ctx.clearRect(0,0,w,h);ctx.fillStyle='#8f001a';ctx.beginPath();
   for(const p of dots){if(now-start<p.delay&&!reduced)continue;const dx=p.x-pointer.x,dy=p.y-pointer.y;const distance=Math.hypot(dx,dy);if(distance<90&&distance>0&&!reduced){const force=(1-distance/90)*2.5;p.vx+=dx/distance*force;p.vy+=dy/distance*force;}p.vx+=(p.tx-p.x)*.065*dt;p.vy+=(p.ty-p.y)*.065*dt;p.vx*=Math.pow(.78,dt);p.vy*=Math.pow(.78,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;const r=w<500?.65:1.05;ctx.moveTo(p.x+r,p.y);ctx.arc(p.x,p.y,r,0,Math.PI*2);}
   ctx.fill();
  };
  const sample=()=>{if(disposed)return;const r=el.getBoundingClientRect();w=r.width;h=r.height;const dpr=Math.min(devicePixelRatio,2);c.width=w*dpr;c.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);const mask=document.createElement('canvas');mask.width=Math.ceil(w);mask.height=Math.ceil(h);const m=mask.getContext('2d');if(!m)return;const style=getComputedStyle(el);m.font=`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;m.letterSpacing=style.letterSpacing;m.textBaseline='middle';m.textAlign='center';m.direction=document.documentElement.dir==='rtl'?'rtl':'ltr';m.fillText(text,w/2,h/2+parseFloat(style.fontSize)*.015,w);const pixels=m.getImageData(0,0,mask.width,mask.height).data;dots=[];const step=w<500?2:3.5;for(let y=0;y<h;y+=step)for(let x=0;x<w;x+=step){if(pixels[(Math.floor(y)*mask.width+Math.floor(x))*4+3]>80)dots.push({tx:x,ty:y,x:reduced?x:w/2+(Math.random()-.5)*w,y:reduced?y:h/2+(Math.random()-.5)*h*2,vx:0,vy:0,delay:Math.random()*350});}start=performance.now();setReady(true);};
  document.fonts.ready.then(()=>{sample();if(!disposed)raf=requestAnimationFrame(draw)});
  const ro=new ResizeObserver(()=>{document.fonts.ready.then(sample)});ro.observe(el);const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting});io.observe(el);
  const move=(e:PointerEvent)=>{if(e.pointerType==='touch'||reduced)return;const r=el.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top};const leave=()=>{pointer.x=-1000;pointer.y=-1000};el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);
  return()=>{disposed=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave)};
 },[text,reduced]);
 return <h1 ref={heading} className={`hero-name particle-name ${ready?'particles-ready':''}`}><span>{text}</span><canvas ref={canvas} aria-hidden="true"/></h1>
}
