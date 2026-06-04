import { useSelector, useDispatch } from "react-redux";
import { deletetodo } from "../features/todo/todoslice";

export default function Todo() {
  const todos = useSelector((state) => state.todos ?? []);
  const dispatch = useDispatch();

  const clickhandler = (id) => {
    dispatch(deletetodo(id));
  };

  return (
    <>
      <h2>Todo List</h2>
      <ul>
        {todos.length > 0 ? (
          todos.map((todo) => (
            <li key={todo.id}>
              {todo.task} <button onClick={() => clickhandler(todo.id)}>Delete</button>
            </li>
          ))
        ) : (
          <li>No todos</li>
        )}
      </ul>
    </>
  );
}