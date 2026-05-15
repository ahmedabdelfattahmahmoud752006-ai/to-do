

let form = document.getElementById("form");
let list = document.getElementById("list");
let task = document.getElementById("task");


function saveTasks() {
    let tasks = [];
    let items = list.getElementsByTagName('li');
    for (let item of items) {
        const isChecked = item.classList.contains("chek");
        tasks.push({ text: item.textContent.replace('DeleteCheck', '').trim(), checked: isChecked });
    }
    localStorage.setItem('tasks', JSON.stringify(tasks));
}


function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    if (tasks) {
        tasks.forEach(function (taskObject) {
            addTaskToList(taskObject.text, taskObject.checked);
        });
    }
}


function addTaskToList(taskValue, isChecked = false) {
    let li = document.createElement('li');
    li.textContent = taskValue;
    if (isChecked) {
        li.classList.add("chek");
    }


    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    let checkBtn = document.createElement("button");
    checkBtn.textContent = "Check";
    checkBtn.classList.add("chek-btn");

    list.appendChild(li);
    li.appendChild(deleteBtn);
    li.appendChild(checkBtn);

    deleteBtn.addEventListener('click', function () {
        list.removeChild(li);
        saveTasks();
    });

    checkBtn.addEventListener('click', function () {
        li.classList.toggle("chek");
        saveTasks();
    });
}


loadTasks();

form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (task.value !== '') {
        addTaskToList(task.value);
        saveTasks();
        task.value = '';
    }
});
