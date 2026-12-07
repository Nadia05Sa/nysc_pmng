import { createContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const { authService } = await import('../services');
          const data = await authService.me();
          if (mounted) {
            setUser({
              id: data.id,
              nombre: data.nombre,
              correo: data.correo,
              role: data.rol || data.role,
            });
          }
        } catch {
          if (mounted) {
            setUser(null);
            localStorage.removeItem('token');
          }
        } finally {
          if (mounted) setLoading(false);
        }
      } else if (mounted) {
        setLoading(false);
      }
    };

    init();

    return () => {
      mounted = false;
    };
  }, []);

  const login = async (credentials) => {
    const { authService } = await import('../services');
    const data = await authService.login(credentials);
    localStorage.setItem('token', data.token);
    const nextUser = {
      id: data.id,
      nombre: data.nombre,
      correo: data.correo,
      role: data.rol || data.role,
    };
    setUser(nextUser);
    return { ...data, ...nextUser };
  };

  const logout = async () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const value = { user, loading, login, logout, isAuthenticated: !!user };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
