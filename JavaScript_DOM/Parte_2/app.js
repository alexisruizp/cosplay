let fruits = ["mandarina", "fresa", "naranja", "manzana", "platano", "kiwi"];
let fruitButton = document.getElementById("fruitButton");
let fruitPanel = document.getElementById("fruitPanel");

fruitButton.addEventListener("click", () => {
  fruitPanel.textContent = "";

  let fruitList = document.createElement("ul");

  for (let i = 0; i < fruits.length; i++) {
    let item = document.createElement("li");
    item.textContent = fruits[i];
    fruitList.appendChild(item);
  }

  fruitPanel.appendChild(fruitList);
});

let taskInput = document.getElementById("taskInput");
let addTaskButton = document.getElementById("addTaskButton");
let taskPanel = document.getElementById("taskPanel");

function addTask() {
  let taskText = taskInput.value.trim();
  if (taskText === "") return;

  let task = document.createElement("div");
  task.className = "task";

  let text = document.createElement("span");
  text.textContent = taskText;

  let removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Eliminar";
  removeButton.setAttribute("aria-label", "Eliminar tarea: " + taskText);
  removeButton.addEventListener("click", () => {
    taskPanel.removeChild(task);
  });

  task.appendChild(text);
  task.appendChild(removeButton);
  taskPanel.appendChild(task);
  taskInput.value = "";
  taskInput.focus();
}

addTaskButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});
