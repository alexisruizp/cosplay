let characters = ["Cantarella", "Nefer", "Mavuika", "Zani", "Evelyn"];
let characterButton = document.getElementById("characterButton");
let characterPanel = document.getElementById("characterPanel");

characterButton.addEventListener("click", () => {
  characterPanel.textContent = "";

  let characterList = document.createElement("ul");

  for (let i = 0; i < characters.length; i++) {
    let item = document.createElement("li");
    item.textContent = characters[i];
    characterList.appendChild(item);
  }

  characterPanel.appendChild(characterList);
});

let projectInput = document.getElementById("projectInput");
let addProjectButton = document.getElementById("addProjectButton");
let projectPanel = document.getElementById("projectPanel");

function addProject() {
  let projectText = projectInput.value.trim();
  if (projectText === "") return;

  let project = document.createElement("div");
  project.className = "task";

  let text = document.createElement("span");
  text.textContent = projectText;

  let removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Quitar";
  removeButton.setAttribute("aria-label", "Quitar proyecto: " + projectText);
  removeButton.addEventListener("click", () => {
    projectPanel.removeChild(project);
  });

  project.appendChild(text);
  project.appendChild(removeButton);
  projectPanel.appendChild(project);
  projectInput.value = "";
  projectInput.focus();
}

addProjectButton.addEventListener("click", addProject);

projectInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addProject();
});
