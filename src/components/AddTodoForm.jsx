function AddTodoForm({ inputText, onInputChange, onAddTodo }) {
  return (
    <form onSubmit={onAddTodo}>
      <input
        type="text"
        value={inputText}
        onChange={onInputChange}
        placeholder="Todo入力"
      />
      <button type="submit">追加</button>
    </form>
  );
}

export default AddTodoForm;
