import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import {
  loginUser,
  logoutUser,
  getCurrentUser
} from "../services/authService";


// =========================================================
// AUTH CONTEXT
// =========================================================

const AuthContext =
  createContext(null);


// =========================================================
// PROVIDER
// =========================================================

export function AuthProvider({
  children
}) {

  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);


  // =======================================================
  // CHECK EXISTING LOGIN
  // =======================================================

  useEffect(() => {

    const savedUser =
      getCurrentUser();


    if (savedUser) {

      setUser(
        savedUser
      );

    }


    setLoading(false);

  }, []);


  // =======================================================
  // LOGIN
  // =======================================================

  const login = async (
    email,
    password
  ) => {

    const result =
      await loginUser(
        email,
        password
      );


    if (
      result.success &&
      result.user
    ) {

      setUser(
        result.user
      );

    }


    return result;

  };


  // =======================================================
  // LOGOUT
  // =======================================================

  const logout = () => {

    logoutUser();

    setUser(null);

  };


  // =======================================================
  // CONTEXT VALUE
  // =======================================================

  const value = {

    user,

    loading,

    login,

    logout,

    isAuthenticated:
      Boolean(user)

  };


  return (

    <AuthContext.Provider
      value={value}
    >

      {children}

    </AuthContext.Provider>

  );

}


// =========================================================
// USE AUTH
// =========================================================

export const useAuth = () => {

  const context =
    useContext(
      AuthContext
    );


  if (!context) {

    throw new Error(
      "useAuth must be used inside AuthProvider"
    );

  }


  return context;

};