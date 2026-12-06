// Local preview only. Serve the public frontend files, never configuration or backups.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const publicFiles=['index.html','styles.css','script.js','avatar.svg','vendor/babel.js','vendor/react.js','vendor/react-dom.js','vendor/tailwind.js','vendor/chart.js','assets/amazon.ico','assets/infosys.webp','assets/microsoft.ico','assets/tcs.ico','assets/capgemini.svg','assets/cognizant.png'];
const files = {'/':'index.html',...Object.fromEntries(publicFiles.map(p=>['/'+p,p]))};
const mime = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.ico':'image/x-icon','.png':'image/png','.webp':'image/webp'};
const port = Number(process.env.PORT || 5173);
const server = http.createServer((req,res)=>{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
  let pathname;try{pathname=new URL(req.url,'http://localhost').pathname;}catch{res.writeHead(400);return res.end();}
  const file=files[pathname];if(!file){res.writeHead(404);return res.end('Not found');}
  fs.readFile(path.join(__dirname,file),(error,data)=>{
    if(error){res.writeHead(500);return res.end('Unable to load file');}
    res.writeHead(200,{'Content-Type':mime[path.extname(file)]+'; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    res.end(req.method==='HEAD'?undefined:data);
  });
});
server.on('error',error=>{console.error(error.code==='EADDRINUSE'?`Port ${port} is already in use. Close the earlier preview or set PORT to another number.`:error.message);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log(`CIMS preview: http://127.0.0.1:${port}`));
