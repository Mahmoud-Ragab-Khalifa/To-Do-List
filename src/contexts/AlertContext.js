import { createContext, useContext, useState } from "react";
import CustomAlert from "../components/CustomAlert";

const AlertContext = createContext({});

export const AlertProvider = ({ children }) => {
  const [alertData, setAlertData] = useState({
    toggleAlert: false,
    alertMessage: "",
    alertFlag: "success",
  });

  const { toggleAlert, alertMessage, alertFlag } = alertData;

  function displayAndHideAlert(message, flag) {
    setAlertData({ toggleAlert: true, alertMessage: message, alertFlag: flag });

    setTimeout(() => {
      setAlertData({
        toggleAlert: false,
        alertMessage: message,
        alertFlag: flag,
      });
    }, 2000);
  }

  return (
    <AlertContext.Provider value={displayAndHideAlert}>
      <CustomAlert open={toggleAlert} message={alertMessage} flag={alertFlag} />
      {children}
    </AlertContext.Provider>
  );
};

export const useAlert = () => {
  return useContext(AlertContext);
};
