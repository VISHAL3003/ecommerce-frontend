import { createContext, useContext, useState, useEffect } from "react";
import secureLocalStorage from "react-secure-storage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(secureLocalStorage.getItem("token"));

  useEffect(() => {
    if (token) {
      secureLocalStorage.setItem("token", token);
    } else {
      secureLocalStorage.removeItem("token");
    }
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, setToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
