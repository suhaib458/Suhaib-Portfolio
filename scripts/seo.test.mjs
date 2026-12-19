import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs";
import http from "node:http";

const canonical = "https://www.suhaib.app";
const normal = url => new URL(url).href;
const base = process.env.SEO_TEST_URL || "http://127.0.0.1:3107";
const tags = (html, name) => [...html.matchAll(new RegExp("<"+name+"\\b[^>]*>", "gi"))].map(m=>m[0]);
const attr = (tag, name) => tag.match(new RegExp("\\b"+name+'="([^"]*)"','i'))?.[1];
const htmlText = s => s.replaceAll("&amp;", "&").replaceAll("&#x27;", "'");
const fetchPage = async path => { const r=await fetch(base+path); assert.equal(r.status,200,path); return r.text(); };

test("production HTML, localization, metadata, schema, sitemap, links and indexability", { timeout: 120000 }, async () => {
  const server=process.env.SEO_TEST_URL?null:spawn(process.execPath,["node_modules/next/dist/bin/next","start","-p","3107"],{stdio:"ignore"});
  try {
    let ready=false; for(let i=0;i<60;i++){ try { if((await fetch(base+"/robots.txt")).ok) {ready=true;break;} } catch {} await new Promise(r=>setTimeout(r,500)); } assert.ok(ready,"server ready");
    const robots=await fetchPage("/robots.txt");assert.match(robots,/Allow: \/\s/);assert.match(robots,/Disallow: \/api\//);assert.ok(robots.includes(canonical+"/sitemap.xml"));
    const sitemap=await fetchPage("/sitemap.xml");
    const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);assert.equal(urls.length,18);assert.equal(new Set(urls).size,urls.length);
    const removed=["datamind","personal-portfolio"];
    for(const slug of removed)for(const prefix of ["","/ar"]){
      assert.ok(!urls.includes(canonical+prefix+"/projects/"+slug),"withdrawn project absent from sitemap");
      assert.equal((await fetch(base+prefix+"/projects/"+slug)).status,404,"withdrawn project route");
    }
    const titles=new Set(), descriptions=new Set(), htmls=new Map(), images=new Set();
    for(const url of urls){
      const path=new URL(url).pathname;const html=await fetchPage(path);htmls.set(path,html);
      const ar=path==="/ar"||path.startsWith("/ar/");const language=ar?"ar":"en";
      assert.match(html,new RegExp('<html[^>]*lang="'+language+'"[^>]*dir="'+(ar?"rtl":"ltr")+'"'),path);
      assert.equal(tags(html,"h1").length,1,path+" H1");
      const title=html.match(/<title>(.*?)<\/title>/)?.[1];assert.ok(title&&!titles.has(title),path+" title");titles.add(title);
      const meta=tags(html,"meta");const desc=meta.find(x=>attr(x,"name")==="description");assert.ok(desc);const description=attr(desc,"content");assert.ok(description&&!descriptions.has(description),path+" description");descriptions.add(description);
      assert.ok(!meta.some(x=>attr(x,"name")==="robots"&&attr(x,"content")?.includes("noindex")));
      const links=tags(html,"link");assert.equal(normal(attr(links.find(x=>attr(x,"rel")==="canonical")||"","href")),normal(url));
      const en=ar?(path.slice(3)||"/"):path;const arabic=en==="/"?"/ar":"/ar"+en;
      for(const [lang,target] of [["en",en],["ar",arabic],["x-default",en]]) assert.equal(normal(attr(links.find(x=>attr(x,"hreflang")===lang)||"","href")),normal(canonical+target),path+" hreflang "+lang);
      const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1]||"null")?.["@graph"];assert.ok(graph?.some(x=>x["@type"]==="Person"),path+" person schema");
      assert.ok(graph.some(x=>x["@type"]===(path.includes("/projects/")?"BreadcrumbList":"ProfilePage")),path+" page schema");
      for(const img of tags(html,"img")){assert.ok(attr(img,"alt"),path+" alt");const src=attr(img,"src");if(src?.startsWith("/images/"))images.add(htmlText(src));}
      const og=meta.find(x=>attr(x,"property")==="og:image");assert.ok(og,path+" OG image");
      const ogPath=new URL(attr(og,"content"),canonical).pathname;if(ogPath.startsWith("/images/"))images.add(ogPath);
      const anchor=tags(html,"a").some(t=>attr(t,"href")=== (ar?en:arabic));assert.ok(anchor,path+" crawlable language link");
    }
    for(const [path,html] of htmls){
      for(const a of tags(html,"a")){
        const href=attr(a,"href");if(!href||!href.startsWith("/")||href.startsWith("//"))continue;
        const u=new URL(htmlText(href),base);
        if(u.pathname.startsWith("/images/")||u.pathname.startsWith("/cv/"))continue;
        assert.ok(htmls.has(u.pathname),path+" unresolved internal page "+href);
        if(u.hash)assert.ok(htmls.get(u.pathname).includes('id="'+u.hash.slice(1)+'"'),path+" broken anchor "+href);
      }
    }
    for(const url of urls.filter(x=>x.includes("/projects/"))){
      const path=new URL(url).pathname;const home=path.startsWith("/ar/")?"/ar":"/";
      assert.ok(tags(htmls.get(home),"a").some(a=>attr(a,"href")===path),path+" linked from home");
    }
    for(const image of images){assert.ok(fs.existsSync("public"+image),image);const r=await fetch(base+image);assert.equal(r.status,200,image);await r.arrayBuffer();}
    const cvPath="/cv/Suhaib_Abuafifeh_CV.pdf";
    for(const home of ["/","/ar"]){
      const html=htmls.get(home);
      for(const slug of removed)assert.ok(!tags(html,"a").some(a=>(attr(a,"href")||"").includes("/projects/"+slug)),home+" has no withdrawn project links");
      const section=html.slice(html.indexOf('id="contact"'));
      assert.ok(tags(section,"a").some(a=>attr(a,"href")==="#contact-name"),home+" conversation CTA");
      assert.ok(tags(section,"a").some(a=>attr(a,"href")===cvPath&&/\bdownload(?:=|\s|>)/.test(a)),home+" contact CV download");
    }
    const cv=await fetch(base+cvPath);assert.equal(cv.status,200);assert.match(cv.headers.get("content-type")||"",/application\/pdf/i);
    assert.match(cv.headers.get("content-disposition")||"",/attachment/i);
    assert.equal(cv.headers.get("x-robots-tag"),"noindex");
    assert.deepEqual(Buffer.from(await cv.arrayBuffer()),fs.readFileSync("public"+cvPath),"download must match original PDF bytes");
    assert.equal((await fetch(base+"/projects/unknown-project")).status,404);
    assert.equal((await fetch(base+"/ar/projects/unknown-project")).status,404);
    if(server){for(const host of ["suhaib-abuafifeh.vercel.app","suhaib-portfolio-omega.vercel.app"]){
      const r=await new Promise((resolve,reject)=>http.get(base+"/ar/projects/murattab",{headers:{Host:host}},res=>{res.resume();resolve(res);}).on("error",reject));assert.equal(r.statusCode,308);assert.equal(r.headers.location,canonical+"/ar/projects/murattab");
    }}
    console.log("Verified",urls.length,"indexable routes and",images.size,"local media assets.");
  } finally {if(server){server.kill();await once(server,"exit").catch(()=>{});}}
});
