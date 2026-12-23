import {readdir,readFile,writeFile,mkdir,cp,rm} from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd(),out=path.join(root,'dist');
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const name of ['index.html','iniciativas.html','intercambio.html','privacidade.html','__forms.html'])await cp(path.join(root,name),path.join(out,name));
for(const folder of ['assets','admin'])await cp(path.join(root,folder),path.join(out,folder),{recursive:true});
 // A interface de accesibilidade lingüística está en ficheiros estáticos propios.
 // Non se introduce no ficheiro técnico dos formularios, nin no CMS.
 for(const name of ['index.html','iniciativas.html','intercambio.html','privacidade.html']){
   const target=path.join(out,name),html=await readFile(target,'utf8');
   if(!/<\/body>/i.test(html))throw Error('Páxina sen peche do body: '+name);
   await writeFile(target,html.replace(/<\/body>/i,'<style>body:has(> #nl-badge-frame){position:relative}body:has(> #nl-badge-frame) .oc-lang{padding-bottom:calc(95px + env(safe-area-inset-bottom,0px))}body > #nl-badge-frame{position:absolute!important;z-index:40!important;right:50%!important;transform:translateX(50%);max-width:100%}body > #nl-badge-frame[style*="height: 64px"]{transform:translateX(50%) scale(.75);filter:hue-rotate(-43deg) saturate(.85) brightness(1.35)}@supports (left:anchor(center)){body:has(> #nl-badge-frame) .oc-share{anchor-name:--share;margin-bottom:54px}body:has(> #nl-badge-frame) .oc-lang{padding-bottom:calc(76px + env(safe-area-inset-bottom,0px))}@media(max-width:379px){body:has(> #nl-badge-frame) .oc-lang{padding-bottom:calc(142px + env(safe-area-inset-bottom,0px))}}body:has(.oc-share) > #nl-badge-frame{position-anchor:--share;right:auto!important;left:anchor(center)!important;bottom:calc(anchor(bottom) - 62px)!important;transform:translateX(-50%)}body:has(.oc-share) > #nl-badge-frame[style*="height: 64px"]{transform:translateX(-50%) scale(.75)}@media(max-width:850px){body:has(.oc-share) > #nl-badge-frame:not([style*="height: 64px"]){left:50%!important}}}</style><script src="/assets/i18n.js" defer></script>\n</body>'));
 }

async function readItems(folder){const dir=path.join(root,'content',folder);const files=(await readdir(dir)).filter(n=>n.endsWith('.json')).sort(),items=[];for(const file of files){const item=JSON.parse(await readFile(path.join(dir,file),'utf8'));if(item.publicado!==true)continue;item.id=file.replace(/\.json$/,'');items.push(item)}return items}
// Conservar só unha mostra ficticia por estado, sen confundir as demais coas propostas reais.
const exemplosVisibles=new Set([
  'espazos-de-sombra-no-patio',
  'convivencia-e-metodoloxias',
  'espazo-de-intercambio-de-libros',
  'exemplo-caixa-de-material-escolar'
]);
const items=(await readItems('iniciativas')).filter(item=>item.exemplo!==true||exemplosVisibles.has(item.id));
items.sort((a,b)=>String(b.data||'').localeCompare(String(a.data||'')));
const novas=await readItems('novas'),axenda=await readItems('axenda');
novas.sort((a,b)=>String(b.data).localeCompare(String(a.data)));axenda.sort((a,b)=>String(a.data).localeCompare(String(b.data)));
await mkdir(path.join(out,'content'),{recursive:true});
await writeFile(path.join(out,'content','ideas.json'),JSON.stringify({items},null,2)+'\n');
await writeFile(path.join(out,'content','actualidade.json'),JSON.stringify({novas,axenda},null,2)+'\n');
const axudas=(await readItems('axudas')).filter(x=>x.estado==='aberta'&&typeof x.titulo==='string'&&x.titulo.trim());
axudas.sort((a,b)=>String(a.data||'9999').localeCompare(String(b.data||'9999')));
await writeFile(path.join(out,'content','axudas.json'),JSON.stringify({items:axudas.map(({titulo,tipo,descripcion,detalle,tempo,data,hora,hora_fin,lugar,persoas,material,data_confirmada,imaxe,imaxe_alt})=>({titulo,tipo:['actividade_puntual','chamada_colaboracion','iniciativa','encontro','outra'].includes(tipo)?tipo:'chamada_colaboracion',descripcion,detalle:typeof detalle==='string'?detalle:'',tempo,data,data_confirmada:data_confirmada===true,persoas:typeof persoas==='string'?persoas:'',material:typeof material==='string'?material:'',hora:typeof hora==='string'?hora.trim():'',hora_fin:typeof hora_fin==='string'?hora_fin.trim():'',lugar,imaxe:typeof imaxe==='string'&&imaxe.startsWith('/assets/uploads/')&&!imaxe.includes('../')&&!imaxe.includes('\\')&&/\.(?:jpe?g|png|webp|gif)$/i.test(imaxe)?imaxe:'',imaxe_alt:typeof imaxe_alt==='string'?imaxe_alt:'',estado:'aberta',publicado:true}))},null,2)+'\n');
// Banco de intercambio gratuíto: publicacións aprobadas e sen ningún dato persoal.
// Selección estrita dos campos públicos para impedir exposicións accidentais.
const categoriasIntercambio=new Set(['libros','material','roupa','crianza','xoguetes','outros']);
const estadosIntercambio=new Set(['dispoñible','reservado']);
const intercambio=(await readItems('intercambio')).filter(x=>estadosIntercambio.has(x.estado)&&categoriasIntercambio.has(x.categoria)&&typeof x.titulo==='string'&&x.titulo.trim());
intercambio.sort((a,b)=>String(b.data||'').localeCompare(String(a.data||'')));
const fotoSegura=(v)=>typeof v==='string'&&/^\/assets\/uploads\/[^?#"'<>\\]+\.(?:jpe?g|png|webp)$/i.test(v)?v:'';
await writeFile(path.join(out,'content','intercambio.json'),JSON.stringify({
  items:intercambio.map(({id,titulo,categoria,descripcion,condicion,imaxe,imaxe_alt,data,estado,modalidade,referencia,exemplo})=>({
    id:String(id||''),titulo:String(titulo||'').trim(),categoria,descripcion:typeof descripcion==='string'?descripcion:'',
    condicion:typeof condicion==='string'?condicion:'',imaxe:fotoSegura(imaxe),
    imaxe_alt:typeof imaxe_alt==='string'?imaxe_alt:'',data:typeof data==='string'?data:'',
    estado,modalidade:['directa','local','ambas'].includes(modalidade)?modalidade:'directa',referencia:typeof referencia==='string'&&/^DEM-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(referencia)?referencia:'',exemplo:exemplo===true,publicado:true
  }))
},null,2)+'\n');
const categoriasTransparencia=new Set(['estatutos','actas','contas']);
const transparencia=(await readItems('transparencia')).filter(x=>categoriasTransparencia.has(x.categoria)&&typeof x.titulo==='string');
transparencia.sort((a,b)=>String(b.data||'').localeCompare(String(a.data||'')));
await writeFile(path.join(out,'content','transparencia.json'),JSON.stringify({items:transparencia.map(({titulo,categoria,data,resumo,contido,estado,resposta,documento,ligazon})=>({titulo,categoria,data,resumo,contido,estado,resposta,documento,ligazon}))},null,2)+'\n');
console.log('Compilación rematada: '+items.length+' iniciativas, '+novas.length+' novas, '+axenda.length+' actividades e '+transparencia.length+' publicacións de transparencia e '+intercambio.length+' artigos gratuítos.');
