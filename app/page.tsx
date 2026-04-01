import type { Metadata } from "next";
import Navbar from "./navbar";

/* ──────────────────────── SEO ──────────────────────── */

export const metadata: Metadata = {
  title:
    "Pensiunea Victoria — Hotel in Transilvania | Sâmbăta de Sus, Monti Făgăraș",
  description:
    "Pensiunea Victoria: pensione immersa nella natura a Sâmbăta de Sus, ai piedi dei Monti Făgăraș. Camere confortevoli, natura e relax in Transilvania, Romania. A partire da 49€ a notte.",
  keywords: [
    "hotel in Transilvania",
    "Sâmbăta de Sus",
    "Monti Făgăraș",
    "pensione in Romania",
    "natura e relax",
    "vacanza in Transilvania",
    "Monastero Brâncoveanu",
    "trekking Carpazi",
  ],
  openGraph: {
    title: "Pensiunea Victoria — Hotel in Transilvania",
    description:
      "Natura, relax e avventura a Sâmbăta de Sus, ai piedi dei Monti Făgăraș. A partire da 49€ a notte.",
    type: "website",
  },
};

/* ─── Shared components ─── */

function SectionLabel({
  children,
  light,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-4">
      <div
        aria-hidden="true"
        className={`h-px w-8 ${light ? "bg-[#F5F0EA]/20" : "bg-[#4A5D3A]/40"}`}
      />
      <span
        className={`text-[11px] tracking-[0.35em] uppercase ${
          light
            ? "text-[#F5F0EA]/40 font-light"
            : "text-[#4A5D3A] font-medium"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function ArrowRight() {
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

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   HERO
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function Hero() {
  return (
    <section className="relative h-svh min-h-[560px] flex flex-col justify-end overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero.jpg"
        alt="Vista panoramica della Pensiunea Victoria a Sâmbăta de Sus, Transilvania"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-[#1A1A18]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A18]/75 via-[#1A1A18]/15 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-20 sm:px-6 lg:px-12 lg:pb-32">
        <div className="flex items-center gap-4 mb-8">
          <div aria-hidden="true" className="h-px w-8 bg-white/40" />
          <span className="text-[11px] tracking-[0.35em] uppercase text-white/70 font-light">
            Sâmbăta de Sus&ensp;·&ensp;Transilvania&ensp;·&ensp;Romania
          </span>
        </div>

        <h1 className="font-serif text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[1.05] tracking-[-0.01em] text-white max-w-4xl">
          Hotel in Transilvania
          <br />
          <span className="italic font-normal">tra i Monti Făgăraș</span>
        </h1>

        <p className="mt-7 max-w-lg text-[15px] leading-[1.9] text-white/75 lg:text-base">
          Pensiunea Victoria è il luogo ideale per chi cerca natura, relax e una
          base accogliente per esplorare Sâmbăta de Sus e i dintorni.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <a
            href="#contatti"
            className="group inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-white text-[#1A1A18] px-6 py-3.5 sm:px-8 sm:py-4 text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-[#F5F0EA] transition-colors"
          >
            Prenota ora
            <span className="transition-transform group-hover:translate-x-1">
              <ArrowRight />
            </span>
          </a>
          <a
            href="https://wa.me/40000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 w-full sm:w-auto border border-white/30 text-white px-6 py-3.5 sm:px-8 sm:py-4 text-[12px] tracking-[0.2em] uppercase font-light hover:bg-white/10 transition-colors"
          >
            Scrivici su WhatsApp
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[9px] tracking-[0.35em] uppercase text-white/35 font-light">
          Scopri
        </span>
        <div className="relative h-12 w-px overflow-hidden">
          <div className="absolute inset-0 w-full bg-white/50 animate-scroll-line" />
        </div>
      </div>
    </section>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   STORY
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function Story() {
  return (
    <section id="storia" className="py-16 sm:py-28 lg:py-44">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
        <SectionLabel>La nostra struttura</SectionLabel>

        <div className="mt-10 sm:mt-14 lg:mt-20 grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-8 lg:items-stretch">
          {/* Large image — 7 columns */}
          <div className="lg:col-span-7 relative aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/about-1.jpg"
              alt="Interni accoglienti della Pensiunea Victoria"
              className="absolute inset-0 w-full h-full object-cover hover:scale-[1.03] transition-transform duration-1000"
            />
          </div>

          {/* Text + second image — 5 columns */}
          <div className="lg:col-span-5 flex flex-col">
            <h2 className="font-serif text-[clamp(1.875rem,3.5vw,2.85rem)] leading-[1.15] lg:pt-12 xl:pt-20">
              Un rifugio autentico
              <br className="hidden lg:block" />{" "}
              <span className="italic">nella natura</span>
              <br className="hidden lg:block" /> della Transilvania
            </h2>

            <div className="mt-6 sm:mt-10 space-y-5 sm:space-y-6">
              <p className="text-[15px] leading-[1.95] text-[#1A1A18]/70 lg:text-base">
                Situata a Sâmbăta de Sus, ai piedi dei Monti Făgăraș, Pensiunea
                Victoria è una pensione in Romania pensata per chi cerca il
                piacere della semplicità. Lontano dal turismo di massa, offriamo
                un soggiorno immerso nella natura della Transilvania, tra boschi,
                torrenti e vette che si perdono nel cielo.
              </p>
              <p className="text-[15px] leading-[1.95] text-[#1A1A18]/70 lg:text-base">
                Qui il ritmo rallenta. Le mattine iniziano con l&apos;aria
                fresca delle montagne, i pomeriggi si trascorrono esplorando
                sentieri e monasteri, e le sere si chiudono in un silenzio che
                solo la natura sa regalare.
              </p>
            </div>

            {/* Second image — fills remaining height, aligns with left image bottom */}
            <div className="mt-8 sm:mt-12 relative aspect-[4/3] sm:aspect-[3/4] lg:aspect-auto lg:flex-1 lg:min-h-[280px] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/storia-new.jpg"
                alt="Panorama montano da Sâmbăta de Sus"
                className="absolute inset-0 w-full h-full object-cover object-[center_75%] hover:scale-[1.03] transition-transform duration-1000"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   USP
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const uspItems = [
  {
    num: "01",
    title: "Vista sulle montagne",
    text: "Ogni finestra è un quadro: i Monti Făgăraș si stagliano all\u2019orizzonte, regalando un panorama che cambia con la luce del giorno e delle stagioni.",
  },
  {
    num: "02",
    title: "Natura e silenzio",
    text: "Nessun rumore di fondo, solo il vento tra gli alberi e il suono dell\u2019acqua. Un silenzio rigenerante che è il vero lusso della vostra vacanza.",
  },
  {
    num: "03",
    title: "Posizione strategica",
    text: "A pochi minuti dal Monastero Brâncoveanu e dai principali sentieri dei Făgăraș: la base ideale per escursioni, visite culturali e avventure outdoor.",
  },
];

function USP() {
  return (
    <section className="bg-[#1A1A18] text-[#F5F0EA] py-16 sm:py-28 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
        <SectionLabel light>Perché sceglierci</SectionLabel>

        <h2 className="mt-8 font-serif text-[clamp(1.875rem,3.5vw,2.85rem)] leading-[1.15] max-w-xl">
          Tre buoni motivi
          <br className="hidden sm:block" /> per soggiornare da noi
        </h2>

        <div className="mt-16 lg:mt-24">
          {uspItems.map((item, i) => (
            <div
              key={i}
              className="group grid grid-cols-[auto_1fr] sm:grid-cols-12 gap-x-4 gap-y-2 sm:gap-6 lg:gap-8 border-t border-[#F5F0EA]/8 py-10 lg:py-14 items-baseline"
            >
              <span className="font-serif text-[13px] text-[#F5F0EA]/20 group-hover:text-[#4A5D3A] transition-colors duration-500 sm:col-span-1">
                {item.num}
              </span>
              <h3 className="font-serif text-xl lg:text-[1.6rem] group-hover:text-[#F5F0EA]/80 transition-colors duration-500 sm:col-span-4">
                {item.title}
              </h3>
              <p className="col-span-full sm:col-span-7 text-[14px] leading-[2] text-[#F5F0EA]/50 lg:text-[15px]">
                {item.text}
              </p>
            </div>
          ))}
          <div aria-hidden="true" className="border-t border-[#F5F0EA]/8" />
        </div>
      </div>
    </section>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ROOMS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function Rooms() {
  return (
    <section id="camere" className="lg:grid lg:grid-cols-2">
      {/* Image — full bleed */}
      <div className="relative aspect-[3/2] sm:aspect-[4/5] lg:aspect-auto lg:min-h-[700px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/camera.jpg"
          alt="Camera accogliente della Pensiunea Victoria con vista montagna"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Text */}
      <div className="flex flex-col justify-center px-5 py-14 sm:px-6 sm:py-20 lg:px-16 xl:px-24 lg:py-28">
        <SectionLabel>Le Camere</SectionLabel>

        <h2 className="mt-8 font-serif text-[clamp(1.875rem,3.5vw,2.85rem)] leading-[1.15]">
          Comfort essenziale,
          <br /> atmosfera <span className="italic">rilassante</span>
        </h2>

        <div className="mt-8 space-y-5 max-w-md">
          <p className="text-[15px] leading-[1.95] text-[#1A1A18]/70 lg:text-base">
            La nostra pensione in Transilvania dispone di 8 camere doppie e 2
            camere triple, tutte arredate con cura per garantire un soggiorno
            confortevole. Niente eccessi: solo quello che serve per sentirsi a
            casa, con la montagna fuori dalla finestra.
          </p>
          <p className="text-[15px] leading-[1.95] text-[#1A1A18]/70 lg:text-base">
            Lenzuola fresche, luce naturale, silenzio. Il riposo che meritate
            dopo una giornata tra i sentieri dei Monti Făgăraș.
          </p>
        </div>

        <div className="mt-10 flex items-baseline gap-2">
          <span className="font-serif text-3xl lg:text-4xl tracking-tight">
            49€
          </span>
          <span className="text-[13px] text-[#1A1A18]/40 tracking-wide">
            / notte
          </span>
        </div>

        <a
          href="#contatti"
          className="group mt-10 inline-flex items-center gap-3 border-b border-[#1A1A18]/25 pb-2.5 text-[12px] tracking-[0.2em] uppercase w-fit hover:border-[#1A1A18] transition-colors"
        >
          Prenota una camera
          <span className="transition-transform group-hover:translate-x-1">
            <ArrowRight />
          </span>
        </a>
      </div>
    </section>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   EXPERIENCES
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const experiences = [
  {
    src: "/esperienza-1.jpg",
    title: "Trekking nei Monti Făgăraș",
    text: "Sentieri per ogni livello, dalle passeggiate nei boschi alle vette più alte dei Carpazi meridionali.",
  },
  {
    src: "/esperienza-2.jpg",
    title: "Monastero Brâncoveanu",
    text: "Uno dei gioielli architettonici più importanti della Romania, a pochi minuti dalla pensione.",
  },
  {
    src: "/esperienza-3.jpg",
    title: "Avventure outdoor",
    text: "Mountain bike, cavallo, pesca, sci: attività per ogni stagione nella zona di Sâmbăta de Sus.",
  },
];

function ExperienceCard({
  exp,
  large,
}: {
  exp: (typeof experiences)[number];
  large?: boolean;
}) {
  return (
    <div className={`group relative overflow-hidden ${large ? "h-full" : ""}`}>
      <div
        className={`relative ${
          large
            ? "aspect-[4/3] md:aspect-auto md:h-full min-h-[360px]"
            : "aspect-[4/3]"
        } overflow-hidden`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={exp.src}
          alt={exp.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
        <div className={`absolute bottom-0 left-0 right-0 ${large ? "p-6 lg:p-10" : "p-5 lg:p-7"}`}>
          <h3
            className={`font-serif text-white ${
              large ? "text-xl lg:text-2xl" : "text-lg lg:text-xl"
            }`}
          >
            {exp.title}
          </h3>
          <p className="mt-2 text-[13px] leading-[1.8] text-white/65 max-w-sm lg:text-sm">
            {exp.text}
          </p>
        </div>
      </div>
    </div>
  );
}

function Experiences() {
  return (
    <section id="esperienze" className="py-16 sm:py-28 lg:py-44 bg-[#EBE6DD]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-20 mb-10 sm:mb-16 lg:mb-24">
          <div>
            <SectionLabel>Esperienze</SectionLabel>
            <h2 className="mt-8 font-serif text-[clamp(1.875rem,3.5vw,2.85rem)] leading-[1.15]">
              Cosa fare a Sâmbăta
              <br className="hidden lg:block" /> de Sus e{" "}
              <span className="italic">dintorni</span>
            </h2>
          </div>
          <div className="lg:flex lg:items-end lg:pb-1">
            <p className="text-[15px] leading-[1.95] text-[#1A1A18]/65 lg:text-base max-w-md">
              La Transilvania è un territorio da esplorare: trekking in alta
              quota, monasteri secolari, villaggi autentici e paesaggi che
              tolgono il fiato. Pensiunea Victoria è il punto di partenza
              perfetto.
            </p>
          </div>
        </div>

        {/* Asymmetric grid: 1 tall + 2 stacked, same row height */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-2 gap-4 lg:gap-5">
          <div className="md:col-span-7 md:row-span-2 h-full">
            <ExperienceCard exp={experiences[0]} large />
          </div>
          {experiences.slice(1).map((exp, i) => (
            <div key={i} className="md:col-span-5">
              <ExperienceCard exp={exp} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   TARGET
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const targets = [
  {
    label: "Coppie",
    text: "Un rifugio romantico dove rallentare insieme, tra passeggiate nei boschi e serate silenziose sotto le stelle della Transilvania.",
  },
  {
    label: "Famiglie",
    text: "Spazi comodi e natura ovunque: i bambini scoprono il fascino della montagna, i genitori ritrovano il piacere del tempo lento.",
  },
  {
    label: "Viaggiatori attivi",
    text: "Trekking, mountain bike, visite culturali: la vostra base operativa ai piedi dei Monti Făgăraș, pronti a partire ogni mattina.",
  },
];

function TargetSection() {
  return (
    <section className="py-16 sm:py-28 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-32 self-start mb-14 lg:mb-0">
            <SectionLabel>Ideale per</SectionLabel>
            <h2 className="mt-8 font-serif text-[clamp(1.875rem,3.5vw,2.85rem)] leading-[1.15]">
              Per chi è <span className="italic">pensata</span>
              <br className="hidden lg:block" /> la nostra pensione
            </h2>
          </div>

          <div className="lg:col-span-8">
            {targets.map((t, i) => (
              <div
                key={i}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 border-t border-[#1A1A18]/8 py-10 lg:py-14 items-baseline"
              >
                <span className="sm:col-span-4 font-serif text-[1.65rem] group-hover:text-[#4A5D3A] transition-colors duration-500">
                  {t.label}
                </span>
                <p className="sm:col-span-8 text-[15px] leading-[1.95] text-[#1A1A18]/60 lg:text-base">
                  {t.text}
                </p>
              </div>
            ))}
            <div aria-hidden="true" className="border-t border-[#1A1A18]/8" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   CTA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function CTABooking() {
  return (
    <section
      id="contatti"
      className="bg-gradient-to-br from-[#1A1A18] via-[#1F211A] to-[#1A1A18] text-[#F5F0EA] py-20 sm:py-32 lg:py-44"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12 text-center">
        <div className="flex items-center justify-center gap-4 mb-10">
          <div aria-hidden="true" className="h-px w-8 bg-[#F5F0EA]/15" />
          <span className="text-[11px] tracking-[0.35em] uppercase text-[#F5F0EA]/30 font-light">
            Prenota il tuo soggiorno
          </span>
          <div aria-hidden="true" className="h-px w-8 bg-[#F5F0EA]/15" />
        </div>

        <h2 className="font-serif text-[clamp(2rem,5vw,3.75rem)] leading-[1.1] max-w-2xl mx-auto">
          Il tuo rifugio in
          <br /> <span className="italic">Transilvania</span> ti aspetta
        </h2>

        <p className="mt-8 text-[15px] leading-[1.9] text-[#F5F0EA]/50 max-w-lg mx-auto lg:text-base">
          Contattaci direttamente per prenotare la tua camera. A partire da 49€
          a notte, con tutta la bellezza di Sâmbăta de Sus.
        </p>

        <div className="mt-10 sm:mt-14 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-5">
          <a
            href="tel:+40000000000"
            className="inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-[#F5F0EA] text-[#1A1A18] px-6 py-3.5 sm:px-8 sm:py-4 text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-white transition-colors"
          >
            <svg
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              className="stroke-current"
              strokeWidth="1.5"
            >
              <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1v3.49a1 1 0 01-1 1A17 17 0 013 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
            </svg>
            Chiama
          </a>
          <a
            href="mailto:contact@pensiuneavictoria.ro"
            className="inline-flex items-center justify-center gap-3 w-full sm:w-auto border border-[#F5F0EA]/20 text-[#F5F0EA] px-6 py-3.5 sm:px-8 sm:py-4 text-[12px] tracking-[0.2em] uppercase font-light hover:bg-[#F5F0EA]/5 transition-colors"
          >
            <svg
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              className="stroke-current"
              strokeWidth="1.5"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
            Email
          </a>
          <a
            href="https://wa.me/40000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-[#4A5D3A] text-[#F5F0EA] px-6 py-3.5 sm:px-8 sm:py-4 text-[12px] tracking-[0.2em] uppercase font-light hover:bg-[#3d4e30] transition-colors"
          >
            <svg
              aria-hidden="true"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FOOTER
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function Footer() {
  return (
    <footer className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <span className="font-serif text-lg tracking-[0.03em]">
              Pensiunea Victoria
            </span>
            <p className="mt-3 text-[13px] leading-[1.8] text-[#1A1A18]/40">
              Sâmbăta de Sus, Brașov
              <br />
              Transilvania, Romania
            </p>
          </div>

          <nav className="lg:col-span-2" aria-label="Link rapidi">
            <ul className="space-y-2.5 text-[13px] text-[#1A1A18]/45">
              <li>
                <a href="#storia" className="hover:text-[#1A1A18] transition-colors">
                  La Struttura
                </a>
              </li>
              <li>
                <a href="#camere" className="hover:text-[#1A1A18] transition-colors">
                  Camere
                </a>
              </li>
              <li>
                <a href="#esperienze" className="hover:text-[#1A1A18] transition-colors">
                  Esperienze
                </a>
              </li>
              <li>
                <a href="#contatti" className="hover:text-[#1A1A18] transition-colors">
                  Contatti
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <ul className="space-y-2.5 text-[13px] text-[#1A1A18]/45">
              <li>
                <a href="tel:+40000000000" className="hover:text-[#1A1A18] transition-colors">
                  +40 000 000 000
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@pensiuneavictoria.ro"
                  className="hover:text-[#1A1A18] transition-colors"
                >
                  contact@pensiuneavictoria.ro
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/40000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1A1A18] transition-colors"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 lg:text-right">
            <ul className="space-y-2.5 text-[13px] text-[#1A1A18]/45">
              <li>Privacy Policy</li>
              <li>Termini e Condizioni</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#1A1A18]/8">
          <p className="text-[11px] tracking-[0.05em] text-[#1A1A18]/25">
            &copy; 2026 Pensiunea Victoria&ensp;·&ensp;Sâmbăta de Sus,
            Transilvania
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PAGE
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Story />
        <USP />
        <Rooms />
        <Experiences />
        <TargetSection />
        <CTABooking />
      </main>
      <Footer />
    </>
  );
}
