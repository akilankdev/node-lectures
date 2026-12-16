const myPromise = new Promise((resolve,reject) => {
  setTimeout(() =>{
    resolve({name: "Akil"});
  },2000);
}).then((result)=>{
  console.log(result);
  return {result: "success"}
})
.then((data) => {
  console.log(data);
})
.catch((err) =>{
  console.log("Error: ",err);
});
console.log(myPromise);