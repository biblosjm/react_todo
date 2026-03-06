import { useEffect, useState } from "react";
import styles from "./TodoDetail.module.css";
import axios from "axios";
const TodoDetail = ({ todoNo }) => {
  const [todo, setTodo] = useState({
    todoNo: "",
    todoWriter: "",
    todoContent: "",
    todoDate: "",
    todoDone: 0,
  });
  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BACKSERVER}/todos/${todoNo}`)
      .then((res) => {
        setTodo(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return (
    <div className={styles.div_wrap}>
      <div className={styles.div_top}>
        <ul className={styles.title_ul}>
          <li className={todo.todoDone === 0 ? styles.badge1 : styles.badge2}>
            {todo.todoDone === 0 ? "진행중" : "완료"}
          </li>
          <li>No.{todo.todoNo}</li>
        </ul>
      </div>
      <div className={styles.div_mid}>
        <ul className={styles.content_ul}>
          <li>작성자</li>
          <li>{todo.todoWriter}</li>
        </ul>
        <ul className={styles.content_ul}>
          <li>내용</li>
          <li>{todo.todoContent}</li>
        </ul>
        <ul className={styles.content_ul}>
          <li>작성일</li>
          <li>{todo.todoDate}</li>
        </ul>
      </div>
      <div className={styles.div_bottom}>
        <div className={styles.button_wrap}>
          <button>{todo.todoDone === 0 ? "완료처리" : "완료됨"}</button>
          <button>삭제</button>
        </div>
      </div>
    </div>
  );
};
export default TodoDetail;
