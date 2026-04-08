import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InternalHeader from "../internal-header";
import { siteContact } from "../site-data";

export const metadata: Metadata = {
  title: "Contatti",
  description:
    "Contatta Pensiunea Victoria a Sâmbăta de Sus: telefono, email, WhatsApp, indirizzo e mappa per raggiungere facilmente la struttura ai piedi dei Monti Făgăraș.",
  keywords: [
    "contatti Pensiunea Victoria",
    "telefono hotel Sâmbăta de Sus",
    "mappa Pensiunea Victoria",
    "indirizzo hotel Sâmbăta de Sus",
    "prenotare Pensiunea Victoria",
  ],
};

const contactCards = [
  {
    label: "Telefono",
    title: siteContact.phoneDisplay,
    text: "Per disponibilità, camere e informazioni immediate sul soggiorno.",
    href: siteContact.phoneHref,
    cta: "Chiama ora",
    accent: "bg-[#F5F0EA] text-[#171815] border border-[#4A5D3A]/12",
  },
  {
    label: "Email",
    title: siteContact.email,
    text: "Perfetta se vuoi inviarci date, numero di ospiti e richieste speciali.",
    href: siteContact.emailHref,
    cta: "Scrivi una mail",
    accent: "bg-[#EAE3D8] text-[#171815] border border-[#4A5D3A]/10",
  },
  {
    label: "WhatsApp",
    title: "Messaggio veloce",
    text: "Il canale più comodo per contatti rapidi, arrivo e disponibilità.",
    href: siteContact.whatsappHref,
    cta: "Apri WhatsApp",
    accent: "bg-[#4A5D3A] text-[#F5F0EA]",
  },
  {
    label: "Indirizzo",
    title: "Dove trovarci",
    text: `${siteContact.addressLine1}, ${siteContact.village}, ${siteContact.county}.`,
    href: siteContact.mapsDirectionsUrl,
    cta: "Apri la mappa",
    accent: "bg-[#1A1A18] text-[#F5F0EA]",
  },
] as const;

const practicalInfo = [
  {
    title: "Come prenotare",
    text: "Scrivici con le date, il numero di ospiti e la tipologia di camera che preferisci: ti aiutiamo a trovare la soluzione giusta con un contatto diretto.",
  },
  {
    title: "Come arrivare",
    text: "La struttura si trova a Sâmbăta de Sus, in una posizione comoda per raggiungere il monastero, i sentieri verso Valea Sâmbetei e la zona dei Monti Făgăraș.",
  },
  {
    title: "Atmosfera del soggiorno",
    text: "Qui trovi ritmo lento, vista aperta, spazi esterni e una base tranquilla per weekend, famiglie e giornate tra natura e relax.",
  },
] as const;

const tripNotes = [
  {
    label: "Lingue",
    value: "Italiano e romeno",
  },
  {
    label: "Zona",
    value: "Sâmbăta de Sus, Brașov",
  },
  {
    label: "Ideale per",
    value: "Coppie, famiglie, weekend e natura",
  },
] as const;

function ContactArrow() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className="stroke-current"
    >
      <path d="M1 7h12M8 2l5 5-5 5" strokeWidth="1.2" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="stroke-current"
      strokeWidth="1.5"
    >
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1v3.49a1 1 0 01-1 1A17 17 0 013 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="stroke-current"
      strokeWidth="1.5"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="stroke-current"
      strokeWidth="1.5"
    >
      <path d="M12 21s6-5.33 6-11a6 6 0 10-12 0c0 5.67 6 11 6 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="stroke-current"
      strokeWidth="1.5"
    >
      <path d="M21 12a8.96 8.96 0 01-1.15 4.38L21 21l-4.76-1.24A9 9 0 1112 3a9 9 0 019 9z" />
    </svg>
  );
}

function ContactHero() {
  return (
    <section className="px-5 pb-12 pt-5 sm:px-6 sm:pb-14 sm:pt-6 lg:px-8 lg:pb-16 lg:pt-8 xl:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-8 border-b border-[#4A5D3A]/14 pb-10 lg:grid-cols-[1fr_0.92fr] lg:items-end lg:gap-12">
          <div>
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-[#1A1A18]/36">
              <Link href="/" className="transition-colors hover:text-[#1A1A18]/70">
                Home
              </Link>
              <span className="h-px w-6 bg-[#4A5D3A]/18" />
              <span className="text-[#4A5D3A]">Contatti</span>
            </div>

            <h1 className="mt-8 max-w-[12ch] font-serif text-[clamp(2.9rem,6.8vw,5.9rem)] leading-[0.94] tracking-[-0.05em] text-[#171815]">
              Contattaci e raggiungici senza pensieri
            </h1>

            <p className="mt-6 max-w-[38rem] text-[15px] leading-[1.95] text-[#1A1A18]/66 sm:text-[16px]">
              Tutto quello che serve per organizzare il soggiorno in modo
              semplice: telefono, email, WhatsApp, indirizzo completo, mappa e
              indicazioni per arrivare a Pensiunea Victoria.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {tripNotes.map((item) => (
              <div
                key={item.label}
                className="rounded-[24px] border border-[#4A5D3A]/10 bg-[#EDE6DB] px-5 py-5"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#4A5D3A]">
                  {item.label}
                </p>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#1A1A18]/70">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCardsSection() {
  return (
    <section className="px-5 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12 xl:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {contactCards.map((card) => {
            const icon =
              card.label === "Telefono" ? (
                <PhoneIcon />
              ) : card.label === "Email" ? (
                <MailIcon />
              ) : card.label === "WhatsApp" ? (
                <MessageIcon />
              ) : (
                <PinIcon />
              );

            const isNewTab = card.href.startsWith("https://");

            return (
              <article
                key={card.label}
                className={`group flex h-full flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:p-7 ${card.accent}`}
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-current/12 bg-white/8">
                    {icon}
                  </div>
                  <p className="mt-6 text-[10px] uppercase tracking-[0.3em] opacity-60">
                    {card.label}
                  </p>
                  <h2 className="mt-3 break-words font-serif text-[1.9rem] leading-[0.98] tracking-[-0.04em]">
                    {card.title}
                  </h2>
                  <p className="mt-4 text-[14px] leading-[1.9] opacity-80">
                    {card.text}
                  </p>
                </div>

                <a
                  href={card.href}
                  target={isNewTab ? "_blank" : undefined}
                  rel={isNewTab ? "noopener noreferrer" : undefined}
                  className="mt-8 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] transition-opacity hover:opacity-80"
                >
                  {card.cta}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    <ContactArrow />
                  </span>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MapSection() {
  return (
    <section className="px-5 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16 xl:px-12">
      <div className="mx-auto max-w-[1600px] overflow-hidden rounded-[30px] bg-[#E8E0D4]">
        <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative min-h-[420px]">
            <iframe
              title="Mappa di Pensiunea Victoria a Sâmbăta de Sus"
              src={siteContact.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>

          <div className="bg-[#1A1A18] px-6 py-8 text-[#F5F0EA] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#F5F0EA]/58">
              Dove siamo
            </p>
            <h2 className="mt-5 max-w-[12ch] font-serif text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.02] tracking-[-0.04em]">
              Ai piedi dei Monti Făgăraș, nel verde di Sâmbăta de Sus
            </h2>

            <div className="mt-8 space-y-6 text-[15px] leading-[1.9] text-[#F5F0EA]/74">
              <p>
                {siteContact.addressLine1}
                <br />
                {siteContact.addressLine2}
              </p>
              <p>
                Una posizione comoda per arrivare in struttura e partire verso
                monastero, natura e giornate lente tra i paesaggi della
                Transilvania.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={siteContact.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-3 rounded-full bg-[#F5F0EA] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#171815] transition-colors hover:bg-white"
              >
                Ottieni indicazioni
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  <ContactArrow />
                </span>
              </a>
              <a
                href={siteContact.phoneHref}
                className="inline-flex items-center justify-center rounded-full border border-[#F5F0EA]/16 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F0EA] transition-colors hover:bg-white/6"
              >
                Chiama la struttura
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PracticalInfoSection() {
  return (
    <section className="bg-[#F1EAE0] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#4A5D3A]">
              Prima di partire
            </p>
            <h2 className="mt-6 max-w-[13ch] font-serif text-[clamp(2rem,4vw,3.45rem)] leading-[1.02] tracking-[-0.04em] text-[#171815]">
              Una pagina contatti pensata per farti arrivare già tranquillo
            </h2>
            <p className="mt-6 max-w-[34rem] text-[15px] leading-[1.95] text-[#1A1A18]/64">
              Qui trovi i canali giusti per prenotare, indicazioni chiare per
              la mappa e il tono semplice che ti aspetta anche una volta in
              struttura.
            </p>
          </div>

          <div>
            {practicalInfo.map((item) => (
              <article
                key={item.title}
                className="grid gap-4 border-t border-[#1A1A18]/10 py-7 sm:grid-cols-[240px_1fr] sm:gap-8 lg:py-8"
              >
                <h3 className="font-serif text-[1.7rem] leading-none text-[#171815]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.9] text-[#1A1A18]/62">
                  {item.text}
                </p>
              </article>
            ))}
            <div aria-hidden="true" className="border-t border-[#1A1A18]/10" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactClosingBanner() {
  return (
    <section className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12">
      <div className="mx-auto grid max-w-[1600px] gap-8 overflow-hidden rounded-[30px] bg-[linear-gradient(135deg,#7B3B22_0%,#5C311E_48%,#1A1A18_100%)] px-6 py-8 text-[#F5F0EA] sm:px-8 sm:py-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-12">
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#F5F0EA]/70">
            Prenota il soggiorno
          </p>
          <h2 className="mt-5 max-w-[11ch] font-serif text-[clamp(2rem,4vw,3.3rem)] leading-[1.02] tracking-[-0.04em]">
            Se hai già le date, scrivici adesso
          </h2>
        </div>

        <div className="flex flex-col justify-between gap-6">
          <p className="max-w-[34rem] text-[15px] leading-[1.9] text-[#F5F0EA]/78">
            Un messaggio o una chiamata bastano per verificare disponibilità,
            camere e dettagli del soggiorno. Ti rispondiamo con un contatto
            diretto e semplice, nello stile della struttura.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={siteContact.phoneHref}
              className="inline-flex items-center justify-center rounded-full bg-[#F5F0EA] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#171815] transition-colors hover:bg-white"
            >
              Chiama
            </a>
            <a
              href={siteContact.emailHref}
              className="inline-flex items-center justify-center rounded-full border border-[#F5F0EA]/18 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F0EA] transition-colors hover:bg-white/6"
            >
              Email
            </a>
            <a
              href={siteContact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[#F5F0EA]/18 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F0EA] transition-colors hover:bg-white/6"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactFooter() {
  return (
    <footer className="px-5 pb-12 pt-4 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16 xl:px-12">
      <div className="mx-auto grid max-w-[1600px] gap-10 border-t border-[#4A5D3A]/12 pt-8 text-[13px] text-[#1A1A18]/56 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link
            href="/"
            aria-label="Pensiunea Victoria"
            className="inline-flex items-center py-1"
          >
            <Image
              src="/logo.svg"
              alt="Pensiunea Victoria"
              width={756}
              height={629}
              className="h-9 w-auto brightness-0 saturate-100 sm:h-10"
            />
          </Link>
          <p className="mt-4 leading-[1.8]">
            Contatti diretti, mappa chiara e una base tranquilla per soggiorni
            tra natura e Monti Făgăraș.
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#1A1A18]/36">
            Link rapidi
          </p>
          <div className="mt-3 space-y-2 leading-[1.9]">
            <p>
              <Link href="/camere" className="transition-colors hover:text-[#1A1A18]">
                Camere
              </Link>
            </p>
            <p>
              <Link
                href="/struttura"
                className="transition-colors hover:text-[#1A1A18]"
              >
                La Struttura
              </Link>
            </p>
            <p>
              <Link
                href="/esperienze"
                className="transition-colors hover:text-[#1A1A18]"
              >
                Esperienze
              </Link>
            </p>
          </div>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#1A1A18]/36">
            Contatti
          </p>
          <div className="mt-3 space-y-2 leading-[1.9]">
            <p>
              <a href={siteContact.phoneHref} className="transition-colors hover:text-[#1A1A18]">
                {siteContact.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={siteContact.emailHref} className="transition-colors hover:text-[#1A1A18]">
                {siteContact.email}
              </a>
            </p>
            <p>{siteContact.addressLine1}</p>
          </div>
        </div>

        <div className="lg:text-right">
          <a
            href={siteContact.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#4A5D3A] transition-colors hover:text-[#3C4B2F]"
          >
            Apri su Google Maps
            <ContactArrow />
          </a>
          <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-[#1A1A18]/28">
            © 2026 Pensiunea Victoria
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function ContattiPage() {
  return (
    <main className="min-h-screen bg-[#F5F0EA]">
      <InternalHeader active="contatti" />
      <ContactHero />
      <ContactCardsSection />
      <MapSection />
      <PracticalInfoSection />
      <ContactClosingBanner />
      <ContactFooter />
    </main>
  );
}
