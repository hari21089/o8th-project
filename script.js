function addTask() {
  let input1 = document.getElementById("input1");
  let tasktext = input1.value.trim();

  if (tasktext === "") return;

  let li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";
  
  let span = document.createElement("span");
  span.textContent = tasktext;

  //  Toggle completed (strike-through)
  span.addEventListener("click", function () {
    span.classList.toggle("completed");
  });

  let btnGroup = document.createElement("div");

  //  Edit button
  let editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "btn btn-warning btn-sm me-2";
  editBtn.onclick = function () {
    input1.value = span.textContent;
    li.remove();
  };

  //  Delete button
  let delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.className = "btn btn-danger btn-sm";
  delBtn.onclick = function () {
    li.remove();
  };

  btnGroup.appendChild(editBtn);
  btnGroup.appendChild(delBtn);

  li.appendChild(span);
  li.appendChild(btnGroup);

  document.getElementById("taskList").appendChild(li);
  input1.value = "";
}