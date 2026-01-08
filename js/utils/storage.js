const key = 'my_to_do_list';

export const saveStorage = ( tasks ) => {
    localStorage.setItem( key, JSON.stringify(tasks) );
}

export const loadStorage = () => {
    return localStorage.getItem( key, JSON.parse(tasks) );
}