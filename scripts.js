const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const prioritySelect = document.getElementById('prioritySelect');

// Function to add task
function addTask() {
    const taskText = taskInput.value.trim();
    const priority = prioritySelect.value;

    if (taskText === '') {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement('li');

    // Assign color based on priority
    let color = "";
    let points = "";
    if (priority === "High") { color = "#ffcccc"; points = "🔴"; }
    else if (priority === "Medium") { color = "#fff5cc"; points = "🟡"; }
    else { color = "#ccffcc"; points = "🟢"; }

    li.style.backgroundColor = color;
    li.innerHTML = `<span class="points">${points}</span> ${taskText} <button class="deleteBtn">❌</button>`;

    // Toggle completed on click (only on task text)
    li.addEventListener('click', function(e) {
        if (!e.target.classList.contains('deleteBtn')) {
            li.classList.toggle('completed');
        }
    });

    // Delete task on delete button click
    li.querySelector('.deleteBtn').addEventListener('click', function() {
        taskList.removeChild(li);
    });

    taskList.appendChild(li);
    taskInput.value = '';
}

// Event listeners
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});
