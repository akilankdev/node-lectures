const fs = require('fs');
const path = require('path');

//Creating a folder using fs
const folderPath = path.join(__dirname,'data');
console.log(fs.existsSync(folderPath));

//checks if it already exists
if(!fs.existsSync(folderPath)) {
  fs.mkdirSync(folderPath);
  console.log("Folder created");
}

//Creating a file inside a folder using fs

const filePath = path.join(folderPath,"example.txt");

fs.writeFileSync(filePath,"Hello from example.txt");

console.log("file created");

//Reading the content from the file

console.log("file content: ",fs.readFileSync(filePath,"utf-8"));

//Appending a new line text to that file

fs.appendFileSync(filePath,"\nThis is a new line text added using fs.");
console.log("New line added using fs");

//ASYNC way of doing fs operations
//ERROR callback is mandatory in async operations
//Create async file
const asyncFilePath = path.join(folderPath,'async-example.txt');
fs.writeFile(asyncFilePath,"Hello from file created using async",(err) => {
  if(err) throw err;
});

//Read file using async read
fs.readFile(asyncFilePath,"utf-8",(err,data) => {
  if(err) throw err;
  console.log("Async file content: ",data);
})

fs.appendFile(asyncFilePath,"\nThis is new line added to the async file",(err) => {
  if(err) throw err
})

fs.readFile(asyncFilePath,"utf-8",(err,data) => {
  if(err) throw err;
  console.log("Updated data: ",data);
})