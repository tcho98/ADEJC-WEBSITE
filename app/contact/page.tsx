"use client";

import { useState, FormEvent } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Une erreur est survenue");
      }

      setDone(true);
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="max-w-[700px] mx-auto px-8 py-20">
      <p className="eyebrow">Contact</p>
      <h1 className="text-3xl font-bold mb-6">Nous rejoindre</h1>
      <p className="text-ink-soft mb-10">
        Une question, une envie de devenir mentor, de faire un don ou
        d&apos;inscrire un jeune ? Écrivez-nous.
      </p>

      <div className="space-y-2 mb-10 text-ink-soft">
        <p>Douala, Cameroun</p>
        <p>contact@adejc-cm.org</p>
        <p>+237 6XX XXX XXX</p>
      </div>

      {done ? (
        <div className="bg-offwhite border border-ink/10 rounded-2xl p-8 text-center">
          <p className="font-display font-semibold text-lg mb-2">Merci !</p>
          <p className="text-ink-soft">
            Votre inscription a bien été enregistrée. Nous revenons vers vous
            très vite.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-4">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Votre nom"
            className="border border-ink/20 rounded-lg px-4 py-3"
          />
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Votre email"
            className="border border-ink/20 rounded-lg px-4 py-3"
          />
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Votre numéro WhatsApp (ex: +237 6XX XXX XXX)"
            pattern="^\+?[0-9\s]{8,15}$"
            title="Numéro WhatsApp valide, avec l'indicatif du pays si possible"
            className="border border-ink/20 rounded-lg px-4 py-3"
          />
          <textarea
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Votre message"
            rows={5}
            className="border border-ink/20 rounded-lg px-4 py-3"
          />

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-orange justify-center disabled:opacity-60"
          >
            {submitting ? "Envoi…" : "Envoyer"}
          </button>
        </form>
      )}
    </main>
  );
}