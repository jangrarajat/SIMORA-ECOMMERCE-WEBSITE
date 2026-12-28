import { useState } from "react";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [ok, setOk] = useState(false);

  return (
    <main className="pt-32 pb-24">
      <div className="mx-auto max-w-md px-6">
        <p className="overline text-muted">{mode === "login" ? "Welcome back" : "Create account"}</p>
        <h1 className="mt-4 font-serif text-4xl">{mode === "login" ? "Sign in" : "Register"}</h1>

        {ok ? (
          <p className="mt-8 text-sm text-muted">
            Demo mode — authentication is a local placeholder. Connect a backend to enable real sign-in.
          </p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setOk(true); }} className="mt-10 space-y-6">
            {mode === "register" && <input required placeholder="Full name" className="input-luxe" />}
            <input required type="email" placeholder="Email" className="input-luxe" />
            <input required type="password" placeholder="Password" className="input-luxe" />
            <button className="btn-primary w-full">{mode === "login" ? "Sign In" : "Create Account"}</button>
          </form>
        )}

        <button
          onClick={() => setMode(mode === "login" ? "register" : "login")}
          className="mt-6 text-xs uppercase tracking-wide underline underline-offset-4"
        >
          {mode === "login" ? "New here? Create an account" : "Already have an account? Sign in"}
        </button>
      </div>
    </main>
  );
}