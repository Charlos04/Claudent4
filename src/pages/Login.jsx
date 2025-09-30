// src/pages/Login.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, isAuthenticated } from "../services/script";
import "../styles/login.css";

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  // Si ya hay sesión, manda al dashboard
  useEffect(() => {
    if (isAuthenticated()) nav("/dashboard", { replace: true });
  }, [nav]);

  const onSubmit = (e) => {
    e.preventDefault();
    // Usaremos "email" como username para esta demo
    const res = login(form.email, form.password);
    if (res.ok) {
      nav("/dashboard");
    } else {
      setError(res.message || "Credenciales inválidas");
    }
  };

  return (
    <div className="auth-body">
      <main className="auth-center">
        <section className="auth-card">
          <header className="auth-header">
            <div className="logo-badge">CD</div>
            <div className="brand">
              <p className="brand-title">ClauDent</p>
              <p className="brand-sub">Consultorio Dental</p>
            </div>
          </header>

          <h1 className="auth-title">Iniciar sesión</h1>
          <p className="auth-hint">
            Usa <b>admin</b> / <b>administrador</b> para entrar.
          </p>

          <form className="auth-form" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="email">Usuario</label>
              <input
                id="email"
                name="email"
                type="text"
                placeholder="Usuario"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
              />
            </div>

            <div className="field">
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Contraseña"
                value={form.password}
                onChange={(e) =>
                  setForm((f) => ({ ...f, password: e.target.value }))
                }
              />
            </div>

            <div className="row">
              <label className="check">
                <input type="checkbox" />
                <span>Recuérdame</span>
              </label>
              <a className="link" href="#recuperar">
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <div className="actions">
              <button className="btn primary" type="submit">
                Entrar
              </button>
            </div>

            {error && (
              <p style={{ color: "crimson", marginTop: 12 }}>{error}</p>
            )}
          </form>
        </section>
      </main>

      <footer className="footer">
        <p>© 2025 ClauDent — Iniciar sesión</p>
      </footer>
    </div>
  );
}
