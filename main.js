const http = require('http')
const server = http.createServer((req,res)=>{
   res.end("page renderd")   // output response 
})
server.listen(8080,()=>{
    console.log('server running')  //serve check
})
// node js server start 
