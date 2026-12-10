"use client";
import React,{createContext,useContext,useEffect,useRef,useState,useSyncExternalStore} from 'react';
import type {Locale} from '@/data/types';
const STORAGE_KEY='suhaib-portfolio-lang';const LANG_EVENT='suhaib-lang-change';let memoryLocale:Locale='en';
function subscribe(cb:()=>void){window.addEventListener('storage',cb);window.addEventListener(LANG_EVENT,cb);return()=>{window.removeEventListener('storage',cb);window.removeEventListener(LANG_EVENT,cb)}}
function getSnapshot():Locale{try{return localStorage.getItem(STORAGE_KEY)==='ar'?'ar':'en'}catch{return memoryLocale}}
function getServerSnapshot():Locale{return 'en'}
interface LanguageContextValue{locale:Locale;dir:'ltr'|'rtl';transitioning:boolean;setLocale:(next:Locale)=>void;toggleLocale:()=>void}
const LanguageContext=createContext<LanguageContextValue>({locale:'en',dir:'ltr',transitioning:false,setLocale:()=>{},toggleLocale:()=>{}});
export function LanguageProvider({children}:{children:React.ReactNode}){
 const locale=useSyncExternalStore(subscribe,getSnapshot,getServerSnapshot);const [target,setTarget]=useState<Locale|null>(null);const busy=useRef(false);const timers=useRef<ReturnType<typeof setTimeout>[]>([]);
 useEffect(()=>()=>timers.current.forEach(clearTimeout),[]);
 useEffect(()=>{document.documentElement.lang=locale;document.documentElement.dir=locale==='ar'?'rtl':'ltr';document.title=locale==='ar'?'صهيب أبو عفيفه | الذكاء الاصطناعي وعلم البيانات':'Suhaib Abuafifeh | AI & Data Science Portfolio'},[locale]);
 const setLocale=(next:Locale)=>{if(next===locale||busy.current)return;const commit=()=>{memoryLocale=next;try{localStorage.setItem(STORAGE_KEY,next)}catch{}document.documentElement.lang=next;document.documentElement.dir=next==='ar'?'rtl':'ltr';window.dispatchEvent(new Event(LANG_EVENT));};if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){commit();return;}busy.current=true;setTarget(next);timers.current=[setTimeout(commit,530),setTimeout(()=>{setTarget(null);busy.current=false;timers.current=[]},1550)];};
 return <LanguageContext.Provider value={{locale,dir:locale==='ar'?'rtl':'ltr',transitioning:target!==null,setLocale,toggleLocale:()=>setLocale(locale==='en'?'ar':'en')}}>{children}{target&&<div className="language-curtain" aria-hidden="true" dir="ltr"><div className="language-panel panel-one"/><div className="language-panel panel-two"/><div className="language-announcement"><p className="language-route"><span>{target==='ar'?'EN':'AR'}</span><i/><strong>{target==='ar'?'AR':'EN'}</strong></p><div className="language-title" lang={target}>{target==='ar'?'العربية':'English'}</div><div className="language-rule"/><p className="language-subtitle">{target==='ar'?'مرحبًا بك في عالمي':'Welcome to my world'}</p></div></div>}<span className="sr-only" role="status">{locale==='ar'?'اللغة الحالية: العربية':'Current language: English'}</span></LanguageContext.Provider>
}
export function useLanguage(){return useContext(LanguageContext)}
