const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function saveTasks() {
  const tasks = [];
  taskList.querySelectorAll("li").forEach(function (li) {
    tasks.push({
      text: li.firstChild.textContent,
      done: li.classList.contains("done"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(task) {
  const li = document.createElement("li");
  li.textContent = task;

  li.addEventListener("click", function () {
    li.classList.toggle("done");
    saveTasks();
  });

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    li.remove();
    saveTasks();
  });

  li.appendChild(delBtn);
  taskList.appendChild(li);
}

addBtn.addEventListener("click", function () {
  addTask(taskInput.value);
  taskInput.value = "";
  saveTasks();
});

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach(function (item) {
    addTask(item.text);
    if (item.done) {
      taskList.lastChild.classList.add("done");
    }
  });
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach(function (item) {
    addTask(item.text);
    if (item.done) {
      taskList.lastChild.classList.add("done");
    }
  });
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach(function (item) {
    addTask(item.text);
    if (item.done) {
      taskList.lastChild.classList.add("done");
    }
  });
}

function loadTask() {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    saved.forEach(function (item) {
        addTask(item.text);
        if(item.done) {
            taskList.lastChild.classList.add("done");
        } 
       });
}
loadTasks();