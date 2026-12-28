import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@velora.example");
  const [pwd, setPwd] = useState("admin123");

  const submit = (e) => {
    e.preventDefault();
    login(email, "admin");
    navigate("/admin");
  };

  return (
    <main className="grid min-h-screen place-items-center bg-canvas px-6">
      <form onSubmit={submit} className="w-full max-w-sm">
        <p className="font-serif text-2xl tracking-[0.3em]">VELORA</p>
        <p className="mt-1 text-[0.65rem] uppercase tracking-wide text-muted">Admin Console</p>
        <h1 className="mt-8 font-serif text-3xl">Sign in</h1>

        <div className="mt-8 space-y-5">
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-luxe" placeholder="Email" />
          <input required type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} className="input-luxe" placeholder="Password" />
          <button className="btn-primary w-full">Sign In</button>
        </div>

        <p className="mt-6 text-xs text-muted">
          Demo credentials pre-filled. Admin auth is a local placeholder — no real authentication.
        </p>
      </form>
    </main>
  );
}