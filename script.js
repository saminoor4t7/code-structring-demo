// State is kept separate from the UI.
const state = { tasks: [], filter: "all" };

const elements = {
  form: document.querySelector("#taskForm"),
  input: document.querySelector("#taskInput"),
  list: document.querySelector("#taskList"),
  empty: document.querySelector("#emptyState"),
  total: document.querySelector("#totalCount"),
  done: document.querySelector("#doneCount"),
  left: document.querySelector("#leftCount")
};

// Each function has one clear responsibility.
function addTask(title) {
  state.tasks.push({ id: Date.now(), title, completed: false });
  render();
}
function toggleTask(id) {
  const task = state.tasks.find(item => item.id === id);
  if (task) task.completed = !task.completed;
  render();
}
function deleteTask(id) {
  state.tasks = state.tasks.filter(item => item.id !== id);
  render();
}
function setFilter(filter) {
  state.filter = filter;
  document.querySelectorAll(".filter").forEach(button =>
    button.classList.toggle("active", button.dataset.filter === filter)
  );
  render();
}
function getVisibleTasks() {
  if (state.filter === "active") return state.tasks.filter(task => !task.completed);
  if (state.filter === "completed") return state.tasks.filter(task => task.completed);
  return state.tasks;
}
function updateStats() {
  const completed = state.tasks.filter(task => task.completed).length;
  elements.total.textContent = state.tasks.length;
  elements.done.textContent = completed;
  elements.left.textContent = state.tasks.length - completed;
}
function renderTasks() {
  const tasks = getVisibleTasks();
  elements.list.innerHTML = "";
  elements.empty.hidden = tasks.length > 0;
  tasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task ${task.completed ? "completed" : ""}`;
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Complete ${task.title}`);
    checkbox.addEventListener("change", () => toggleTask(task.id));
    const title = document.createElement("span");
    title.textContent = task.title;
    const remove = document.createElement("button");
    remove.className = "delete";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => deleteTask(task.id));
    item.append(checkbox, title, remove);
    elements.list.append(item);
  });
}
function render() {
  renderTasks();
  updateStats();
}

// Event wiring is kept at the bottom, separate from app logic.
elements.form.addEventListener("submit", event => {
  event.preventDefault();
  const title = elements.input.value.trim();
  if (!title) return;
  addTask(title);
  elements.form.reset();
  elements.input.focus();
});
document.querySelectorAll(".filter").forEach(button =>
  button.addEventListener("click", () => setFilter(button.dataset.filter))
);
render();
