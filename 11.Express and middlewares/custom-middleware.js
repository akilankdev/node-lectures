const express = require('express');
const app = express();

function timeStampLogger(req,res,next) {
  // - toString() → Local timezone.
// - toISOString() → UTC timezone.
  const timeStamp = new Date().toString();
  console.log(`Request made on ${timeStamp} from URL ${req.url} using ${req.method} Method`);
  next();
}

app.use(timeStampLogger);

app.get('/',(req,res) => {
  res.send("Home page");
})

app.get('/about',(req,res) => {
  res.send("About page");
})

app.listen(3000,()=> {
  console.log("server running on 3000");
})