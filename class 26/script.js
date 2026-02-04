// DATABASE


var tasks = [];

function renderTasks(){
    var taskList = document.getElementById('tasklist');
    taskList.innerHTML = "";

for(let i = 0; i < tasks.length; i++){
    var li = document.createElement('li');
    li.textContent = tasks[i];

    var deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function(index){
        return function(){
            deleteTask(index);
    };
     } (i);

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}
}

function addtask(){
    var input = document.getElementById('input-task');
    var taskText = input.value.trim();

    if(taskText === "") return;

    tasks.push(taskText);
    input.value = "";

    saveTasks();
    renderTasks();
}

function deleteTask(index){
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(){
    var savedTasks = localStorage.getItem("tasks");

    if(savedTasks){
        tasks = JSON.parse(savedTasks);
    }

renderTasks();
}

loadTasks();

