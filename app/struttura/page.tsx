import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InternalHeader from "../internal-header";
import { siteContact } from "../site-data";

export const metadata: Metadata = {
  title: "Struttura e Gallery a Sâmbăta de Sus",
  description:
    "Scopri la struttura della Pensiunea Victoria a Sâmbăta de Sus, Brașov: pensione ai piedi dei Monti Făgăraș con camere accoglienti, spazi comuni e atmosfera rilassante.",
  keywords: [
    "struttura Pensiunea Victoria",
    "pensione Sâmbăta de Sus",
    "hotel Sâmbăta de Sus",
    "gallery Pensiunea Victoria",
    "alloggio Sâmbăta de Sus",
    "dove dormire Monti Făgăraș",
    "hotel Monti Făgăraș",
    "pensione Brașov",
    "struttura Transilvania",
  ],
  openGraph: {
    title: "La Struttura della Pensiunea Victoria a Sâmbăta de Sus",
    description:
      "Esterni, camere, spazi comuni e atmosfera della Pensiunea Victoria: una pensione a Sâmbăta de Sus immersa nella natura ai piedi dei Monti Făgăraș.",
    type: "website",
  },
};

const heroStats = [
  {
    value: "Sâmbăta de Sus",
    label: "La struttura si trova nel verde di Brașov, in una zona tranquilla e rilassante.",
  },
  {
    value: "Monti Făgăraș",
    label: "Posizione ideale per chi vuole un soggiorno tra natura, escursioni e aria pulita.",
  },
  {
    value: "Camere e spazi comuni",
    label: "Ambienti curati pensati per coppie, famiglie e weekend in Transilvania.",
  },
];

const storyCards = [
  {
    label: "Esterni",
    title: "Una pensione a Sâmbăta de Sus immersa nella tranquillità",
    description:
      "La struttura accoglie gli ospiti in un contesto verde e silenzioso, perfetto per chi cerca relax ai piedi dei Monti Făgăraș.",
    image: "/hero.jpg",
    imageClassName: "object-[center_58%]",
  },
  {
    label: "Camere",
    title: "Camere luminose e comfort essenziale vicino alla natura",
    description:
      "Gli ambienti sono semplici, accoglienti e pensati per offrire riposo dopo una giornata tra passeggiate, monastero e montagna.",
    image: "/double/main.jpg",
    imageClassName: "object-[center_62%]",
  },
  {
    label: "Atmosfera",
    title: "Spazi comuni e dettagli che rendono il soggiorno più piacevole",
    description:
      "Materiali, luce naturale e piccoli scorci raccontano l'identità della Pensiunea Victoria in modo autentico e rilassante.",
    image: "/camera.jpg",
    imageClassName: "object-cover",
  },
];

const galleryFrames = [
  {
    label: "Esterni della pensione",
    title: "Ingresso, facciata e giardino",
    note: "La struttura accoglie gli ospiti in un contesto tranquillo, nel verde di Sâmbăta de Sus.",
    image: "/about-1.jpg",
    imageClassName: "object-cover",
    heightClassName: "h-[420px] sm:h-[500px]",
  },
  {
    label: "Accoglienza",
    title: "Spazi comuni caldi e ordinati",
    note: "Gli ambienti condivisi raccontano un'ospitalità semplice, curata e pensata per il relax.",
    image: "/about-2.jpg",
    imageClassName: "object-cover",
    heightClassName: "h-[300px] sm:h-[360px]",
  },
  {
    label: "Camere a Sâmbăta de Sus",
    title: "Camere accoglienti con luce naturale",
    note: "Le camere offrono comfort essenziale, tranquillità e una piacevole atmosfera di riposo.",
    image: "/double/main.jpg",
    imageClassName: "object-[center_62%]",
    heightClassName: "h-[380px] sm:h-[460px]",
  },
  {
    label: "Transilvania",
    title: "Vista sul verde e contesto naturale",
    note: "La posizione ai piedi dei Monti Făgăraș rende il soggiorno ideale per chi ama paesaggio e quiete.",
    image: "/experience/experience-4.jpg",
    imageClassName: "object-cover",
    heightClassName: "h-[320px] sm:h-[380px]",
  },
  {
    label: "Dettagli",
    title: "Materiali, arredi e piccoli scorci",
    note: "Luce, materiali e dettagli definiscono il carattere sobrio e accogliente della struttura.",
    image: "/experience/experience-6.jpg",
    imageClassName: "object-cover",
    heightClassName: "h-[460px] sm:h-[540px]",
  },
  {
    label: "Soggiorno rilassante",
    title: "Un luogo pensato per rallentare",
    note: "Ogni ambiente invita a vivere la Transilvania con un ritmo più autentico e disteso.",
    image: "/triple/main.jpg",
    imageClassName: "object-cover",
    heightClassName: "h-[320px] sm:h-[400px]",
  },
];

const hostingNotes = [
  {
    index: "01",
    title: "Posizione strategica",
    text: "La struttura si trova a Sâmbăta de Sus, in una zona comoda per visitare il Monastero Brâncoveanu e raggiungere i sentieri dei Monti Făgăraș.",
  },
  {
    index: "02",
    title: "Atmosfera rilassante",
    text: "Spazi ordinati, luce naturale e quiete rendono Pensiunea Victoria ideale per weekend e vacanze nella natura.",
  },
  {
    index: "03",
    title: "Adatta a più tipi di soggiorno",
    text: "La pensione è perfetta per coppie, famiglie e viaggiatori che cercano dove dormire in Transilvania con comfort e tranquillità.",
  },
];

const structurePageSchema = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Pensiunea Victoria",
  description:
    "Pensione a Sâmbăta de Sus, Brașov, ai piedi dei Monti Făgăraș, con camere accoglienti, spazi comuni e atmosfera rilassante.",
  telephone: siteContact.phoneDisplay,
  email: siteContact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteContact.addressLine1,
    addressLocality: siteContact.village,
    addressRegion: siteContact.county,
    postalCode: "507266",
    addressCountry: "RO",
  },
};

function StructureArrow() {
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

function FramedImage({
  src,
  alt,
  className,
  imageClassName = "",
  overlayClassName = "bg-[linear-gradient(180deg,rgba(18,19,16,0.02),rgba(18,19,16,0.32))]",
  priority = false,
  sizes = "(min-width: 1280px) 40vw, (min-width: 768px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  className: string;
  imageClassName?: string;
  overlayClassName?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[30px] bg-[#E7DED1] shadow-[0_18px_40px_rgba(45,34,20,0.08)] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imageClassName}`}
      />
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
}

function StructureHero() {
  return (
    <section className="px-5 pb-12 pt-3 sm:px-6 sm:pb-14 sm:pt-4 lg:px-8 lg:pb-16 xl:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="relative overflow-hidden rounded-[34px] border border-[#4A5D3A]/10 bg-[linear-gradient(135deg,#F8F2E9_0%,#EFE5D6_58%,#E4D5C2_100%)] px-6 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
          <div className="absolute inset-x-0 top-0 h-44 bg-[radial-gradient(circle_at_top_left,rgba(74,93,58,0.16),transparent_62%)]" />
          <div className="absolute -right-12 top-20 h-52 w-52 rounded-full bg-[#7B3B22]/10 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
            <div className="flex flex-col justify-between gap-10">
              <div>
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-[#1A1A18]/38">
                  <Link href="/" className="transition-colors hover:text-[#1A1A18]/70">
                    Home
                  </Link>
                  <span className="h-px w-6 bg-[#4A5D3A]/18" />
                  <span className="text-[#4A5D3A]">La Struttura</span>
                </div>

                <h1 className="mt-8 max-w-[11ch] font-serif text-[clamp(2.9rem,7vw,6rem)] leading-[0.92] tracking-[-0.055em] text-[#171815]">
                  La struttura della Pensiunea Victoria a Sâmbăta de Sus
                </h1>

                <p className="mt-6 max-w-[35rem] text-[15px] leading-[1.95] text-[#1A1A18]/66 sm:text-[16px]">
                  Scopri gli ambienti della nostra pensione a Sâmbăta de Sus, in
                  provincia di Brașov: esterni, camere, dettagli e spazi comuni
                  pensati per un soggiorno rilassante vicino ai Monti Făgăraș.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {heroStats.map((item) => (
                  <div
                    key={item.value}
                    className="rounded-[24px] border border-[#4A5D3A]/10 bg-white/45 px-5 py-5 backdrop-blur-sm"
                  >
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#4A5D3A]">
                      {item.value}
                    </p>
                    <p className="mt-3 text-[14px] leading-[1.8] text-[#1A1A18]/64">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/camere"
                  className="group inline-flex min-w-[210px] items-center justify-between rounded-full bg-[#4A5D3A] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F0EA] transition-colors hover:bg-[#3C4B2F]"
                >
                  Guarda le camere
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    <StructureArrow />
                  </span>
                </Link>

                <Link
                  href="/contatti"
                  className="group inline-flex min-w-[210px] items-center justify-between rounded-full border border-[#4A5D3A]/18 bg-white/55 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#1A1A18]/76 transition-colors hover:border-[#4A5D3A] hover:text-[#1A1A18]"
                >
                  Chiedi disponibilità
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    <StructureArrow />
                  </span>
                </Link>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
              <div className="grid gap-4">
                <FramedImage
                  src="/hero.jpg"
                  alt="Esterno della Pensiunea Victoria a Sâmbăta de Sus, Brașov"
                  className="min-h-[260px] sm:min-h-[320px]"
                  imageClassName="object-[center_58%]"
                  sizes="(min-width: 1024px) 25vw, 100vw"
                />

                <div className="overflow-hidden rounded-[30px] bg-[#4A5D3A] px-6 py-6 text-[#F6F1E9] shadow-[0_18px_40px_rgba(37,47,28,0.18)] sm:px-7 sm:py-7">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#F6F1E9]/72">
                    Pensione in Transilvania
                  </p>
                  <h2 className="mt-4 max-w-[11ch] font-serif text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.02] tracking-[-0.04em]">
                    Un soggiorno tra quiete, natura e ospitalità
                  </h2>
                  <div className="mt-6 flex items-start gap-4">
                    <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[20px] border border-white/12">
                      <Image
                        src="/camera.jpg"
                        alt="Dettaglio interno della struttura"
                        fill
                        sizes="72px"
                        className="object-cover"
                      />
                    </div>
                    <p className="text-[14px] leading-[1.8] text-[#F6F1E9]/78">
                      Pensiunea Victoria è la scelta ideale per chi cerca dove
                      dormire a Sâmbăta de Sus in un ambiente tranquillo e
                      accogliente.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <FramedImage
                  src="/about-1.jpg"
                  alt="Struttura della Pensiunea Victoria ai piedi dei Monti Făgăraș"
                  className="min-h-[440px] sm:min-h-[580px] lg:min-h-full"
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />

                <div className="absolute bottom-5 left-5 right-5 rounded-[22px] bg-[#11140F]/36 px-5 py-4 text-[#F6F1E9] backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:px-6">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#F6F1E9]/70">
                    Pensiunea Victoria
                  </p>
                  <p className="mt-2 max-w-[20rem] font-serif text-[1.7rem] leading-[1.02] tracking-[-0.04em]">
                    Camere, spazi comuni e atmosfera rilassante nel verde di
                    Sâmbăta de Sus.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StructureStorySection() {
  return (
    <section className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="rounded-[30px] border border-[#4A5D3A]/10 bg-[#FBF7F1] px-6 py-7 shadow-[0_16px_34px_rgba(40,28,14,0.05)] sm:px-8 sm:py-8 lg:px-10 lg:py-10">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#4A5D3A]">
              La nostra pensione
            </p>
            <h2 className="mt-5 max-w-[12ch] font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.045em] text-[#171815]">
              Una struttura a Sâmbăta de Sus pensata per relax, natura e comfort
            </h2>
            <p className="mt-5 max-w-[33rem] text-[15px] leading-[1.95] text-[#1A1A18]/64">
              Pensiunea Victoria è una pensione a Sâmbăta de Sus ideale per chi
              desidera un soggiorno tranquillo ai piedi dei Monti Făgăraș.
              Esterni curati, camere luminose e ambienti accoglienti creano un
              equilibrio piacevole tra semplicità, comfort e atmosfera.
            </p>
            <p className="mt-5 max-w-[33rem] text-[15px] leading-[1.95] text-[#1A1A18]/64">
              La struttura si trova in provincia di Brașov, vicino al
              Monastero Brâncoveanu e ai principali percorsi naturalistici
              della zona: una base perfetta per coppie, famiglie e viaggiatori
              che vogliono vivere la Transilvania con calma.
            </p>
          </div>

          <FramedImage
            src="/experience/experience-4.jpg"
            alt="Struttura della Pensiunea Victoria immersa nella natura di Sâmbăta de Sus"
            className="min-h-[320px] sm:min-h-[380px] lg:min-h-full"
            sizes="(min-width: 1024px) 55vw, 100vw"
          />
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {storyCards.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-[30px] border border-[#4A5D3A]/10 bg-[#FBF7F1] shadow-[0_16px_34px_rgba(40,28,14,0.05)]"
            >
              <div className="relative h-[280px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className={`object-cover ${item.imageClassName}`}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,17,13,0.02),rgba(16,17,13,0.18))]" />
              </div>

              <div className="px-6 pb-6 pt-5 sm:px-7">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#4A5D3A]">
                  {item.label}
                </p>
                <h3 className="mt-4 font-serif text-[1.9rem] leading-[1] tracking-[-0.04em] text-[#171815]">
                  {item.title}
                </h3>
                <p className="mt-4 text-[14px] leading-[1.85] text-[#1A1A18]/62">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StructureGallerySection() {
  return (
    <section className="bg-[#ECE4D7] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex flex-col gap-6 border-b border-[#4A5D3A]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#4A5D3A]">
              La struttura in foto
            </p>
            <h2 className="mt-5 max-w-[12ch] font-serif text-[clamp(2.2rem,4.5vw,4rem)] leading-[0.98] tracking-[-0.05em] text-[#171815]">
              Esterni, camere e ambienti della pensione a Sâmbăta de Sus
            </h2>
          </div>

          <p className="max-w-[36rem] text-[15px] leading-[1.95] text-[#1A1A18]/64">
            Questa gallery racconta l&apos;atmosfera della Pensiunea Victoria:
            la quiete della struttura, gli interni luminosi e il contesto
            naturale che rende speciale un soggiorno a Sâmbăta de Sus.
          </p>
        </div>

        <div className="mt-10 columns-1 gap-4 md:columns-2 xl:columns-3">
          {galleryFrames.map((item) => (
            <article
              key={item.title}
              className="group mb-4 break-inside-avoid overflow-hidden rounded-[30px] bg-[#171815] shadow-[0_22px_48px_rgba(23,24,21,0.12)]"
            >
              <div className={`relative ${item.heightClassName}`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                  className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${item.imageClassName}`}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,15,12,0.04),rgba(14,15,12,0.7))]" />

                <div className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-10 sm:px-6 sm:pb-6">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#F6F1E9]/68">
                    {item.label}
                  </p>
                  <h3 className="mt-2 font-serif text-[1.9rem] leading-[0.98] tracking-[-0.04em] text-[#F6F1E9]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[26rem] text-[14px] leading-[1.8] text-[#F6F1E9]/76">
                    {item.note}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StructureNotesSection() {
  return (
    <section className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12">
      <div className="mx-auto grid max-w-[1600px] gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#4A5D3A]">
            Perché scegliere Pensiunea Victoria
          </p>
          <h2 className="mt-5 max-w-[12ch] font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] tracking-[-0.04em] text-[#171815]">
            Una pensione a Sâmbăta de Sus comoda per relax, natura e soggiorni in Brașov
          </h2>
          <p className="mt-5 max-w-[31rem] text-[15px] leading-[1.95] text-[#1A1A18]/64">
            Chi cerca un hotel o una pensione a Sâmbăta de Sus trova qui un
            ambiente accogliente, una posizione strategica vicino ai Monti
            Făgăraș e spazi pensati per godersi la Transilvania in modo
            semplice, rilassante e autentico.
          </p>

          <Link
            href="/contatti"
            className="group mt-8 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#4A5D3A] transition-colors hover:text-[#3C4B2F]"
          >
            Vai ai contatti
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              <StructureArrow />
            </span>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {hostingNotes.map((item) => (
            <article
              key={item.index}
              className="rounded-[28px] border border-[#4A5D3A]/10 bg-[#FBF7F1] px-6 py-6 shadow-[0_16px_34px_rgba(40,28,14,0.05)] sm:px-7 sm:py-7"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#4A5D3A]">
                {item.index}
              </p>
              <h3 className="mt-4 font-serif text-[1.85rem] leading-[1] tracking-[-0.04em] text-[#171815]">
                {item.title}
              </h3>
              <p className="mt-4 text-[14px] leading-[1.85] text-[#1A1A18]/62">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StructureContactBanner() {
  return (
    <section className="px-5 pb-14 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20 xl:px-12">
      <div className="mx-auto max-w-[1600px] overflow-hidden rounded-[34px] bg-[#EAE3D8] shadow-[0_24px_54px_rgba(48,34,19,0.08)]">
        <div className="grid gap-0 lg:grid-cols-[0.84fr_1.16fr]">
          <div className="bg-[linear-gradient(160deg,#6E361F,#4D2415)] px-6 py-8 text-[#F6F1E9] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#F6F1E9]/70">
              Contattaci
            </p>
            <h2 className="mt-5 max-w-[11ch] font-serif text-[clamp(2rem,4vw,3.35rem)] leading-[1.02] tracking-[-0.045em]">
              Richiedi informazioni sul soggiorno a Sâmbăta de Sus
            </h2>
            <p className="mt-5 max-w-[31rem] text-[15px] leading-[1.9] text-[#F6F1E9]/78">
              Contattaci per disponibilità, camere e dettagli sulla struttura
              Pensiunea Victoria. Saremo felici di aiutarti a organizzare un
              soggiorno tra natura, relax e Monti Făgăraș.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={siteContact.phoneHref}
                className="inline-flex min-w-[180px] items-center justify-center rounded-full bg-[#F6F1E9] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#4D2415] transition-colors hover:bg-white"
              >
                {siteContact.phoneDisplay}
              </a>
              <a
                href={siteContact.emailHref}
                className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-white/18 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F1E9] transition-colors hover:border-white/36 hover:bg-white/6"
              >
                Scrivici
              </a>
            </div>

            <div className="mt-8 text-[13px] leading-[1.9] text-[#F6F1E9]/72">
              <p>{siteContact.addressLine1}</p>
              <p>{siteContact.addressLine2}</p>
              <p className="mt-3">{siteContact.email}</p>
            </div>
          </div>

          <div className="grid gap-4 bg-[#F6F1E8] p-4 sm:p-5 lg:grid-cols-[0.72fr_0.28fr]">
            <FramedImage
              src="/experience/experience-6.jpg"
              alt="Spazi interni della struttura Pensiunea Victoria a Sâmbăta de Sus"
              className="min-h-[320px] sm:min-h-[380px] lg:min-h-full"
              sizes="(min-width: 1024px) 38vw, 100vw"
            />

            <div className="grid gap-4">
              <FramedImage
                src="/camera.jpg"
                alt="Dettaglio degli interni della pensione Pensiunea Victoria"
                className="min-h-[160px] sm:min-h-[180px]"
                sizes="(min-width: 1024px) 18vw, 100vw"
              />
              <FramedImage
                src="/about-2.jpg"
                alt="Angolo della struttura Pensiunea Victoria in Brașov"
                className="min-h-[160px] sm:min-h-[180px]"
                sizes="(min-width: 1024px) 18vw, 100vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StructureFooter() {
  return (
    <footer className="px-5 pb-12 pt-8 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16 xl:px-12">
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
            Ospitalità ai piedi dei Monti Făgăraș, tra quiete, luce e natura.
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#1A1A18]/36">
            La Struttura
          </p>
          <p className="mt-3 leading-[1.9]">
            Pensione a Sâmbăta de Sus con camere, spazi comuni e atmosfera
            rilassante.
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#1A1A18]/36">
            Gallery
          </p>
          <p className="mt-3 leading-[1.9]">
            Esterni, dettagli e ambienti della Pensiunea Victoria raccontati in
            una pagina dedicata alla struttura.
          </p>
        </div>

        <div className="lg:text-right">
          <Link
            href="/contatti"
            className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#4A5D3A] transition-colors hover:text-[#3C4B2F]"
          >
            Vai ai contatti
            <StructureArrow />
          </Link>
          <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-[#1A1A18]/28">
            © 2026 Pensiunea Victoria
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function StrutturaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structurePageSchema),
        }}
      />

      <main className="min-h-screen bg-[#F5F0EA]">
        <InternalHeader active="struttura" />
        <StructureHero />
        <StructureStorySection />
        <StructureGallerySection />
        <StructureNotesSection />
        <StructureContactBanner />
        <StructureFooter />
      </main>
    </>
  );
}
