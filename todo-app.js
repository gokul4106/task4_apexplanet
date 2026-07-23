/* =========================================================
   TASK 4 — TO-DO APP WITH LOCAL STORAGE
   Task requirement: "tasks or notes are saved and retrieved
   using localStorage"
========================================================= */

const todoInput = document.getElementById("todoInput");
const addTodoBtn = document.getElementById("addTodoBtn");
const todoList = document.getElementById("todoList");
const itemsLeft = document.getElementById("itemsLeft");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const filterButtons = document.querySelectorAll(".filter-btn");

const STORAGE_KEY = "apexplanet-todos";
let todos = [];          // in-memory array — the "source of truth" while the page is open
let currentFilter = "all";

/* ---------- localStorage helpers ---------- */

function loadTodos() {
  const saved = localStorage.getItem(STORAGE_KEY);
  todos = saved ? JSON.parse(saved) : [];
}

function saveTodos() {
  // localStorage only stores strings, so we convert our array to JSON text
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

/* ---------- rendering ---------- */

function render() {
  todoList.innerHTML = "";

  const visibleTodos = todos.filter(function (todo) {
    if (currentFilter === "active") return !todo.completed;
    if (currentFilter === "completed") return todo.completed;
    return true; // "all"
  });

  visibleTodos.forEach(function (todo) {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.completed ? " completed" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", function () {
      toggleTodo(todo.id);
    });

    const span = document.createElement("span");
    span.textContent = todo.text;

    const removeBtn = document.createElement("button");
    removeBtn.className = "remove-btn";
    removeBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    removeBtn.addEventListener("click", function () {
      deleteTodo(todo.id);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(removeBtn);
    todoList.appendChild(li);
  });

  const remaining = todos.filter((t) => !t.completed).length;
  itemsLeft.textContent = `${remaining} item${remaining !== 1 ? "s" : ""} left`;
}

/* ---------- actions ---------- */

function addTodo() {
  const text = todoInput.value.trim();
  if (text === "") return;

  todos.push({ id: Date.now(), text: text, completed: false });
  saveTodos();
  render();

  todoInput.value = "";
  todoInput.focus();
}

function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) todo.completed = !todo.completed;
  saveTodos();
  render();
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  render();
}

function clearCompleted() {
  todos = todos.filter((t) => !t.completed);
  saveTodos();
  render();
}

/* ---------- event listeners ---------- */

addTodoBtn.addEventListener("click", addTodo);
todoInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addTodo();
});
clearCompletedBtn.addEventListener("click", clearCompleted);

filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    render();
  });
});

/* ---------- initial load ---------- */
loadTodos();
render();
