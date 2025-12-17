// Get Elements from the DOM
let input = document.getElementById("todo");
let list = document.getElementById("list");
let form = document.querySelector("form");
console.log("starting program");
input.focus();
// To the button, wait for user to click when user clicks button, run handleSubmit
form.addEventListener("submit", handleSubmit);

list.addEventListener("click", handleStrike);

function handleStrike(e) {
  e.target.classList.toggle("strikeThrough");
}

// focus, if on a input tpye will put cursor/hightlights on that input type
// if on a window it will focu on that window
function handleSubmit(event) {
  event.preventDefault();
  
  let newTodo = input.value;

  if (!newTodo) {
    input.focus();
    return;
  }

  let li = document.createElement("li");

  li.textContent = newTodo;

  list.appendChild(li);

  input.value = "";

  input.focus();
}
