/* 
TASK BLUEPRINT + CREATION 

This is where business concepts live.

Example concepts:

Task
Goal
Habit

So inside features/tasks.js you answer questions like:

What is a task?

What properties does it have?

How is a task created?

What defaults does it have?

👉 No state
👉 No storage
👉 No mutations
*/

export function createTask(title, priority="medium", dueDate=null) {
    return {
        id: crypto.randomUUID(),
        title,
        priority,
        dueDate,
        completed: false,
        createdAt: new Date().toISOString()

    };
}
