(function installLanguageAccess(){
 'use strict';
 const languages=['gl','es','en','ar','pt','fr','uk'];
 const names=['Galego (orixinal)','Castellano','English','العربية','Português','Français','Українська'];
 const copy={
  gl:['Accesibilidade lingüística','O galego é a lingua de comunicación de O Castiñeiro. Se precisas axuda para comprender a web, escolle unha lingua.','Idioma da consulta','Tradución orientativa da interface. As publicacións, documentos oficiais, algúns avisos e correos poden continuar en galego. Podes contactar coa ANPA na lingua que prefiras.','Cargando a tradución…','Non se puido cargar a tradución. Proba de novo.','A política de privacidade completa está no seu idioma orixinal. Para axuda coa súa comprensión, escribe á ANPA.'],
  es:['Accesibilidad lingüística','El gallego es la lengua de comunicación de O Castiñeiro. Si necesitas ayuda para comprender la web, elige una lengua.','Idioma de consulta','Traducción orientativa de la interfaz. Las publicaciones, documentos oficiales, algunos avisos y correos pueden seguir en gallego. Puedes contactar con la ANPA en la lengua que prefieras.','Cargando traducción…','No se pudo cargar la traducción. Inténtalo de nuevo.','La política de privacidad completa está en su lengua original. Si necesitas ayuda para comprenderla, escribe a la ANPA.'],
  en:['Language accessibility','Galician is the language of O Castiñeiro. If you need help understanding the website, choose a language.','Reading language','Guide translation of the interface. Posts, official documents, some messages and emails may remain in Galician. You can contact the association in your preferred language.','Loading translation…','The translation could not be loaded. Please try again.','The full privacy policy is in its original language. Contact the association if you need help understanding it.'],
  ar:['إتاحة اللغة','اللغة الغاليسية هي لغة التواصل في O Castiñeiro. إذا احتجت إلى مساعدة لفهم الموقع فاختر لغة.','لغة القراءة','ترجمة إرشادية لواجهة الموقع. قد تبقى المنشورات والوثائق الرسمية وبعض الإشعارات ورسائل البريد باللغة الغاليسية. يمكنك التواصل مع الجمعية باللغة التي تفضلها.','جارٍ تحميل الترجمة…','تعذر تحميل الترجمة. حاول مجددًا.','سياسة الخصوصية الكاملة بلغتها الأصلية. تواصل مع الجمعية إذا احتجت مساعدة في فهمها.'],
  pt:['Acessibilidade linguística','O galego é a língua de comunicação de O Castiñeiro. Se precisares de ajuda para compreender o site, escolhe uma língua.','Língua de consulta','Tradução orientativa da interface. As publicações, documentos oficiais, alguns avisos e e-mails podem continuar em galego. Podes contactar a ANPA na língua que preferires.','A carregar a tradução…','Não foi possível carregar a tradução. Tenta novamente.','A política de privacidade completa está na língua original. Se precisares de ajuda para a compreender, escreve à ANPA.'],
  fr:['Accessibilité linguistique','Le galicien est la langue de communication de O Castiñeiro. Si vous avez besoin d’aide pour comprendre le site, choisissez une langue.','Langue de consultation','Traduction indicative de l’interface. Les publications, documents officiels, certains avis et e-mails peuvent rester en galicien. Vous pouvez contacter l’association dans la langue de votre choix.','Chargement de la traduction…','La traduction n’a pas pu être chargée. Réessayez.','La politique de confidentialité complète est dans sa langue d’origine. Contactez l’association si vous avez besoin d’aide pour la comprendre.'],
  uk:['Мовна доступність','Галісійська — мова спілкування O Castiñeiro. Якщо вам потрібна допомога з розумінням сайту, оберіть мову.','Мова перегляду','Довідковий переклад інтерфейсу. Публікації, офіційні документи, деякі повідомлення й листи можуть залишатися галісійською. Ви можете звернутися до асоціації зручною мовою.','Завантаження перекладу…','Не вдалося завантажити переклад. Спробуйте ще раз.','Повна політика конфіденційності подана мовою оригіналу. Зверніться до асоціації, якщо потрібна допомога з її розумінням.']
 };
 const make=(tag,cls,value)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(value!==undefined)el.textContent=value;return el;};
 const root=document.documentElement;
 const privacy=location.pathname==='/privacidade.html';
 const style=make('style');
 style.textContent='.oc-lang{background:#0F3D32;color:#FFF8EC;border-top:1px solid #6B8C7A;padding:24px max(20px,calc((100% - 1180px)/2));font:14px/1.5 Arial,Helvetica,sans-serif;box-sizing:border-box}.oc-lang h2{color:#FFF8EC;font-size:17px;font-family:inherit;letter-spacing:normal;line-height:1.3;margin:0 0 7px}.oc-lang p{margin:0 0 10px;max-width:760px}.oc-lang .oc-lang-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:12px 0}.oc-lang label{font-weight:700;display:block;margin:0;color:#FFF8EC}.oc-lang select{font:inherit;background:#FFF8EC;color:#0F3D32;min-height:44px;max-width:100%;border:1px solid #B9C9BD;border-radius:4px;padding:8px 12px;width:auto;cursor:pointer}.oc-lang small{display:block;color:#DAE9DB;max-width:760px;font-size:12px;line-height:1.5}.oc-lang-status{font-size:13px;font-weight:700;color:#FFF8EC}.oc-lang-privacy{padding:14px;margin:15px 0;border:1px solid #0F3D32;background:#FFF8EC;color:#0F3D32;font:15px/1.5 Arial,Helvetica,sans-serif}.oc-lang-privacy a{color:inherit;text-decoration:underline}html[dir=rtl] .brand,html[dir=rtl] #hero-heading,html[dir=rtl] .socias-iban,html[dir=rtl] input[type=email],html[dir=rtl] input[type=tel]{direction:ltr;unicode-bidi:isolate}html[dir=rtl] .brand,html[dir=rtl] #hero-heading{ text-align:left }html[dir=rtl] .form-status{overflow-wrap:anywhere}html[dir=rtl] .oc-lang select{direction:auto}';
 document.head.append(style);
 const panel=make('section','oc-lang');panel.id='accesibilidade-linguistica';panel.setAttribute('aria-labelledby','oc-lang-title');panel.dataset.noTranslate='true';
 const heading=make('h2','',copy.gl[0]);heading.id='oc-lang-title';
 const intro=make('p','',copy.gl[1]);
 const row=make('div','oc-lang-row');const icon=make('span','','◎');icon.setAttribute('aria-hidden','true');
 const label=make('label','',copy.gl[2]);label.htmlFor='oc-lang-select';
 const select=make('select');select.id='oc-lang-select';
 for(let i=0;i<languages.length;i++){const o=make('option','',names[i]);o.value=languages[i];o.lang=languages[i];if(languages[i]==='ar')o.dir='rtl';select.append(o);}
 row.append(icon,label,select);
 const hint=make('small','',copy.gl[3]);hint.id='oc-lang-hint';select.setAttribute('aria-describedby',hint.id);
 const status=make('p','oc-lang-status','');status.setAttribute('role','status');
 const languageBlock=make('div','oc-language-block');
 languageBlock.append(heading,intro,row,hint,status);
 panel.append(languageBlock);
 const footer=document.querySelector('footer');
 if(footer)footer.after(panel);else document.body.append(panel);

 // Compartir a dirección pública literal, sen depender do formato do navegador.
 const shareUrl='https://ocastiñeiro.gal';
 const shareCopy={
  gl:['Comparte a nosa web','Copiar ligazón','Ligazón copiada.','Selecciona e copia a ligazón.'],
  es:['Comparte nuestra web','Copiar enlace','Enlace copiado.','Selecciona y copia el enlace.'],
  en:['Share our website','Copy link','Link copied.','Select and copy the link.'],
  ar:['شارك موقعنا','نسخ الرابط','تم نسخ الرابط.','حدّد الرابط وانسخه.'],
  pt:['Partilha o nosso site','Copiar ligação','Ligação copiada.','Seleciona e copia a ligação.'],
  fr:['Partagez notre site','Copier le lien','Lien copié.','Sélectionnez et copiez le lien.'],
  uk:['Поділіться нашим сайтом','Копіювати посилання','Посилання скопійовано.','Виберіть і скопіюйте посилання.']
 };
 style.textContent+='.oc-lang{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start;gap:clamp(20px,4vw,48px);padding-top:30px;padding-bottom:30px}.oc-language-block{min-width:0;padding:8px 0}.oc-share{min-width:0;background:#F7EFE2;color:#0F3D32;padding:20px 22px;border:1px solid #D6D4BE;box-sizing:border-box}.oc-lang .oc-share h2{color:#0F3D32;font:900 clamp(24px,3vw,34px)/1.08 Georgia,serif;letter-spacing:-.025em;margin:0 0 9px}.oc-share .oc-share-intro{font-size:14px;line-height:1.5;margin:0 0 15px}.oc-lang .oc-share label{color:#0F3D32}.oc-share .oc-share-status{color:#0F3D32}.oc-share .oc-share-status:empty,.oc-language-block .oc-lang-status:empty{display:none}@media(max-width:740px){.oc-lang{grid-template-columns:minmax(0,1fr);gap:22px;padding-bottom:72px}.oc-share{padding:18px}.oc-language-block{padding:0}}.oc-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px}.oc-share input{font:inherit;color:#0F3D32;background:#FFF8EC;border:1px solid #657C6E;border-radius:4px;padding:8px 10px;min-height:44px;flex:1 1 175px;width:175px;max-width:100%;min-width:0;box-sizing:border-box}.oc-share button{font:inherit;font-weight:700;color:#FFF8EC;background:#0F3D32;border:1px solid #0F3D32;border-radius:4px;padding:8px 14px;min-height:44px;cursor:pointer;max-width:100%}.oc-share button:hover{background:#087248}.oc-share button:focus-visible,.oc-share input:focus-visible{outline:2px solid #f4ce75;outline-offset:3px}.oc-share-status{min-height:0;margin:6px 0 0!important;font-size:12px}';
 const share=make('div','oc-share');share.dataset.noTranslate='true';
 const shareIntroCopy={
  gl:'Fai que O Castiñeiro chegue a máis familias. Comparte a ligazón!',
  es:'Haz que O Castiñeiro llegue a más familias. ¡Comparte el enlace!',
  en:'Help O Castiñeiro reach more families. Share the link!',
  ar:'ساعد O Castiñeiro على الوصول إلى مزيد من العائلات. شارك الرابط!',
  pt:'Ajuda O Castiñeiro a chegar a mais famílias. Partilha a ligação!',
  fr:'Aidez O Castiñeiro à toucher plus de familles. Partagez le lien !',
  uk:'Допоможіть O Castiñeiro охопити більше родин. Поділіться посиланням!'
 };
 const shareLabel=make('h2','',shareCopy.gl[0]+'!');shareLabel.id='oc-share-title';
 const shareIntro=make('p','oc-share-intro',shareIntroCopy.gl);
 const shareRow=make('div','oc-share-row');
 const shareInput=make('input');shareInput.id='oc-share-url';shareInput.type='text';shareInput.readOnly=true;shareInput.value=shareUrl;shareInput.dir='ltr';shareInput.setAttribute('aria-labelledby','oc-share-title');
 const shareButton=make('button','',shareCopy.gl[1]);shareButton.type='button';
 const shareStatus=make('p','oc-share-status','');shareStatus.setAttribute('role','status');
 shareRow.append(shareInput,shareButton);share.append(shareLabel,shareIntro,shareRow,shareStatus);panel.prepend(share);
 function shareText(lang){const t=shareCopy[lang]||shareCopy.gl;shareLabel.textContent=lang==='ar'?t[0]+'!':lang==='es'?'¡'+t[0]+'!':lang==='fr'?t[0]+' !':t[0]+'!';shareIntro.textContent=shareIntroCopy[lang]||shareIntroCopy.gl;shareButton.textContent=t[1];shareStatus.textContent='';}
 shareInput.addEventListener('focus',()=>shareInput.select());
 shareButton.addEventListener('click',async()=>{
  const t=shareCopy[root.lang]||shareCopy.gl;
  try{await navigator.clipboard.writeText(shareUrl);shareStatus.textContent=t[2];}
  catch{shareInput.focus();shareInput.select();shareStatus.textContent=t[3];}
 });
 let privacyNote=null;
 if(privacy){
  const main=document.querySelector('main');
  if(main){main.lang='gl';main.dir='ltr';main.dataset.noTranslate='true';privacyNote=make('aside','oc-lang-privacy');privacyNote.dataset.noTranslate='true';privacyNote.hidden=true;main.before(privacyNote);}
 }
 const brand='.brand,#hero-heading,#dem-home-title,#demPromoTitle,.brand-name,.brand-descr';
 document.querySelectorAll(brand).forEach(el=>{el.lang='gl';el.dir='ltr';});
 const ignored='script,style,noscript,svg,textarea,[contenteditable=true],[data-no-translate],'+brand;
 const protectedContent='#artigoEscollido,#listado .card-body h3,#listado .card-body > p,#grid article h3,#grid article > p,.idea-grid .idea-card h3,.idea-grid .idea-card p,#axudasList h3,#axudasList .help-card > p';
 const originals=new WeakMap(),attrs=new WeakMap();
 let dictionary=null,loading=null,current='gl',sequence=0,frame=0;
 const normal=s=>s.trim().replace(/\s+/g,' ');
 const exactBrand=new Set(['O Castiñeiro','ASOCIACIÓN DE FAMILIAS','Falamos,','escoitamos,','facemos.','Falamos · Escoitamos · Facemos','De man en man','De man en man.','O Castiñeiro · De man en man','← O Castiñeiro','Asociación de familias · CEIP Eladia Mariño · Cabanas','Compartimos · Reutilizamos · Coidamos']);
 const glMonths=['xaneiro','febreiro','marzo','abril','maio','xuño','xullo','agosto','setembro','outubro','novembro','decembro'];
 const locales={es:'es-ES',en:'en-GB',ar:'ar',pt:'pt-PT',fr:'fr-FR',uk:'uk-UA'};
 const at={es:' a las ',en:' at ',ar:' الساعة ',pt:' às ',fr:' à ',uk:' о '};
 function translate(s,lang){
  if(lang==='gl')return s;
  const key=normal(s);if(!key||exactBrand.has(key))return s;
  let value=dictionary&&Object.hasOwn(dictionary,key)?dictionary[key][languages.indexOf(lang)-1]:null;
  if(!value&&key==='· Local da ANPA'&&dictionary?.['Local da ANPA'])value='· '+dictionary['Local da ANPA'][languages.indexOf(lang)-1];
  if(!value){
   const date=key.match(/^(?:domingo|luns|martes|mércores|xoves|venres|sábado), (\d{1,2}) de ([a-zñ]+) de (\d{4}) ás (\d{2}:\d{2}) h$/);
   if(date&&glMonths.includes(date[2]))try{value=new Intl.DateTimeFormat(locales[lang],{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(+date[3],glMonths.indexOf(date[2]),+date[1])))+at[lang]+date[4]+' h';}catch{}
  }
  if(!value)return s;
  return (s.match(/^\s*/)?.[0]||'')+value+(s.match(/\s*$/)?.[0]||'');
 }
 function allowed(el){return el&&!el.closest(ignored)&&!el.closest(protectedContent);}
 function textNode(n,lang){
  const el=n.parentElement;if(!allowed(el)||!n.nodeValue||!normal(n.nodeValue))return;
  let record=originals.get(n);
  if(!record||n.nodeValue!==record.last)record={original:n.nodeValue,last:n.nodeValue};
  const next=translate(record.original,lang);
  // An option without a value attribute uses its visible text as the submitted value.
  // Freeze the original value before changing the label, so the existing forms keep working.
  if(next!==n.nodeValue&&el.tagName==='OPTION'&&!el.hasAttribute('value'))el.setAttribute('value',el.value);
  if(next!==n.nodeValue)n.nodeValue=next;
  record.last=next;originals.set(n,record);
 }
 function attr(el,key,lang){
  if(!allowed(el))return;
  let state=attrs.get(el);if(!state){state={};attrs.set(el,state);}
  const v=el.getAttribute(key);if(v===null)return;
  let record=state[key];if(!record||record.last!==v)record={original:v,last:v};
  const next=translate(record.original,lang);
  if(next!==v)el.setAttribute(key,next);
  record.last=next;state[key]=record;
 }
 function watch(){observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title']});}
 function apply(){
  observer.disconnect();
  try{
   const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
   while((n=walker.nextNode()))textNode(n,current);
   for(const el of document.querySelectorAll('[placeholder],[aria-label],[title]'))for(const k of ['placeholder','aria-label','title'])if(el.hasAttribute(k))attr(el,k,current);
  }finally{if(current!=='gl')watch();}
 }
 const observer=new MutationObserver(()=>{if(current==='gl'||frame)return;frame=requestAnimationFrame(()=>{frame=0;apply();});});
 function panelText(lang){
  shareText(lang);
  const t=copy[lang];panel.lang=lang;panel.dir=lang==='ar'?'rtl':'ltr';heading.textContent=t[0];intro.textContent=t[1];label.textContent=t[2];hint.textContent=t[3];status.textContent='';
  if(privacyNote){privacyNote.hidden=lang==='gl';privacyNote.lang=lang;privacyNote.dir=lang==='ar'?'rtl':'ltr';privacyNote.replaceChildren(document.createTextNode(t[6]+' '));const mail=make('a','','anpa.o.castineiro@gmail.com');mail.href='mailto:anpa.o.castineiro@gmail.com';mail.dir='ltr';privacyNote.append(mail);}
 }
 async function load(){
  if(dictionary)return;
  if(!loading)loading=Promise.all(['ui','content','extra'].map(n=>fetch('/assets/i18n-'+n+'.json',{credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('translation');return r.json();}))).then(parts=>{dictionary=Object.assign(Object.create(null),...parts);}).finally(()=>{loading=null;});
  await loading;
 }
 async function selectLanguage(lang){
  if(!languages.includes(lang))lang='gl';
  const id=++sequence;
  if(lang!=='gl'){
   status.textContent=copy[lang][4];select.setAttribute('aria-busy','true');
   try{await load();}catch{if(id===sequence){select.value=current;status.textContent=copy[lang][5];select.removeAttribute('aria-busy');}return;}
  }
  if(id!==sequence)return;
  current=lang;root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr';
  select.value=lang;select.removeAttribute('aria-busy');panelText(lang);
  try{sessionStorage.setItem('oc-language',lang);}catch{}
  apply();
 }
 select.addEventListener('change',()=>selectLanguage(select.value));
 let initial='gl';try{initial=sessionStorage.getItem('oc-language')||'gl';}catch{}
 if(languages.includes(initial)&&initial!=='gl'){select.value=initial;selectLanguage(initial);}
})();
