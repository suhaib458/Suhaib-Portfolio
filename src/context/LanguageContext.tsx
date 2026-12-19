"use client";
import React,{createContext,useContext,useEffect,useRef,useState} from 'react';
import type {Locale} from '@/data/types';
interface LanguageContextValue{locale:Locale;dir:'ltr'|'rtl';transitioning:boolean;setLocale:(next:Locale)=>void;toggleLocale:()=>void}
const LanguageContext=createContext<LanguageContextValue>({locale:'en',dir:'ltr',transitioning:false,setLocale:()=>{},toggleLocale:()=>{}});
export function LanguageProvider({children,locale}:{children:React.ReactNode;locale:Locale}){
 const [target,setTarget]=useState<Locale|null>(null);const busy=useRef(false);const timers=useRef<ReturnType<typeof setTimeout>[]>([]);
 useEffect(()=>()=>timers.current.forEach(clearTimeout),[]);
 const setLocale=(next:Locale)=>{if(next===locale||busy.current)return;
 const current=window.location.pathname;const english=current.replace(/^\/ar(?=\/|$)/,"")||"/";const path=next==="ar"?"/ar"+(english==="/"?"":english):english;
 const commit=()=>window.location.assign(path+window.location.search+window.location.hash);
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){commit();return;}
 busy.current=true;setTarget(next);
 timers.current=[setTimeout(()=>{try{sessionStorage.setItem("portfolio-language-arrival","1")}catch{}commit()},530),setTimeout(()=>{setTarget(null);busy.current=false},1550)];
 };
 return <LanguageContext.Provider value={{locale,dir:locale==='ar'?'rtl':'ltr',transitioning:target!==null,setLocale,toggleLocale:()=>setLocale(locale==='en'?'ar':'en')}}>{children}{target&&<div className="language-curtain" aria-hidden="true" dir="ltr"><div className="language-panel panel-one"/><div className="language-panel panel-two"/><div className="language-announcement"><p className="language-route"><span>{target==='ar'?'EN':'AR'}</span><i/><strong>{target==='ar'?'AR':'EN'}</strong></p><div className="language-title" lang={target}>{target==='ar'?'العربية':'English'}</div><div className="language-rule"/><p className="language-subtitle">{target==='ar'?'مرحبًا بك في عالمي':'Welcome to my world'}</p></div></div>}<span className="sr-only" role="status">{locale==='ar'?'اللغة الحالية: العربية':'Current language: English'}</span></LanguageContext.Provider>
}
export function useLanguage(){return useContext(LanguageContext)}
