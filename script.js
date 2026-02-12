let users = [];
let todos = [];
const todoList = document.getElementById("todo-list");
const userSelect = document.getElementById("user-todo");
const form = document.querySelector("form");

document.addEventListener("DOMContentLoaded", initApp);
form.addEventListener("submit", handleClick);

function handleClick(event) {
  event.preventDefault();
  console.log(form.todo.value);
  console.log(form.user.value);
  createTodo({
    userId: Number(form.user.value),
    title: form.todo.value,
    completed: false,
  });
}

function createUserOptios(user) {
  const option = document.createElement("option");
  option.value = user.id;
  option.innerText = user.name;
  userSelect.append(option);
}

function getUserName(userId) {
  const user = users.find((u) => u.id === userId);
  return user ? user.name : "Unknown user";
}

function printTodo({ id, userId, title, completed }) {
  const li = document.createElement("li");
  li.className = "todo-item";
  li.dataset.id = id;
  li.innerHTML = `<span>${title}</span> by <b><i>${getUserName(userId)}</i></b> `;
  const status = document.createElement("input");
  status.type = "checkbox";
  status.checked = completed;
  status.addEventListener("change", function () {
    todoChange(this.parentElement.dataset.id, this.checked);
  });
  const close = document.createElement("span");
  close.innerHTML = `&times;`;
  close.className = "close";
  close.addEventListener("click", function () {
    handleClose(this.parentElement.dataset.id);
  });

  li.prepend(status);
  li.append(close);
  todoList.prepend(li);
}

function initApp() {
  Promise.all([getAllTodos(), getAllUsers()]).then((values) => {
    [todos, users] = values;

    users.forEach((user) => createUserOptios(user));

    todos.forEach((todo) => printTodo(todo));
  });
}

async function getAllTodos() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await response.json();
  return data;
}

async function getAllUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await response.json();
  return data;
}

async function createTodo(todo) {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
      method: "post",
      body: JSON.stringify(todo),
      headers: { "Content-type": "application/json" },
    });
    const newTodo = await response.json();
    printTodo(newTodo);
  } catch {
    allertError(error);
  }
}

async function changeStatus(todoId, completed) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos/${todoId}`,
      {
        method: "PATCH",
        body: JSON.stringify({ completed }),
        headers: { "Content-type": "application/json" },
      },
    );
    const data = await response.json();
    console.log(data);
  } catch {
    allertError(error);
  }
}

function todoChange(todoId, completed) {
  changeStatus(todoId, completed);
}

async function deletetodo(todo) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos/${todo}`,
      {
        method: "DELETE",
        headers: {
          "Content-type": "application/json",
        },
      },
    );
    removeTodo(todo);
    const data = await response.json();
    console.log(data);
  } catch {
    allertError;
  }
}

function handleClose(todoId) {
  deletetodo(todoId);
}

function removeTodo(todoId) {
  document.querySelector(`[data-id="${todoId}"]`).remove();
}

function allertError(error) {
  alert(error.massage);
}
