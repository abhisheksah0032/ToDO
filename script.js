const search = document.querySelector(".search");

search.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        let locas = search.value.toLowerCase();
        let items = document.querySelectorAll(".todo-list li");

        items.forEach((item) => {
            if (item.innerText.toLowerCase().includes(locas)) {
                todoList.prepend(item);
            }
        });
    }
});
const todoList = document.querySelector(".todo-list");
const addBtn = document.querySelector(".add-btn");
const input = document.querySelector(".add-section input");
addBtn.addEventListener("click", () => {
    let li = document.createElement("li");
    li.innerText = input.value;
    let delBtn = document.createElement("button");
delBtn.innerText = "🗑️";
li.appendChild(delBtn);
    delBtn.addEventListener("click", () => {
        li.remove();
    });
    todoList.appendChild(li);
});

