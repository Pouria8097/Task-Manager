const taskInput=
document.getElementById("taskInput");
const addBtn=
document.getElementById("addBtn");
const taskList=
document.getElementById("taskList");

addBtn.addEventListener("click",()=>{
   const taskText=taskInput.value.trim() ;
   if(taskText===""){
    return;
   }

const li=document.createElement("li");
const taskSpan=
document.createElement("span");
taskSpan.textContent=taskText;

const doneBtn=
document.createElement("button");
doneBtn.textContent="✔️";

const deleteBtn=
document.createElement("button");
deleteBtn.textContent="❌";

taskList.appendChild(li);
taskInput.value="";


doneBtn.addEventListener("click",()=>{
    taskSpan.classList.toggle("completed");

});

deleteBtn.addEventListener("click",()=>{
    li.remove();
});
li.appendChild(taskSpan);
li.appendChild(doneBtn);
li.appendChild(deleteBtn);

taskList.appendChild(li);

});

