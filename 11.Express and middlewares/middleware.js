const express = require('express');
const app = express();

// Middleware Function that executes during the request-response cycle
function myMiddleware(req,res,next) {
  console.log("Middleware is called");
  //next() Passes control to the next middleware or handler
  // res.send("Hi");
  next();
}

// app.use() Registers middleware in an Express application,this will be called everytime a req is made from client
app.use(myMiddleware);

app.get('/',(req,res) => {
  res.send("H0me page");
})

app.listen(3000,()=> {
  console.log("server running on port 3000");
})