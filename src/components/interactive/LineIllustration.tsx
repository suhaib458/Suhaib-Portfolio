"use client";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
export function LineIllustration({kind = "stack"}:{kind?:"stack"|"phone"|"network"|"cards"}) {
 const [active,setActive]=useState(0);
 const reduced=usePrefersReducedMotion();
 return <div className="line-illustration" onPointerMove={e=>{if(!reduced){const r=e.currentTarget.getBoundingClientRect();setActive(Math.min(3,Math.floor((e.clientX-r.left)/r.width*4)));}}} onPointerLeave={()=>setActive(0)}>
 <svg viewBox="0 0 400 230" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2">
 {kind === "network" ? <g>{[0,1,2,3].map((v)=><g key={v}><path d={`M200 110 L${65+v*90} ${v%2?180:45}`} strokeDasharray={active===v?undefined:"3 5"}/><rect x={45+v*90} y={(v%2?180:45)-18} width="40" height="36" rx="4" fill={active===v?"#8f001a":"#e6ddc2"}/></g>)}<path d="M165 90 200 70 235 90 235 130 200 150 165 130Z" fill="#e6ddc2"/><path d="M165 90 200 110 235 90 M200 110V150"/></g> : kind === "phone" ? <g transform="translate(105 8) rotate(-24 100 100)">{[3,2,1,0].map((v)=><g key={v} style={{transform:`translate(${v*12}px,${v*(active*4+8)}px)`,transition:"transform 400ms"}}><rect x="35" y="10" width="105" height="155" rx="16" fill="#e6ddc2"/><rect x="43" y="20" width="89" height="135" rx="10"/><path d="M72 27h30"/></g>)}</g> : <g transform="translate(200 120) rotate(-25) skewX(25)">{[3,2,1,0].map(v=><g key={v} style={{transform:`translateY(${v*14-(active===v?22:0)}px)`,transition:"transform 400ms"}}><rect x="-96" y="-65" width="192" height="110" rx={kind==="cards"?4:10} fill="#e6ddc2"/><path d="M-75 -40H10 M-75 -26H55 M-75 -12H35" opacity=".5"/><circle cx="70" cy="-42" r="4"/></g>)}</g>}
 </svg></div>
}
