const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const stats = document.getElementById("task-stats");

const loadTasks = () => JSON.parse(localStorage.getItem("vibe_tasks") || "[]");
const saveTasks = (tasks) => localStorage.setItem("vibe_tasks", JSON.stringify(tasks));

function updateStats(tasks) {
  const doneCount = tasks.filter((task) => task.done).length;
  stats.textContent = `Выполнено: ${doneCount} из ${tasks.length}`;
}

function render() {
  const tasks = loadTasks();
  list.innerHTML = "";
  updateStats(tasks);

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const textSpan = document.createElement("span");
    textSpan.textContent = task.text;
    textSpan.className = task.done ? "task-text done" : "task-text";
    textSpan.onclick = () => {
      const updatedTasks = loadTasks().map((item, i) =>
        i === index ? { ...item, done: !item.done } : item
      );
      saveTasks(updatedTasks);
      render();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "×";
    deleteBtn.onclick = () => {
      const updatedTasks = loadTasks().filter((_, i) => i !== index);
      saveTasks(updatedTasks);
      render();
    };

    li.appendChild(textSpan);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

form.onsubmit = (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;

  const updatedTasks = [...loadTasks(), { text: value, done: false }];
  saveTasks(updatedTasks);
  input.value = "";
  render();
};

render();
