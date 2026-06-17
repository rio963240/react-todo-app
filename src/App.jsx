import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";
import FilterBar from "./components/FilterBar";
import "./App.css";
import useTodo from "./hooks/useTodo";

//カスタムフックに切り分け
function App() {
  const {
    inputText,
    filter,
    setInputText,
    setFilter,
    addTodo,
    deleteTodo,
    toggleTodo,
    filteredTodos,
    activeCount,
  } = useTodo();

  return (
    <div className="app">
      <h1>Todoアプリ</h1>
      <AddTodoForm
        inputText={inputText}
        onInputChange={(e) => setInputText(e.target.value)}
        onAddTodo={addTodo}
      />
      <FilterBar
        currentFilter={filter}
        onFilterChange={setFilter}
        activeCount={activeCount}
      />
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </div>
  );
}

export default App;
