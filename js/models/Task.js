export class Task {
    constructor(text, prioritySelection) {
        id: crypto.randomUUID();
        text: text;
        selection: prioritySelection;
        category: prioritySelection.replace('priority-', '');
        complete: false;
        subTasks: [];
        createdAt: new Date().getTime();
    }
}