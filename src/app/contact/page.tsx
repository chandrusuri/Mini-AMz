// src/app/contact/page.tsx
"use client";
import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [status, setStatus] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Sending...");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ name, message: msg }),
    });
    if (res.ok) setStatus("Message sent!");
    else setStatus("Error");
  }

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Contact Us</h1>
      <form onSubmit={submit} className="space-y-4">
        <input className="w-full border p-2 rounded" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your name" required />
        <textarea className="w-full border p-2 rounded" value={msg} onChange={(e)=>setMsg(e.target.value)} placeholder="Message" rows={6} required />
        <button className="bg-black text-white px-4 py-2 rounded">Send</button>
      </form>
      {status && <div className="mt-3 text-sm">{status}</div>}
    </main>
  );
}
