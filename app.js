const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

// localStorage хранит только строки, поэтому массив превращаем в JSON и обратно
const loadTasks = () => JSON.parse(localStorage.getItem("vibe_tasks") || "[]");
const saveTasks = (tasks) => localStorage.setItem("vibe_tasks", JSON.stringify(tasks));

// Перерисовываем весь список на основе актуального массива задач
function render() {
  const tasks = loadTasks();
  list.innerHTML = "";

  tasks.forEach((taskText, index) => {
    const li = document.createElement("li");
    li.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "×";
    deleteBtn.onclick = () => {
      // Оставляем все задачи, кроме той, чей индекс совпал с удаляемой
      const updatedTasks = loadTasks().filter((_, i) => i !== index);
      saveTasks(updatedTasks);
      render();
    };

    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

// Обрабатываем отправку формы (по клику на кнопку или нажатию Enter)
form.onsubmit = (event) => {
  event.preventDefault(); // Отменяем перезагрузку страницы при отправке формы
  const value = input.value.trim();
  if (!value) return;

  const updatedTasks = [...loadTasks(), value];
  saveTasks(updatedTasks);
  input.value = "";
  render();
};

// Первый рендер при загрузке страницы, чтобы показать сохранённые задачи
render();
