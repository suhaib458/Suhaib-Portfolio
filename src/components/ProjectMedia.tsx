"use client";
import Image from 'next/image';
import assets from '@/data/image-assets.json';
import {ArrowUpRight} from 'lucide-react';
import type {ProjectEntry} from '@/data/types';
import {useLanguage} from '@/context/LanguageContext';
import {ProjectVisual} from '@/components/interactive/ProjectVisual';
export function ProjectMedia({project,compact=false}:{project:ProjectEntry;compact?:boolean}){
 const {locale}=useLanguage();if(!project.image)return <ProjectVisual kind={project.visualKind} compact={compact}/>;
 const content=<><Image src={project.image.src} alt={project.image.alt[locale]} width={(assets as Record<string,{width:number}>)[project.image.src]?.width ?? 1600} height={(assets as Record<string,{height:number}>)[project.image.src]?.height ?? 900} sizes={compact?'(max-width: 767px) 100vw, 45vw':'(max-width: 1023px) 100vw, 50vw'} className="project-preview-image"/><span className="project-preview-caption">{project.image.conceptual?(locale==='ar'?'تصور للواجهة':'INTERFACE CONCEPT'):(locale==='ar'?'معاينة المشروع':'PROJECT PREVIEW')}{project.liveUrlApproved&&project.liveUrl&&<ArrowUpRight size={17}/>}</span></>;
 return project.liveUrlApproved&&project.liveUrl?<a className="project-preview" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={locale==='ar'?`افتح تطبيق ${project.name.ar} في علامة تبويب جديدة`:`Open ${project.name.en} in a new tab`}>{content}</a>:<figure className="project-preview" tabIndex={0}>{content}</figure>
}
