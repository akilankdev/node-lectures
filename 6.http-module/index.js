const http = require('http');

const server = http.createServer((req,res) => {
  // 200 means the server successfully received and processed the client's request.
  //The Content-Type header tells the client what type of data the server is sending in its response.
  res.writeHead(200, {"Content-Type" : "text/plain"});
  res.end("hello from server");
})

const port = 3000;
server.listen(port,() => {
  console.log("Server listening on port 3000");
})

/* 
What happens when you execute this code?
Let's understand the complete execution flow.
1. Import HTTP module
   
   Node.js loads the built-in HTTP module.
2. Create the server
   
   http.createServer() creates the server and registers the request-handling callback.
3. Start listening
   
   server.listen(3000) starts the server on port 3000.
4. Client sends a request
   
   You open http://localhost:3000 in your browser. The browser sends an HTTP GET request.
5. Callback executes
   
   The server receives the request and executes the callback with req and res.
6. Server sends a response
   
   res.writeHead() sets the status and headers. res.end() sends the response body and completes the response.
7. Browser displays the result
   
   You see hello from server in your browser. */