import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router";

const ProtectedRoutes = () => {
  const { isLogin } = useContext(AuthContext);

  return !isLogin ? <Navigate to={"/auth/login"} replace /> : <Outlet />;
};

export default ProtectedRoutes;
