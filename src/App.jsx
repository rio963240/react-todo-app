import { useState } from "react";
import AddTodoForm from "./components/AddTodoForm";

function App() {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState("");
  const addTodo = (e) => {
    e.preventDefault();
    setTodos([...todos, { id: Date.now(), text: inputText, completed: false }]);
    setInputText("");
  };

  return (
    <div className="app">
      <h1>Todoアプリ</h1>
      <AddTodoForm
        inputText={inputText}
        onInputChange={(e) => setInputText(e.target.value)}
        onAddTodo={addTodo}
      />
    </div>
  );
}

export default App;
