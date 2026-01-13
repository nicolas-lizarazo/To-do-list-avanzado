'use strict';

import { Task } from "./models/task.js";
import * as taskHandler from "./controllers/taskHandler.js";
import * as render from "./controllers/render.js";

const taskInput = document.getElementById('task-input');
const prioritySelect = document.getElementById('priority-select');
const btnAdd = document.getElementById('btn-add');
const containerTaskList = document.getElementById('task-list');

const updateScreen = () => {
  const tasks = taskHandler.getTasks();
  render.renderTasks( tasks, containerTaskList );
  render.updateContents( tasks );
}

taskHandler.loadTasks();
updateScreen();

btnAdd.addEventListener( "click", (e) => {
  e.preventDefault();
  if ( !taskInput.value.trim() ) return;
  const newTask = createTask();
  taskHandler.addTask( newTask );
  const tasks = taskHandler.getTasks();
  render.renderTasks( tasks, containerTaskList );
  render.updateContents( tasks );
})

const createTask = () => {
  return new Task(taskInput.value, prioritySelect.value);
}

containerTaskList.addEventListener("click", ( e ) => {
  
});






































// Entry point: initializes the app and global listeners

// const tasks = [];
// const taskInput = document.getElementById('task-input');
// const prioritySelect = document.getElementById('priority-select');
// const btnAdd = document.getElementById('btn-add');
// const taskList = document.getElementById('task-list');

// btnAdd.addEventListener('click', (e) => {
//     e.preventDefault()
//     addTask();
// })

// const createTask = (id, text, selection, category, complete = false) => {
//     return {
//         id: id,
//         text: text,
//         selection: selection,
//         category: category,
//         complete: complete,
//     }
// }

// const addTask = () => {
//     tasks.push(newTask);
//     updateTasks();
// }

// const updateComplete = () => {

// }

// const verify

// const generateTask = (task) => {
//     return `<article class="task-card ${task.selection}" data-id="${task.id}">
//               <span class="badge">${task.category}</span>

//               <div class="task-content">
//                 <h3>${task.text}</h3>

//                 <div class="input-container">
//                   <div class="complete-btn" title="Complete task">
//                     <i class="fas fa-check"></i>
//                   </div>

//                   <input type="text" class="subtask-input" placeholder="Add details or subtasks...">

//                   <div class="task-actions">
//                     <button class="action-btn" title="Edit"><i class="fas fa-pencil-alt"></i></button>
//                     <button class="action-btn" title="Time"><i class="far fa-clock"></i></button>
//                     <button class="action-btn delete-btn" title="Delete"><i class="fas fa-trash"></i></button>
//                   </div>
//                 </div>

//                 <ul class="subtasks-list">
//                 </ul>
//               </div>
//               <div class="drag-handle" title="Drag to reorder">⠿</div>
//             </article>`
// }

// const updateTasks = () => {
//     taskList.innerHtml = tasks.map(task => generateTask(task).join(''));
// }

// task.dataset.id


// import { loadTasks } from './utils/storage.js';
// import { createNewTask, deleteTask, initTasks, tasks } from './handlers/taskHandler.js';
// import { generateTaskHTML } from './components/taskCard.js';

// // DOM Elements
// const taskInput = document.getElementById('task-input');
// const prioritySelect = document.getElementById('priority-select');
// const btnAdd = document.getElementById('btn-add');
// const taskList = document.getElementById('task-list');

// // 1. Initial Render
// const render = (tasksToRender) => {
//     taskList.innerHTML = tasksToRender.map(task => generateTaskHTML(task)).join('');
// };

// // 2. Event Listeners
// btnAdd.addEventListener('click', (e) => {
//     e.preventDefault();
//     if (!taskInput.value.trim()) return;
    
//     const updatedTasks = createNewTask(taskInput.value, prioritySelect.value);
//     render(updatedTasks);
//     taskInput.value = '';
// });

// // Event Delegation for Delete
// taskList.addEventListener('click', (e) => {
//     const deleteBtn = e.target.closest('.delete-btn');
//     if (deleteBtn) {
//         const id = deleteBtn.closest('.task-card').dataset.id;
//         const updatedTasks = deleteTask(id);
//         render(updatedTasks);
//     }
// });

// // 3. App Start
// document.addEventListener('DOMContentLoaded', () => {
//     const saved = loadTasks();
//     initTasks(saved);
//     render(tasks);
// });


// import { tasks, createNewTask } from './handlers/taskHandler.js';
// import { renderTasks, updateCounters } from './handlers/render.js';

// const taskListContainer = document.getElementById('task-list');

// // Cuando el usuario agrega una tarea:
// btnAdd.addEventListener('click', (e) => {
//     e.preventDefault();
    
//     // 1. Modificamos los datos (Handler)
//     const updatedTasks = createNewTask(taskInput.value, prioritySelect.value);
    
//     // 2. Actualizamos la pantalla (Render)
//     renderTasks(updatedTasks, taskListContainer);
//     updateCounters(updatedTasks);
// });