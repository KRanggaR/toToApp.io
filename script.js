function addTask() {
    let newtask = document.getElementById("taskInput");
    let taskItems = document.getElementById("task-list");
    newtaskValue = newtask.value.trim();
    if (newtaskValue == "") {
        newtask.value = "";
        return;
    }
    let taskdiv = document.createElement("div");
    taskdiv.classList.add("task-item", "d-flex", "align-items-center", "justify-content-between");
    taskdiv.innerHTML = `
        <div class="d-flex gap-2">
            <input class="check-box form-check-input" type="checkbox" value="" id="checkDefault">
            <input type="text" class="border-0 form-check-label task-value text-black" value="${newtask.value}"  disabled/>
                
            
        </div>
        <div class="d-flex gap-2">
            <button type="button" class="edit-btn btn btn-info">Edit</button>
            <button type="button" class="delete-btn btn btn-danger">Delete</button>
        </div>
    `;

    taskItems.prepend(taskdiv);
    newtask.value = "";
}

document.getElementById("task-list").addEventListener("click", function (event) {
    if (event.target.classList.contains("check-box")) {
        const label = event.target.closest('.task-item').querySelector('.task-value')
        label.classList.toggle('text-decoration-line-through');
    }
    if (event.target.classList.contains("delete-btn")) {
        event.target.closest(".task-item").remove();
    }

    if (event.target.classList.contains("edit-btn")) {
        let task = event.target.closest(".task-item");
        let label = task.querySelector(".task-value");

        if (label.disabled) {
            label.disabled = false;
            label.focus();
            event.target.textContent = "Save";
            event.target.classList.remove("btn-info");
            event.target.classList.add("btn-success");
        }
        else {
            label.disabled = true;
            event.target.textContent = "Edit";
            event.target.classList.add("btn-info");
            event.target.classList.remove("btn-success");
        }
    }

});


