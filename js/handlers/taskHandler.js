// Functions for adding/deleting/toggling

const tasks = [];

export const addTask = ( task ) => {
    if ( task !== null && task != undefined ) tasks.push( task );
}

export const deleteTask = ( id ) => {
    tasks = tasks.filter( task => task.id !== id );
}