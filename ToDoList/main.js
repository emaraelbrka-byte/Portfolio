const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoListUl = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

todos.forEach((todo) => creatLis(todo.text));

todoListUl.addEventListener("click", function (e) {
  const li = e.target.closest(".data-lis");
  if (li) {
    console.log(li);
    
  }
});

todoForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (text !== "") {
    todos.push({ text: text });
    localStorage.setItem("todos", JSON.stringify(todos));
    creatLis(text);
    todoInput.value = "";
    todoInput.focus();
  }
});

function creatLis(todoInputValue) {
  const lis = document.createElement("li");
  //   const checkBoxLabel = document.createElement("label");
  const checkBoxInput = document.createElement("input");
  const todoValue = document.createTextNode(todoInputValue);
  checkBoxInput.type = "checkbox";
  lis.append(todoValue, checkBoxInput);

  lis.classList.add("data-lis");

  todoListUl.appendChild(lis);
}
