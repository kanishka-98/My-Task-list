// Get the task list element
const list = document.getElementById('list');
// Store tasks
let tasks = [];
// Load saved tasks from localStorage
try {
    const saved = JSON.parse(
        localStorage.getItem('practice-tasks') || '[]'
    );

    if (Array.isArray(saved)) {
        tasks = saved.filter(x => typeof x === 'string');
    }
} catch { }

// Save tasks
function save() {
    localStorage.setItem(
        'practice-tasks',
        JSON.stringify(tasks)
    );
}

// Display tasks
function render() {
    list.replaceChildren();

    tasks.forEach((text, index) => {
        const row = document.createElement('li');

        row.textContent = text;

        const button = document.createElement('button');

        button.textContent = 'Delete';

        // Delete task
        button.onclick = () => {
            tasks.splice(index, 1);
            save();
            render();
        };

        row.append(button);
        list.append(row);
    });
}

// Add new task
document.getElementById('form').onsubmit = e => {
    e.preventDefault();

    const input = document.getElementById('text');
    const text = input.value.trim();

    // Check empty input
    if (text === '') {
        document.getElementById('message').textContent =
            'Please enter a task.';
        return;
    }

    // Add task
    tasks.push(text);

    save();
    render();

    // Clear input
    input.value = '';

    document.getElementById('message').textContent =
        'Task added successfully!';
};

// Display saved tasks
render();
