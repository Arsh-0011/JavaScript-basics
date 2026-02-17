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

const validateTask = (id, title, completed = false, priority = "medium") => {
  // Remove !id, just check type and value
  if (typeof id !== "number" || id <= 0 || id % 1 !== 0) return false;

  // Your trim check is great!
  if (!title || typeof title !== "string" || !title.trim()) return false;

  // Perfect as-is
  if (typeof completed !== "boolean") return false;

  switch (priority) {
    case "low":
    case "medium":
    case "high":
      return true;
    default:
      return false;
  }
};

const calculateTaskPriority = (daysUntilDue, importance) => {
  if (daysUntilDue <= 1 && importance == "high") return "critical";
  else if (daysUntilDue <= 3 || importance == "high") return "urgent";
  else return "normal";
};

const countIncompleteTasks = (tasks) => {
  return tasks.filter((task) => task.completed === false).length;
};

const findFirstHighPriorityTask = (tasks) => {
  let highPriorityTask = null;

  for (let task of tasks) {
    if (task.priority === "high") {
      highPriorityTask = task;
      break;
    }
  }
  return highPriorityTask;
};

const analyzeTaskList = (tasks) => {
  let total = 0,
    completed = 0,
    incomplete = 0,
    critical = 0,
    urgent = 0;

  for (let task of tasks) {
    total++;
    completed += task.completed === true;
    incomplete += task.completed === false;

    // Calculate once, reuse
    const priority = calculateTaskPriority(task.daysUntilDue, task.priority);
    critical += priority === "critical";
    urgent += priority === "urgent";
  }

  return { total, completed, incomplete, critical, urgent };
};

const createTaskObject = (id, title, priority, daysUntilDue) => ({
  id,
  title,
  priority,
  daysUntilDue,
  completed: false,
  urgency: calculateTaskPriority(daysUntilDue, priority),
});

const createTaskIdGenerator = () => {
  let id = 0;
  return function () {
    id++;
    return id;
  };
};

const createTaskManager = () => {
  let tasks = [];
  let idGenerator = createTaskIdGenerator();

  return {
    addTask: function (title, priority, daysUntilDue) {
      // Create task with generated ID
      // Add to tasks array
      // Return the new task
      let task = createTaskObject(idGenerator(), title, priority, daysUntilDue);
      tasks.push(task);
      return task;
    },

    getTasks: function () {
      // Return all tasks
      return tasks;
    },

    getTasksByPriority: function (priority) {
      // Return filtered tasks
      return tasks.filter((current) => current.priority === priority);
    },

    markAsCompleted: function (task) {
      return {
        ...task,
        completed: true,
      };
    },

    completeTask: function (id) {
      // Find task and mark as completed
      tasks = tasks.map((current) =>
        current.id === id ? this.markAsCompleted(current) : current,
      );
    },

    getStats: function () {
      // Return statistics using analyzeTaskList
      return analyzeTaskList(this.getTasks());
    },
    getSummary: function () {
      return tasks.reduce(
        (acc, task) => ({
          totalTasks: acc.totalTasks + 1,
          completedTasks: acc.completeTask + task.completed === true ? 1 : 0,
          highPriorityTask:
            acc.highPriorityTask + task.priority === "high" ? 1 : 0,
          overdueTasks: acc.overdueTasks + task.daysUntilDue <= 0 ? 1 : 0,
          // acc starts as {totalTasks:0, completedTasks:0, highPriorityTasks:0, overdueTasks:0}
          // For each task, increment the right counters
          // Return updated acc
        }),
        {
          totalTasks: 0,
          completedTasks: 0,
          highPriorityTasks: 0,
          overdueTasks: 0,
        },
      );
    },
    getTasksSortedByDue: function () {
      // Hint: spread first, then sort!
      return [...tasks].sort((a, b) => a.daysUntilDue - b.daysUntilDue);
    },
    addMultipleTasks: function (newTasks) {
      // considering newTasks contains a valid task list.

      tasks.push(...newTasks);
    },
  };
};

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
      if (t.id === id) t.complete();
    });
  }

  getTasksByPriority(priority) {
    return this.#tasks.filter((t) => t.priority === priority);
  }

  getSummary() {
    return this.#tasks.reduce(
      (acc, task) => ({
        totalTasks: acc.totalTasks + 1,
        completedTasks: acc.completedTasks + (task.completed === true ? 1 : 0),
        highPriorityTask:
          acc.highPriorityTasks + (task.priority === "high" ? 1 : 0),
        overdueTasks: acc.overdueTasks + (task.daysUntilDue <= 0 ? 1 : 0),
      }),
      {
        totalTasks: 0,
        completedTasks: 0,
        highPriorityTasks: 0,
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

const formatTask = ({
  id,
  title,
  priority = "medium",
  completed = false,
  daysUntilDue,
}) => {
  return `[${id}] ${title} | Priority: ${priority} | Due in: ${daysUntilDue} days | ${completed ? "Done" : "Pending"}`;
};

const manager = new TaskManager();
manager.addTask("Fix bug", "high", 1);
manager.addRecurringTask("Daily Standup", "high", 0, "daily");

// console.log(manager.#tasks);  // SyntaxError! Truly private!
manager.displayTasks();
console.log(manager.getSummary());
