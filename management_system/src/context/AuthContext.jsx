import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  const login = async (email, password) => {

    // Temporary frontend authentication
    // This will later be replaced by a backend API request.

    if (
      email === "admin@gmail.com" &&
      password === "admin123"
    ) {

      const adminUser = {
        id: 1,
        name: "Admin",
        email: email,
        role: "admin"
      };

      setUser(adminUser);

      return {
        success: true,
        user: adminUser
      };
    }

    if (
      email === "user@gmail.com" &&
      password === "user123"
    ) {

      const normalUser = {
        id: 2,
        name: "User",
        email: email,
        role: "user"
      };

      setUser(normalUser);

      return {
        success: true,
        user: normalUser
      };
    }

    return {
      success: false,
      message: "Invalid email or password"
    };
  };


  const logout = () => {
    setUser(null);
  };


  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}


export function useAuth() {

  return useContext(AuthContext);

}