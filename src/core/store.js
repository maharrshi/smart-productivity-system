import { state } from "./state.js";
/* 
RULES TO MODIFY STATE

🗄️ 2️⃣ core/store.js → “Where is data stored & controlled?”
This is the single source of truth.
store.js answers:
Where are tasks stored?
Who is allowed to change tasks?
How do we add/remove/update safely?

👉 State lives here
👉 Mutations are controlled here
👉 No knowledge of UI or how tasks are shaped internally
*/
export function addTask({ task }) {
    state.tasks = [...state.tasks,task];
    console.log("State after adding task:", state.tasks);

}
export function removeTask(id) {
  state.tasks = state.tasks.filter(task => task.id !== id);
}

export function toggleTaskCompletion(id){
    state.tasks = state.tasks.map(task =>
        task.id ===id
        ? {...task, completed: !task.completed}
        :task
    );
}

export function getAllTasks() {
  //This only protects the array from being immutable but not the objects inside
  //return [...state.tasks];
  return state.tasks.map(task => ({ ...task }));
  /*
    const tasks = getTasks();
    tasks.pop();
    state.tasks.length ===1;
    For full immutablity, later we can do:
    return state.tasks.map(task => ({ ...task }));
    why is the above needed? Let's say someone does as below:
    const tasks = getTasks();
tasks[0].completed = true;
the object is mutable so to avoid it we apply spread operator for taking everything inside task and copy it into a new object 

    */
}
