import { useEffect, useState } from "react";

function useTodo() {
  //state
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [inputText, setInputText] = useState("");
  const [filter, setFilter] = useState("all");

  
  //todo操作
  const addTodo = (e) => {
    e.preventDefault();
    if (inputText.trim() === "") {
      return;
    }
    setTodos([...todos, { id: Date.now(), text: inputText, completed: false }]);
    setInputText("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  //フィルター
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return {
    inputText,
    filter,
    setInputText,
    setFilter,
    addTodo,
    deleteTodo,
    toggleTodo,
    filteredTodos,
    activeCount,
  };
}

export default useTodo;
