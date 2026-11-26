import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import ProfilePage from "./pages/ProfilePage"
import ForgotPassword from "./pages/ForgotPassword";
import { Navigate } from "react-router-dom";

const scrollablePaths = ["/profile"];

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.overflowY = scrollablePaths.includes(pathname) ? "auto" : "hidden";

    return () => {
      document.body.style.overflowY = "";
    };
  }, [pathname]);

  return (
    <Routes>
      <Route path="/signin" element={<SignInPage/>} />
      <Route path="/signup" element={<SignUpPage/>} />
      <Route path="/forgot-password" element={<ForgotPassword/>} />
      <Route path="/profile" element={<ProfilePage/>} />
      <Route path="*" element={<Navigate to="/signin" replace />} />
    </Routes>
  );
} 