function delayFn() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Promise resolved after 2 seconds");
    }, 2000);
  });
}

// An async function automatically returns a Promise.
// Returning a value fulfills that Promise, while throwing an error rejects it.
async function divide(a, b) {
    if (b === 0) {
      throw new Error("Cannot divide by zero");
    }
    else {
      return "result: "+ a/b;
  };
}

async function main() {
  try {
    console.log(await delayFn());
    console.log(await divide(10, 3));
    console.log("main function ends");
  } catch (err) {
    console.error(err);
  }
}
main();
