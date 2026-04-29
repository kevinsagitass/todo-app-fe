import React, { useState } from "react";
import { AuthContext } from "./AuthContext";

function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({
    id: 1,
  });

  const login = () => {
    setIsAuthenticated(true);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, user }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
