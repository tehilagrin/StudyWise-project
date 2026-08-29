import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // state של המשתמשת: null כשאינה מחוברת, או { role: 'teacher' | 'student', name: '...' }
  const [currentUser, setCurrentUser] = useState(null);

  const login = (role, userData = {}) => {
    setCurrentUser({ role, ...userData });
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);