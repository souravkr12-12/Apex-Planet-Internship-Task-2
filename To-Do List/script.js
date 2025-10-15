const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');


function addTask() {
const taskText = taskInput.value.trim();

if (taskText === '') {
alert('⚠️ Please enter a task.');
return;
}

     
const li = document.createElement('li');
li.textContent = taskText;

const deleteBtn = document.createElement('button');
deleteBtn.textContent = 'Delete';
deleteBtn.className = 'deleteBtn';

li.appendChild(deleteBtn);

li.addEventListener('click', function (e) {
if (e.target.tagName !== 'BUTTON') {
    li.classList.toggle('completed');
    }
});

deleteBtn.addEventListener('click', function () {
    li.remove();
});

taskList.appendChild(li);
taskInput.value = '';
 }

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
      addTask();
    }
});