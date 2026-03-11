import TodoItem from "./TodoItem";
import Css from "./TodoItems.module.css"

const TodoItems = ({ TodoItems, onDeleteClick }) => {
  return (
    <div className={Css.itemContainer}>
      {TodoItems.map((items) => (
        <TodoItem 
        key={items.name}
        todoDate={items.dueDate} 
        todoName={items.name} 
        onDeleteClick={onDeleteClick}
        ></TodoItem>
      ))};
    </div>
  );
};

export default TodoItems;
