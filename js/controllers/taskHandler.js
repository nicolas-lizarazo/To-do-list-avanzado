// Functions for adding/deleting/toggling

import { loadStorage, saveStorage } from "../utils/storage.js";

let tasks;

export const addTask = ( task ) => {
    if ( task !== null && task != undefined ) {
        tasks.push( task )
        saveTasks();
    };
}

export const deleteTask = ( id ) => {
    tasks = tasks.filter( task => task.id !== id );
}

export const loadTasks = () => {
    tasks = loadStorage();
}

export const saveTasks = () => {
    saveStorage( tasks );
}

export const getTasks = () => {
    return tasks;
}