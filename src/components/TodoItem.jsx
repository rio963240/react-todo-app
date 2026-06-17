import styles from "./TodoItem.module.css";
import "../App.css";
function TodoItem({todo,onToggle,onDelete}){
    return (
        <li className="todo-item">
            <input type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
            />
            <span className={todo.completed ? styles.completed : "todo-text"}>{todo.text}</span>
            <button onClick={() => onDelete(todo.id)}>削除</button>
        </li>
    )
}
export default TodoItem
