import fs from 'node:fs/promises';
import path from 'node:path';

const root=path.resolve(import.meta.dirname,'..');
const languages=JSON.parse(await fs.readFile(path.join(root,'assets/languages.json'),'utf8'));
const pageFiles={home:'index.html',shopping:'shopping/index.html',music:'music/index.html',website:'website/index.html'};
const targetCodes={nb:'no',he:'iw','zh-Hans':'zh-CN','zh-Hant':'zh-TW',fil:'tl',jv:'jw','sr-Latn':'sr'};
const outDir=path.join(root,'assets','i18n');
await fs.mkdir(outDir,{recursive:true});

const shoppingPath=path.join(root,'shopping','index.html');
let shoppingHtml=await fs.readFile(shoppingPath,'utf8');
shoppingHtml=shoppingHtml
  .replace(' Sie ist keine anwaltliche Rechtsberatung.','')
  .replace(' It is not legal advice.','');
await fs.writeFile(shoppingPath,shoppingHtml,'utf8');
for(const file of ['music/index.html','website/index.html']){
  const full=path.join(root,file);let html=await fs.readFile(full,'utf8');
  if(!html.includes('../assets/site.js')){html=html.replace('</body>','<script src="../assets/site.js" defer></script></body>');await fs.writeFile(full,html,'utf8')}
}

function section(html,id){
  const match=html.match(new RegExp(`<section[^>]*id=["']${id}["'][^>]*>([\\s\\S]*?)<\\/section>`,'i'));
  if(!match)throw new Error(`section ${id} missing`);
  return match[1];
}

function chunks(html,max=4300){
  const result=[];let start=0,last=0;
  const endings=/<\/(?:p|ul|ol|div|h2|h3|h4|article|aside)>/gi;
  for(const match of html.matchAll(endings)){
    last=match.index+match[0].length;
    if(last-start>=max){result.push(html.slice(start,last));start=last}
  }
  if(start<html.length)result.push(html.slice(start));
  return result.filter(Boolean);
}

function srLatin(text){
  const pairs={Љ:'Lj',Њ:'Nj',Џ:'Dž',љ:'lj',њ:'nj',џ:'dž',А:'A',Б:'B',В:'V',Г:'G',Д:'D',Ђ:'Đ',Е:'E',Ж:'Ž',З:'Z',И:'I',Ј:'J',К:'K',Л:'L',М:'M',Н:'N',О:'O',П:'P',Р:'R',С:'S',Т:'T',Ћ:'Ć',У:'U',Ф:'F',Х:'H',Ц:'C',Ч:'Č',Ш:'Š',а:'a',б:'b',в:'v',г:'g',д:'d',ђ:'đ',е:'e',ж:'ž',з:'z',и:'i',ј:'j',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',ћ:'ć',у:'u',ф:'f',х:'h',ц:'c',ч:'č',ш:'š'};
  return text.replace(/[ЉЊЏљњџАБВГДЂЕЖЗИЈКЛМНОПРСТЋУФХЦЧШабвгдђежзијклмнопрстћуфхцчш]/g,x=>pairs[x]||x);
}

async function translate(text,code,attempt=1){
  const target=targetCodes[code]||code;
  const url=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=de&tl=${encodeURIComponent(target)}&dt=t`;
  try{
    const body=new URLSearchParams({q:text});
    const response=await fetch(url,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded;charset=UTF-8'},body,signal:AbortSignal.timeout(45000)});
    if(!response.ok)throw new Error(`HTTP ${response.status}`);
    const data=await response.json();
    let translated=data[0].map(part=>part[0]||'').join('');
    if(code==='sr-Latn')translated=srLatin(translated);
    return translated;
  }catch(error){
    if(attempt<5){await new Promise(r=>setTimeout(r,attempt*1500));return translate(text,code,attempt+1)}
    throw new Error(`${code}: ${error.message}`);
  }
}

const sources={};
for(const [page,file] of Object.entries(pageFiles)){
  const html=await fs.readFile(path.join(root,file),'utf8');
  sources[page]=section(html,'de');
}

const uiSource='<i-lang>Sprache</i-lang><i-all>Alle Apps</i-all><i-web>Datenschutz dieser Website</i-web><i-contact>Kontakt</i-contact><i-portal>Datenschutzportal</i-portal><i-policy>Datenschutzerklärung</i-policy><i-updated>Stand</i-updated>';
const resources={home:{de:sources.home},shopping:{de:sources.shopping},music:{de:sources.music},website:{de:sources.website},ui:{de:{language:'Sprache',allApps:'Alle Apps',websitePrivacy:'Datenschutz dieser Website',contact:'Kontakt',portal:'Datenschutzportal',policy:'Datenschutzerklärung',updated:'Stand'}}};
for(const page of Object.keys(pageFiles))resources[page].en=section(await fs.readFile(path.join(root,pageFiles[page]),'utf8'),'en');
resources.ui.en={language:'Language',allApps:'All apps',websitePrivacy:'Website privacy',contact:'Contact',portal:'Privacy portal',policy:'Privacy policy',updated:'Updated'};

function uiFields(html){
  const get=tag=>(html.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`,'i'))||[])[1]?.trim()||'';
  return {language:get('i-lang'),allApps:get('i-all'),websitePrivacy:get('i-web'),contact:get('i-contact'),portal:get('i-portal'),policy:get('i-policy'),updated:get('i-updated')};
}

const pending=languages.filter(x=>!['de','en'].includes(x.code));
let next=0,done=0;
async function worker(){
  while(true){
    const index=next++;if(index>=pending.length)return;
    const language=pending[index];
    const translated={};
    for(const [page,html] of Object.entries(sources)){
      const parts=chunks(html);
      const output=[];
      for(const part of parts)output.push(await translate(part,language.code));
      translated[page]=output.join('');
    }
    translated.ui=uiFields(await translate(uiSource,language.code));
    for(const page of Object.keys(pageFiles))resources[page][language.code]=translated[page];
    resources.ui[language.code]=translated.ui;
    done++;console.log(`DONE ${done}/${pending.length} ${language.code}`);
  }
}
await Promise.all(Array.from({length:6},worker));
for(const [name,data] of Object.entries(resources))await fs.writeFile(path.join(outDir,`${name}.json`),JSON.stringify(data),'utf8');
await fs.writeFile(path.join(root,'assets','languages.json'),JSON.stringify(languages.map(x=>({...x,legal:'translated'}))),'utf8');
console.log('TRANSLATIONS_WRITTEN');
