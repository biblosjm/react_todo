import styles from "./TodoList.module.css";
const TodoList = ({ todoList, todoDetail }) => {
  return (
    <div className={styles.list}>
      {todoList.map((todo, i) => {
        return (
          <TodoItem todoDetail={todoDetail} todo={todo} key={"todo-" + i} />
        );
      })}
    </div>
  );
};
const TodoItem = ({ todo, todoDetail }) => {
  return (
    <ul
      className={styles.item}
      onClick={() => {
        todoDetail(todo);
      }}
    >
      <li className={styles.content}>
        <span className={styles.todo_content}>{todo.todoContent}</span>
        <span className={styles.todo_writer}>{todo.todoWriter}</span>
      </li>
      <li>
        <span className={todo.todoDone === 0 ? styles.badge1 : styles.badge2}>
          {todo.todoDone === 0 ? "진행중" : "완료"}
        </span>
      </li>
    </ul>
  );
};
export default TodoList;
