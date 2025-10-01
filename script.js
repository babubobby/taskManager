const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskTime = document.getElementById("taskTime");
const taskList = document.getElementById("taskList");

// Request Notification Permission
if ("Notification" in window && Notification.permission !== "granted") {
    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            console.log("Notifications allowed ✅");
        } else {
            console.log("Notifications denied ❌");
        }
    });
}

// Show Notification Function
function showNotification(taskName) {
    if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Task Reminder ⏰", {
            body: taskName,
            icon: "https://cdn-icons-png.flaticon.com/512/2942/2942926.png"
        });
    }
}



// Add Task
addBtn.addEventListener("click", addTask);

function addTask() {
    let text = taskInput.value.trim();
    let time = taskTime.value;

    if (!text) return;

    const li = document.createElement("li");
    li.innerHTML = `
        <span onclick="toggleComplete(this)">${text}</span>
        <small>${time ? "⏰ " + time : ""}</small>
        <span class="countdown"></span>
        <div>
            <button onclick="editTask(this)">Edit</button>
            <button onclick="deleteTask(this)">Delete</button>
        </div>
    `;
    taskList.appendChild(li);

    saveData();
    taskInput.value = "";
    taskTime.value = "";
}

// Toggle complete
function toggleComplete(span) {
    span.parentElement.classList.toggle("completed");
    saveData();
}

// Edit Task
function editTask(button) {
    let li = button.parentElement.parentElement;
    let span = li.querySelector("span");
    let small = li.querySelector("small");
    let countdown = li.querySelector(".countdown");

    let newText = prompt("Edit task:", span.textContent);
    let newTime = prompt("Edit time (yyyy-mm-ddThh:mm):", small.textContent.replace("⏰ ", ""));

    if (newText) span.textContent = newText;
    if (newTime) small.textContent = "⏰ " + newTime;

    countdown.textContent = ""; // reset countdown
    saveData();
}

// Delete Task
function deleteTask(button) {
    button.parentElement.parentElement.remove();
    saveData();
}

// Save to localStorage
function saveData() {
    localStorage.setItem("tasks", taskList.innerHTML);
}

// Load from localStorage
function loadData() {
    taskList.innerHTML = localStorage.getItem("tasks") || "";
}

window.onload = loadData;

// Notifications
function showNotification(taskName) {
    if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Task Reminder ⏰", {
            body: taskName,
            icon: "https://cdn-icons-png.flaticon.com/512/2942/2942926.png"
        });
    }
}

// Check tasks every 10 seconds
setInterval(() => {
    const tasks = document.querySelectorAll("#taskList li");
    const now = new Date();

    tasks.forEach(task => {
        const small = task.querySelector("small");
        if (!small) return;

        const timeText = small.textContent.replace("⏰ ", "");
        if (!timeText) return;

        const taskTime = new Date(timeText);
        const diff = taskTime - now;

        // Notify 1 minute before task
        if (diff > 0 && diff <= 60000 && !task.classList.contains("notified")) {
            showNotification(task.querySelector("span").textContent);
            task.classList.add("notified"); // prevent multiple notifications
        }
    });
}, 10000); // check every 10 seconds