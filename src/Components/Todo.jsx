import React, { useState } from "react";

function Todo() {
  const [title, settitle] = useState("");
  const [desc, setdesc] = useState("");
  const [alltodo, setalltodo] = useState([]);
  const [editIndex, seteditIndex] = useState(0);
  const handleInput = (e) => {
    settitle(e.target.value);
  };
  const handleInput2 = (e) => {
    setdesc(e.target.value);
  };
  const addTodo = () => {
    const todoDetails = {
      title,
      desc,
    };
    console.log(todoDetails);
    setalltodo([...alltodo, todoDetails]);
  };
  const delTodo = (i) => {
    alltodo.splice(i, 1);
    setalltodo([...alltodo]);
  };
  const editTodo = (i) => {
    seteditIndex(i);
    console.log(alltodo[i]);
  };
  return (
    <div>
      <h1>To-Do</h1>
      <input
        form-control
        type="text"
        onChange={handleInput}
        name="title"
      />{" "}
      <br /> <br />
      <input
        form-control
        type="text"
        onChange={handleInput2}
        name="desc"
      />{" "}
      <br /> <br />
      <button onClick={addTodo}>Add</button>
      {alltodo.map((todo, index) => {
        return (
          <div key={index}>
            <p>{todo.title}</p>
            <p>{todo.desc}</p>
            <button onClick={() => delTodo(index)}>Delete</button>
            <button
              data-bs-toggle="modal"
              data-bs-target="#exampleModal"
              onClick={() => editTodo(index)}
            >
              Edit
            </button>
          </div>
        );
      })}
      <div
        class="modal fade"
        id="exampleModal"
        tabindex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h1 class="modal-title fs-5" id="exampleModalLabel">
                Modal title
              </h1>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body"></div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button type="button" class="btn btn-primary">
                Save changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Todo;
