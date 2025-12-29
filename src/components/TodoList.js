import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Todo from "./Todo";
import TextField from "@mui/material/TextField";
import { useState, useMemo, useEffect } from "react";
import { useTodos, useDispatch } from "../contexts/TodosContext";
import { useAlert } from "../contexts/AlertContext";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export default function TodoList() {
  const [title, setTitle] = useState("");
  const todos = useTodos();
  const dispatch = useDispatch();
  const displayAndHideAlert = useAlert();
  const [active, setActive] = useState("all");
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  const [targetTodo, setTargetTodo] = useState(null);
  const [inputs, setInputs] = useState({
    title: "",
    details: "",
  });

  const completedTodos = useMemo(() => {
    return todos.filter((t) => t.isCompleted);
  }, [todos]);

  const nonCompletedTodos = useMemo(() => {
    return todos.filter((t) => !t.isCompleted);
  }, [todos]);

  let renderTodos = [];

  if (active === "all") {
    renderTodos = todos;
  } else if (active === "completed") {
    renderTodos = completedTodos;
  } else {
    renderTodos = nonCompletedTodos;
  }

  const todosList = renderTodos.map((todo) => (
    <Todo
      todo={todo}
      key={todo.id}
      handleOpen={handleClickOpen}
      handleEditOpen={handleEditOpen}
    />
  ));

  function handleAddClick() {
    if (title) {
      dispatch({
        type: "add",
        payload: {
          newTitle: title,
        },
      });

      setTitle("");
      displayAndHideAlert("تمت إضافة المهمة بنجاح");
    }
  }

  useEffect(() => {
    dispatch({
      type: "get",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleClickOpen(todo) {
    setTargetTodo(todo);
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
  }

  function handleDeleteClick() {
    dispatch({
      type: "delete",
      payload: {
        targetTodo: targetTodo,
      },
    });
    setOpen(false);
    displayAndHideAlert("تم حذف المهمة بنجاح");
  }

  function handleEditOpen(todo) {
    setTargetTodo(todo);
    setInputs({ title: todo.title, details: todo.details });
    setShow(true);
  }

  function handleEditClick() {
    dispatch({
      type: "edit",
      payload: {
        id: targetTodo.id,
        title: inputs.title,
        details: inputs.details,
      },
    });
    setShow(false);
    displayAndHideAlert("تم تعديل المهمة بنجاح");
  }

  return (
    <>
      <Container maxWidth="sm">
        <Card sx={{ margin: "20px 0" }}>
          <CardContent>
            <Typography
              variant="h2"
              style={{
                textAlign: "center",
                marginBottom: "40px",
                fontWeight: "bold",
              }}
            >
              مهامي
            </Typography>
            <Divider />

            <div
              style={{ textAlign: "center", marginTop: "20px" }}
              className="filters"
            >
              <Button
                className={active === "all" ? "active" : ""}
                variant="outlined"
                sx={{ fontSize: 22, width: 100, padding: 0 }}
                onClick={() => {
                  setActive("all");
                }}
              >
                الكل
              </Button>
              <Button
                className={active === "completed" ? "active" : ""}
                variant="outlined"
                sx={{
                  fontSize: 22,
                  width: 100,
                  padding: 0,
                  margin: "0 5px 0 5px",
                }}
                onClick={() => {
                  setActive("completed");
                }}
              >
                منجز
              </Button>
              <Button
                className={active === "non-completed" ? "active" : ""}
                variant="outlined"
                sx={{ fontSize: 22, width: 100, padding: 0 }}
                onClick={() => {
                  setActive("non-completed");
                }}
              >
                غير منجز
              </Button>
            </div>

            {todosList}

            <div
              className="add-area"
              style={{ display: "flex", gap: "10px", marginTop: "20px" }}
            >
              <TextField
                id="outlined-basic"
                label="عنوان المهمة"
                variant="outlined"
                sx={{ flex: 1 }}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                }}
              />

              <Button
                variant="contained"
                sx={{ width: 120 }}
                onClick={handleAddClick}
                disabled={title.length === 0 ? true : false}
              >
                إضافة
              </Button>
            </div>
          </CardContent>
        </Card>
      </Container>

      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        sx={{ direction: "rtl" }}
      >
        <DialogTitle id="alert-dialog-title">
          {"هل انت متأكد من رغبتك فى حذف هذة المهمة؟"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع عن الحذف فى حال اختيار زر: حذف
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>إغلاق</Button>
          <Button onClick={handleDeleteClick} autoFocus>
            نعم قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>

      {show && (
        <div
          className="modal"
          onClick={(e) => {
            if (e.target.className === "modal") {
              setShow(false);
            }
          }}
        >
          <div className="modal-content">
            <h1>تعديل المهمة : </h1>
            <TextField
              id="fullWidth"
              label="عنوان المهمة"
              variant="outlined"
              fullWidth
              sx={{ margin: "15px 0" }}
              value={inputs.title}
              onChange={(e) => {
                setInputs({ ...inputs, title: e.target.value });
              }}
              focused
            />
            <TextField
              id="fullWidth"
              label="تفاصيل المهمة"
              variant="outlined"
              fullWidth
              sx={{ margin: "15px 0" }}
              value={inputs.details}
              onChange={(e) => {
                setInputs({ ...inputs, details: e.target.value });
              }}
            />

            <div className="controls">
              <Button variant="contained" onClick={handleEditClick}>
                تعديل
              </Button>
              <Button
                variant="contained"
                onClick={() => {
                  setShow(false);
                  setInputs({
                    title: "",
                    details: "",
                  });
                }}
              >
                إلغاء
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
