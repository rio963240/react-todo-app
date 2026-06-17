import "../App.css";
function AddTodoForm({ inputText, onInputChange, onAddTodo }) {
  return (
    <form onSubmit={onAddTodo} className="add-form">
      <input
        type="text"
        value={inputText}
        onChange={onInputChange}
        placeholder="Todo入力"
        className="input"
      />
      <button type="submit">追加</button>
    </form>
  );
}

export default AddTodoForm;
