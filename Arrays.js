// let arr = [1, 2, 3, 4, 5];

// arr.push(6);
// arr.pop();
// arr.unshift(0);
// arr.shift();

// console.log(arr);  // What is arr now?

// // const tasks = [
// //     {id: 1, title: "Fix bug", priority: "high", completed: false},
// //     {id: 2, title: "Write tests", priority: "medium", completed: true},
// //     {id: 3, title: "Deploy app", priority: "high", completed: false},
// //     {id: 4, title: "Update docs", priority: "low", completed: true},
// //     {id: 5, title: "Code review", priority: "medium", completed: false}
// // ];

// const result=tasks.filter(current=> current.completed==false).map(current=> current.title.toUpperCase());


// const numbers = [3, 1, 4, 1, 5, 9, 2, 6];
// const max = numbers.reduce((acc, current) => acc = current>acc ? current: acc);

// console.log(max);


// // Incorrect 
// tasks.filter(current => current.completed===false).sort((a,b)=> a.daysUntilDue-b.daysUntilDue).map(current=>{
//     {
//         current.title,
//         current.daysUntilDue
//     }
// });

// tasks.filter(current => current.completed===false).sort((a,b)=> a.daysUntilDue-b.daysUntilDue).map(current => (
//      { title: current.title, daysUntilDue: current.daysUntilDue })
// );


const tasks = [
    {id: 1, title: "Fix bug", priority: "high"},
    {id: 2, title: "Write tests", priority: "medium"},
];

// const [{title: firstTitle}, {title: secondTitle}] = tasks;
// console.log(firstTitle);   // ?
// console.log(secondTitle);  // ?

// const {id, ...rest} = tasks[0];
// console.log(id);    // ?
// console.log(rest);  // ?


function formatTask({id,title,priority="medium",completed=false,daysUntilDue}) {
    return `[${id}] ${title} | Priority: ${priority} | Due in: ${daysUntilDue} days | ${completed ? "✅ Done" : "⏳ Pending"}`;
};

const task = {id: 1, title: "Fix bug", priority: "high", completed: false, daysUntilDue: 2};
console.log(formatTask(task));
// "[1] Fix bug | Priority: high | Due in: 2 days | ⏳ Pending"

// tasks.reduce((acc,item)=>{},)


const numbers = [10, 2, 5, 1];
const sorted = numbers.sort();
console.log(sorted);