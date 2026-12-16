const EventEmitter = require('events');

class CustomEmitter extends EventEmitter {
  constructor() {
    super();
  }
  greet(name) {
    this.emit('greeting',`Hello ${name}`);
  }
}

const myCustomEmitter = new CustomEmitter();

myCustomEmitter.on('greeting',(input) =>{
  console.log("Greetings: ",input);
});

myCustomEmitter.greet("Akil");

//Without using custom class for event emitter

const emitter = new EventEmitter();

const userName = "John";

emitter.on('login',(userName) => {
  console.log(`${userName} logged in successfully.`);
})

emitter.emit('login',userName);
emitter.emit('login',"Akil");