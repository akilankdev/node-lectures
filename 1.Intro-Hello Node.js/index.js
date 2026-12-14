console.log("Hello Node.js");

const arr = [10,20,30];

console.log("Array: ",arr);

setTimeout(() => {
  console.log("This line will be executed after 2 seconds");
},2000);

console.log("Last line of sync code");
