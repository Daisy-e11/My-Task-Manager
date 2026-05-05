let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// 🔔 Bildirim izni iste
Notification.requestPermission();

function addTask() {
  let input = document.querySelector("input[type='text']");
  let timeInput = document.querySelector("input[type='time']");

  let taskText = input.value;
  let taskTime = timeInput.value;

  if (taskText === "") {
    alert("Görev yaz!");
    return;
  }

  let task = {
    text: taskText,
    time: taskTime,
    done: false
  };

  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTasks();

  input.value = "";
  timeInput.value = "";
}

function displayTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = task.text + (task.time ? " - " + task.time : "");

    // ✔ Tamamlandı özelliği
    if (task.done) {
      span.style.textDecoration = "line-through";
      span.style.opacity = "0.5";
    }

    span.onclick = function() {
      task.done = !task.done;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      displayTasks();
    };

    // 🗑 Silme butonu
    let btn = document.createElement("button");
    btn.textContent = "Sil";
    btn.onclick = function() {
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      displayTasks();
    };

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

// Sayfa açılınca yükle
displayTasks();

// ⏰ Alarm + bildirim
setInterval(() => {
  let now = new Date();
  let currentTime = now.toTimeString().slice(0,5);

  tasks.forEach(task => {
    if (task.time === currentTime && !task.done) {
      if (Notification.permission === "granted") {
        new Notification("Görev zamanı!", {
          body: task.text
        });
      }
    }
  });
}, 1000);

// 🌙 Dark mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}