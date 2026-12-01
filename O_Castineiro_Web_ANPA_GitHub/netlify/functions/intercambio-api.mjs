// Intermediario de De man en man: non transmite cookies, sesións nin cabeceiras de autenticación.
const UPSTREAM = 'https://script.google.com/macros/s/AKfycbylC-3d-If5qjY1lI3tu0Meh8jFkTlhbOwPxBfj491TdEn42nUbX4JTpCFTsouI-hCQ1A/exec';
const MAX_BODY = 60000;
const json = (body,status=200) => new Response(JSON.stringify(body),{status,headers:{
  'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'
}});
const fail = (status,message) => json({ok:false,message},status);
const publicKeys = ['id','referencia','titulo','categoria','condicion','descripcion','modalidade','estado','data','imaxe','imaxe_alt','imaxe_publica','publicado','exemplo'];
export default async function handler(request){
  const url = new URL(request.url);
  const target = new URL(UPSTREAM);
  const opts = {method:request.method,redirect:'follow',credentials:'omit',headers:{Accept:'application/json'},signal:AbortSignal.timeout(24000)};
  let mode;
  if(request.method==='GET'){
    const params=[...url.searchParams.entries()];
    if(params.length!==1||!['feed','capabilities'].includes(params[0][0])||params[0][1]!=='1') return fail(400,'Consulta non válida.');
    mode=params[0][0];target.searchParams.set(mode,'1');
  }else if(request.method==='POST'){
    if(url.search) return fail(400,'Solicitude non válida.');
    const origin=request.headers.get('origin');
    if(origin&&origin!==url.origin) return fail(403,'Orixe non permitida.');
    if(request.headers.get('sec-fetch-site')==='cross-site') return fail(403,'Orixe non permitida.');
    if(Number(request.headers.get('content-length')||0)>MAX_BODY) return fail(413,'Solicitude demasiado grande.');
    let body;
    try{
      const raw=await request.text();
      if(new TextEncoder().encode(raw).length>MAX_BODY) return fail(413,'Solicitude demasiado grande.');
      body=JSON.parse(raw);
      if(!body||typeof body!=='object'||Array.isArray(body)||!['oferta','interese','xestion'].includes(body.tipo)) return fail(400,'Solicitude non válida.');
    }catch{return fail(400,'Solicitude non válida.');}
    opts.headers['Content-Type']='text/plain;charset=UTF-8';opts.body=JSON.stringify(body);
    mode='write';
  }else return fail(405,'Método non permitido.');
  try{
    // fetch realiza os redireccionamentos de Google no servidor, nunca no navegador.
    const response=await fetch(target,opts);
    if(!response.ok||!response.headers.get('content-type')?.includes('json')) return fail(502,'O sistema de intercambio non respondeu correctamente. Revisa o taboleiro antes de repetir.');
    const result=await response.json();
    if(mode==='feed'){
      if(!Array.isArray(result?.items)) return fail(502,'Catálogo temporalmente non dispoñible.');
      return json({local:result?.local===true,items:result.items.filter(x=>x&&x.publicado===true&&['dispoñible','reservado'].includes(x.estado)).map(x=>Object.fromEntries(publicKeys.filter(k=>Object.hasOwn(x,k)).map(k=>[k,x[k]])))});
    }
    if(mode==='capabilities') return json({direct:result?.direct===true,version:Number(result?.version)||0,local:result?.local===true,moderacion:result?.moderacion===true});
    if(typeof result?.ok!=='boolean') return fail(502,'Non se puido confirmar o resultado. Revisa o taboleiro antes de repetir.');
    return json({ok:result.ok,message:typeof result.message==='string'?result.message:'Resultado recibido.'});
  }catch{return fail(502,'Non se puido confirmar o resultado. Revisa o taboleiro antes de repetir.');}
}
