import fs from 'node:fs/promises';
import path from 'node:path';

const root=path.resolve(import.meta.dirname,'..');
const i18n=path.join(root,'assets','i18n');
const read=async name=>JSON.parse(await fs.readFile(path.join(i18n,`${name}.json`),'utf8'));
const [ui,home,shopping,website]=await Promise.all(['ui','home','shopping','website'].map(read));

const text=value=>String(value||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const firstHeading=html=>text((String(html).match(/<h2[^>]*>([\s\S]*?)<\/h2>/i)||[])[1]);
const contactLabel=html=>text((String(html).match(/<a[^>]+href=["']mailto:[^"']+["'][^>]*>([\s\S]*?)<\/a>/i)||[])[1]);
const strongLabels=html=>[...String(html).matchAll(/<strong[^>]*>([\s\S]*?)<\/strong>/gi)].map(x=>text(x[1]));

for(const [code,values] of Object.entries(ui)){
  if(!String(values.contact||'').trim())values.contact=contactLabel(home[code]);
  if(!String(values.websitePrivacy||'').trim())values.websitePrivacy=firstHeading(website[code]);
  if(!String(values.portal||'').trim())values.portal=firstHeading(home[code]);
  if(!String(values.policy||'').trim())values.policy=firstHeading(shopping[code]);
  if(!String(values.updated||'').trim())values.updated=strongLabels(shopping[code])[3]||'';
}
ui.fo.allApps=ui.fo.allApps||'Allar appir';
ui.sr.language=ui.sr.language||'Језик';
ui.sr.allApps=ui.sr.allApps||'Све апликације';
Object.assign(ui.hi,{websitePrivacy:'इस वेबसाइट की गोपनीयता',contact:'संपर्क',portal:'गोपनीयता पोर्टल'});
Object.assign(ui.br,{contact:'Darempred',portal:'Porched prevezded'});
Object.assign(ui.fo,{allApps:'Allar appir',websitePrivacy:'Dátuvernd á hesi heimasíðu',contact:'Samband',portal:'Dátuverndarportalur',policy:'Dátuverndaryvirlýsing'});
Object.assign(ui.sr,{language:'Језик',allApps:'Све апликације',websitePrivacy:'Приватност ове веб-странице',contact:'Контакт',portal:'Портал приватности',policy:'Политика приватности'});
Object.assign(ui['sr-Latn'],{websitePrivacy:'Privatnost ove veb-stranice',policy:'Politika privatnosti'});
Object.assign(ui.ur,{websitePrivacy:'اس ویب سائٹ کی رازداری',contact:'رابطہ',portal:'رازداری پورٹل',policy:'رازداری کی پالیسی',updated:'تازہ کاری'});

const fields=['language','allApps','websitePrivacy','contact','portal','policy'];
for(const [code,values] of Object.entries(ui))for(const field of fields)if(!String(values[field]||'').trim())throw new Error(`${code}.${field} still empty`);
await fs.writeFile(path.join(i18n,'ui.json'),JSON.stringify(ui),'utf8');
console.log('UI_TRANSLATIONS_REPAIRED_FROM_LOCAL_CONTENT');
