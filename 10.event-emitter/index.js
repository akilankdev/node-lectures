const EventEmitter = require('events');
const firstEmitter = new EventEmitter();

//sets up a listener for the greet event that will be executed when it is triggered by emit.
firstEmitter.on("greet", (name) => {
  console.log(`Hello ${name}`);
});

//triggers the event using the event name.
firstEmitter.emit("greet","Akil");