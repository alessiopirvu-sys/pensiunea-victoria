import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InternalHeader from "../internal-header";

export const metadata: Metadata = {
  title: "Esperienze",
  description:
    "Scopri cosa fare a Sâmbăta de Sus: trekking in Valea Sâmbetei, Mănăstirea Brâncoveanu, Herghelia di Lipizzani, Aventura Parc Drăguș e gite verso il Castello di Bran.",
  keywords: [
    "cosa fare a Sâmbăta de Sus",
    "esperienze Sâmbăta de Sus",
    "Valea Sâmbetei trekking",
    "Mănăstirea Brâncoveanu",
    "Herghelia Sâmbăta de Jos",
    "Castello di Bran da Sâmbăta de Sus",
  ],
};

const experienceCards = [
  {
    title: "Trekking in Valea Sâmbetei",
    text: "Uno dei percorsi più cercati da chi soggiorna a Sâmbăta de Sus: il sentiero verso Cabana Valea Sâmbetei attraversa bosco, torrente e panorami spettacolari dei Monti Făgăraș.",
    details: "Percorso noto per l'accesso a Cabana Valea Sâmbetei, punto classico per escursioni e trekking ai piedi del massiccio.",
    image: "/experience/experience-1.jpg",
    imageClassName: "object-cover",
  },
  {
    title: "Mănăstirea Brâncoveanu",
    text: "Tra le visite simbolo della zona, il monastero di Sâmbăta de Sus unisce spiritualità, storia brâncovenească e un contesto naturale molto suggestivo.",
    details: "Perfetta per una visita lenta tra chiesa, museo, biblioteca e corti interne, a pochi minuti dalla pensione.",
    image: "/experience/experience-2.png",
    imageClassName: "object-cover",
  },
  {
    title: "Herghelia e attività outdoor",
    text: "Nei dintorni puoi alternare esperienze tranquille e giornate attive: la Herghelia Sâmbăta de Jos è uno dei riferimenti più noti per i cavalli lipizzani, mentre Drăguș offre attività family e avventura.",
    details: "Un'ottima scelta per famiglie, viaggiatori attivi e chi vuole vedere un volto diverso della Țara Făgărașului.",
    image: "/experience/experience-3.jpg",
    imageClassName: "object-cover object-[center_60%]",
  },
];

const sideTrips = [
  {
    title: "Aventura Parc Drăguș",
    text: "Percorsi sospesi, arrampicata, minigolf e attività per bambini e adulti: una proposta semplice da inserire in una giornata dinamica.",
  },
  {
    title: "Castello di Bran",
    text: "Il celebre castello associato al mito di Dracula è una gita fattibile in giornata: da Sâmbăta de Sus sono circa 70 km, in genere poco più di 1 ora in auto.",
  },
  {
    title: "Borghi e paesaggi della Țara Făgărașului",
    text: "Tra villaggi, strade panoramiche e viste verso i Făgăraș, la zona è ideale anche per itinerari lenti in auto tra natura e cultura locale.",
  },
];

const destinationGallery = [
  {
    title: "Aventura Park Drăguș",
    text: "Un'idea perfetta per una giornata dinamica tra percorsi sospesi, gioco e movimento all'aria aperta.",
    image: "/experience/experience-5.jpg",
  },
  {
    title: "Transfăgărășan",
    text: "Una delle strade panoramiche più iconiche della Romania, famosa per tornanti, viste d'alta quota e paesaggi spettacolari.",
    image: "/experience/experience-6.jpg",
  },
  {
    title: "Castello di Bran",
    text: "La gita più conosciuta della zona per chi vuole abbinare natura, storia e l'immaginario legato a Dracula.",
    image: "/experience/experience-7.jpg",
  },
  {
    title: "Făgăraș e dintorni",
    text: "Un'area interessante per scoprire il ritmo della Țara Făgărașului tra paesaggi, borghi e spostamenti lenti.",
    image: "/experience/experience-8.jpg",
  },
];

function ExperienceArrow() {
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

function ExperiencesIntro() {
  return (
    <section className="px-5 pb-10 pt-5 sm:px-6 sm:pb-12 sm:pt-6 lg:px-8 lg:pb-14 lg:pt-8 xl:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-10 border-b border-[#4A5D3A]/16 pb-8 sm:pb-10 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-14">
          <div>
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-[#1A1A18]/36">
              <Link href="/" className="transition-colors hover:text-[#1A1A18]/70">
                Home
              </Link>
              <span className="h-px w-6 bg-[#4A5D3A]/18" />
              <span className="text-[#4A5D3A]">Esperienze</span>
            </div>

            <h1 className="mt-8 max-w-[12ch] font-serif text-[clamp(2.7rem,6.2vw,5.8rem)] leading-[0.94] tracking-[-0.05em] text-[#171815]">
              Cosa fare a Sâmbăta de Sus
            </h1>
          </div>

          <div className="max-w-[40rem] lg:justify-self-end">
            <p className="text-[15px] leading-[1.95] text-[#1A1A18]/66 sm:text-[16px]">
              Dalla Valea Sâmbetei al monastero, fino alle gite verso Bran:
              questa pagina raccoglie le migliori esperienze a Sâmbăta de Sus e
              nei dintorni, pensate per chi cerca natura, storia, spiritualità
              e attività all&apos;aria aperta in Transilvania.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperiencesGrid() {
  return (
    <section className="px-5 pb-12 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16 xl:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-4 lg:grid-cols-[0.88fr_0.88fr_0.88fr_0.96fr] lg:items-start lg:gap-5">
          {experienceCards.map((card, index) => (
            <article key={card.title} className="group">
              <div className="relative overflow-hidden rounded-[26px] bg-[#EAE3D8]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image}
                  alt={card.title}
                  className={`h-[420px] w-full transition-transform duration-1000 group-hover:scale-[1.03] sm:h-[480px] lg:h-[620px] ${card.imageClassName}`}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,18,15,0.06),rgba(17,18,15,0.48)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:p-7">
                  <div className="max-w-[24ch]">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[#F5F0EA]/68">
                      {index === 0
                        ? "Monti Fagaras"
                        : index === 1
                          ? "Storia e spiritualita"
                          : "Outdoor e famiglie"}
                    </p>
                    <h2 className="mt-3 font-serif text-[1.95rem] leading-[0.98] text-[#F5F0EA]">
                      {card.title}
                    </h2>
                    <p className="mt-4 text-[13px] leading-[1.8] text-[#F5F0EA]/78">
                      {card.text}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-2 pb-1 pt-5 sm:px-1 lg:pt-6">
                <p className="max-w-[28ch] text-[14px] leading-[1.85] text-[#1A1A18]/62">
                  {card.details}
                </p>
              </div>
            </article>
          ))}

          <div className="flex flex-col gap-6 lg:pl-1">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#4A5D3A]">
                Varieta
              </p>
              <h2 className="mt-4 font-serif text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] tracking-[-0.04em] text-[#171815]">
                Escursioni, cultura e gite iconiche
              </h2>
              <p className="mt-4 text-[15px] leading-[1.9] text-[#1A1A18]/64">
                Sâmbăta de Sus è un ottimo punto di partenza per chi vuole
                alternare montagne, luoghi simbolici della Transilvania e
                attività per famiglie. In una sola vacanza puoi passare da un
                monastero storico a un trekking nei Făgăraș, fino a una gita al
                Castello di Bran.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-[26px] bg-[#EAE3D8]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/experience/experience-4.jpg"
                alt="Gita ed esperienze nei dintorni di Sâmbăta de Sus"
                className="h-[420px] w-full object-cover transition-transform duration-1000 hover:scale-[1.03] sm:h-[460px] lg:h-[500px]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,17,14,0.08),rgba(16,17,14,0.42)_100%)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SideTripsSection() {
  return (
    <section className="bg-[#EBE6DD] py-16 sm:py-22 lg:py-28">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8 xl:px-12">
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#4A5D3A]">
            Idee di giornata
          </p>
          <h2 className="mt-6 max-w-[13ch] font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.04em] text-[#171815]">
            Esperienze da vivere nei dintorni
          </h2>
          <p className="mt-6 max-w-[34rem] text-[15px] leading-[1.95] text-[#1A1A18]/64">
            Se cerchi cosa vedere vicino a Sâmbăta de Sus, puoi costruire un
            itinerario molto vario: natura, attrazioni per famiglie, cavalli
            lipizzani e una delle mete più famose della Romania.
          </p>
        </div>

        <div>
          {sideTrips.map((item) => (
            <article
              key={item.title}
              className="grid gap-4 border-t border-[#1A1A18]/10 py-7 sm:grid-cols-[220px_1fr] sm:gap-8 lg:py-8"
            >
              <h3 className="font-serif text-[1.6rem] leading-none text-[#171815]">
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
    </section>
  );
}

function DestinationGallerySection() {
  return (
    <section className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-18 xl:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-end justify-between gap-8 border-b border-[#4A5D3A]/12 pb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#4A5D3A]">
              Gite da scoprire
            </p>
            <h2 className="mt-4 max-w-[14ch] font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.04em] text-[#171815]">
              Luoghi iconici da vedere in zona
            </h2>
          </div>

          <p className="hidden max-w-[32rem] text-[14px] leading-[1.85] text-[#1A1A18]/60 lg:block">
            Una selezione visiva di esperienze e mete nei dintorni di Sâmbăta de
            Sus, perfette per arricchire il soggiorno.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {destinationGallery.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-[24px] bg-[#EAE3D8]"
            >
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[320px] w-full object-cover transition-transform duration-1000 group-hover:scale-[1.03] sm:h-[360px] lg:h-[420px]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,16,0.04),rgba(18,19,16,0.44)_100%)]" />
              </div>

              <div className="px-5 pb-6 pt-5 sm:px-6">
                <h3 className="font-serif text-[1.7rem] leading-[0.98] text-[#171815]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.85] text-[#1A1A18]/62">
                  {item.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperiencesCta() {
  return (
    <section className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-18 xl:px-12">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-8 rounded-[28px] border border-[#4A5D3A]/14 bg-[#F0EAE1] px-6 py-8 sm:px-8 sm:py-10 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-12">
        <div className="max-w-[42rem]">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#4A5D3A]">
            Organizza il soggiorno
          </p>
          <h2 className="mt-5 font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.03] tracking-[-0.04em] text-[#171815]">
            Soggiorna vicino alle migliori esperienze della zona
          </h2>
          <p className="mt-4 text-[15px] leading-[1.9] text-[#1A1A18]/62">
            Dalla pensione raggiungi facilmente montagne, monastero, attività
            per famiglie e gite verso Bran. Una base comoda per scoprire la
            Transilvania in modo autentico.
          </p>
        </div>

        <Link
          href="/contatti"
          className="group inline-flex items-center gap-3 self-start rounded-full bg-[#4A5D3A] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F0EA] transition-colors hover:bg-[#3C4B2F] lg:self-end"
        >
          Richiedi disponibilita
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            <ExperienceArrow />
          </span>
        </Link>
      </div>
    </section>
  );
}

function ExperiencesFooter() {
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
            Sâmbăta de Sus, Brașov, ai piedi dei Monti Făgăraș.
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#1A1A18]/36">
            Esperienze
          </p>
          <p className="mt-3 leading-[1.9]">
            Trekking, spiritualità, gite culturali e attività outdoor in zona.
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#1A1A18]/36">
            Dintorni
          </p>
          <p className="mt-3 leading-[1.9]">
            Valea Sâmbetei, Bran, Drăguș e Țara Făgărașului in una sola vacanza.
          </p>
        </div>

        <div className="lg:text-right">
          <Link
            href="/contatti"
            className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#4A5D3A] transition-colors hover:text-[#3C4B2F]"
          >
            Vai ai contatti
            <ExperienceArrow />
          </Link>
          <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-[#1A1A18]/28">
            © 2026 Pensiunea Victoria
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function EsperienzePage() {
  return (
    <main className="min-h-screen bg-[#F5F0EA]">
      <InternalHeader active="esperienze" />
      <ExperiencesIntro />
      <ExperiencesGrid />
      <SideTripsSection />
      <DestinationGallerySection />
      <ExperiencesCta />
      <ExperiencesFooter />
    </main>
  );
}
