import "./App.css";
import TodoList from "./components/TodoList";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { TodosProvider } from "./contexts/TodosContext";
import { AlertProvider } from "./contexts/AlertContext";

const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
  palette: {
    primary: {
      main: "#FF5733",
    },
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <AlertProvider>
        <TodosProvider>
          <div className="App">
            <TodoList />
          </div>
        </TodosProvider>
      </AlertProvider>
    </ThemeProvider>
  );
}
