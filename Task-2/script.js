let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const taskList = document.getElementById("taskList");
const taskForm = document.getElementById("taskForm");
const ampmBtn = document.getElementById("ampmBtn");

let ampm = "AM";

ampmBtn.addEventListener("click", () => {
    ampm = ampm === "AM" ? "PM" : "AM";
    ampmBtn.textContent = ampm;
});

const hourSelect = document.getElementById("hour");
const minuteSelect = document.getElementById("minute");

for (let h = 1; h <= 12; h++) {
    let option = document.createElement("option");
    option.value = h;
    option.textContent = h;
    hourSelect.appendChild(option);
}

for (let m = 0; m < 60; m++) {
    let option = document.createElement("option");
    option.value = m.toString().padStart(2, "0");
    option.textContent = m.toString().padStart(2, "0");
    minuteSelect.appendChild(option);
}

function isOverdue(task) {
    if (!task.date || !task.time) return false;

    let [time, meridian] = task.time.split(" ");
    let [hour, minute] = time.split(":").map(Number);

    if (meridian === "PM" && hour !== 12) hour += 12;
    if (meridian === "AM" && hour === 12) hour = 0;

    let taskDateTime = new Date(task.date);
    taskDateTime.setHours(hour, minute, 0, 0);

    return new Date() > taskDateTime;
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

function displayTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        let taskDiv = document.createElement("div");
        taskDiv.className = "task";

        // Apply class logic
        if (task.completed) {
            taskDiv.classList.add("completed");
        } else if (isOverdue(task)) {
            taskDiv.classList.add("overdue");
        }

        taskDiv.innerHTML = `
          <div class="task-header">
            <h3>${task.title}</h3>
            <div class="btn-group">
              <button class="icon-btn tick-btn" onclick="toggleComplete(${index})">✔</button>
              <button class="icon-btn delete-btn" onclick="deleteTask(${index})">❌</button>
            </div>
          </div>
          <p>${task.description}</p>
          <small>📅 ${task.date} ⏰ ${task.time}</small>
        `;

        taskList.appendChild(taskDiv);
    });
}

function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const hour = document.getElementById("hour").value;
    const minute = document.getElementById("minute").value;

    if (!hour || !minute) {
        alert("Please select a valid time.");
        return;
    }

    const formattedTime = `${hour}:${minute} ${ampm}`;

    const newTask = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        date: document.getElementById("date").value,
        time: formattedTime,
        completed: false
    };

    tasks.push(newTask);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskForm.reset();
    ampm = "AM";
    ampmBtn.textContent = "AM";
    displayTasks();
});

displayTasks();

setInterval(displayTasks, 30000);