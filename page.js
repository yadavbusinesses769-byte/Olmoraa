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
.line{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-botto
