/* Language preference is local to this book. Shared URLs include public examples only. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const html = document.documentElement;
  const langKey = 'andy:chatgpt-income-handbook:language';
  const query = new URLSearchParams(location.search);
  const english = () => html.lang === 'en';
  const t = (cn, en) => english() ? en : cn;
  const language = $('#ui-language');
  const menu = $('.mast-nav'), toggle = $('.open-nav');
  const dialog = $('#manual-copy'), status = $('#copy-news');
  const title = document.title;
  let toastTimeout;
  function showMenu(open) {
    menu.classList.toggle('is-open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.querySelector('path').setAttribute('d',open?'M5 5L19 19M19 5L5 19':'M3 7h18M3 16h18');
    toggle.setAttribute('aria-label',open ? t('关闭导航','Close menu') : t('打开导航','Open menu'));
  }
  toggle.addEventListener('click',() => {
    const open=toggle.getAttribute('aria-expanded') !== 'true';
    showMenu(open);
    if (open) [...menu.querySelectorAll('a')].find(el=>el.offsetWidth)?.focus();
  });
  document.addEventListener('click',event=>{
    if (!toggle.contains(event.target)) showMenu(false);
  });
  document.addEventListener('focusin',event=>{
    if(menu.classList.contains('is-open') && !menu.contains(event.target) && !toggle.contains(event.target))showMenu(false);
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && toggle.getAttribute('aria-expanded')==='true') {
      showMenu(false);
      toggle.focus();
    }
  });
  // Keep the source article intact and put the way back beside its heading.
  const readingTips = {"services": "Pick one service. List the inputs, the exact deliverable and a test your client can run before signing off.", "why": "Compare the request with the final brief. Who will check the facts and approve the deliverable?"};
  const readingNote = document.createElement('div');
  readingNote.className='reading-note';
  readingNote.lang='en';
  readingNote.tabIndex=-1;
  const heading=document.createElement('strong');
  const hint=document.createElement('p');
  readingNote.append(heading,hint);
  for(const [hash,label] of [['#guide-map','← Contents'],['#main','Back to exercise']]){
    const a=document.createElement('a');
    a.href=hash;
    a.textContent=label;
    readingNote.append(a);
  }
  const jumpToReader = target => {
    if (target?.id==='guide-map') target.open=true;
    if (!english()) return;
    if (!target?.closest('.full-book')) {
      if (!location.hash || ['guide-map','main','field-notes','exercise','about-andy'].includes(target?.id)) {
        readingNote.remove();
        html.removeAttribute('data-reader');
        scheduleReading();
      }
      return;
    }
    html.setAttribute('data-reader','');
    const item=sections.find(s=>s.node===target);
    if(item || readingTips[target.id]){
      heading.textContent=(item?.en || 'Handbook')+' · Chinese original';
      hint.textContent=readingTips[target.id] || '';
      hint.hidden=!hint.textContent;
      target.before(readingNote);
      readingNote.focus({preventScroll:true});
      requestAnimationFrame(()=>{if(readingNote.nextElementSibling===target) readingNote.scrollIntoView()});
    } else {
      requestAnimationFrame(()=>target.scrollIntoView());
    }
  };
  const showLinkedChapter = () => {
    const hash = location.hash.slice(1);
    if (/^(chapter-|card-|doc-)/.test(hash)) html.setAttribute('data-reader','');
    jumpToReader(document.getElementById(hash));
  };
  window.addEventListener('hashchange',showLinkedChapter);
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href^="#"]');
    if (link) jumpToReader(document.getElementById(link.hash.slice(1)));
  });
  const mast=$('.mast');
  const reader=$('.full-book');
  const sections=$$('.topic-map a[href^="#"]').map(a=>({
    node:document.getElementById(a.hash.slice(1)),cn:a.querySelector('.cn').textContent,en:a.querySelector('.en').textContent
  })).filter(item=>item.node&&reader.contains(item.node));
  const sectionSwitch=$('#section-switch');
  function labelSections(){
    const options=[
      new Option(t('返回练习','Back to exercise'),'main'),
      new Option(t('全站目录','Contents'),'guide-map'),
      new Option(t('联系 Andy','Contact Andy'),'about-andy'),
      ...sections.map((item,i)=>new Option((i+1)+'  '+t(item.cn,item.en),item.node.id))
    ];
    sectionSwitch.replaceChildren(...options);
    sectionSwitch.setAttribute('aria-label',t('跳到手册中的其他部分','Jump to another section'));
  }
  sectionSwitch.addEventListener('change',()=>{
    const target=document.getElementById(sectionSwitch.value);
    if(target.id==='guide-map')target.open=true;
    location.hash=target.id;
    target.scrollIntoView({block:'start'});
    if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
  });
  let scrollFrame;
  function trackReading(){
    scrollFrame=null;
    const bounds=reader.getBoundingClientRect();
    const marker=mast.offsetHeight+12;
    const inside=bounds.height>0 && bounds.top<=marker && bounds.bottom>marker;
    mast.classList.toggle('in-reader',inside);
    if(!inside)return;
    const distance=Math.max(1,bounds.height-window.innerHeight+marker);
    mast.style.setProperty('--read',Math.min(100,100*(marker-bounds.top)/distance)+'%');
    let active, closest=-Infinity;
    for(const item of sections){
      const top=item.node.getBoundingClientRect().top;
      if((item.node.previousElementSibling===readingNote ? readingNote.getBoundingClientRect().top : top)<marker+70 && top>closest){active=item;closest=top}
    }
    if(document.activeElement!==sectionSwitch)sectionSwitch.value=active?.node.id||'guide-map';
  }
  function scheduleReading(){
    if(!scrollFrame)scrollFrame=requestAnimationFrame(trackReading);
  }
  window.addEventListener('scroll',scheduleReading,{passive:true});
  window.addEventListener('resize',scheduleReading,{passive:true});
  window.addEventListener('load',scheduleReading);

  async function copy(value,notice) {
    try {
      await navigator.clipboard.writeText(value);
      status.textContent=notice;
      clearTimeout(toastTimeout);
      toastTimeout=setTimeout(()=>{status.textContent=''},2700);
    } catch {
      const field=dialog.querySelector('textarea');
      field.value=value;
      field.style.height='auto';
      dialog.showModal();
      field.style.height=(field.scrollHeight+2)+'px';
      field.focus();
      field.select();
      field.scrollTop=0;
    }
  }
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  $('#copy-handle').addEventListener('click',event=>{
    event.stopImmediatePropagation();
    copy('AIPMAndy',t('已复制微信号 AIPMAndy','Copied WeChat ID AIPMAndy'));
  },true);
  $('#share-edition').addEventListener('click',()=>{
    const url=new URL($('link[rel=canonical]').href);
    url.searchParams.set('lang',english()?'en':'zh');
    if (selected) url.searchParams.set('example',String(selected+1));
    if (location.hash && document.getElementById(location.hash.slice(1))?.closest('.full-book')) url.hash=location.hash;
    if(mast.classList.contains('in-reader') && sectionSwitch.value!=='guide-map') url.hash=sectionSwitch.value;
    copy(url.href,t('已复制分享链接','Share link copied'));
  });
  const examples = $$('.desk [data-example]');
  let selected = Math.max(0,examples.findIndex((el,i)=>String(i+1)===query.get('example')));
  const linkedPages = $$('.desk a[href^="workbench.html"],.pathway a[href^="workbench.html"],.pathway a[href="handbook.html"]').map(a=>[a,a.getAttribute('href')]);
  function linkToSource(i){
    for(const [a,original] of linkedPages){
      const [page,hash]=original.split('#');
      a.setAttribute('href',english()?page+'?from=en&example='+(i+1)+(hash?'#'+hash:''):original);
    }
  }
  function choose(i) {
    linkToSource(i);
    selected=i;
    examples.forEach((el,idx)=>el.setAttribute('aria-pressed',String(i===idx)));
    $$('.desk [data-result]').forEach(el=>{el.hidden = Number(el.dataset.result)!==i});
    $('.desk').dataset.active=String(i);
    update();
  }
  examples.forEach((el,i)=>el.addEventListener('click',()=>choose(i)));
  $('#brief-copy').addEventListener('click',()=>copy($('#briefs [data-result]:not([hidden]) .scope').innerText,t('交付说明已复制','Brief copied')));
  function update() {}
  $$('.desk a .en small, .routes-list a .en small').forEach(label=>{
    label.lang='en';
    label.textContent='(Chinese)';
    label.closest('a').hreflang='zh-CN';
  });
  $$('.topic-map a').forEach(a=>a.hreflang='zh-CN');
  $('.mast a.en-only[href="#guide-map"]').textContent='Contents';
  // Change text nodes only, so input values, option values and event handlers survive a language switch.
  const controlLabels = {};
  const localControls=[];
  for(const [selector,labels] of Object.entries(controlLabels)){
    $$(selector).forEach((el,i)=>{
      const node=[...el.childNodes].find(n=>n.nodeType===3 && n.data.trim());
      const text=Array.isArray(labels)?labels[i]:labels;
      if(!node || !text)return;
      const original=node.data;
      const lang=el.lang;
      localControls.push(()=>{
        node.data=t(original,text);
        el.lang=t(lang||'zh-CN','en');
      });
    });
  }
  const fieldHints = {};
  for(const [id,text] of Object.entries(fieldHints)){
    const el=document.getElementById(id);
    if(!el)continue;
    const original=el.placeholder, label=el.getAttribute('aria-label');
    localControls.push(()=>{
      el.placeholder=t(original,text);
      if(label!==null)el.setAttribute('aria-label',t(label,text));
      el.lang=t('zh-CN','en');
    });
  }
  function localize() {
    localControls.forEach(apply=>apply());
    if(!english()) readingNote.remove();
    document.title=t(title,'ChatGPT for client work · From request to deliverable');
    language.textContent=t('EN','中文');
    language.setAttribute('aria-label',t('EN · 切换为英文','中文 · Switch to Chinese'));
    $('#share-edition').setAttribute('aria-label',t('复制分享链接','Copy share link'));
    $('#manual-copy textarea').setAttribute('aria-label',t('手动复制内容','Text to copy'));
    menu.setAttribute('aria-label',t('主导航','Main navigation'));
    labelSections();
    scheduleReading();
    showMenu(false);
    if(english()) $('#guide-map').open=true;
    choose(selected);
  }
  language.addEventListener('click',()=>{
    const next=english()?'zh':'en';
    html.lang=next==='zh'?'zh-CN':'en';
    try {localStorage.setItem(langKey,next)} catch {}
    if (query.has('lang')) {
      const u=new URL(location.href);
      u.searchParams.delete('lang');
      try{history.replaceState(null,'',u.href)}catch{}
    }
    if (english()) {
      html.removeAttribute('data-reader');
      if (document.getElementById(location.hash.slice(1))?.closest('.full-book')) {
        try{history.replaceState(null,'',location.pathname+location.search)}catch{}
        $('#field-notes').scrollIntoView();
      }
    }
    localize();
  });
  localize();
  showLinkedChapter();
})();
