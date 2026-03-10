document.addEventListener("DOMContentLoaded", function () {
    
    const addButton = document.getElementById("add-task-btn");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    // Load tasks from local Storage
    function loadTasks() {
        const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");

        storedTasks.forEach(function(taskText) {
            addTask(taskText, false);
        });
    }

    // Function to add a task
    function addTask(taskText = null, save = true) {

        const text = taskText || taskInput.value.trim();

        if (text === "") {
            alert("Please enter a task.");
            return;
        }

        const li = document.createElement("li");
        li.textContent = text;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";

        removeButton.onclick = function () {
            taskList.removeChild(li);

            let storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
            storedTasks = storedTasks.filter(task => task !== text);

            localStorage.setItem("tasks", JSON.stringify(storedTasks));
        };

        li.appendChild(removeButton);
        taskList.appendChild(li);

        taskInput.value = "";

        if (save) {
            const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
            storedTasks.push(text);
            localStorage.setItem("tasks", JSON.stringify(storedTasks)) 
        }
     }
     
     addButton.addEventListener("click", addTask);
     
     taskInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            addTask();
        }
     });

     
     loadTasks();

    });