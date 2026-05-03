
const API = "http://localhost:5500";
let filter = "all";

document.getElementById("todoInput")
.addEventListener("keypress", function(e){
    if(e.key === "Enter") addTodo();
});

function showToast(msg){
    const t = document.getElementById("toast");
    t.innerText = msg;
    t.style.opacity = 1;
    setTimeout(()=> t.style.opacity = 0, 2000);
}

function setFilter(f){
    filter = f;
    document.querySelectorAll(".filters button")
        .forEach(btn => btn.classList.remove("active-filter"));
    event.target.classList.add("active-filter");
    loadTodos();
}

async function loadTodos(){
    const res = await fetch(`${API}/todos`);
    const data = await res.json();

    const list = document.getElementById("list");
    list.innerHTML = "";

    data
    .filter(t=>{
        if(filter==="active") return !t.completed;
        if(filter==="completed") return t.completed;
        return true;
    })
    .forEach(todo=>{
        const div = document.createElement("div");
        div.className = "todo";

        div.innerHTML = `
            <div>
                <input type="checkbox" ${todo.completed?"checked":""}
                onchange="toggle('${todo._id}', this.checked)">
                <span class="${todo.completed?"done":""}">
                    ${todo.title}
                </span>
            </div>
            <span class="delete" onclick="deleteTodo('${todo._id}')">✖</span>
        `;

        list.appendChild(div);
    });
}

async function addTodo(){
    const input = document.getElementById("todoInput");
    const title = input.value;

    if(!title){
        showToast("Nhập nội dung đi bro 😅");
        return;
    }

    await fetch(`${API}/todos`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({title})
    });

    input.value="";
    showToast("Đã thêm ✔");
    loadTodos();
}

async function toggle(id, completed){
    await fetch(`${API}/todos/${id}`, {
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({completed})
    });

    showToast("Updated");
    loadTodos();
}

async function deleteTodo(id){
    await fetch(`${API}/todos/${id}`, {
        method:"DELETE"
    });

    showToast("Đã xóa ❌");
    loadTodos();
}

loadTodos();