const path = require('path');

//Returns absolute path of the currect directory that the file is in.
console.log("Dir Name: ",path.dirname(__filename));
//Returns the current file name only,not the absolute path
console.log("File Name: ",path.basename(__filename));

//Just joins the path
console.log("Relative path: ",path.join('/users','projec','docs','files'));
//Gets the absolute path and adds some more path to it.
console.log("Absolute path: ",path.resolve('users','documents','file.txt'));
//Extension of the current file.
console.log("File Extension: ",path.extname(__filename));