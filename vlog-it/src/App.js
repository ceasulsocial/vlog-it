import { Routes, Route } from "react-router-dom";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import ForgotPassword from "./pages/ForgotPassword";
import { Navigate } from "react-router-dom";

export default function App() {
  return (
    <Routes>
      <Route path="/signin" element={<SignInPage/>} />
      <Route path="/signup" element={<SignUpPage/>} />
      <Route path="/forgot-password" element={<ForgotPassword/>} />
      <Route path="*" element={<Navigate to="/signin" replace />} />
    </Routes>
  );

} 