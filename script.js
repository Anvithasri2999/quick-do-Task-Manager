let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showTasks(filteredTasks = tasks){
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let completedCount = 0;

    filteredTasks.forEach((task,index)=>{
        if(task.completed) completedCount++;

        let li = document.createElement("li");

        li.classList.add(task.priority.toLowerCase());

        li.innerHTML = `
        <div>
        <span onclick="toggleTask(${index})" class="${task.completed ? 'completed' : ''}">
        ${task.text}
        </span>
        <br>
        <small>Due: ${task.date}</small>
        </div>

        <div>
        <button onclick="editTask(${index})">Edit</button>
        <button onclick="deleteTask(${index})">Delete</button>
        </div>
        `;

        list.appendChild(li);
    });

    document.getElementById("count").innerText =
    `Total: ${tasks.length} | Completed: ${completedCount}`;

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(){
    let text = document.getElementById("taskInput").value;
    let priority = document.getElementById("priority").value;
    let date = document.getElementById("dueDate").value;

    if(text === "") return;

    tasks.push({text, priority, date, completed:false});

    document.getElementById("taskInput").value="";
    showTasks();
}

function deleteTask(index){
    tasks.splice(index,1);
    showTasks();
}

function toggleTask(index){
    tasks[index].completed = !tasks[index].completed;
    showTasks();
}

function editTask(index){
    let newTask = prompt("Edit task:", tasks[index].text);
    if(newTask){
        tasks[index].text = newTask;
        showTasks();
    }
}

function clearTasks(){
    tasks=[];
    showTasks();
}

function searchTask(){
    let value = document.getElementById("search").value.toLowerCase();

    let filtered = tasks.filter(task =>
        task.text.toLowerCase().includes(value)
    );

    showTasks(filtered);
}

showTasks();