import {test} from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import fs from 'node:fs';
import vm from 'node:vm';
const source=ts.transpileModule(fs.readFileSync('src/app/api/contact/route.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
function handler(send,env={RESEND_API_KEY:'test-key'}){
 const exports={};class Resend{constructor(key){assert.equal(key,env.RESEND_API_KEY);this.emails={send};}}
 vm.runInNewContext(source,{exports,require:name=>name==='resend'?{Resend}:{profile:{email:'owner@example.com'}},process:{env},console:{info:()=>{}},Response,Buffer,URL,AbortSignal});return exports.POST;
}
const valid={name:'Portfolio visitor',email:'visitor@example.com',subject:'Project inquiry',message:'Could we discuss a website?',website:''};
const request=(body=valid,origin='https://portfolio.example')=>new Request('https://portfolio.example/api/contact',{method:'POST',headers:{origin,'content-type':'application/json','x-forwarded-for':'1'},body:JSON.stringify(body)});
test('invalid origins, data, header injection, honeypots and oversized payloads never reach the mail provider',async()=>{
 let calls=0;const post=handler(()=>{calls++;throw Error('Unexpected call');});
 assert.equal((await post(request(valid,'https://other.example'))).status,403);
 for(const body of [{...valid,email:'invalid'},{...valid,subject:'Injected\r\nHeader'},{...valid,website:'spam'},{...valid,message:''},null])assert.equal((await post(request(body))).status,400);
 assert.equal((await post(request({...valid,message:'x'.repeat(20000)}))).status,413);assert.equal(calls,0);
});
test('delivery uses a fixed recipient and visitor reply-to; repeat submissions are limited',async()=>{
 let sent;const post=handler(async body=>{sent=body;return {data:{id:'test-email-id'},error:null};});
 const result=await post(request());assert.equal(result.status,200);assert.deepEqual(await result.json(),{ok:true});
 assert.equal(sent.to[0],'owner@example.com');assert.equal(sent.replyTo,valid.email);assert.ok(sent.text.includes(valid.message));
 assert.equal((await post(request())).status,429);
});
test('SDK failures, missing IDs and timeouts never return success',async()=>{
 for(const send of [async()=>({data:null,error:{message:'Unauthorized'}}),async()=>({data:{},error:null}),async()=>{throw Error('timeout');}]){
  const response=await handler(send)(request());assert.equal(response.status,502);assert.equal((await response.json()).error,'provider_error');
 }
});
test('missing configuration fails without calling a provider',async()=>{
 const response=await handler(()=>{throw Error('Unexpected call');},{})(request());assert.equal(response.status,503);
});
