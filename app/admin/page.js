"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function Admin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace("/admin/login");
      } else {
        setEmail(data.session.user.email);
        setReady(true);
      }
    });
  }, [router]);

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  if (!ready) return <p style={{ padding: 24 }}>Check ho raha hai...</p>;

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: 16, fontFamily: "system-ui, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <h1 style={{ color: "#b98f4a", letterSpacing: 3 }}>OLMORAA ADMIN</h1>
        <button onClick={logout} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #ccc", background: "#fff", cursor: "pointer" }}>Logout</button>
      </div>
      <p style={{ color: "#555" }}>Login: {email}</p>
      <p style={{ marginTop: 24 }}>Admin panel ready hai. Agle step mein products manage karne ka option aayega.</p>
    </main>
  );
}
