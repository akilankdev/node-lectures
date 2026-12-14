const fs = require('fs').promises;
const path = require('path');

const folderPath = path.resolve('sample');
const filePath = path.resolve(folderPath,'file.txt');
const file2Path = path.resolve(folderPath,'file2.txt');

// create 'sample' folder
// create file1
// read file1
// create file2
// read file2
// read the files inside sample folder
// handle errors

function runFileTasks() {
  fs.mkdir(folderPath,{recursive: true})
    .then(() => {
      console.log("folder created");
      return fs.writeFile(filePath,"Hello this is from file one")
    })
    .then(() => {
      return fs.readFile(filePath,"utf-8")
    })
    .then((content) => {
      console.log("content of file1: ", content);
      return fs.writeFile(file2Path,"This is from file 2")
    })
    .then(() =>{
      return fs.readFile(file2Path,"utf-8")
    })
    .then((content) => {
      console.log("content of file2: ",content);
      return fs.readdir(folderPath)
    })
    .then((fileList) => {
      console.log("files inside sample: ", fileList);
    })
    .catch((error) => {
      console.error("Error occured: ",error.message);
    });
}

runFileTasks();