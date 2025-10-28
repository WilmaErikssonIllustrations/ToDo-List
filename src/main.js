import "./style.css";

document.getElementById("addBtn").onclick = newElement;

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
}



