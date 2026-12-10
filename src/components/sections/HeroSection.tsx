"use client";
import {ArrowUpRight,Download} from "lucide-react";
import {useLanguage} from "@/context/LanguageContext";
import {profile} from "@/data/profile";
import {getTranslations} from "@/data/translations";
import {InteractiveWorkspace} from "@/components/interactive/InteractiveWorkspace";
import {ParticleName} from "@/components/interactive/ParticleName";
import {SkillsMarquee} from "@/components/interactive/SkillsMarquee";
export function HeroSection(){
 const {locale}=useLanguage();const t=getTranslations(locale);
 return <section id="hero" className="editorial-hero">
 <div className="hero-name-wrap"><p className="hero-eyebrow">{locale==="ar"?"فضول يقود الفكرة. وبرمجة تمنحها الحياة.":"A curious mind. A maker at heart."}</p><ParticleName text={locale==="ar"?"صهيب ابو عفيفه":"Suhaib Abuafifeh"}/></div>
 <div className="hero-lower"><div className="hero-copy"><p className="figure-caption">{locale==="ar"?"ذكاء اصطناعي · بيانات · تجارب رقمية":"ARTIFICIAL INTELLIGENCE · DATA · DIGITAL CRAFT"}</p><h2>{locale==="ar"?"من فكرة إلى تجربة.":<>From ideas<span className="hero-slash"> / </span>to experiences.</>}</h2><p className="hero-intro">{profile.heroIntro[locale]}</p><div className="hero-actions"><a className="editorial-button" href="#projects">{t.hero.exploreProjects}<ArrowUpRight size={17}/></a><a className="editorial-link" href="#contact">{t.hero.contactMe}<ArrowUpRight size={16}/></a>{profile.cv.approved&&profile.cv.path&&<a className="editorial-link" href={profile.cv.path} download><Download size={16}/>{t.hero.downloadCv}</a>}</div></div><InteractiveWorkspace/></div>
 <SkillsMarquee/>
 </section>
}
