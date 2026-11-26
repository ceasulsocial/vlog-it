import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import ProfilePage from "./pages/ProfilePage"
import ForgotPassword from "./pages/ForgotPassword";
import AddVlog from "./pages/AddVlog";
import VlogPage from "./pages/VlogPage";

import { Navigate } from "react-router-dom";
const scrollablePaths = ["/profile", "/main"];

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const updateScrollBehavior = () => {
      const isMobile = window.matchMedia("(max-width: 900px)").matches;
      document.body.style.overflowY =
        scrollablePaths.includes(pathname) || isMobile ? "auto" : "hidden";
    };

    updateScrollBehavior();
    window.addEventListener("resize", updateScrollBehavior);
    return () => {
      window.removeEventListener("resize", updateScrollBehavior);
      document.body.style.overflowY = "";
    };
  }, [pathname]);

  return (
    <Routes>
      <Route path="/signin" element={<SignInPage/>} />
      <Route path="/signup" element={<SignUpPage/>} />
      <Route path="/forgot-password" element={<ForgotPassword/>} />
      <Route path="/profile" element={<ProfilePage/>} />
      <Route path="/addvlog" element={<AddVlog/>} />
      <Route path="/main" element={<VlogPage/>} />
      <Route path="*" element={<Navigate to="/signin" replace />} />
    </Routes>
  );
} 