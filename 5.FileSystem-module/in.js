const fs = require("fs");
const path = require("path");

const folderPath = path.resolve("sample");

//If it already exist then dont create a folder
if (!fs.existsSync(folderPath)) {
  fs.mkdir(folderPath, (error) => {
    if (error) throw error;
  });
  console.log("folder created");
}

const filePath = path.resolve('sample','file.txt');
fs.writeFile(filePath,"ABCD EFGH",(err) => {
  if(err) throw err;
})
fs.readFile(filePath,'utf-8',(err,content) => {
  if(err) throw err;
  console.log("content:",content);
})

fs.writeFile(path.resolve('sample','file2.txt'),'This is file two',(err) =>{
  if(err) throw err;
});

//Lists files and folders inside a directory.
fs.readdir('./sample',(err,files) => {
  if(err) throw err;
  console.log(files);
})