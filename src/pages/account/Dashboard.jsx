import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const DashboardPage = () => {
  const { isLogin } = useContext(AuthContext);

  return <div>DashboardPage</div>;
};

export default DashboardPage;
