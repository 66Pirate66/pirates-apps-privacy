(function(){
  'use strict';
  const script=document.currentScript;
  const base=(script&&script.src)?new URL('.',script.src):new URL('assets/',location.href);
  const build='20261130-4';
  const page=location.pathname.includes('/shopping/')?'shopping':location.pathname.includes('/music/')?'music':location.pathname.includes('/website/')?'website':'home';
  let request=0;
  function preferred(){const q=new URLSearchParams(location.search).get('lang');if(q)return q;const h=location.hash.slice(1);return h||document.documentElement.lang||'de'}
  function linkText(ui){
    document.querySelectorAll('a[href]').forEach(a=>{const h=a.getAttribute('href')||'';if(h.startsWith('mailto:')&&ui.contact)a.textContent=ui.contact;else if(/website\/?(?:#.*)?$/.test(h)&&ui.websitePrivacy)a.textContent=ui.websitePrivacy;else if(/music\/?(?:#.*)?$/.test(h))a.textContent='Pirates Music';else if(/shopping\/?(?:#.*)?$/.test(h))a.textContent='Pirates Shopping';else if((h==='../'||h==='../index.html'||h==='index.html')&&ui.allApps)a.textContent=ui.allApps});
    const header=document.querySelector('header p');const subtitle=page==='home'?ui.portal:ui.policy;if(header&&subtitle)header.textContent=subtitle;
    const footer=document.querySelector('footer>div>p');if(footer){const date=new Intl.DateTimeFormat(document.documentElement.lang,{dateStyle:'long'}).format(new Date(Date.UTC(2026,10,30,12)));const prefix=ui.updated?`${ui.updated}: `:'';footer.textContent=prefix+date+(page==='shopping'?' · Pirates Shopping Android 1.0.1':'')}
    const label=document.querySelector('label[for="portal-language"]');if(label)label.textContent=ui.language;
  }
  async function setLanguage(code,languages,updateUrl){
    const token=++request;
    const item=languages.find(x=>x.code.toLowerCase()===code.toLowerCase())||languages.find(x=>x.code==='de');
    document.documentElement.lang=item.code;document.documentElement.dir=item.dir;
    document.querySelectorAll('[data-language-selector]').forEach(x=>{x.value=item.code});
    const notice=document.querySelector('[data-translation-notice]');if(notice)notice.hidden=true;
    let localized=document.querySelector('[data-localized-section]');
    if(['de','en'].includes(item.code)){
      if(localized)localized.hidden=true;
      document.querySelectorAll('[data-policy-language],section#de,section#en').forEach(x=>{x.hidden=(x.dataset.policyLanguage||x.id)!==item.code});
    }else{
      const response=await fetch(new URL(`i18n/${page}.json?v=${build}`,base));if(!response.ok)throw new Error('translation');
      const data=await response.json();if(token!==request)return;
      if(!data[item.code])throw new Error('translation missing');
      document.querySelectorAll('[data-policy-language],section#de,section#en').forEach(x=>{x.hidden=true});
      if(!localized){localized=document.createElement('section');localized.dataset.localizedSection='';const anchor=document.querySelector('[data-policy-language],section#de,section#en');anchor?.parentNode.insertBefore(localized,anchor)}
      localized.lang=item.code;localized.dir=item.dir;localized.innerHTML=data[item.code];localized.hidden=false;
    }
    const uiResponse=await fetch(new URL(`i18n/ui.json?v=${build}`,base));if(uiResponse.ok){const uiData=await uiResponse.json();if(token===request&&uiData[item.code])linkText(uiData[item.code])}
    if(updateUrl&&token===request){const u=new URL(location.href);u.searchParams.set('lang',item.code);u.hash=item.code;history.replaceState(null,'',u)}
  }
  fetch(new URL(`languages.json?v=${build}`,base)).then(r=>{if(!r.ok)throw new Error('languages');return r.json()}).then(languages=>{
    let host=document.querySelector('[data-language-picker]');if(!host){const nav=document.querySelector('main nav');if(nav){host=document.createElement('div');host.className='language-picker';host.dataset.languagePicker='';nav.prepend(host)}}
    if(host){const label=document.createElement('label');label.htmlFor='portal-language';label.textContent='Sprache';const select=document.createElement('select');select.id='portal-language';select.dataset.languageSelector='';select.setAttribute('aria-label','Sprache / Language');languages.forEach(x=>{const o=document.createElement('option');o.value=x.code;o.textContent=x.name;select.append(o)});host.replaceChildren(label,select);select.addEventListener('change',()=>setLanguage(select.value,languages,true).catch(()=>{}))}
    setLanguage(preferred(),languages,false).catch(()=>{});
  }).catch(()=>{});
})();
