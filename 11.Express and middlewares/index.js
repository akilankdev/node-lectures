const express = require("express");

//Creates an express application
const app = express();
//Defines a route
app.get("/", (req, res) => {
  res.send("Hello from express");
});
app.get("/about", (req, res) => {
  res.send("About page");
});

const products = [
  {
    id: 1,
    label: "Earbuds",
  },
  {
    id: 2,
    label: "Shoes",
  },
  {
    id: 3,
    label: "Watches",
  },
];
//Getting all products Information
app.get("/products", (req, res) => {
  res.json(products);
});

//getting a specific product details using dynamic URL route
app.get("/product/:id", (req, res) => {
  //'Number' method converts the string id to integer type
  const productId = Number(req.params.id);
  //find returns the first product that gives the boolean value "true".
  const getSingleproduct = products.find((product) => product.id === productId);
  if(getSingleproduct) {
    //it will be undefined if it cant match any ids,then else block will run
    res.send(getSingleproduct);
  } else {
    res.status(404).json({
      message: "Product Not found. Try a different ID."});
  }
  
});

const PORT = 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${[PORT]}`);
});
