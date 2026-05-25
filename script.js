// Form Validation

let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let error = document.getElementById("error");

    if (name === "" || email === "" || message === "") {

        error.innerText = "Please fill all fields";

    }
    else if (!email.includes("@")) {

        error.innerText = "Enter a valid email";

    }
    else {

        error.style.color = "green";
        error.innerText = "Form Submitted Successfully";

    }

});


// Todo List

function addTask() {

    let taskInput = document.getElementById("taskInput");

    let taskText = taskInput.value;

    if (taskText === "") {

        alert("Please enter a task");

        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${taskText}
        <button class="delete-btn" onclick="removeTask(this)">
            Delete
        </button>
    `;

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}


// Remove Task

function removeTask(button) {

    button.parentElement.remove();
}