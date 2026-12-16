//A JavaScript callback is a function passed as an argument to another function, which is then executed (or "called back") at a later point in time to complete a specific task.
//Callback hell or Pyramid of doom.
const fs = require('fs');

console.log("start");
fs.writeFile("file.txt","I am playing a game",(err) => {
  if(err) throw err;
  console.log("File created");
  fs.readFile('file.txt',"utf-8",(err,data) =>{
    if(err) throw err;
    const modifiedData = data.toUpperCase();
    console.log("Modified Data: ",modifiedData);
    fs.writeFile("file2.txt",modifiedData,(err) => {
      if(err) throw err;
      console.log("File 2 created");
    });
  });
});
console.log("End");