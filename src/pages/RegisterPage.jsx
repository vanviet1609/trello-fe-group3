import RegisterForm from "../components/Register";
import { Link } from "react-router-dom";
import "../styles/Auth.css";

const RegisterPage = () => (
  <div className="auth-page">
    <h2>Register</h2>
    <RegisterForm />
    <p>
      Already have an account? <Link to="/login">Login</Link>
    </p>
  </div>
);

export default RegisterPage;
