import {Navigate, Route, Routes} from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage.tsx";
import Header from "./components/Header.tsx";

export default function App() {
    const token = localStorage.getItem("accessToken");

    return (
        <div>
            <Header/>

            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route
                    path="/login"
                    element={token ? <Navigate to="/" replace/> : <LoginPage/>}
                />
                <Route
                    path="/register"
                    element={token ? <Navigate to="/" replace/> : <RegisterPage/>}
                />
                <Route path="*" element={<Navigate to="/" replace/>}/>
            </Routes>
        </div>

    );
}