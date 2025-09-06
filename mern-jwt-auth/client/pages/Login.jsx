import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  const onSubmit = async e => {
    e.preventDefault();
    setMsg("");
    try {
      const { data } = await api.post("/auth/login", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("name", data.user.name);
      nav("/home");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <h2>Login</h2>
      {msg && <div style={{ color: "crimson" }}>{msg}</div>}
      <label>Email</label>
      <input
        type="email"
        required
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <label>Password</label>
      <input
        type="password"
        required
        value={form.password}
        onChange={e => setForm({ ...form, password: e.target.value })}
      />
      <button type="submit">Login</button>
      <p>New here? <Link to="/register">Create account</Link></p>
    </form>
  );
}
