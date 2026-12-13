const taskList = document.getElementById("taskList");
let tasks = JSON.parse(localStorage.getItem("azureTasks")) || [
  "Master Azure Resource Groups",
  "Deploy HTML App on Azure"
];

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${task}</span> <button onclick="deleteTask(${index})">X</button>`;
    taskList.appendChild(li);
  });
  localStorage.setItem("azureTasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim() !== "") {
    tasks.push(input.value.trim());
    input.value = "";
    renderTasks();
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

renderTasks();
