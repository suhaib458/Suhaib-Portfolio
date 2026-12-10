"use client";
import {useLanguage} from "@/context/LanguageContext";
import {skillGroups} from "@/data/skills";
import {getTranslations} from "@/data/translations";
import {LineIllustration} from "@/components/interactive/LineIllustration";
export function SkillsSection(){const {locale}=useLanguage();const t=getTranslations(locale);return <section id="skills" className="editorial-section skills-editorial"><div className="editorial-container"><div className="section-spread"><div><p className="figure-caption">{t.skills.index}</p><h2>{t.skills.heading}</h2></div><p>{t.skills.subtitle}</p></div><div className="toolkit-grid">{skillGroups.map((g,i)=><article key={g.id}><p className="figure-caption">FIG. 0{i+2} / {g.note[locale]}</p><LineIllustration kind={(["stack","network","phone","cards"] as const)[i%4]}/><h3>{g.title[locale]}</h3><p>{g.subtitle[locale]}</p><ul>{g.items.map(x=><li key={x.name}>{x.label?x.label[locale]:x.name}</li>)}</ul></article>)}</div></div></section>}
