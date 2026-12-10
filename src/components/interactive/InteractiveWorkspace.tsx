"use client";
import {useState} from "react";
import {useLanguage} from "@/context/LanguageContext";
import {usePrefersReducedMotion} from "@/hooks/usePrefersReducedMotion";
const rows=["QWERTYUIOP[]","ASDFGHJKL;","ZXCVBNM,./"];
export function InteractiveWorkspace(){
 const {locale}=useLanguage(); const reduced=usePrefersReducedMotion();const [active,setActive]=useState<number|null>(null);
 return <div className="keyboard-figure" dir="ltr"><div className="keyboard-perspective" onPointerLeave={()=>setActive(null)}><div className="keyboard-board" role="group" aria-label={locale==="ar"?"لوحة مفاتيح تفاعلية":"Interactive keyboard"}>
 <div className="key-row">{"1234567890-= ".trim().split("").map((k,i)=><button key={i} className="keyboard-key" onPointerEnter={()=>!reduced&&setActive(i)} onFocus={()=>setActive(i)} onBlur={()=>setActive(null)} onClick={()=>setActive(i)} aria-label={`Key ${k}`} style={{transform:active===i?"translateZ(-6px)":undefined}}>{k}</button>)}</div>
 {rows.map((r,ri)=><div className="key-row" key={r} style={{paddingInlineStart:ri*8}}>{r.split("").map((k,i)=>{const n=12+ri*12+i;return <button key={i} className="keyboard-key" onPointerEnter={()=>!reduced&&setActive(n)} onFocus={()=>setActive(n)} onBlur={()=>setActive(null)} onClick={()=>setActive(n)} aria-label={`Key ${k}`} style={{transform:active===n?"translateZ(-6px)":undefined}}>{k}</button>})}</div>)}
 <div className="key-row"><span className="keyboard-key">ctrl</span><span className="keyboard-key">alt</span><button className="keyboard-key space-key" onClick={()=>setActive(60)} aria-label="Space" style={{transform:active===60?"translateZ(-6px)":undefined}}>SUHAIB</button><span className="keyboard-key">cmd</span></div>
 </div></div><p className="figure-caption">{locale==="ar"?"شكل 01 — استكشف المفاتيح":"FIG. 01 — EXPLORE THE KEYS"}</p></div>
}
