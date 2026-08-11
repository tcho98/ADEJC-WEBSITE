// Page à ajuster ensemble : formulaire non encore branché sur un service
// d'envoi d'email (à faire avec Resend, Formspree, ou une route API dédiée).

export default function ContactPage() {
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

      <form className="grid gap-4">
        <input
          placeholder="Votre nom"
          className="border border-ink/20 rounded-lg px-4 py-3"
        />
        <input
          type="email"
          placeholder="Votre email"
          className="border border-ink/20 rounded-lg px-4 py-3"
        />
        <textarea
          placeholder="Votre message"
          rows={5}
          className="border border-ink/20 rounded-lg px-4 py-3"
        />
        <button type="submit" className="btn btn-orange justify-center">
          Envoyer
        </button>
      </form>
    </main>
  );
}
