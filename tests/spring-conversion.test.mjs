import assert from 'node:assert/strict';
import ts from 'typescript';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
const paths = ['app/spring-wedding/page.tsx', 'lib/attribution.ts', 'components/SpringInquiry.tsx', 'components/SpringPixel.tsx'];
const sources = Object.fromEntries(paths.map(path => [path, readFileSync(new URL('../' + path, import.meta.url), 'utf8')]));
const compile = (p) => {
 const r = ts.transpileModule(sources[p],{fileName:p,reportDiagnostics:true,compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022}});
 const errs = (r.diagnostics || []).filter(d=>d.category===ts.DiagnosticCategory.Error);
 assert.equal(errs.length,0,p + ': ' + errs.map(d=>ts.flattenDiagnosticMessageText(d.messageText,' ')).join('; '));
 return r.outputText;
};
const compiled = Object.fromEntries(Object.keys(sources).map(p=>[p,compile(p)]));
function mod(path, ctx={}, imports={}) {
 const module={exports:{}};
 vm.runInNewContext(compiled[path],{module,exports:module.exports,require:(id)=>{if(id in imports)return imports[id];throw Error('unexpected import '+id)},URLSearchParams,Date,...ctx});
 return module.exports;
}
const pixelId='1800767587649918';
const jsx={jsx:(type,props)=>({type,props}),jsxs:(type,props)=>({type,props})};
const dummyReact={useEffect:()=>{},useSyncExternalStore:()=>null};
function pixelTest({accepted,consent,host='thegroveatdefoorfarm.com',gpc=false,id=pixelId}) {
 let scripts=0;
 const window={location:{hostname:host},grovePixelConsent:consent};
 const pixel=mod('components/SpringPixel.tsx',{window,navigator:{globalPrivacyControl:gpc},localStorage:{getItem:()=>null},document:{createElement:()=>({}),head:{appendChild:()=>{scripts++}}}},{react:dummyReact,'react/jsx-runtime':jsx});
 pixel.trackSpringLead(id,accepted);
 return {events:window.fbq?.queue??[],scripts};
}
for(const options of [{accepted:false,consent:'allow'},{accepted:true,consent:'decline'},{accepted:true,consent:null},{accepted:true,consent:'allow',gpc:true},{accepted:true,consent:'allow',host:'preview.vercel.app'},{accepted:true,consent:'allow',id:'invalid'}]){
 const r=pixelTest(options);assert.equal(r.events.length,0,JSON.stringify(options));assert.equal(r.scripts,0);
}
const good=pixelTest({accepted:true,consent:'allow'});
assert.equal(good.events.filter(e=>e[0]==='trackSingle'&&e[2]==='Lead').length,1);
assert.ok(good.events.some(e=>e[0]==='trackSingle'&&e[2]==='PageView'));
assert.equal(good.events.find(e=>e[2]==='Lead').length,3);
const attribution=mod('lib/attribution.ts',{window:{location:{search:'?utm_source=meta&utm_medium=paid_social&utm_campaign=grove_spring_2027',pathname:'/spring-wedding'}},localStorage:{getItem:()=>{throw Error('disabled storage')}}});
assert.equal(attribution.getSpringAttribution().utm_source,'meta');
assert.equal(attribution.getSpringAttribution().utm_campaign,'grove_spring_2027');
const older=mod('lib/attribution.ts',{window:{location:{search:'',pathname:'/spring-wedding'}},localStorage:{getItem:()=>JSON.stringify({utm_source:'google',landing:'/'})}});
assert.equal(older.getSpringAttribution().utm_source,'google');
const newVisit=mod('lib/attribution.ts',{window:{location:{search:'?utm_source=meta&utm_medium=paid_social',pathname:'/spring-wedding'}},localStorage:{getItem:()=>JSON.stringify({utm_source:'google',landing:'/'})}});
assert.equal(newVisit.getSpringAttribution().utm_source,'meta');
async function formTest(body,httpOk=true){
 let request, calls=[];
 const React={useRef:(current)=>({current}),useState:(value)=>[typeof value==='function'?value():value,()=>{}]};
 const m=mod('components/SpringInquiry.tsx',{window:{location:{pathname:'/spring-wedding'}},fetch:async(url,opt)=>{request={url,body:JSON.parse(opt.body)};return {ok:httpOk,json:async()=>body}}},{react:React,'react/jsx-runtime':jsx,'lucide-react':{CheckCircle2:'CheckCircle2',AlertCircle:'AlertCircle'},'@/lib/attribution':attribution,'@/components/SpringPixel':{trackSpringLead:(...args)=>calls.push(args)}});
 const form=m.default({pixelId});assert.equal(form.type,'form');await form.props.onSubmit({preventDefault(){}});
 assert.equal(request.url,'/api/inquiry');assert.equal(request.body.attribution.utm_source,'meta');
 return calls.filter(a=>a[1]===true).length;
}
await (async()=>{
 assert.equal(await formTest({ok:true,email:true,ghl:false}),1);
 assert.equal(await formTest({ok:true,email:false,ghl:true}),1);
 assert.equal(await formTest({ok:true,email:true,ghl:true}),1);
 assert.equal(await formTest({ok:true,email:false,ghl:false,filtered:true}),0);
 assert.equal(await formTest({ok:true,email:true,ghl:true,filtered:true}),0);
 assert.equal(await formTest({ok:false,error:'invalid'},false),0);
 assert.equal(await formTest({ok:true,email:false,ghl:false}),0);
 assert.ok(sources['app/spring-wedding/page.tsx'].includes('id="inquire"'));
 assert.ok(sources['app/spring-wedding/page.tsx'].lastIndexOf('<SpringPixel pixelId={pixelId} />') > sources['app/spring-wedding/page.tsx'].lastIndexOf('<footer className='));
 const settings=mod('components/SpringPixel.tsx',{}, {react:dummyReact,'react/jsx-runtime':jsx}).default({pixelId});
 assert.equal(settings.type,'details');
 assert.notEqual(settings.props.open,true);
 assert.equal(settings.props.children[0].type,'summary');
 assert.equal((sources['app/spring-wedding/page.tsx'].match(/Schedule a private tour/g)||[]).length,2);
 console.log('PASS: TSX transpilation, two tour CTAs, attribution fallback/current UTM, simulated accepted / filtered / failed form submissions, consent/GPC/hostname gating and one Lead event with no form data.');
})();
