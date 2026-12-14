const fs = require("fs").promises;
const path = require("path");

const folderPath = path.resolve("sample");
const filePath = path.join(folderPath, "file1.txt");
const file2Path = path.join(folderPath, "file2.txt");

// create 'sample' folder
// create file1
// read file1
// create file2
// read file2
// read the files inside sample folder
// handle errors

async function runFileTasks() {
  try {
    //recursive: true create any missing parent folders along the path 
    // and not throw an error if the target folder already exists
    await fs.mkdir(folderPath, { recursive: true });
    console.log("folder created");

    await fs.writeFile(filePath, "file 1 content...");

    const content1 = await fs.readFile(filePath, "utf-8");
    console.log("Content of file 1: ", content1);

    await fs.writeFile(file2Path, "file 2 content ...");

    const content2 = await fs.readFile(file2Path, "utf-8");
    console.log("Content of file 2: ", content2);

    const filesList = await fs.readdir(folderPath);
    console.log("Files inside Sample: ", filesList);
  } catch (error) {
    console.error("Error occurred: ", error.message);
  }
}

runFileTasks();
