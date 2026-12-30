let ulList = document.getElementById("todoItemsContainer");
let addTodoButton = document.getElementById("addTodoButton");
let saveTodoButton = document.getElementById("saveTodoButton");



saveTodoButton.onclick = function(){
     localStorage.setItem("todoList", JSON.stringify(todoList));
}

function getTodoLIstFromLocalStorage(){
    let stringifiedTodoList = localStorage.getItem("todoList");
    let parsedTodoList = JSON.parse(stringifiedTodoList);
    if(parsedTodoList === null){
        return [];
    }else{
        return parsedTodoList;
    }
}

let todoList = getTodoLIstFromLocalStorage();



for(let todo of todoList){
    createAndAppendTodo(todo);
}

function checkTodoStatusChange(checkboxId, labelId, todoId){
    let checkboxElement = document.getElementById(checkboxId);
    let labelElement = document.getElementById(labelId);

    if(checkboxElement.checked === true){
        labelElement.classList.add("checked");
    } else {
        labelElement.classList.remove("checked");
    }

    let todoObjectIndex = todoList.findIndex(function(eachItem){
        let eachTodo = "todo"+eachItem.uniqueNo;
        if(eachTodo === todoId){
            return true;
        }else{
            return false;
        }
    })

    let eachTodoObject = todoList[todoObjectIndex];
    if(eachTodoObject.isChecked === true){
        eachTodoObject.isChecked = false;
    }else{
        eachTodoObject.isChecked = true;
    }

}

function deleteTodoItem(todoId){
    let todoElement = document.getElementById(todoId);
    ulList.removeChild(todoElement);
    let deleteIndex = todoList.findIndex(function(eachItem){
        let eachTodoId = "todo"+eachItem.uniqueNo;
        if(eachTodoId === todoId){
            return true;
        }else{
            return false;
        }

    })
    todoList.splice(deleteIndex, 1);
}



function createAndAppendTodo(todo){
    let checkboxId = "checkbox" + todo.uniqueNo;
    let labelId = "label" + todo.uniqueNo;
    let todoId = "todo" + todo.uniqueNo;


    let todoElement = document.createElement("li");
    todoElement.classList.add("todo-item-container", "d-flex", "flex-row");
    todoElement.id = todoId;
    ulList.appendChild(todoElement);

    let inputElement = document.createElement("input");
    inputElement.type = "checkbox";
    inputElement.id = checkboxId;
    inputElement.checked = todo.isChecked;
    inputElement.classList.add("checkbox-input");
    inputElement.onclick = function(){
        checkTodoStatusChange(checkboxId, labelId, todoId);
    }
    todoElement.appendChild(inputElement);

    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container", "d-flex", "flex-row");
    todoElement.appendChild(labelContainer);

    let labelElement = document.createElement("label");
    labelElement.setAttribute("for", checkboxId);
    labelElement.classList.add("checkbox-label");
    if(todo.isChecked === true){
        labelElement.classList.add("checked");
    }
    labelElement.textContent = todo.text;
    labelElement.id = labelId;
    labelContainer.appendChild(labelElement);

    let deleteIconContainer = document.createElement("div");
    deleteIconContainer.classList.add("delete-icon-container");
    labelContainer.appendChild(deleteIconContainer);

    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon");
    deleteIcon.onclick = function(){
        deleteTodoItem(todoId);
    }
    deleteIconContainer.appendChild(deleteIcon);
}

addTodoButton.onclick = function(){
    let todoUserInput = document.getElementById("todoUserInput");
    let todoUserInputValue = todoUserInput.value.trim();

    if(todoUserInputValue === ""){
        alert("Please Enter a task");
        return;
    }

    let maxUniqueNo = todoList.reduce(function(max, item){
        return item.uniqueNo > max ? item.uniqueNo : max;
    }, 0);
    let todo = {
        text: todoUserInputValue,
        uniqueNo: maxUniqueNo + 1,
        isChecked: false
    }

    todoList.push(todo);
    createAndAppendTodo(todo);
    todoUserInput.value = "";
}