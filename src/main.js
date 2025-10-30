import "./style.css";

class Task {
    text;
    done;
    closed;

    constructor(text, done, closed) {
        this.text = text;
        this.done = done;
        this.closed = closed;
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

//form
const myInput = document.createElement("input");
myHeader.appendChild(myInput);
myInput.className = "myInput";
myInput.placeholder = "my new thing to do...";

const addBtn = document.createElement("button");
addBtn.className = "addBtn";
addBtn.innerHTML = "Add"
myHeader.appendChild(addBtn);

//main
const main = document.createElement("main");
app.appendChild(main);

const ol = document.createElement("ol");
main.appendChild(ol);

//resetbutton in main
const resetBtn = document.createElement("button");
const buttonDiv = document.createElement("div");
main.appendChild(buttonDiv);
buttonDiv.appendChild(resetBtn);
buttonDiv.className = "buttonsContainer ";
resetBtn.className = "resetBtn";
resetBtn.innerHTML = "Clear";

//array
const taskOne = new Task("Koda mer", false, false);
const taskTwo = new Task("Stressa inte", false, false);

const todos = [taskOne, taskTwo];

//functions

function repeat() {

    ol.innerHTML = "";

    addBtn.onclick = newElement;
    function newElement() {
        const inputValue = myInput.value;
        console.log(inputValue);
        const newTask = new Task(inputValue, false, false);
        todos.push(newTask);
        console.log(todos);
        myInput.value = "";
        repeat();
    }

    todos.forEach((task) => {

        const li = document.createElement("li")
        ol.appendChild(li);
        li.className = "task";

        const text = document.createElement("p");
        const done = document.createElement("input");
        const closed = document.createElement("button");

        text.innerHTML = task.text;
        done.type = "checkbox";
        done.checked = task.done;
        closed.type = "button";
        closed.className = "btn-close";

        li.appendChild(done);
        li.appendChild(text);
        li.appendChild(closed);

        resetBtn.addEventListener("click", reset);
        function reset() {
            todos.splice(0);
            repeat();
        }

        done.addEventListener("click", check);
        function check() {
            if (done.checked) {
                task.done = true;
                console.log(task);
            } else {
                task.done = false;
                console.log(task);
            }
        }

        closed.addEventListener("click", remove);
        function remove() {
            const i = todos.indexOf(task);
            console.log(i);
            todos.splice(i, 1);

            task.closed = true;
            console.log(task);

            repeat();
        }


    });

}

let string = JSON.stringify(todos);
localStorage.setItem("todos", string);

repeat();


