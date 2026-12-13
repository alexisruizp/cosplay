const fruits = ["mandarina", "fresa", "naranja", "manzana", "platano", "kiwi"];
const fruitButton = document.getElementById("fruitButton");
const fruitPanel = document.getElementById("fruitPanel");

fruitButton.addEventListener("click", () => {
  fruitPanel.replaceChildren();

  const fruitList = document.createElement("ul");

  fruits.forEach((fruit) => {
    const item = document.createElement("li");
    item.textContent = fruit;
    fruitList.appendChild(item);
  });

  fruitPanel.appendChild(fruitList);
});

const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskPanel = document.getElementById("taskPanel");

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const task = document.createElement("div");
  task.className = "task";

  const text = document.createElement("span");
  text.textContent = taskText;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Eliminar";
  removeButton.setAttribute("aria-label", `Eliminar tarea: ${taskText}`);
  removeButton.addEventListener("click", () => {
    taskPanel.removeChild(task);
  });

  task.append(text, removeButton);
  taskPanel.appendChild(task);
  taskInput.value = "";
  taskInput.focus();
}

addTaskButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});
