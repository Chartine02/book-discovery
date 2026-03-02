import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import AuthLayout from "../layout/AuthLayou";
import InputField from "./ui/InputField";

const inputClass =
  "w-full border border-tertiary rounded-lg px-3 py-2 text-sm outline-none focus:border-secondary";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { register, authError } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register(username, email, password);
      navigate("/");
    } catch {
      // authError shown below
    }
  };

  return (
    <AuthLayout
      title="register"
      submitLabel="register"
      onSubmit={handleSubmit}
      linkTo="/login"
      linkLabel="Already have an account? Login"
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
      <InputField label="Email">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          className={inputClass}
        />
      </InputField>
      <InputField label="Password">
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          className={inputClass}
        />
      </InputField>
    </AuthLayout>
  );
};

export default Register;
