import { createContext, useContext, useEffect, useState } from 'react';

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true); // NEU

useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch(`http://localhost:9000/api/protected/`, {
          credentials: "include"
        });

        if (response.ok) {
          const data = await response.json();
          setAuth({ userId: data.userId });
        } else {
          setAuth(null);
        }
      } catch (err) {
        console.error("Auth check failed", err);
        setAuth(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);


  const login = async (username, password) => {
  try {
    const response = await fetch(`http://localhost:9000/api/protected/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
      credentials: "include"
    });

    if (!response.ok) {
      const data = await response.json();
      alert(data.message || 'Login failed');
      return;
    }

    const data = await response.json();
    setAuth(!!data.userId);

  } catch (err) {
    console.error("Login error", err);
    alert("Login request failed");
  }
};


 const logout = async () => {
  try {
    const response = await fetch(`http://localhost:9000/api/protected/logout`, {
      method: "POST",
      credentials: "include"
    });
    if (response.ok) {
      setAuth(null);
    } else {
      alert("Logout failed");
    }
  } catch (err) {
    console.error("Logout error", err);
  }
};


  return (
    <AdminAuthContext.Provider value={{ auth, login, logout, loading }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);
