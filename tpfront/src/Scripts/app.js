let tasks = JSON.parse(localStorage.getItem("mis_tareas")) || [];

const input = document.getElementById("taskInput");
const btn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

const totalSpan = document.getElementById("total");
const completedSpan = document.getElementById("completed");

render();

addBtn.addEventListener("click", () => {
    if (input.value.trim() === "") return;

    const task = {
        id: Date.now(),
        text: input.value,
        done: false
    };

    tasks.push(task);
    input.value = "";
    render();
});

function render() {
    list.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        if (task.done) {
            li.classList.add("completed");
        }

li.innerHTML = `
            <span>${task.text}</span>
            <div>
                <button class="btn-toggle">✓</button>
                <button class="btn-remove">🗑</button>
            </div>
        `;

        // Asignamos las funciones directamente a los botones
        const toggleBtn = li.querySelector(".btn-toggle");
        const removeBtn = li.querySelector(".btn-remove");

        toggleBtn.addEventListener("click", () => toggle(task.id));
        removeBtn.addEventListener("click", () => removeTask(task.id));
        list.appendChild(li);
    });

    localStorage.setItem("mis_tareas", JSON.stringify(tasks));

    updateStats();
}

function toggle(id) {
    tasks = tasks.map(t => 
        t.id === id ? { ...t, done: !t.done } : t
    );
    render();
}

function removeTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    render();
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.done).length;

    totalSpan.textContent = total;
    completedSpan.textContent = completed;
}
