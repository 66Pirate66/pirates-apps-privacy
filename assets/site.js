(function(){
  'use strict';
  const script=document.currentScript;
  const base=(script&&script.src)?new URL('.',script.src):new URL('assets/',location.href);
  const available=['de','en'];
  function preferred(){const q=new URLSearchParams(location.search).get('lang');if(q)return q;const h=location.hash.slice(1);return h||document.documentElement.lang||'de'}
  function setLanguage(code,languages,updateUrl){
    const item=languages.find(x=>x.code.toLowerCase()===code.toLowerCase())||languages.find(x=>x.code==='en');
    const visible=available.includes(item.code)?item.code:'en';
    document.documentElement.lang=item.code;document.documentElement.dir=item.dir;
    document.querySelectorAll('[data-policy-language]').forEach(x=>{x.hidden=x.dataset.policyLanguage!==visible});
    document.querySelectorAll('section#de,section#en').forEach(x=>{x.hidden=x.id!==visible});
    document.querySelectorAll('[data-language-selector]').forEach(x=>{x.value=item.code});
    const notice=document.querySelector('[data-translation-notice]');
    if(notice){notice.hidden=available.includes(item.code);notice.textContent=available.includes(item.code)?'':item.name+': A legally reviewed translation is not yet available. The English version is displayed as a fallback.'}
    if(updateUrl){const u=new URL(location.href);u.searchParams.set('lang',item.code);u.hash=visible;history.replaceState(null,'',u)}
  }
  fetch(new URL('languages.json',base)).then(r=>{if(!r.ok)throw new Error('languages');return r.json()}).then(languages=>{
    let host=document.querySelector('[data-language-picker]');
    if(!host){const nav=document.querySelector('main nav');if(nav){host=document.createElement('div');host.className='language-picker';host.dataset.languagePicker='';nav.prepend(host)}}
    if(host){const label=document.createElement('label');label.htmlFor='portal-language';label.textContent='Sprache / Language';const select=document.createElement('select');select.id='portal-language';select.dataset.languageSelector='';select.setAttribute('aria-label','Sprache / Language');languages.forEach(x=>{const o=document.createElement('option');o.value=x.code;o.textContent=x.name+' ('+x.code+')';select.append(o)});host.replaceChildren(label,select);select.addEventListener('change',()=>setLanguage(select.value,languages,true))}
    setLanguage(preferred(),languages,false);
  }).catch(()=>{});
})();

