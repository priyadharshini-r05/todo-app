const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
addBtn.addEventListener("click", function(){
    const task = taskInput.value;
    const li = document.createElement("li");
    li.textContent = task;
    taskList.appendChild(li);
    li.addEventListener("click", function () {
        li.classList.toggle("done");
    })
    taskInput.value = "";
});