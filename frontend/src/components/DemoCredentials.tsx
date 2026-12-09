// Demotunnusten näyttö kirjautumissivulla (App.tsx, <SignedOut>-haara).
// Tarkoitus: portfoliokävijä pääsee katsomaan sovellusta sisältä ilman
// rekisteröitymistä.
//
// Miksi tunnukset ovat kovakoodattuna tiedostossa eikä esim.
// ympäristömuuttujassa (vrt. VITE_ADMIN_USER_IDS): ne on nimenomaan
// tarkoitettu julkisiksi - ne lukevat kirjautumissivulla kaikille, joten
// niiden "piilottaminen" buildin env-muuttujaan ei suojaisi mitään (Vite
// paistaa VITE_-muuttujat suoraan selaimen bundleen sellaisenaan).
// Kovakoodaus on siis tässä rehellisempi ratkaisu kuin näennäinen salaisuus.
//
// HUOM: demotilin pitää olla luotu Clerkissä näillä tunnuksilla, ja tilin
// kirjautumistavan pitää olla Clerkissä käytössä (jos tunnus on
// käyttäjätunnus eikä sähköposti, Clerkin Dashboardista pitää ottaa
// "Username" päälle kirjautumisidentifierinä - oletuksena vain sähköposti
// on käytössä).
import { useState } from "react";
import { Copy, Check, FlaskConical } from "lucide-react";

const DEMO_USERNAME = "demo-user";
const DEMO_PASSWORD = "lukuhulludemo123";

export default function DemoCredentials() {
  // Mikä kenttä kopioitiin viimeksi - näyttää hetken ajan Check-ikonin
  // Copy-ikonin sijasta, jotta käyttäjä saa palautteen onnistumisesta
  // (mobiilissa leikepöydälle kopiointi ei muuten näy mitenkään).
  const [copied, setCopied] = useState<"username" | "password" | null>(null);

  async function kopioi(arvo: string, kentta: "username" | "password") {
    try {
      await navigator.clipboard.writeText(arvo);
      setCopied(kentta);
      setTimeout(() => setCopied(null), 1500);
    } catch (err) {
      // Clipboard API vaatii HTTPS:n (tai localhostin) eikä ole käytettävissä
      // kaikissa selaimissa - tunnukset näkyvät silti tekstinä, joten
      // epäonnistuminen ei estä demon käyttöä, ei siis näytetä virhettä.
      console.error("Leikepöydälle kopiointi ei onnistunut", err);
    }
  }

  const rivit = [
    { label: "Tunnus", arvo: DEMO_USERNAME, kentta: "username" as const },
    { label: "Salasana", arvo: DEMO_PASSWORD, kentta: "password" as const },
  ];

  return (
    <div className="w-full max-w-sm rounded-xl border border-brass/30 bg-paper/5 p-4">
      <div className="flex items-center justify-center gap-2 text-brass">
        <FlaskConical size={16} />
        <h2 className="font-display text-base">Demotunnukset</h2>
      </div>

      <p className="mt-1.5 text-center font-body text-xs text-paper/60">
        Voit kokeilla sovellusta ilman rekisteröitymistä näillä tunnuksilla.
      </p>

      <dl className="mt-3 flex flex-col gap-2">
        {rivit.map(({ label, arvo, kentta }) => (
          <div
            key={kentta}
            className="flex items-center justify-between gap-2 rounded-md bg-forest/40 px-3 py-2"
          >
            <dt className="font-body text-xs text-paper/50">{label}</dt>
            <dd className="flex min-w-0 items-center gap-2">
              <span className="truncate font-mono text-sm text-paper">
                {arvo}
              </span>
              <button
                type="button"
                onClick={() => kopioi(arvo, kentta)}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-brass transition hover:bg-brass/15"
                aria-label={`Kopioi ${label.toLowerCase()}`}
              >
                {copied === kentta ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
