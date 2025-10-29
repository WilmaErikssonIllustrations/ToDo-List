
import "./style.css";

class Task{
    text;
    done;
    
    constructor(text, done){
    this.text = text;
    this.done = done;
    }

}

//header
const myHeader = document.createElement("header");
const app = document.getElementById("app");
app.appendChild(myHeader);

//title
const title = document.createElement("h1");
title.innerHTML = "Today's Todos";
myHeader.appendChild(title);

//main
const main = document.createElement("main");
app.appendChild(main);

const ol = document.createElement("ol");
main.appendChild(ol);

//array
const taskOne = new Task("Koda mer", false);
const taskTwo = new Task("Stressa inte", false);

const todos = [taskOne, taskTwo];

todos.forEach((task) => {
  console.log(task);

  const li = document.createElement("li")
  ol.appendChild(li);
  li.className = "task";

  const text = document.createElement("p");
  const done = document.createElement("input");


  text.innerHTML = task.text;
  done.type = "checkbox";
  done.checked = task.done;

  li.appendChild(done);
  li.appendChild(text);
  
  done.addEventListener("click", remove);
  function remove() {
    li.style.display = "none";

  }

});

/*
done.addEventListener("click", remove);
function remove() {
li.style.display = "none";

        const undoBtn = document.createElement("BUTTON");
        const app= document.getElementById("app");
        app.appendChild(undoBtn);
        undoBtn.className = "undoBtn";

        undoBtn.addEventListener("click", undo);
        function undo() {
            li.style.display = "flex";
            undoBtn.style.display = "none";

        }

}


//function toDo.push = lägg till list item (vg krav)
//input tags


/*document.getElementById("addBtn").onclick = newElement;

function newElement() {
    const li = document.createElement("li");
    const inputValue = document.getElementById("headerInput").value;
    const newListItem = document.createTextNode(inputValue);
    li.appendChild(newListItem);
    document.getElementById("toDoList").appendChild(li);

    const span = document.createElement("SPAN");
    const xBtn = document.createTextNode("X");
    span.className = "close";
    span.appendChild(xBtn);
    li.appendChild(span);

    const span2 = document.createElement("SPAN");
    const checkBox = document.createTextNode("✓");
    span2.className = "checkBox";
    span2.appendChild(checkBox);
    li.appendChild(span2);

    span2.addEventListener("click", markAsFinished);
    function markAsFinished() {
        li.style.color = "#e9ddd6";
        li.style.textDecoration = "line-through";
        span2.style.backgroundColor = "rgb(133, 185, 133)";
        span2.style.color = "white";
        span2.style.border = "none";
    }

    span.addEventListener("click", remove);
    function remove() {
        li.style.display = "none";

        const undoBtn = document.createElement("BUTTON");
        const app= document.getElementById("app");
        app.appendChild(undoBtn);
        undoBtn.className = "undoBtn";

        undoBtn.addEventListener("click", undo);
        function undo() {
            li.style.display = "flex";
            undoBtn.style.display = "none";

        }
    }    
}*/