// Functions that update the DOM

import { generateTaskHTML } from '../components/taskCard.js';

/**
 * Función principal para actualizar la lista de tareas en el DOM
 * @param {Array} tasks - El array de tareas actual
 * @param {HTMLElement} container - El elemento donde se dibujarán (task-list)
 */
export const renderTasks = (tasks, container) => {
    // 1. Limpiamos el contenedor para evitar duplicados
    container.innerHTML = '';

    // 2. Si no hay tareas, podemos mostrar un mensaje (opcional)
    if (tasks.length === 0) {
        container.innerHTML = '<p class="empty-message">No hay tareas pendientes</p>';
        return;
    }

    // 3. Generamos el HTML de todas las tareas y lo insertamos
    // Usamos .map para convertir objetos en strings y .join para unirlos
    const html = tasks.map(task => generateTaskHTML(task)).join('');
    container.innerHTML = html;
};

/**
 * Función para actualizar los contadores del sidebar y el header
 * @param {Array} tasks - El array de tareas actual
 */
export const updateCounters = (tasks) => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    // Actualizamos el texto del header (puedes usar IDs en tu HTML para esto)
    const headerStatus = document.querySelector('.tasks-header p');
    if (headerStatus) {
        headerStatus.innerText = `You have ${pending} pending tasks out of ${total} total`;
    }

    // Aquí podrías buscar los <span> del sidebar y actualizarlos también
    // Ejemplo: document.querySelector('#all-count').innerText = total;
};