import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/products");
        setProducts(data);
      } catch (err) {
        setMsg(err?.response?.data?.message || "Failed to load products");
      }
    })();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    nav("/");
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Welcome, {localStorage.getItem("name") || "User"} 👋</h2>
        <button onClick={logout}>Logout</button>
      </div>

      {msg && <div style={{ color: "crimson" }}>{msg}</div>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {products.map(p => (
          <li key={p.id} style={{ border: "1px solid #ddd", padding: 12, marginBottom: 8, borderRadius: 8 }}>
            <strong>{p.title}</strong>
            <div>₹ {p.price}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
