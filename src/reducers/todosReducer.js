import { v4 as uuidv4 } from "uuid";

export default function todosReducer(currentTodos, action) {
  const { type, payload } = action;

  switch (type) {
    case "add": {
      const updatedTodos = [
        ...currentTodos,
        {
          id: uuidv4(),
          title: payload.newTitle,
          details: "",
          isCompleted: false,
        },
      ];
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }

    case "delete": {
      const updatedTodos = currentTodos.filter(
        (t) => t.id !== payload.targetTodo.id
      );
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }

    case "edit": {
      const { id, title, details } = payload;
      const updatedTodos = currentTodos.map((t) => {
        if (t.id === id) {
          return {
            ...t,
            title: title,
            details: details,
          };
        } else {
          return t;
        }
      });
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }

    case "check": {
      const updatedTodos = currentTodos.map((t) => {
        if (t.id === payload.id) {
          return {
            ...t,
            isCompleted: !t.isCompleted,
          };
        } else {
          return t;
        }
      });
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }

    case "get": {
      return JSON.parse(localStorage.getItem("todos")) ?? [];
    }

    default: {
      throw Error("Undefined Action:" + type);
    }
  }
}
