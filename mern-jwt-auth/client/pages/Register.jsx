import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  const onSubmit = async e => {
    e.preventDefault();
    setMsg("");
    try {
      await api.post("/auth/register", form);
      setMsg("Registered! You can login now.");
      setTimeout(() => nav("/"), 600);
    } catch (err) {
      setMsg(err?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <h2>Register</h2>
      {msg && <div style={{ color: msg.startsWith("Registered") ? "green" : "crimson" }}>{msg}</div>}
      <label>Name</label>
      <input
        type="text"
        required
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <label>Email</label>
      <input
        type="email"
        required
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <label>Password (min 6)</label>
      <input
        type="password"
        required
        minLength={6}
        value={form.password}
        onChange={e => setForm({ ...form, password: e.target.value })}
      />
      <button type="submit">Create Account</button>
      <p>Already have an account? <Link to="/">Login</Link></p>
    </form>
  );
}
