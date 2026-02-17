const calculateTaskPriority = (daysUntilDue, importance) => {
  if (daysUntilDue <= 1 && importance == "high") return "critical";
  else if (daysUntilDue <= 3 || importance == "high") return "urgent";
  else return "normal";
};

const validateTask = (id, title, completed = false, priority = "medium") => {
  if (typeof id !== "number" || id <= 0 || id % 1 !== 0) return false;

  console.log("Id is valid");

  if (!title || typeof title !== "string" || !title.trim()) return false;

  if (typeof completed !== "boolean") return false;

  console.log("Completed is valid");

  switch (priority) {
    case "low":
    case "medium":
    case "high":
      console.log("Priority is valid");
      return true;
    default:
      return false;
  }
};

const createTaskIdGenerator = () => {
  let id = 0;
  return function () {
    id++;
    return id;
  };
};

const formatTask = ({
  id,
  title,
  priority = "medium",
  completed = false,
  daysUntilDue,
}) => {
  return `[${id}] ${title} | Priority: ${priority} | Due in: ${daysUntilDue} days | ${completed ? "Done" : "Pending"}`;
};

class Task {
  constructor(id, title, priority, daysUntilDue) {
    this.id = id;
    this.title = title;
    this.priority = priority;
    this.daysUntilDue = daysUntilDue;
    this.completed = false;
    this.urgency = calculateTaskPriority(daysUntilDue, priority);
  }

  complete() {
    this.completed = true; // mark as complete
    return this;
  }

  updatePriority(newPriority) {
    this.priority = newPriority;
    this.urgency = calculateTaskPriority(this.daysUntilDue, newPriority);
    return this;
  }

  get isOverdue() {
    return this.daysUntilDue <= 0 && !this.completed;
    // Return true if daysUntilDue <= 0 and not completed
  }

  getInfo() {
    return formatTask(this);
    // Return formatted string using your formatTask function
  }

  static validate(id, title, priority, daysUntilDue) {
    // Use your validateTask function
    return validateTask(id, title, false, priority);
  }
}

class RecurringTask extends Task {
  constructor(id, title, priority, daysUntilDue, interval) {
    super(id, title, priority, daysUntilDue);
    this.interval = interval;
    this.lastCompleted = null;
  }
  complete() {
    // super.complete();
    this.lastCompleted = Date.now();
    this.daysUntilDue =
      this.interval === "daily" ? 1 : this.interval === "weekly" ? 7 : 30;
    this.urgency = calculateTaskPriority(this.daysUntilDue, this.priority);
    return this;
  }

  getNextDue() {
    return this.lastCompleted === null
      ? `Not Started`
      : `Next due in : ${this.daysUntilDue}`;
  }

  getInfo() {
    return `${super.getInfo()} | ${this.interval}`;
  }
}
class TaskManager {
  #tasks = []; // Private field (ES2022!)
  #idGenerator; // Private field

  constructor() {
    this.#idGenerator = createTaskIdGenerator();
  }

  addTask(title, priority, daysUntilDue) {
    let id = this.#idGenerator();
    let isValid = Task.validate(id, title, priority, daysUntilDue);
    if (isValid) {
      let t = new Task(id, title, priority, daysUntilDue);
      this.#tasks.push(t);
      return t;
    } else throw new Error("This task is not valid");
  }

  addRecurringTask(title, priority, daysUntilDue, interval) {
    let id = this.#idGenerator();
    let isValid = RecurringTask.validate(id, title, priority, daysUntilDue);
    if (isValid) {
      let rt = new RecurringTask(id, title, priority, daysUntilDue, interval);
      this.#tasks.push(rt);
      return rt;
    } else throw new Error("This task is not valid");
  }

  getTasks() {
    return [...this.#tasks];
  }

  completeTask(id) {
    this.#tasks.forEach((t) => {
      console.log(
        "Marking task with id" + id + "as completed ",
        "current task id " + t.id,
      );
      if (t.id === id) t.complete();
    });
    console.log(this.#tasks);
  }

  deleteTask(id) {
    this.#tasks = this.#tasks.filter((t) => t.id !== id);
  }

  getTasksByPriority(priority) {
    return this.#tasks.filter((t) => t.priority === priority);
  }

  getTasksByCompletedState() {
    return this.#tasks.filter((t) => t.completed);
  }
  getSummary() {
    return this.#tasks.reduce(
      (acc, task) => ({
        totalTasks: acc.totalTasks + 1,
        completedTasks: acc.completedTasks + (task.completed === true ? 1 : 0),
        highPriorityTask:
          acc.highPriorityTask + (task.priority === "high" ? 1 : 0),
        overdueTasks: acc.overdueTasks + (task.daysUntilDue <= 0 ? 1 : 0),
      }),
      {
        totalTasks: 0,
        completedTasks: 0,
        highPriorityTask: 0,
        overdueTasks: 0,
      },
    );
  }

  displayTasks() {
    // Use forEach and getInfo()
    this.#tasks.forEach((t) => {
      console.log(t.getInfo());
    });
  }

  findTask(id) {
    // Use find()
    return this.#tasks.find((t) => t.id === id);
  }
}

const renderTask = (tasks) => {
  const taskListElement = document.getElementById("task-list");
  taskListElement.innerHTML = "";
  taskListElement.addEventListener("click",(e)=>{
    e.stopPropagation();
    console.log(e.target.classList.value);
    if(e.target.classList.value.includes("btn-delete")){
      tManager.deleteTask(Number(e.target.getAttribute("data-taskId")));
    }else if(e.target.classList.value.includes("btn-complete")){
      tManager.completeTask(Number(e.target.getAttribute("data-taskId")));
    }
    else if(e.target.classList.value.includes("btn-edit")){
      tManager.editTask(e);
      let parent=e.target.parentNode.parentNode;
      let inputField=document.createElement("input");
      parent.replaceChild(inputField,parent.firstChild);

    }
  })

  tasks.forEach((task) => {
    //  Create a div element
    let taskItem = document.createElement("div");
    taskItem.classList.add(`task-item`);
    taskItem.classList.add(`${task.priority}`);
    if (task.completed) taskItem.classList.add(`completed`);

    let taskElement = document.createElement("div");
    taskElement.classList.add("task-info");

    // heading tag for title
    let titleElement = document.createElement("h3");
    titleElement.textContent = task.title;
    taskElement.appendChild(titleElement);

    // Priorirty tag
    let priorityElement = document.createElement("p");
    priorityElement.textContent = `Priority: ${task.priority}`;
    taskElement.appendChild(priorityElement);

    // Due Date Elementdata-taskId
    let dueDateElement = document.createElement("p");
    dueDateElement.textContent = `Due in: ${task.daysUntilDue} days`;
    taskElement.appendChild(dueDateElement);

    let urgencyBadge = document.createElement("div");
    urgencyBadge.textContent = task.urgency;
    urgencyBadge.classList.add("urgency-badge");
    urgencyBadge.classList.add(`${task.urgency}`);
    taskElement.appendChild(urgencyBadge);

    let taskActions = document.createElement("div");
    taskActions.classList.add("task-actions");

    let completedButton = document.createElement("button");
    completedButton.textContent = "Mark As Complete";
    completedButton.setAttribute("data-taskId", task.id);
    completedButton.classList.add("btn-complete");
    if (task.completed) completedButton.style.visibility = "hidden"; // Setting visibility to hidden if the task is already compelted
    taskActions.appendChild(completedButton);

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("btn-delete");
    deleteButton.setAttribute("data-taskId", task.id);
    taskActions.appendChild(deleteButton);

    if(!task.completed){
      let editButton=document.createElement("button");
      editButton.textContent="Edit";
      editButton.classList.add("btn-edit");
      taskActions.appendChild(editButton);
    }

    taskElement.appendChild(taskActions);

    taskItem.appendChild(taskElement);

    document.getElementById("task-list").appendChild(taskItem);
  });
  if (tasks.length === 0) {
    let noTaskElement = document.createElement("div");
    noTaskElement.id = "empty-state";
    noTaskElement.textContent = "No Tasks Yet!";
    taskListElement.appendChild(noTaskElement);
  }
};

const renderTaskByFilter = (filter) => {
  switch (filter) {
    case "high":
    case "medium":
    case "low":
      renderTask(tManager.getTasksByPriority(filter));
      break;
    case "completed":
      renderTask(tManager.getTasksByCompletedState());
      break;
    default:
      renderTask(tManager.getTasks());
  }
};

let tManager = null;

const updateStats = () => {
  let summary = tManager.getSummary();
  console.log("Summary:", summary);
  document.getElementById("stat-total").innerText = summary.totalTasks;
  document.getElementById("stat-completed").innerText = summary.completedTasks;
  document.getElementById("stat-incomplete").innerText =
    summary.totalTasks - summary.completedTasks;
  document.getElementById("stat-critical").innerText = summary.highPriorityTask;
};

const handleCompleteTask = (e) => {
  let taskId = e.target.getAttribute("data-taskId");
  tManager.completeTask(Number(taskId));
  renderTaskByFilter(activeFilter);
};

const addTask = () => {
  let task = {
    title: document.getElementById("task-title").value,
    priority: document.getElementById("task-priority").value,
    daysUntilDue: Number(document.getElementById("task-days").value),
  };
  tManager.addTask(task.title, task.priority, task.daysUntilDue);
  renderTaskByFilter(activeFilter);
  updateStats();
  clearInput();
};

const handleDeleteTask = (e) => {
  let taskId = e.target.getAttribute("data-taskId");
  tManager.deleteTask(Number(taskId));
  renderTaskByFilter(activeFilter);
  updateStats();
};

let activeFilter = "all";

document.querySelectorAll(".filter-btn").forEach((a) => {
  a.addEventListener("click", (e) => {
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");

    activeFilter = e.target.getAttribute("data-filter");
    renderTaskByFilter(activeFilter);
  });
});

const initialize = () => {
  if (tManager === null) {
    tManager = new TaskManager();
  }
  renderTaskByFilter(activeFilter);
  updateStats();
};

initialize();

document.querySelector("#task-title").addEventListener("keyup",(e)=>{
  if(e.target.id="task-title"){
    if(e.key==="Escape"){
      clearInput();
    }else if(e.key==="Enter"){
      addTask();
    }
  }
})

const clearInput=()=>{
  document.getElementById("task-title").value = "";
  document.getElementById("task-priority").value = "medium";
  document.getElementById("task-days").value = 0;
}