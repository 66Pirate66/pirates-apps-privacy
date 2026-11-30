import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root=path.resolve(import.meta.dirname,'..');
const translationFiles=['home','shopping','music','website','ui'].map(x=>`assets/i18n/${x}.json`);
translationFiles.push('assets/i18n/ui-20261130-4.json');
const required=['index.html','shopping/index.html','music/index.html','website/index.html','assets/style.css','assets/site.js','assets/site-20261130-5.js','assets/languages.json',...translationFiles];
const failures=[];
for(const file of required)if(!fs.existsSync(path.join(root,file)))failures.push(`missing ${file}`);

const languages=JSON.parse(fs.readFileSync(path.join(root,'assets/languages.json'),'utf8'));
if(languages.length!==84)failures.push(`expected 84 languages, found ${languages.length}`);
const codes=new Set(languages.map(x=>x.code));
if(codes.size!==languages.length)failures.push('duplicate language codes');
for(const code of ['ar','he','fa','ur'])if(languages.find(x=>x.code===code)?.dir!=='rtl')failures.push(`${code} is not RTL`);
for(const file of translationFiles){
  const resource=JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
  for(const code of codes)if(!(code in resource)||resource[code]===''||resource[code]==null)failures.push(`${file}: missing ${code}`);
  if(Object.keys(resource).length!==84)failures.push(`${file}: expected 84 entries, found ${Object.keys(resource).length}`);
}
const uiResource=JSON.parse(fs.readFileSync(path.join(root,'assets/i18n/ui.json'),'utf8'));
const versionedUiResource=JSON.parse(fs.readFileSync(path.join(root,'assets/i18n/ui-20261130-4.json'),'utf8'));
for(const [code,values] of Object.entries(uiResource))for(const field of ['language','allApps','websitePrivacy','contact','portal','policy'])if(!String(values[field]||'').trim())failures.push(`assets/i18n/ui.json: empty ${code}.${field}`);
if(uiResource.ur.contact!=='رابطہ'||uiResource.ur.websitePrivacy!=='اس ویب سائٹ کی رازداری')failures.push('Urdu contact or website privacy label is incorrect');
if(versionedUiResource.ur.contact!=='رابطہ'||versionedUiResource.ur.websitePrivacy!=='اس ویب سائٹ کی رازداری')failures.push('Versioned Urdu contact or website privacy label is incorrect');

const htmlFiles=['index.html','shopping/index.html','music/index.html','website/index.html'];
for(const file of htmlFiles){
  const text=fs.readFileSync(path.join(root,file),'utf8');
  if(!/<meta charset="utf-8">/i.test(text))failures.push(`${file}: UTF-8 declaration missing`);
  if(!/id="de"/.test(text)||!/id="en"/.test(text))failures.push(`${file}: German or English section missing`);
  if(!/assets\/site(?:-20261130-5)?\.js/.test(text))failures.push(`${file}: language controller missing`);
  for(const match of text.matchAll(/(?:href|src)="([^"]+)"/g)){
    const ref=match[1];
    if(/^(?:https?:|mailto:|#)/.test(ref))continue;
    const clean=ref.split(/[?#]/)[0];if(!clean)continue;
    const target=path.resolve(path.dirname(path.join(root,file)),clean);
    if(!fs.existsSync(target))failures.push(`${file}: broken local reference ${ref}`);
  }
  for(const match of text.matchAll(/<script[^>]+src="([^"]+)"/g))if(/^https?:/.test(match[1]))failures.push(`${file}: external script ${match[1]}`);
}
for(const file of ['index.html','shopping/index.html','website/index.html']){
  const text=fs.readFileSync(path.join(root,file),'utf8');
  if(text.includes('music.png'))failures.push(`${file}: Pirates Music icon must only appear on the Music page`);
}
if(!fs.readFileSync(path.join(root,'music/index.html'),'utf8').includes('music.png'))failures.push('music/index.html: Music icon missing');

const shopping=fs.readFileSync(path.join(root,'shopping/index.html'),'utf8');
for(const requiredText of ['1.0.1','Billing Library 9.1.0','AES-256-GCM','PBKDF2-HMAC-SHA256','210.000','210,000']){
  if(!shopping.includes(requiredText)&&!(['210.000','210,000'].includes(requiredText)))failures.push(`shopping policy missing ${requiredText}`);
}
if(!shopping.includes('210.000')||!shopping.includes('210,000'))failures.push('shopping policy iteration count missing in one language');

const siteJs=fs.readFileSync(path.join(root,'assets/site.js'),'utf8');
for(const forbidden of ['localStorage','sessionStorage','document.cookie','geolocation'])if(siteJs.includes(forbidden))failures.push(`site.js uses ${forbidden}`);

if(failures.length){console.error(failures.join('\n'));process.exit(1)}
console.log(`OK: ${required.length} required files, ${languages.length} complete languages in ${translationFiles.length} resources, ${htmlFiles.length} public routes validated.`);

