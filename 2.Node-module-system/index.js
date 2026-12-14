const {sum,sub,div} = require("./moduleOne");

try {
  console.log(div(10, 0));
} catch (error) {
  console.log(error.message);
}
console.log("FileName :",__dirname);
console.log(require);