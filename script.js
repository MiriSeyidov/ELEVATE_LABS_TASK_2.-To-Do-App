const add_button = document.getElementById("add_button"); //creating variables
const task_input = document.getElementById("task_input");
const task_list = document.getElementById("task_list");

add_button.addEventListener("click", add_task); //adding event listener to button

function add_task() {
  //function to add task
  const text = task_input.value.trim(); //getting input and trimming whitespaces

  if (text) {
    //checking if text is not empty

    const li = document.createElement("li"); //*** creating parent li element

    const taskText = document.createElement("span"); //*** creating child span element
    taskText.textContent = text; //putting input text in span

    taskText.addEventListener("click", (event) => {
      //adding event listener to span
      taskText.classList.toggle("completed"); //adding/removing completed class with css styling
    });

    const deleteButton = document.createElement("button"); //***creating child button element
    deleteButton.textContent = "Delete"; //putting text in button
    deleteButton.className = "delete_button"; //adding class to button for css styling
    deleteButton.addEventListener("click", (event) => {
      //adding event listener to delete button
      task_list.removeChild(li); //removing parent li element on click
    });

    li.appendChild(taskText); //***appending span to  parent li
    li.appendChild(deleteButton); //***appending button to parent li
    task_list.appendChild(li); //***appending li to parent ul

    task_input.value = ""; //clearing input field after adding task
    task_input.focus(); //focusing the cursorback to input field
  }
}
