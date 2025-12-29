import { createContext, useContext } from "react";
import todosReducer from "../reducers/todosReducer";
import { useReducer } from "react";

// Contexts
const TodosContext = createContext([]);
const DispatchContext = createContext(null);

// Provider
export const TodosProvider = ({ children }) => {
  const [todos, dispatch] = useReducer(todosReducer, []);

  return (
    <TodosContext.Provider value={todos}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </TodosContext.Provider>
  );
};

// Custom hooks
export const useTodos = () => {
  return useContext(TodosContext);
};

export const useDispatch = () => {
  return useContext(DispatchContext);
};
