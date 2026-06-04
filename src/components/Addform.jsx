import { useState } from "react";
import { useDispatch } from "react-redux";
import { addtodo } from "../features/todo/todoslice";

export default function Addform() {
  const [task, settask] = useState("");
  const dispatch = useDispatch();

  const onsubmithandler = (evt) => {
    evt.preventDefault();
    console.log(task);
    dispatch(addtodo(task));
    settask("");
  };

  return (
    <>
      <form onSubmit={onsubmithandler}>
        <input
          type="text"
          placeholder="Write Task"
          value={task}
          onChange={(e) => settask(e.target.value)}
        />
        <button>Add Task</button>
      </form>
    </>
  );
}