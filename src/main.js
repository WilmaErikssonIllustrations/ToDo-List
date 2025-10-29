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
