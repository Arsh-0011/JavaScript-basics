// In JavaScript: objects inherit from other objects (prototypes)

const animal = {
    breathe() {
        return "Breathing...";
    }
};

const dog = {
    bark() {
        return "Woof!";
    }
};

// Set animal as prototype of dog
Object.setPrototypeOf(dog, animal);

dog.bark();     // "Woof!" - own method
dog.breathe();  // "Breathing..." - inherited from prototype!

// When accessing dog.breathe():
// 1. Look in dog object → not found
// 2. Look in dog's prototype (animal) → exists
// 3. If not found, look in animal's prototype (Object.prototype)
// 4. If not found, return undefined

// Every object's chain ends at Object.prototype
console.log("Object.getPrototypeOf(animal) === Object.prototype" + Object.getPrototypeOf(animal) === Object.prototype); // true

// Constructor function (capitalize by convention)
function Task(id, title, priority) {
    this.id = id;
    this.title = title;
    this.priority = priority;
    this.completed = false;
}

// Add methods to prototype (shared across all instances!)
Task.prototype.complete = function() {
    this.completed = true;
};

Task.prototype.getInfo = function() {
    return `[${this.id}] ${this.title}`;
};

// Create instances with 'new'
const task1 = new Task(1, "Fix bug", "high");
const task2 = new Task(2, "Write tests", "medium");

task1.complete();
console.log("task1.completed ", task1.completed);  // true
console.log("task2.completed ", task2.completed);  // false - separate instance!
console.log("typeof(task1) "+typeof(task1));

console.log("task1 instanceof Task ",task1 instanceof Task);


// Both share the same prototype methods
console.log("task1.getInfo === task2.getInfo " , task1.getInfo === task2.getInfo);  // true! Same function reference