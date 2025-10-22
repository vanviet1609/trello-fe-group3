import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../schemas/validations";
import { registerUser } from "../services/api";
import FormInput from "../components/common/FormInput";
import { useNavigate } from "react-router-dom";

const RegisterForm = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    try {
      const res = await registerUser(data);
      console.log(res);
      alert("Đăng ký thành công");
      navigate("/login");
    } catch (err) {
      console.error("Registration failed:", err);
      alert("Email đã được sử dụng");
    }
  };

  return (
    <form onClick={handleSubmit(onSubmit)} className="auth-form">
      <FormInput
        register={register}
        name="username"
        error={errors.username}
        placeholder="Username"
      />
      <FormInput
        register={register}
        name="password"
        error={errors.password}
        type="password"
        placeholder="Password"
      />
      <FormInput
        register={register}
        name="email"
        error={errors.email}
        placeholder="Email"
      />
      <button type="submit">Register</button>
    </form>
  );
};

export default RegisterForm;
