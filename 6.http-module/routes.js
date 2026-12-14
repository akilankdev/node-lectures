const http = require('http');

const server = http.createServer((req,res) =>{
  
  const url = req.url;
  if(url === '/'){
    res.writeHead(200,{"content-type": "text/html"})
    res.end("<h1>Homepage<h1>");
  } else if(url === '/about') {
    res.writeHead(200,{"content-type": "text/plain"})
    res.end("<h1>About Page</h1>")
  } else if(url === '/projects') {
    res.writeHead(200,{"content-type": "text/plain"})
    res.end("Projects Page");
  } else {
    res.end(`${url} page cannot be found`);
  }

});

const PORT = 3000;
server.listen(PORT,() => {
  console.log(`The server is listening on port ${PORT}`);
})