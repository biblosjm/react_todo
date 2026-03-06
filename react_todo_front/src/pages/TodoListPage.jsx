import { useEffect, useState } from "react";
import styles from "./pagelayout.module.css";
import axios from "axios";
import TodoList from "../components/todo/TodoList";
import { useNavigate } from "react-router-dom";
const TodoListPage = () => {
  const [todoList, setTodoList] = useState([]);
  const backServer = import.meta.env.VITE_BACKSERVER;
  const navigate = useNavigate();
  const todoDetail = (todo) => {
    navigate(`/detail/${todo.todoNo}`);
  };
  useEffect(() => {
    axios
      .get(`${backServer}/todos`)
      .then((res) => {
        if (res !== "") {
          setTodoList(res.data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return (
    <div className={styles.page}>
      <h3 className={styles.page_title}>TODO 목록</h3>
      <TodoList todoList={todoList} todoDetail={todoDetail} />
    </div>
  );
};

export default TodoListPage;
