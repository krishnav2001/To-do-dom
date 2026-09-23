const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {

  if (inputBox.value.trim() === "") {
    alert("Please add something");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;


    makeDraggable(li);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);

    listContainer.appendChild(li);
  }

  inputBox.value = "";
  saveData();
}

function makeDraggable(li) {
  li.setAttribute("draggable", "true");

  li.addEventListener("dragstart", () => {
    setTimeout(() => li.classList.add("dragging"), 0);
  });

  li.addEventListener("dragend", () => {
    li.classList.remove("dragging");
    saveData();
  });
}

listContainer.addEventListener("dragover", (e) => {
  e.preventDefault();

  const draggingItem = document.querySelector(".dragging");


  const siblings = [...listContainer.querySelectorAll("li:not(.dragging)")];

  const nextSibling = siblings.find((sibling) => {

    return e.clientY <= sibling.getBoundingClientRect().top + sibling.offsetHeight / 2;
  });

  if (nextSibling) {
    listContainer.insertBefore(draggingItem, nextSibling);
  } else {
    listContainer.appendChild(draggingItem);
  }
});

listContainer.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    saveData();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData();
  }
});

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
  listContainer.innerHTML = localStorage.getItem("data") || "";

  const allItems = listContainer.querySelectorAll("li");
  allItems.forEach((li) => makeDraggable(li));
}

showTask();
