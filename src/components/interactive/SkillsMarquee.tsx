"use client";
import {useState} from "react";
import {Pause,Play} from "lucide-react";
import {useLanguage} from "@/context/LanguageContext";
const tools=['Python','Java','C++','React','Next.js','Gemini','TypeScript','n8n','Firebase','PostgreSQL'];
export function SkillsMarquee(){const {locale}=useLanguage();const [paused,setPaused]=useState(false);return <div className={`skills-marquee ${paused?'marquee-paused':''}`} dir="ltr" role="region" aria-label={locale==='ar'?'أدوات ومهارات':'Skills and tools'}><div className="marquee-window"><div className="marquee-track">{[0,1].map(copy=><div className="marquee-group" key={copy} aria-hidden={copy===1?true:undefined}>{tools.map(t=><span key={t}>{t}<i aria-hidden="true"/></span>)}</div>)}</div></div><button type="button" onClick={()=>setPaused(!paused)} aria-label={locale==='ar'?(paused?'تشغيل شريط المهارات':'إيقاف شريط المهارات'):(paused?'Play skills ticker':'Pause skills ticker')} aria-pressed={paused}>{paused?<Play size={16}/>:<Pause size={16}/>}</button></div>}
