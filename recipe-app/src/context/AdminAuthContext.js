import { createContext, useContext, useEffect, useState } from 'react';

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true); // NEU

  useEffect(() => {
    const stored = localStorage.getItem('adminAuth');
    if (stored) {
      setAuth(JSON.parse(stored));
    } else {
      setAuth(null);
    }
    setLoading(false); // Sobald geladen
  }, []);

  const login = async (username, password) => {
  if (username === "admin" && password === "admin123") {
    const user = { username };
    localStorage.setItem("adminUser", JSON.stringify(user));
    setAuth(user);
    return user;
  } else {
    throw new Error("Falsche Zugangsdaten");
  }
};


  const logout = () => {
    setAuth(null);
    localStorage.removeItem('adminAuth');
  };

  return (
    <AdminAuthContext.Provider value={{ auth, login, logout, loading }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);
