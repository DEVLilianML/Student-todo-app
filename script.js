const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

//ADD TASK
addTaskBtn.addEventListener('click', () => {
    if (taskInput.value.trim() === "") return;

    const li = document.createElement('li');
    const taskText = document.createElement('span');
    taskText.textContent = taskInput.value;

    const actions = document.createElement('div');
    actions.classList.add('actions');

    //complete button
    const completeBtn = document.createElement('button');
    completeBtn.textContent = '✓';
    completeBtn.addEventListener('click', () => {
        taskText.classList.toggle('completed');
    });

   //edit button
    const editBtn = document.createElement('button');
    editBtn.textContent = "Edit";
    editBtn.addEventListener('click', () => {
        const newTask = prompt('Edit your task:', taskText.textContent);
        if (newTask !== null && newTask.trim() !== '') {
            taskText.textContent = newTask;
        }   
    });

    //delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete');
    deleteBtn.addEventListener('click', () => {
        li.remove();
    });

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(taskText);
    li.appendChild(actions);
    taskList.appendChild(li);

    taskInput.value = '';

}); 