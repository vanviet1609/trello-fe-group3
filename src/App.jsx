import { Route, Routes } from "react-router-dom";
import "./App.css";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import LogOut from "./pages/LogoutPage";
import DashBoard from "./pages/DashBoard";
import BoardPage from "./pages/BoardPage";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<DashBoard />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/logout" element={<LogOut />} />

        <Route path="/board/:id" element={<BoardPage />} />
      </Routes>
    </div>
  );
}

export default App;
