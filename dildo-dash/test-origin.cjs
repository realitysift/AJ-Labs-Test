'use strict';
// Temporary test origin. Only the exact game file is available, on loopback.
const http=require('node:http'),fs=require('node:fs'),{once}=require('node:events');
module.exports=async function testOrigin(){
  const game=fs.readFileSync(__dirname+'/Dildo-Dash.html');
  const server=http.createServer((req,res)=>{
    if(req.headers.host!==authority||req.method!=='GET'||req.url!=='/Dildo-Dash.html'){
      res.writeHead(404);res.end();return;
    }
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
    res.end(game);
  });
  const host='127.0.0.1';
  server.listen(0,host);
  await once(server,'listening');
  const authority=host+':'+server.address().port;
  return {url:'http://'+authority+'/Dildo-Dash.html',
    close:()=>new Promise(resolve=>server.close(resolve))};
};
