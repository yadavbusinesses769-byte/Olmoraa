"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) {
      setMsg("Login nahi hua: " + error.message);
      return;
    }
    router.push("/admin");
  }

  const box = { width: "100%", padding: 12, border: "1px solid #ddd", borderRadius: 8, fontSize: 15, marginBottom: 12 };

  return (
    <main style={{ maxWidth: 360, margin: "60px auto", padding: 16, fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ color: "#b98f4a", letterSpacing: 3, marginBottom: 20 }}>OLMORAA ADMIN</h1>
      <form onSubmit={onSubmit}>
        <input style={box} type="email" placeholder="Admin email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <input style={box} type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <button disabled={busy} style={{ width: "100%", padding: 12, background: "#d9b26f", border: 0, borderRadius: 8, fontWeight: 600, fontSize: 15, cursor: "pointer" }}>
          {busy ? "Login ho raha hai..." : "Login"}
        </button>
      </form>
      {msg && <p style={{ color: "#c00", marginTop: 12 }}>{msg}</p>}
    </main>
  );
}
