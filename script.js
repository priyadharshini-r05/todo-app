const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
addBtn.addEventListener("click", function(){
    const task = taskInput.value;
    const li = document.createElement("li");
    li.textContent = task;
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", function(e){
        e.stopPropagation();
        li.remove();
    });
    li.appendChild(delBtn);
    taskList.appendChild(li);
    li.addEventListener("click", function () {
        li.classList.toggle("done");
    })
    taskInput.value = "";
});