const taskInput =
document.getElementById("taskInput");
const addBtn=
document.getElementById("addBtn");
const taskList=
document.getElementById("taskList");
console.log("js connected")
  
function saveTasks(){
    localStorage.setItem("tasks",taskList.innerHTML

  )
}
addBtn.addEventListener("click",function(){
    let task =taskInput.value;
    if(task=== ""){
    alert("please enter a task")
    return;}
    let li =document.createElement("li")
    li.textContent=task;
    let deleteBtn=
    document.createElement("button")
    deleteBtn.textContent="Delete"
    deleteBtn.addEventListener("click",function(){
        li.remove();
        localStorage.setItem("tasks",taskList.innerHTML);
    });
    li.addEventListener("click",function(){
       li.classList.toggle("completed")
       saveTasks();
       updateCounter();
       updatecompletedcounter();
       updatependingcounter();  
       
    });
    li.appendChild(deleteBtn)
    taskList.appendChild(li);
    saveTasks();
    updateCounter();
    taskInput.value="";
});
    taskInput.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        addBtn.click();
    }
});

function updateCounter(){
    let totalTasks = taskList.children.length;
    document.getElementById("counter").textContent =
    "Total tasks: " + totalTasks;
}
function updatecompletedcounter(){
    let completedTasks = taskList.querySelectorAll(".completed").length;
    document.getElementById("completedCounter").textContent =
    "Completed tasks: " + completedTasks;
}
function updatependingcounter(){
    let pendingTasks = taskList.querySelectorAll("li:not(.completed)").length;
    document.getElementById("pendingCounter").textContent =
    "Pending tasks: " + pendingTasks;
}

taskList.innerHTML = localStorage.getItem("tasks") || "";
updateCounter();
updatecompletedcounter();
updatependingcounter();