#!/usr/bin/env node
// Tiny static server for local play: node tools/serve.js -> http://localhost:8080/game/
'use strict';
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png',
  '.json':'application/json','.webmanifest':'application/manifest+json','.md':'text/plain'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]);
  if(p.endsWith('/'))p+='index.html';
  const f=path.normalize(path.join(root,p));
  if(!f.startsWith(root)){res.writeHead(403);res.end();return;}
  fs.readFile(f,(err,data)=>{
    if(err){res.writeHead(404);res.end('404');return;}
    res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});
    res.end(data);});
}).listen(8080,()=>console.log('Serving at http://localhost:8080/game/'));
