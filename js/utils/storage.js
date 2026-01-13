import { Task } from "../models/task.js";

const key = 'my_to_do_list';

export const saveStorage = ( tasks ) => {
    localStorage.setItem( key, JSON.stringify(tasks) );
}

export const loadStorage = () => {
    const data = localStorage.getItem( key );
    const tempArray = data ? JSON.parse(data) : [];

    return tempArray.map(t => new Task(
        t.text, 
        t.selection, 
        t.id, 
        t.complete, 
        t.createdAt
    ));
}