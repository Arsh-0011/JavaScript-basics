// Built in methods from JavaScript Object

const task = {id: 1, title: "Fix bug", priority: "high"};

Object.keys(task);  // [ 'id', 'title', 'priority' ]
Object.values(task); // [ 1, 'Fix bug', 'high' ]
Object.entries(task); // [ [ 'id', 1 ], [ 'title', 'Fix bug' ], [ 'priority', 'high' ] ]

// To iterate over the key value pairs of an object

Object.entries(task).forEach(([key,value]) =>{
    console.log(`${key}:${value}`);
})


// Object.assign(Target, source1,source2,..);
// The values are copied to the target object , so target===newObject reamins true
const newObject=Object.assign({},task);

// The property values inside the object changes if any other spread other used later in the declaractin contains the same property

// Object.freeze(objectName)
// 

Object.freeze(task) // Freeze the task object
// No new modifications can be made to Task object
// Shallow copy, the internal values of object type can still be modified. Use recursion to deepFreeze and avoid this

Object.isFrozen(task) // Returns true if the object is frozen. 


// Object.seal(objectName)
// No New keys can be added or removed. The current one can be modified

const user=Object.seal({name:"Arsh",age:25});
user.name=26; 

console.log(user.age);  // 25 