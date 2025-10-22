import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authSchema } from "../schemas/validations";
import { loginUser } from "../services/api";
import FormInput from "../components/common/FormInput";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(authSchema),
  });

  const onSubmit = async (data) => {
    try {
      const res = await loginUser(data);
      console.log(res);
      localStorage.setItem("token", res.data.data.token);
      alert("Đăng nhập thành công");
      navigate("/");
    } catch (err) {
      console.error("Login failed:", err);
      alert("Tài khoản hoặc mật khẩu không đúng");
    }
  };

  return (
    <form onClick={handleSubmit(onSubmit)} className="auth-form">
      <FormInput
        register={register}
        name="email"
        error={errors.email}
        placeholder="Email"
      />
      <FormInput
        register={register}
        name="password"
        error={errors.password}
        type="password"
        placeholder="Password"
      />
      <button type="submit">Login</button>
    </form>
  );
};

export default LoginForm;
