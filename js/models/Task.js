export class Task {
constructor(text, prioritySelection, id = null, complete = false, createdAt = null) {
        this.id = id || crypto.randomUUID();
        this.text = text;
        this.selection = prioritySelection;
        this.category = prioritySelection.replace('priority-', '');
        this.complete = complete;
        this.subTasks = [];
        this.createdAt = createdAt || new Date().getTime();
    }
}