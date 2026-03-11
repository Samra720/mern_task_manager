import { useRef } from "react";
import { FaAddressBook } from "react-icons/fa6";
import Css from "./AddTodo.module.css";

function AddTodo({ onNewItem }) {

  const todoNameElement = useRef();
  const dueDateElement = useRef();

  const handleAddButtonClicked = (event) => {
    event.preventDefault();
    const todoName = todoNameElement.current.value;
    const dueDate = dueDateElement.current.value;
    todoNameElement.current.value = "";
    dueDateElement.current.value = "";
    onNewItem(todoName, dueDate);
  };

  return (
    <div className="container text-center">
      <form className="row kg-row">
        <div className="col-6">
          <input
            type="text"
            placeholder="Enter Todo Here"
            className={Css.inputTodo}
            ref={todoNameElement}
          />
        </div>
        <div className="col-4">
          <input
            type="date"
            className={Css["inputTodo"]}
            ref={dueDateElement}
          />
        </div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-success kg-button"
            onClick={handleAddButtonClicked}
          >
            <FaAddressBook />
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddTodo;
