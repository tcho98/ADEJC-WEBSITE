"use client";

import { useState, FormEvent } from "react";

export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO: brancher sur un vrai service (Supabase table "subscribers",
    // Mailchimp, Brevo…) quand vous serez prêts. Pour l'instant le
    // formulaire confirme simplement côté client.
    setSubmitted(true);
  }

  return (
    <section className="py-0 pb-24">
      <div className="max-w-[1240px] mx-auto px-8">
        <div className="bg-gradient-to-br from-orange to-orange-dark rounded-3xl px-8 py-14 mt-20 text-center">
          <h2 className="text-white text-2xl md:text-3xl font-bold mb-6">
            Abonnez-vous à notre newsletter
          </h2>
          {submitted ? (
            <p className="text-white font-display">Merci ! Vous êtes inscrit(e).</p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex gap-3 justify-center flex-wrap max-w-xl mx-auto"
            >
              <input
                type="text"
                required
                placeholder="Prénom"
                className="flex-1 min-w-[160px] px-4 py-3.5 rounded-lg border-none"
              />
              <input
                type="email"
                required
                placeholder="Adresse email"
                className="flex-1 min-w-[160px] px-4 py-3.5 rounded-lg border-none"
              />
              <button
                type="submit"
                className="bg-blue-dark text-white px-6 py-3.5 rounded-lg font-display font-bold"
              >
                S&apos;abonner
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
