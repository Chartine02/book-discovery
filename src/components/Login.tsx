import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import AuthLayout from "../layout/AuthLayou";
import InputField from "./ui/InputField";

const inputClass =
  "w-full border border-tertiary rounded-lg px-3 py-2 text-sm outline-none focus:border-secondary";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login, authError } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(username, password);
      navigate("/");
    } catch {
      // authError shown below
    }
  };

  return (
    <AuthLayout
      title="login"
      submitLabel="login"
      onSubmit={handleSubmit}
      linkTo="/register"
      linkLabel="Don't have an account? Register"
    >
      {authError && (
        <p className="text-red-600 text-sm mb-2">{authError}</p>
      )}
      <InputField label="Username">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          className={inputClass}
        />
      </InputField>
      <InputField label="Password">
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          className={inputClass}
        />
      </InputField>
    </AuthLayout>
  );
};

export default Login;
