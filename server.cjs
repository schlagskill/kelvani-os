const http=require('node:http'), fs=require('node:fs')
const types={'/':'text/html','/style.css':'text/css','/icons.js':'text/javascript','/os.js':'text/javascript','/wall.js':'text/javascript'}
http.createServer((req,res)=>{
 const path=req.url.split('?')[0]
 if(!Object.hasOwn(types,path)){res.writeHead(404);res.end();return}
 fs.readFile(__dirname+(path==='/'?'/index.html':path),(error,data)=>{
  if(error){
   res.writeHead(error.code==='ENOENT'?404:500)
   res.end()
   return
  }
  res.setHeader('Content-Type',types[path]+'; charset=utf-8')
  res.end(data)
 })
}).listen(8798,'127.0.0.1')

