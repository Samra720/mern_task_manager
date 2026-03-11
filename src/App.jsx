import AppName from "./components/AppName"
import AddTodo from "./components/AddTodo"
import TodoItems from "./components/TodoItems"
import WelcomeMessage from "./components/WelcomeMessage"
import "./App.css"
import { useState } from "react";

function App() {

  // const initialTodoItems = [
  //   {
  //     name: "Visit Mars",
  //     dueDate: "9/2/2026",
  //   },
  //   {
  //     name: "To see the inside of a black hole",
  //     dueDate: "9/2/2026",
  //   },
  //   {
  //     name: "Learn Quantum Physics",
  //     dueDate: "10/2/2026",
  //   },
  // ];

  const [todoItems, setTodoItems] = useState([]);
  const handleNewItem = (itemName, itemDueDate) => {
  //   console.log(`New Item Added: ${itemName} Date: ${itemDueDate}`);
  //   const newTodoItems = [
  //     ...todoItems,
  //     {name: itemName, dueDate: itemDueDate}
  //   ];
  //   setTodoItems(newTodoItems);

  setTodoItems((currValue) => [
    ...currValue,
    {name: itemName, dueDate: itemDueDate},
  ]);
  };

  const handleDeleteItem = (todoItemName) => {
    const newTodoItems = todoItems.filter(item => item.name !== todoItemName);
    setTodoItems(newTodoItems);
    console.log(`Item Deleted ${todoItemName}.`);
  };

  return <center className="todo-container">

    <AppName />
    <AddTodo onNewItem={handleNewItem} />
    <WelcomeMessage todoItems={todoItems} />
    <TodoItems TodoItems={todoItems} onDeleteClick={handleDeleteItem}></TodoItems>

  </center>
}

export default App
