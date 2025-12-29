import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import { useDispatch } from "../contexts/TodosContext";
import { useAlert } from "../contexts/AlertContext";

export default function Todo({ todo, handleOpen, handleEditOpen }) {
  const dispatch = useDispatch();
  const displayAndHideAlert = useAlert();

  function handleCheckClick() {
    dispatch({
      type: "check",
      payload: todo,
    });
    displayAndHideAlert("تم التحديث بنجاح", "warning");
  }

  return (
    <div className="todo">
      <div className="info">
        <h1
          className="title"
          style={{
            textDecoration: todo.isCompleted ? "line-through" : "none",
          }}
        >
          {todo.title}
        </h1>
        <p
          className="details"
          style={{
            textDecoration: todo.isCompleted ? "line-through" : "none",
          }}
        >
          {todo.details}
        </p>
      </div>

      <div className="controls">
        <button
          style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            color: todo.isCompleted ? "#fff" : "#4CAF50",
            backgroundColor: todo.isCompleted ? "#4CAF50" : "#fff",
            border: "2px solid #4CAF50",
          }}
          onClick={handleCheckClick}
        >
          <CheckIcon />
        </button>

        <button
          style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            color: "#0075ff",
            backgroundColor: "#fff",
            border: "2px solid #0075ff",
          }}
          onClick={() => {
            handleEditOpen(todo);
          }}
        >
          <EditIcon />
        </button>

        <button
          style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            color: "red",
            backgroundColor: "#fff",
            border: "2px solid red",
          }}
          onClick={() => {
            handleOpen(todo);
          }}
        >
          <DeleteOutlineIcon />
        </button>
      </div>
    </div>
  );
}
