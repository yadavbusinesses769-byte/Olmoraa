"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "../lib/supabase";

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#fff;color:#111}
a{color:inherit;text-decoration:none}
button,input,select{font:inherit}
.wrap{max-width:1280px;margin:0 auto;padding:0 16px}
.ann{background:#000;color:#ddd;font-size:12px}
.ann .wrap{display:flex;justify-content:space-between;gap:12px;padding-top:8px;padding-bottom:8px;flex-wrap:wrap}
header{background:#0b0b0c;color:#fff;position:sticky;top:0;z-index:20}
.top{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;padding:12px 0}
.logo{display:flex;align-items:center;gap:10px;color:#d9b26f;font-weight:800;letter-spacing:3px;font-size:20px;white-space:nowrap}
.mark{width:36px;height:36px;border-radius:50%;border:3px solid #d9b26f;display:grid;place-items:center;font-size:14px}
.logo small{display:block;font-size:8px;letter-spacing:2px;color:#999;font-weight:500}
.search{flex:1 1 100%;order:3;display:flex;background:#1c1c1e;border:1px solid #2a2a2c;border-radius:24px;overflow:hidden}
.search input{flex:1;background:transparent;border:0;color:#fff;padding:10px 16px;outline:0;min-width:0}
.search input::placeholder{color:#888}
.icons{display:flex;gap:14px;align-items:center;margin-left:auto}
.ib{background:none;border:0;color:#fff;cursor:pointer;position:relative;font-size:20px;line-height:1}
.badge{position:absolute;top:-6px;right:-8px;background:#e5484d;color:#fff;font-size:10px;border-radius:10px;padding:1px 5px;min-width:16px;text-align:center}
nav{border-top:1px solid #222;overflow-x:auto;scrollbar-width:none}
nav .wrap{display:flex;gap:6px;padding-top:8px;padding-bottom:8px}
nav a{padding:8px 14px;border-radius:20px;font-size:14px;white-space:nowrap;color:#e6e6e6}
@media(min-width:900px){.search{order:0;flex:1 1 auto;max-width:520px;margin-left:auto}.icons{margin-left:0}}
.hero{background:radial-gradient(circle at 75% 40%,#2a2418 0%,#0b0b0c 60%);color:#fff;padding:40px 0 24px}
.hero .wrap{display:grid;gap:24px;align-items:center}
@media(min-width:900px){.hero .wrap{grid-template-columns:1.1fr 1fr}}
.pill{display:inline-block;border:1px solid #d9b26f;color:#d9b26f;border-radius:20px;padding:6px 14px;font-size:13px;margin-bottom:16px}
.hero h1{font-size:clamp(34px,6vw,60px);line-height:1.05;font-weight:800;color:#d9b26f;margin-bottom:12px}
.hero h1 span{display:block;color:#fff;font-size:.55em;font-weight:600}
.hero p{color:#cfcfcf;font-size:16px;max-width:460px;margin-bottom:22px;line-height:1.5}
.art{height:300px;border-radius:16px;background:linear-gradient(135deg,#1a1a1c,#050506);border:1px solid #2a2418;display:grid;place-items:center;color:#d9b26f}
.perks{display:flex;gap:20px;flex-wrap:wrap;margin-top:24px;color:#cfcfcf;font-size:13px}
.dots{display:flex;gap:8px;margin-top:20px}
.dots button{width:28px;height:6px;border-radius:3px;border:0;background:#444;cursor:pointer}
.dots button.on{background:#d9b26f}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#d9b26f;color:#111;font-weight:600;padding:12px 22px;border-radius:8px;border:0;cursor:pointer}
.btn:hover{background:#b98f4a}
.btn:disabled{opacity:.6;cursor:default}
.btn.full{width:100%}
.cats{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:12px;padding:28px 0 8px}
.cat{background:#fff;border:1px solid #e8e6e1;border-radius:14px;padding:16px 8px;text-align:center;font-size:14px;font-weight:500}
.cat i{display:block;font-style:normal;font-size:26px;margin-bottom:6px}
.sec{padding:32px 0}
.sh{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:12px;flex-wrap:wrap}
.sh h2{font-size:24px;font-weight:700;border-left:4px solid #d9b26f;padding-left:12px}
.sel{padding:8px 12px;border-radius:8px;border:1px solid #ddd;font-size:14px;background:#fff}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
@media(min-width:900px){.grid{grid-template-columns:repeat(4,1fr);gap:20px}}
.card{background:#fff;border:1px solid #e8e6e1;border-radius:14px;padding:12px;position:relative;display:flex;flex-direction:column}
.img{aspect-ratio:1/1;border-radius:10px;background:linear-gradient(160deg,#f1efe9,#e2dfd6);display:grid;place-items:center;color:#8a7650;font-size:13px;overflow:hidden;cursor:pointer}
.img img{width:100%;height:100%;object-fit:cover}
.disc{position:absolute;top:18px;left:18px;background:#1a8d4b;color:#fff;font-size:12px;font-weight:700;padding:3px 8px;border-radius:6px}
.fav{position:absolute;top:16px;right:16px;background:#fff;border:0;border-radius:50%;width:32px;height:32px;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.12)}
.fav.on{color:#e5484d}
.card h3{font-size:15px;font-weight:600;margin:8px 0 2px;cursor:pointer}
.sub{font-size:12px;color:#6b6b6b;margin-bottom:8px}
.price{display:flex;gap:8px;align-items:baseline;margin-bottom:10px}
.price b{font-size:17px}
.price s{color:#999;font-size:13px}
.card .btn{margin-top:auto}
.banners{display:grid;gap:14px;padding:8px 0 36px}
@media(min-width:900px){.banners{grid-template-columns:1fr 1fr}}
.ban{background:linear-gradient(100deg,#000 40%,#1d1a14);color:#fff;border-radius:14px;padding:28px;min-height:170px;display:flex;flex-direction:column;justify-content:center;border:1px solid #2a2418}
.ban h3{font-size:26px;font-weight:700;margin-bottom:6px}
.ban h3 em{font-style:normal;color:#d9b26f}
.ban p{color:#bbb;font-size:14px;margin-bottom:14px}
.ban .btn{align-self:flex-start;padding:10px 18px;font-size:14px}
.trust{border-top:1px solid #e8e6e1;border-bottom:1px solid #e8e6e1}
.trust .wrap{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding-top:22px;padding-bottom:22px;font-size:14px}
@media(min-width:900px){.trust .wrap{grid-template-columns:repeat(4,1fr)}}
.trust b{display:block;margin-bottom:2px}
.trust span{color:#6b6b6b;font-size:13px}
.news{background:#0b0b0c;color:#fff;padding:40px 0}
.news h2{color:#d9b26f;font-size:22px;margin-bottom:6px}
.news p{color:#bbb;font-size:14px;margin-bottom:14px}
.news form{display:flex;max-width:480px}
.news input{flex:1;padding:12px 14px;border:1px solid #333;border-right:0;background:#151515;color:#fff;border-radius:8px 0 0 8px;min-width:0;outline:0}
.news .btn{border-radius:0 8px 8px 0}
footer{background:#050505;color:#aaa;padding:40px 0 0;font-size:14px}
.foot{display:grid;gap:28px;padding-bottom:28px}
@media(min-width:800px){.foot{grid-template-columns:1.3fr 1fr 1fr 1fr}}
footer h4{color:#fff;font-size:15px;margin-bottom:12px}
footer ul{list-style:none;display:grid;gap:8px}
.legal{border-top:1px solid #1a1a1a;padding:16px 0;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12px}
.ov{position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;z-index:50}
@media(min-width:700px){.ov{align-items:center}}
.sheet{background:#fff;color:#111;width:100%;max-width:460px;border-radius:18px 18px 0 0;padding:24px;position:relative;max-height:90vh;overflow:auto}
@media(min-width:700px){.sheet{border-radius:18px}}
.sheet h2{font-size:22px;margin-bottom:10px}
.x{position:absolute;top:12px;right:12px;background:#eee;border:0;border-radius:50%;width:32px;height:32px;cursor:pointer}
.line{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid #eee;font-size:15px}
.qty{display:flex;align-items:center;gap:8px;margin-top:8px}
.qty button{width:30px;height:30px;border:1px solid #ccc;background:#fff;border-radius:6px;cursor:pointer;font-size:16px}
.qty .rm{width:auto;padding:0 10px;font-size:12px;color:#c00;border-color:#e5b5b5}
.form{display:grid;gap:10px;margin-top:8px}
.form input{padding:12px;border:1px solid #ddd;border-radius:8px;font-size:15px;width:100%}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#d9b26f;color:#111;padding:10px 18px;border-radius:8px;font-weight:600;z-index:99;font-size:14px;max-width:90%}
.msg{color:#6b6b6b;padding:24px 0}
`;

const HERO = [
  { pill: "Smart Gadgets. Smarter Living.", t1: "Welcome to", t2: "OLMORAA", text: "Discover innovative gadgets designed for a smarter, easier and better life.", btn: "Shop Now", art: "Hero image / product photo" },
  { pill: "New Season Launch", t1: "Charge Smarter", t2: "With OLMORAA", text: "USB-C rechargeable batteries and power solutions that last longer.", btn: "Explore Batteries", art: "Battery collection image" },
];
const CATS = [["🔋", "Batteries"], ["🗂️", "Desk & Tray"], ["👓", "Glasses"], ["🔌", "Chargers"], ["🏠", "Smart Home"], ["🎧", "Accessories"], ["🎮", "Gaming"], ["⊞", "More"]];
const NAV = [["Home", "#home"], ["Categories", "#categories"], ["Deals", "#deals"], ["New Arrivals", "#new"], ["About Us", "#about"], ["Contact", "#contact"]];

const rs = (n) => "₹" + Number(n).toLocaleString("en-IN");
const offPct = (p) => (p.mrp ? Math.round((1 - p.price / p.mrp) * 100) : 0);

export default function Home() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [errMsg, setErrMsg] = useState("");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("");
  const [slide, setSlide] = useState(0);
  const [wish, setWish] = useState([]);
  const [cart, setCart] = useState({});
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "", pin: "" });
  const [busy, setBusy] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const tRef = useRef(null);

  function toast(m) {
    setToastMsg(m);
    clearTimeout(tRef.current);
    tRef.current = setTimeout(() => setToastMsg(""), 1800);
  }

  useEffect(() => {
    supabase
      .from("products")
      .select("*")
      .eq("active", true)
      .order("created_at")
      .then(({ data, error }) => {
        if (error) {
          setStatus("error");
          setErrMsg(error.message);
        } else {
          setProducts(data || []);
          setStatus("ok");
        }
      });
    const t = setInterval(() => setSlide((s) => (s + 1) % HERO.length), 5000);
    return () => clearInterval(t);
  }, []);

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase()));
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "off") list = [...list].sort((a, b) => offPct(b) - offPct(a));
    return list;
  }, [products, q, sort]);

  const featured = filtered.filter((p) => p.section === "featured");
  const arrivals = filtered.filter((p) => p.section === "new");
  const cartLines = Object.entries(cart)
    .map(([id, qty]) => ({ p: products.find((x) => x.id === id), qty }))
    .filter((l) => l.p);
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = cartLines.reduce((a, l) => a + l.p.price * l.qty, 0);
  const wishProducts = products.filter((p) => wish.includes(p.id));

  function addCart(id) {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
    toast("Added to cart");
  }
  function changeQty(id, d) {
    setCart((c) => {
      const n = (c[id] || 0) + d;
      const copy = { ...c };
      if (n <= 0) delete copy[id];
      else copy[id] = n;
      return copy;
    });
  }
  function toggleWish(id) {
    setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  }

  async function placeOrder(e) {
    e.preventDefault();
    setBusy(true);
    const items = cartLines.map((l) => ({ name: l.p.name, price: l.p.price, qty: l.qty }));
    const { error } = await supabase.from("orders").insert({
      customer_name: form.name,
      phone: form.phone,
      address: form.address,
      city: form.city,
      pin: form.pin,
      items,
      total,
    });
    setBusy(false);
    if (error) {
      toast("Order save nahi hua: " + error.message);
      return;
    }
    setCart({});
    setForm({ name: "", phone: "", address: "", city: "", pin: "" });
    setModal({ type: "done" });
  }

  function card(p) {
    return (
      <div className="card" key={p.id}>
        {offPct(p) > 0 && <span className="disc">-{offPct(p)}%</span>}
        <button className={"fav " + (wish.includes(p.id) ? "on" : "")} onClick={() => toggleWish(p.id)}>
          {wish.includes(p.id) ? "♥" : "♡"}
        </button>
        <div className="img" onClick={() => setModal({ type: "product", p })}>
          {p.image_url ? <img src={p.image_url} alt={p.name} /> : "Product image"}
        </div>
        <h3 onClick={() => setModal({ type: "product", p })}>{p.name}</h3>
        <div className="sub">{p.sub}</div>
        <div className="price">
          <b>{rs(p.price)}</b>
          {p.mrp && <s>{rs(p.mrp)}</s>}
        </div>
        <button className="btn" onClick={() => addCart(p.id)}>🛒 Add to Cart</button>
      </div>
    );
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div className="ann">
        <div className="wrap">
          <span>🚚 Free shipping on orders above ₹999</span>
          <span>Easy 7-day returns</span>
          <span>Track Order | Help</span>
        </div>
      </div>

      <header>
        <div className="wrap top">
          <a className="logo" href="#home">
            <span className="mark">O</span>
            <span>OLMORAA<small>SMARTER • BETTER • TOGETHER</small></span>
          </a>
          <label className="search">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for gadgets..." />
            <span style={{ padding: "10px 14px", color: "#aaa" }}>🔍</span>
          </label>
          <div className="icons">
            <button className="ib" title="Account" onClick={() => toast("Login Phase 2 mein aayega")}>👤</button>
            <button className="ib" title="Wishlist" onClick={() => setModal({ type: "wish" })}>
              ♡{wish.length > 0 && <span className="badge">{wish.length}</span>}
            </button>
            <button className="ib" title="Cart" onClick={() => setModal({ type: "cart" })}>
              🛒{cartCount > 0 && <span className="badge">{cartCount}</span>}
            </button>
          </div>
        </div>
        <nav>
          <div className="wrap">
            {NAV.map(([label, href], i) => (
              <a key={label} href={href} className={i === 0 ? "on" : ""}>{label}</a>
            ))}
          </div>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="wrap">
          <div>
            <span className="pill">{HERO[slide].pill}</span>
            <h1>{HERO[slide].t1}<span>{HERO[slide].t2}</span></h1>
            <p>{HERO[slide].text}</p>
            <a className="btn" href="#categories">{HERO[slide].btn} →</a>
            <div className="dots">
              {HERO.map((_, i) => (
                <button key={i} className={i === slide ? "on" : ""} onClick={() => setSlide(i)} />
              ))}
            </div>
          </div>
          <div className="art">{HERO[slide].art}</div>
        </div>
        <div className="wrap perks">
          <span>✔ Free Shipping above ₹999</span>
          <span>✔ Secure Payments</span>
          <span>✔ 24/7 Customer Support</span>
        </div>
      </section>

      <section className="wrap cats" id="categories">
        {CATS.map(([icon, name]) => (
          <div className="cat" key={name} onClick={() => toast(name + " page Phase 2 mein aayega")}>
            <i>{icon}</i>
            {name}
          </div>
        ))}
      </section>

      {status === "loading" && <p className="wrap msg">Products load ho rahe hain...</p>}
      {status === "error" && <p className="wrap msg">Products load nahi hue: {errMsg}</p>}

      {status === "ok" && (
        <>
          <section className="wrap sec" id="deals">
            <div className="sh">
              <h2>Featured <b>Products</b></h2>
              <select className="sel" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="">Sort by: Default</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="off">Biggest Discount</option>
              </select>
            </div>
            <div className="grid">{featured.map(card)}</div>
            {featured.length === 0 && <p className="msg">Koi product nahi mila.</p>}
          </section>

          <section className="wrap sec" id="new" style={{ paddingTop: 0 }}>
            <div className="sh">
              <h2>New <b>Arrivals</b></h2>
            </div>
            <div className="grid">{arrivals.map(card)}</div>
            {arrivals.length === 0 && <p className="msg">Koi product nahi mila.</p>}
          </section>
        </>
      )}

      <section className="wrap banners">
        <div className="ban">
          <h3>Up to <em>60% OFF</em></h3>
          <p>On selected smart gadgets</p>
          <button className="btn" onClick={() => document.getElementById("deals").scrollIntoView({ behavior: "smooth" })}>Shop Now →</button>
        </div>
        <div className="ban">
          <h3>Feel the <em>Difference</em></h3>
          <p>Premium quality. Everyday use.</p>
          <button className="btn" onClick={() => document.getElementById("new").scrollIntoView({ behavior: "smooth" })}>Shop Now →</button>
        </div>
      </section>

      <section className="trust">
        <div className="wrap">
          <div><b>Fast Delivery</b><span>Across India</span></div>
          <div><b>Secure Payments</b><span>100% protected</span></div>
          <div><b>Easy Returns</b><span>7-day policy</span></div>
          <div><b>Expert Support</b><span>Available 24/7</span></div>
        </div>
      </section>

      <section className="news" id="contact">
        <div className="wrap">
          <h2>Join the OLMORAA Club</h2>
          <p>Get the latest updates and exclusive deals.</p>
          <form onSubmit={(e) => { e.preventDefault(); toast("Thanks for subscribing!"); e.target.reset(); }}>
            <input type="email" placeholder="Enter your email" required />
            <button className="btn" type="submit">Subscribe</button>
          </form>
        </div>
      </section>

      <footer id="about">
        <div className="wrap">
          <div className="foot">
            <div>
              <div className="logo" style={{ fontSize: 18 }}>
                <span className="mark">O</span>
                <span>OLMORAA<small>SMARTER • BETTER • TOGETHER</small></span>
              </div>
              <p style={{ marginTop: 12 }}>Innovation meets everyday life. Explore. Shop. Enjoy.</p>
            </div>
            <div><h4>Quick Links</h4><ul><li>Home</li><li>Shop</li><li>About Us</li><li>Contact</li></ul></div>
            <div><h4>Customer Care</h4><ul><li>FAQs</li><li>Shipping Policy</li><li>Return Policy</li><li>Track Order</li></ul></div>
            <div><h4>Contact</h4><ul><li>support@olmoraa.com</li><li>Mon–Sat, 10am–7pm IST</li></ul></div>
          </div>
          <div className="legal">
            <span>© 2026 OLMORAA. All Rights Reserved.</span>
            <span>Privacy Policy | Terms & Conditions</span>
          </div>
        </div>
      </footer>

      {modal && (
        <div className="ov" onClick={(e) => { if (e.target === e.currentTarget) setModal(null); }}>
          <div className="sheet">
            <button className="x" onClick={() => setModal(null)}>✕</button>

            {modal.type === "product" && (
              <>
                <div className="img" style={{ marginBottom: 14 }}>
                  {modal.p.image_url ? <img src={modal.p.image_url} alt={modal.p.name} /> : "Product image"}
                </div>
                <h2>{modal.p.name}</h2>
                <div className="sub">{modal.p.sub}</div>
                <div className="price">
                  <b>{rs(modal.p.price)}</b>
                  {modal.p.mrp && <s>{rs(modal.p.mrp)}</s>}
                  {offPct(modal.p) > 0 && <span className="disc" style={{ position: "static" }}>-{offPct(modal.p)}%</span>}
                </div>
                <p className="sub" style={{ lineHeight: 1.5, marginBottom: 16 }}>Product ka description admin panel se add hoga.</p>
                <button className="btn full" onClick={() => addCart(modal.p.id)}>🛒 Add to Cart</button>
              </>
            )}

            {modal.type === "cart" && (
              <>
                <h2>Your Cart</h2>
                {cartLines.length === 0 && <p className="sub">Cart khali hai.</p>}
                {cartLines.map((l) => (
                  <div className="line" key={l.p.id}>
                    <div>
                      <b>{l.p.name}</b>
                      <div className="sub" style={{ margin: 0 }}>{rs(l.p.price)}</div>
                      <div className="qty">
                        <button onClick={() => changeQty(l.p.id, -1)}>-</button>
                        <span>{l.qty}</span>
                        <button onClick={() => changeQty(l.p.id, 1)}>+</button>
                        <button className="rm" onClick={() => changeQty(l.p.id, -999)}>Remove</button>
                      </div>
                    </div>
                    <b>{rs(l.p.price * l.qty)}</b>
                  </div>
                ))}
                {cartLines.length > 0 && (
                  <>
                    <div className="line"><b>Total</b><b>{rs(total)}</b></div>
                    <button className="btn full" style={{ marginTop: 14 }} onClick={() => setModal({ type: "checkout" })}>Checkout →</button>
                  </>
                )}
              </>
            )}

            {modal.type === "checkout" && (
              <>
                <h2>Checkout</h2>
                <p className="sub">Total: <b>{rs(total)}</b> | Payment: Cash on Delivery</p>
                <form className="form" onSubmit={placeOrder}>
                  <input placeholder="Full name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <input placeholder="Mobile number (10 digit)" required pattern="[0-9]{10}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  <input placeholder="Address (flat, area)" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                  <div className="two">
                    <input placeholder="City" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                    <input placeholder="PIN code" required pattern="[0-9]{6}" value={form.pin} onChange={(e) => setForm({ ...form, pin: e.target.value })} />
                  </div>
                  <button className="btn full" type="submit" disabled={busy || cartLines.length === 0}>
                    {busy ? "Order ho raha hai..." : "Order Place Karein"}
                  </button>
                </form>
              </>
            )}

            {modal.type === "done" && (
              <>
                <h2>Order place ho gaya!</h2>
                <p className="sub" style={{ lineHeight: 1.5 }}>Dhanyavaad. Hum jald hi aapse contact karenge.</p>
                <button className="btn full" style={{ marginTop: 14 }} onClick={() => setModal(null)}>Shopping jaari rakhein</button>
              </>
            )}

            {modal.type === "wish" && (
              <>
                <h2>My Wishlist</h2>
                {wishProducts.length === 0 && <p className="sub">Wishlist khali hai. Products par ♡ dabayein.</p>}
                {wishProducts.map((p) => (
                  <div className="line" key={p.id}>
                    <div>
                      <b>{p.name}</b>
                      <div className="sub" style={{ margin: 0 }}>{rs(p.price)}</div>
                      <div className="qty">
                        <button className="rm" style={{ width: "auto", padding: "0 10px", color: "#111", borderColor: "#d9b26f", background: "#d9b26f" }} onClick={() => addCart(p.id)}>Add to Cart</button>
                        <button className="rm" onClick={() => toggleWish(p.id)}>Remove</button>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      )}

      {toastMsg && <div className="toast">{toastMsg}</div>}
    </>
  );
}
