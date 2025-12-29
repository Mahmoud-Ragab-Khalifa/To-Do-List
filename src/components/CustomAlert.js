import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export default function CustomAlert({ open, message, flag }) {
  return (
    <>
      <Snackbar open={open}>
        <Alert variant="filled" severity={flag}>
          <span style={{ paddingRight: "10px" }}>{message}</span>
        </Alert>
      </Snackbar>
    </>
  );
}
