import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(() => {
    const saved = localStorage.getItem('sp_customer');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('sp_token') || null);
  const [role, setRole] = useState(() => localStorage.getItem('sp_role') || null);

  function login(userData, authToken) {
    setCustomer(userData);
    setToken(authToken);
    setRole(userData.role);
    localStorage.setItem('sp_customer', JSON.stringify(userData));
    localStorage.setItem('sp_token', authToken);
    localStorage.setItem('sp_role', userData.role);
  }

  function logout() {
    setCustomer(null);
    setToken(null);
    setRole(null);
    localStorage.removeItem('sp_customer');
    localStorage.removeItem('sp_token');
    localStorage.removeItem('sp_role');
  }

  return (
    <AuthContext.Provider value={{ customer, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
