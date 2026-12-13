const http=require('node:http'), fs=require('node:fs')
const types={'/':'text/html','/style.css':'text/css','/icons.js':'text/javascript','/os.js':'text/javascript','/wall.js':'text/javascript','/folder.svg':'image/svg+xml'}
http.createServer((req,res)=>{
 const path=req.url.split('?')[0]
 if(!Object.hasOwn(types,path)){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',types[path]+'; charset=utf-8')
 res.end(fs.readFileSync(__dirname+(path==='/'?'/index.html':path)))
}).listen(8798,'127.0.0.1')

