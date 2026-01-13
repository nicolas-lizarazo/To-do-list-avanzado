// Functions that update the DOM

import { generateTaskHTML } from '../components/task-card.js';

/**
 * Función principal para actualizar la lista de tareas en el DOM
 * @param {Array} tasks - El array de tareas actual
 * @param {HTMLElement} container - El elemento donde se dibujarán (task-list)
 */

export const renderTasks = (tasks, container) => {
    container.innerHTML = '';

    if ( tasks.length === 0 ) {
        container.innerHTML = '<p class="empty-message">No hay tareas</p>'
        return;
    }

    const html = tasks.map(task => generateTaskHTML(task)).join('');
    container.innerHTML = html; 
}

/**
 * Función para actualizar los contadores del sidebar y el header
 * @param {Array} tasks - El array de tareas actual
 */

export const updateContents = ( tasks ) => {
    const { total, completed, pending, low, medium, high } = updateValues( tasks );

    const headerStatus = document.getElementById("task-header");
    if (headerStatus) headerStatus.innerHTML = `<p>You have ${pending} pending tasks out ${total} total</p>`;

    updateAside(total, completed, pending, low, medium, high);
}


const updateValues = ( tasks ) => {
    const total = tasks.length;
    const completed = tasks.filter( t => t.completed ).length;
    const pending = total - completed;
    const low = tasks.filter( t => t.category === 'low' ).length;
    const medium = tasks.filter( t => t.category === 'medium' ).length;
    const high = tasks.filter( t => t.category === 'high' ).length;
    return { total, completed, pending, low, medium, high }
}

const updateAside = ( total, completed, pending, low , medium, high ) => {
    document.getElementById('aside-total').innerHTML = total;   
    document.getElementById('aside-pending').innerHTML = pending;   
    document.getElementById('aside-completed').innerHTML = completed;   
    document.getElementById('aside-low-priority').innerHTML = low;   
    document.getElementById('aside-medium-priority').innerHTML = medium;   
    document.getElementById('aside-high-priotity').innerHTML = high;   
}