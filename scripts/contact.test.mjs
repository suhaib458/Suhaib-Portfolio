import {test} from "node:test";
import assert from "node:assert/strict";
import ts from "typescript";
import fs from "node:fs";
import vm from "node:vm";
const source=ts.transpileModule(fs.readFileSync('src/app/api/contact/route.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
function handler(fetch){const exports={};vm.runInNewContext(source,{exports,require:()=>({profile:{email:'owner@example.com'}}),Response,Buffer,URL,AbortSignal,fetch});return exports.POST;}
const valid={name:'Portfolio visitor',email:'visitor@example.com',subject:'Project inquiry',message:'Could we discuss a website?',website:''};
const request=(body=valid,origin='https://portfolio.example',ip='1')=>new Request('https://portfolio.example/api/contact',{method:'POST',headers:{origin,'content-type':'application/json','x-forwarded-for':ip},body:JSON.stringify(body)});
test('rejects invalid origins, input, header injection, honeypots and oversized payloads before calling provider',async()=>{
 let calls=0;const post=handler(()=>{calls++;throw Error('Unexpected upstream request');});
 assert.equal((await post(request(valid,'https://other.example'))).status,403);
 for(const body of [{...valid,email:'invalid'},{...valid,subject:'Injected\r\nHeader'},{...valid,website:'spam'},{...valid,message:''},null])assert.equal((await post(request(body))).status,400);
 assert.equal((await post(request({...valid,message:'x'.repeat(20000)}))).status,413);
 assert.equal(calls,0);
});
test('acceptance uses fixed recipient and reply-to, and repeated submissions are limited',async()=>{
 let sent;const post=handler(async(url,opts)=>{sent={url,body:JSON.parse(opts.body)};return Response.json({success:'true'});});
 const result=await post(request());assert.equal(result.status,200);assert.deepEqual(await result.json(),{ok:true});
 assert.equal(sent.url,'https://formsubmit.co/ajax/owner@example.com');assert.equal(sent.body._replyto,valid.email);
 assert.equal((await post(request())).status,429);
});
test('provider activation, failure, malformed responses and timeouts never report success',async()=>{
 const variants=[async()=>Response.json({success:false,message:'Please activate your form'}),async()=>Response.json({success:false}),async()=>new Response('bad gateway',{status:502}),async()=>{throw Error('timeout');}];
 for(const upstream of variants){const response=await handler(upstream)(request());assert.equal(response.status,502);assert.ok((await response.json()).error);}
});
