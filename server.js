/ Cinema3D Studio — local Gradium bridge
// Node.js 18+; binds only to localhost. API key is held in memory, not written to disk.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const HOST = '127.0.0.1';
const PORT = 8787;
const HTML = path.join(__dirname, 'Cinema3D_Studio.html');
let gradiumKey = '';

function send(res, status, body, type='application/json; charset=utf-8') {
  res.writeHead(status, {'Content-Type': type, 'Cache-Control':'no-store'});
  res.end(type.startsWith('application/json') ? JSON.stringify(body) : body);
}
function readJson(req) {
  return new Promise((resolve,reject)=>{
    let raw=''; req.on('data',c=>{raw+=c;if(raw.length>2_000_000) reject(new Error('Requête trop volumineuse'));});
    req.on('end',()=>{try{resolve(JSON.parse(raw||'{}'))}catch{reject(new Error('JSON invalide'))}});
    req.on('error',reject);
  });
}
function localOnly(req,res) {
  const origin=req.headers.origin;
  if(origin && !['http://127.0.0.1:'+PORT, 'http://localhost:'+PORT].includes(origin)) {
    send(res,403,{detail:'Origine refusée. Ouvre le studio depuis le serveur local.'}); return false;
  }
  return true;
}
async function gradiumFetch(url, options={}) {
  if(!gradiumKey) throw new Error('Aucune clé Gradium validée. Colle ta clé puis clique sur Enregistrer.');
  return fetch(url,{...options,headers:{'x-api-key':gradiumKey,...(options.headers||{})}});
}
const server=http.createServer(async(req,res)=>{
  try {
    if(!localOnly(req,res)) return;
    const u=new URL(req.url,`http://${HOST}:${PORT}`);
    if(req.method==='GET' && u.pathname==='/health') return send(res,200,{ok:true,configured:!!gradiumKey});
    if(req.method==='GET' && u.pathname==='/') {
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
      return fs.createReadStream(HTML).pipe(res);
    }
    if(req.method==='POST' && u.pathname==='/api/config') {
      const data=await readJson(req);
      const candidate=String(data.apiKey||'').trim();
      if(data.provider!=='gradium') return send(res,400,{detail:'Seul Gradium est actuellement connecté.'});
      if(!candidate) return send(res,400,{detail:'Clé API manquante.'});
      const check=await fetch('https://api.gradium.ai/api/voices/?limit=1&include_catalog=true',{headers:{'x-api-key':candidate}});
      const body=await check.text();
      if(!check.ok) return send(res,check.status,{detail:`Gradium refuse la clé (HTTP ${check.status}) : ${body.slice(0,400)}`});
      let voices=[]; try{voices=JSON.parse(body)}catch{}
      if(!Array.isArray(voices)) return send(res,502,{detail:'Réponse inattendue de Gradium pendant la vérification.'});
      gradiumKey=candidate;
      return send(res,200,{ok:true,voiceCount:voices.length});
    }
    if(req.method==='GET' && u.pathname==='/api/gradium/voices') {
      const params=new URLSearchParams();
      for(const k of ['include_catalog','limit','skip','language','locale','gender','use_case']) if(u.searchParams.has(k)) params.set(k,u.searchParams.get(k));
      const upstream=await gradiumFetch('https://api.gradium.ai/api/voices/?'+params.toString());
      const body=await upstream.text();
      return send(res,upstream.status,body,'application/json; charset=utf-8');
    }
    if(req.method==='POST' && u.pathname==='/api/gradium/tts') {
      const data=await readJson(req);
      if(typeof data.text!=='string' || !data.text.trim()) return send(res,400,{detail:'Texte de narration vide.'});
      if(typeof data.voice_id!=='string' || !data.voice_id.trim()) return send(res,400,{detail:'Identifiant de voix manquant.'});
      const upstream=await gradiumFetch('https://api.gradium.ai/api/speech/tts',{
        method:'POST',
        headers:{'Content-Type':'application/json','Accept':'application/json'},
        body:JSON.stringify({text:data.text,voice_id:data.voice_id,output_format:data.output_format||'pcm',only_audio:false})
      });
      const bytes=Buffer.from(await upstream.arrayBuffer());
      res.writeHead(upstream.status,{
        'Content-Type':upstream.headers.get('content-type')||'application/octet-stream',
        'Cache-Control':'no-store'
      });
      return res.end(bytes);
    }
    return send(res,404,{detail:'Route locale inconnue.'});
  } catch(err) {
    return send(res,500,{detail:err.message||'Erreur du serveur local.'});
  }
});
server.listen(PORT,HOST,()=>console.log(`Cinema3D ouvert : http://${HOST}:${PORT}\nNe ferme pas cette fenêtre pendant la création des vidéos.`));
