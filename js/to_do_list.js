












// // --- 1. ESTADO Y SELECTORES ---
// let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
// const taskList = document.getElementById('tasks-list');
// const taskForm = document.getElementById('todo-form');
// const searchInput = document.querySelector('.search-container input');

// // --- 2. RENDERIZADO (El corazón del proyecto) ---
// function renderTasks(filterTasks = tasks) {
//     taskList.innerHTML = ''; // Limpiamos la lista

//     filterTasks.forEach((task, index) => {
//         const article = document.createElement('article');
//         article.className = `task-card priority-${task.priority}`;
//         article.draggable = true; // Habilitamos Drag & Drop
//         article.dataset.id = task.id;
//         article.dataset.index = index;

//         article.innerHTML = `
//             <span class="badge">${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</span>
//             <div class="task-content">
//                 <i class="fas ${task.priority === 'high' ? 'fa-flag' : 'fa-clock'} task-icon"></i>
//                 <div class="task-info">
//                     <h3 contenteditable="true" class="task-title">${task.title}</h3>
//                     <input type="text" class="subtask-input" value="${task.note}" placeholder="In/rem...">
//                 </div>
//                 <div class="task-actions">
//                     <button class="delete-btn" onclick="deleteTask(${task.id})"><i class="fas fa-trash"></i></button>
//                 </div>
//             </div>
//             <div class="drag-handle">⠿</div>
//         `;

//         // Eventos para guardar cambios al editar texto directamente
//         article.querySelector('.task-title').onblur = (e) => updateTask(task.id, {title: e.target.innerText});
//         article.querySelector('.subtask-input').onchange = (e) => updateTask(task.id, {note: e.target.value});
        
//         // --- 3. EVENTOS DRAG & DROP ---
//         article.addEventListener('dragstart', handleDragStart);
//         article.addEventListener('dragover', handleDragOver);
//         article.addEventListener('drop', handleDrop);

//         taskList.appendChild(article);
//     });
    
//     updateCounter();
// }

// // --- 4. FUNCIONES CRUD ---
// function addTask(e) {
//     e.preventDefault();
//     const input = document.getElementById('new-task-input');
//     const newTask = {
//         id: Date.now(),
//         title: input.value,
//         note: "",
//         priority: "medium", // Por defecto
//         completed: false
//     };
//     tasks.push(newTask);
//     saveAndRender();
//     input.value = '';
// }

// function deleteTask(id) {
//     tasks = tasks.filter(t => t.id !== id);
//     saveAndRender();
// }

// function updateTask(id, changes) {
//     tasks = tasks.map(t => t.id === id ? {...t, ...changes} : t);
//     saveLocalStorage(); // Guardamos sin re-renderizar para no perder el foco
// }

// // --- 5. PERSISTENCIA Y UTILIDADES ---
// function saveLocalStorage() {
//     localStorage.setItem('myTasks', JSON.stringify(tasks));
// }

// function saveAndRender() {
//     saveLocalStorage();
//     renderTasks();
// }

// function updateCounter() {
//     document.getElementById('pending-count').innerText = tasks.length;
// }

// // --- 6. FILTRADO Y BÚSQUEDA ---
// searchInput.addEventListener('input', (e) => {
//     const query = e.target.value.toLowerCase();
//     const filtered = tasks.filter(t => t.title.toLowerCase().includes(query));
//     renderTasks(filtered);
// });

// // --- 7. LÓGICA DE DRAG AND DROP ---
// let draggedItemIndex = null;

// function handleDragStart(e) {
//     draggedItemIndex = this.dataset.index;
//     e.dataTransfer.effectAllowed = 'move';
// }

// function handleDragOver(e) {
//     e.preventDefault(); // Necesario para permitir el drop
// }

// function handleDrop(e) {
//     const targetIndex = this.dataset.index;
//     // Intercambiamos posiciones en el array
//     const movedItem = tasks.splice(draggedItemIndex, 1)[0];
//     tasks.splice(targetIndex, 0, movedItem);
//     saveAndRender();
// }

// // Inicializar
// taskForm.onsubmit = addTask;
// renderTasks();