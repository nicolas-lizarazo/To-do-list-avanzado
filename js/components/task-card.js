// Contains the HTML template

const generateTask = (task) => {
    return `<article class="task-card ${task.selection}" data-id="${task.id}">
              <span class="badge">${task.category}</span>

              <div class="task-content">
                <h3>${task.text}</h3>

                <div class="input-container">
                  <div class="complete-btn" title="Complete task">
                    <i class="fas fa-check"></i>
                  </div>

                  <input type="text" class="subtask-input" placeholder="Add details or subtasks...">

                  <div class="task-actions">
                    <button class="action-btn" title="Edit"><i class="fas fa-pencil-alt"></i></button>
                    <button class="action-btn" title="Time"><i class="far fa-clock"></i></button>
                    <button class="action-btn delete-btn" title="Delete"><i class="fas fa-trash"></i></button>
                  </div>
                </div>

                <ul class="subtasks-list">
                </ul>
              </div>
              <div class="drag-handle" title="Drag to reorder">⠿</div>
            </article>`
}