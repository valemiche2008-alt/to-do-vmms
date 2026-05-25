import "./style.css"
const text = document.getElementById('text')
const taskList = document.getElementById('taskList')

function addTask() {
    const task = inputBox.value

    const li = document.createElement('li')

    li.textContent = task 
    taskList.appendChild(li)
}