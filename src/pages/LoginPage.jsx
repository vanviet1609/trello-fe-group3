import LoginForm from "../components/Login";
import { Link } from "react-router-dom";
import "../styles/Auth.css";
const LoginPage = () => (
  <div className="auth-page">
    <h2>Login</h2>
    <LoginForm />
    <p>
      Bạn không có tài khoản? <Link to="/register">Register</Link>
    </p>
  </div>
);

export default LoginPage;
