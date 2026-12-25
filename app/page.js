import { supabase } from "../lib/supabase";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .eq("active", true)
    .order("created_at");

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
      <h1 style={{ color: "#b98f4a", letterSpacing: 3 }}>OLMORAA</h1>
      {error && <p>Error: {error.message}</p>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
        {(products || []).map((p) => (
          <div key={p.id} style={{ background: "#fff", borderRadius: 14, padding: 14, border: "1px solid #e8e6e1" }}>
            <div style={{ height: 160, background: "#eee", borderRadius: 10, marginBottom: 10 }} />
            <h3 style={{ margin: "0 0 4px", fontSize: 16 }}>{p.name}</h3>
            <div style={{ color: "#6b6b6b", fontSize: 13 }}>{p.sub}</div>
            <b>₹{p.price}</b>
            {p.mrp && <s style={{ color: "#999", marginLeft: 8 }}>₹{p.mrp}</s>}
          </div>
        ))}
      </div>
    </main>
  );
}
