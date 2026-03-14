import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage.tsx";

export default function App() {
  const token = localStorage.getItem("accessToken");

  return (
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
            path="/login"
            element={token ? <Navigate to="/" replace /> : <LoginPage />}
        />
        <Route
            path="/register"
            element={token ? <Navigate to="/" replace /> : <RegisterPage />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
  );
}