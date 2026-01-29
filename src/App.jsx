import React, { useState } from "react";
import { Route, Routes } from "react-router";

import HomePage from "./pages/Home";

// Lazy Component Import
const AboutPage = React.lazy(() => import("./pages/About"));
const ContactPage = React.lazy(() => import("./pages/Contact"));

// Auth pages
const LoginPage = React.lazy(() => import("./pages/auth/Login"));
const SignupPage = React.lazy(() => import("./pages/auth/Signup"));
const ForgotPasswordPage = React.lazy(
  () => import("./pages/auth/ForgotPassword"),
);
const ResetPasswordPage = React.lazy(
  () => import("./pages/auth/ResetPassword"),
);

// Terms & Conditions Page & Policies
const TermsAndConditionsPage = React.lazy(
  () => import("./pages/TermsAndConditions"),
);
// Layout
import MainLayout from "./components/layouts/MainLayout";
import DashboardPage from "./pages/account/Dashboard";
import { AuthContext } from "./context/AuthContext";
import ProtectedRoutes from "./components/ProtectedRoutes";

const App = () => {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <AuthContext.Provider value={{ name: "Deepak", isLogin, setIsLogin }}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact_us" element={<ContactPage />} />
          <Route
            path="/terms_and_conditions"
            element={<TermsAndConditionsPage />}
          />
          <Route element={<ProtectedRoutes />}>
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>
        </Route>

        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/signup" element={<SignupPage />} />
        <Route path="/auth/forgot_password" element={<ForgotPasswordPage />} />
        <Route
          path="/auth/reset_password/:token"
          element={<ResetPasswordPage />}
        />
      </Routes>
    </AuthContext.Provider>
  );
};

export default App;
