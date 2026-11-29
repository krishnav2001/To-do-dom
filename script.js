import "./style.css";

const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const selectAllBtn = document.getElementById("select-all-btn");
const bottomBox = document.querySelector(".bottom-box");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

function saveData() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// step:1 - handeling the adding of the new tasks.
function addTodo() {
  const text = inputBox.value.trim();
  if (!text) return;
  todos.push({
    id: crypto.randomUUID(),
    text,
    completed: false
  });

  inputBox.value = "";
  saveData();
  render();
}

inputBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});

//step:2 - handeling the toggling,deleting and editing of the specific to-do task

function toggleTodo(id) {
  todos = todos.map((todo) => {
    return todo.id === id ? { ...todo, completed: !todo.completed } : todo;
  });
  saveData();
  render();
};

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id != id);
  saveData();
  renderData();
};

function startEditing(li, todo) {

  li.setATTribute("draggable", "false");
  li.innerHTML = "";

  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.value = todo.text;
  editInput.className = "flex-1  border border-red-300 bg-white px-2 py-1 text-lg text-gray-800 focus:outline-none"

  li.appendChild(editInput);
  editInput.focus();
  editInput.select();

  let done = false;

  const saveEdit = () => {
    if (done) return;
    done = true;

    const updated = editInput.value.trim();
    if (!updated) {
      deleteTodo(todo.id);
    } else {
      todos = todos.map((item) => {
        return item.id === todo.id ? { ...item, text: updated } : item
      });
      saveData();
      render();
    }
  };

  const cancelEdit = () => {
    if (done) return;
    done = true;
    render();
  }

  editInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") cancelEdit();
  });

 editInput.addEventListener("blur", saveEdit);
}

//step:3 - handeling the functioning of selectAllBtn and the bottom-inputBox
function updateSelectAllStyle() {
  const allCompleted = todos.length > 0 && todos.every((todo) => todo.completed);
  selectAllBtn.classList.toggle("bg-orange-500", allCompleted);
    selectAllBtn.classList.toggle("text-white", allCompleted);
    selectAllBtn.classList.toggle("bg-transparent", !allCompleted);
    selectAllBtn.classList.toggle("text-gray-400", !allCompleted);
};


selectAllBtn.addEventListener("mousedown", (e) => e.preventDefault());

selectAllBtn.addEventListener("click", () => {
  if (todos.length === 0) return;
  const hasIncomplete = todos.some((todo) => !todo.completed);
  todos = todos.map((todo) => ({ ...todo, completed: hasIncomplete }));
  saveData();
  render();
});

function renderBottomBox() {
  if (todos.length === 0) {
    bottomBox.classList.add("hidden");
    bottomBox.classList.remove("flex");
    bottomBox.innerHTML = "";
    return;
  }

  bottomBox.classList.remove("hidden");
  bottomBox.classList.add("flex");
  bottomBox.innerHTML = "";

  let activeCount = todos.filter((todo) => !todo.completed).length;
  let completedCount = todos.length - activeCount;

  // 1. Remaining items counter
  const counter = document.createElement("span");
  counter.textContent = `${activeCount} ${activeCount === 1 ? "item" : "items"} left`;

  // 2. Filter buttons
  const filtersWrap = document.createElement("div");
  filtersWrap.className = "flex items-center gap-1";

  ["all", "active", "completed"].forEach((filter) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = filter[0].toUpperCase() + filter.slice(1);
    btn.className = currentFilter === filter
      ? "rounded border border-red-300 px-2 py-0.5 bg-white text-gray-800 cursor-pointer"
      : "rounded border border-transparent px-2 py-0.5 text-gray-500 hover:border-gray-200 cursor-pointer";

    btn.addEventListener("click", () => {
      currentFilter = filter;
      render();
    });

    filtersWrap.appendChild(btn);
  });

// 3. Clear completed button

  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.textContent = "Clear completed";

  clearBtn.className =
    completedCount > 0
      ? "hover:text-gray-800 hover:underline cursor-pointer"
      : "invisible";

  clearBtn.addEventListener("click", () => {
    todos = todos.filter((todo) => !todo.completed);
    saveData();
    render();
  })
bottomBox.append(counter, filtersWrap, clearBtn);
}

//step:4 - drag and drop functionality
function attachDragEvents(li) {
  li.setAttribute("draggable", "true");

  li.addEventListener("dragstart", () => {
    setTimeout(() => li.classList.add("dragging", "opacity-40"), 0);
  });

  li.addEventListener("dragend", () => {
    li.classList.remove("dragging", "opacity-40");
    syncOrder();
  });
}

listContainer.addEventListener("dragover", (e) => {
  e.preventDefault();
  const draggingItem = listContainer.querySelector(".dragging");
  if (!draggingItem) return;

  const siblings = [...listContainer.querySelectorAll("li:not(.dragging)")];
  const nextSibling = siblings.find(
    (sibling) =>
      e.clientY <= sibling.getBoundingClientRect().top + sibling.offsetHeight / 2
  );

  if (nextSibling) {
    listContainer.insertBefore(draggingItem, nextSibling);
  } else {
    listContainer.appendChild(draggingItem);
  }
});

function syncOrder() {
  const visibleIds = [...listContainer.querySelectorAll("li")].map(
    (li) => li.dataset.id
  );
  const todoById = new Map(todos.map((todo) => [todo.id, todo]));

  const reorderedVisible = visibleIds.map((id) => todoById.get(id)).filter(Boolean);
  const hiddenTodos = todos.filter((todo) => !visibleIds.includes(todo.id));

  todos = [...reorderedVisible, ...hiddenTodos];
  saveData();
};

// step:5 - apllying main render logic

function createTodoItem(todo) {

  const li = document.createElement("li");
  li.dataset.id = todo.id;
  li.className = "group flex items-center justify-between gap-3 bg-white px-3 py-2.5 hover:bg-gray-50";

  const leftGroup = document.createElement("div");
  leftGroup.className = "flex flex-1 items-center gap-3 min-w-0";

  const checkbox = document.createElement("button");
  checkbox.type = "button";
  checkbox.textContent = todo.completed ? "✓" : "";
  checkbox.className = todo.completed
    ? "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-500 bg-emerald-50 text-xs font-bold text-emerald-600 cursor-pointer"
    : "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gray-300 text-xs text-transparent hover:border-gray-400 cursor-pointer"
  checkbox.addEventListener("click", () => toggleTodo(todo.id));

  const label = document.createElement("span");
    label.textContent = todo.text;
    label.className = todo.completed
      ? "flex-1 truncate text-lg text-gray-400 line-through select-none"
      : "flex-1 truncate text-lg text-gray-800 select-none";
  label.addEventListener("dblclick", () => startEditing(li, todo));

  leftGroup.append(checkbox, label);

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.textContent = "\u00d7";
  deleteBtn.className =
    "text-xl text-gray-300 opacity-0 transition hover:text-red-600 group-hover:opacity-100 cursor-pointer";
  deleteBtn.addEventListener("click", () => deleteTodo(todo.id));
  li.append(leftGroup, deleteBtn);
  attachDragEvents(li);

  return li;
}

function render() {
  listContainer.innerHTML = "";

  const visibleTodos = todos.filter((todo) => {
    if (currentFilter === "active") return !todo.completed;
    if (currentFilter === "completed") return todo.completed;
    return true;
  });

  visibleTodos.forEach((todo) => {
    listContainer.appendChild(createTodoItem(todo));
  });

  renderBottomBox();
}

render();
