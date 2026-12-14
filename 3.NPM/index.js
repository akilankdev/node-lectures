const lodash = require('lodash');

const arr = ["akil","ryan","terry"];
const capitalize = lodash.map(arr,lodash.capitalize);
console.log(capitalize);
