import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InternalHeader from "../internal-header";

export const metadata: Metadata = {
  title: "Camere",
  description:
    "Scopri le camere della Pensiunea Victoria a Sâmbăta de Sus: ambienti accoglienti, luce naturale e vista sui Monti Făgăraș.",
};

const rooms = [
  {
    name: "Camera Doppia Standard",
    price: "49€",
    period: "/ notte",
    description:
      "Ambiente luminoso e rilassante con letto matrimoniale, dettagli in legno e vista aperta verso il verde della struttura.",
    extras:
      "Bagno privato, riscaldamento, Wi-Fi, TV e spazio ideale per un soggiorno semplice ma curato.",
    image: "/double/main.jpg?v=3",
    imageClassName: "object-[center_62%]",
    sideTop: "/double/side-1.jpg?v=2",
    sideBottom: "/hero.jpg",
    note: "10 camere",
  },
  {
    name: "Camera Tripla Comfort",
    price: "69€",
    period: "/ notte",
    description:
      "Pensata per piccoli gruppi o famiglie, con una distribuzione ariosa degli spazi e un’atmosfera tranquilla dopo le escursioni.",
    extras:
      "Tre posti letto, bagno privato, armadio capiente, zona relax e affacci silenziosi verso la montagna.",
    image: "/triple/main.jpg?v=2",
    imageClassName: "object-cover",
    sideTop: "/triple/side-1.jpg?v=1",
    sideBottom: "/storia-new.jpg",
    note: "2 camere",
  },
  {
    name: "Soggiorno Lungo Weekend",
    price: "da 2 notti",
    period: "",
    description:
      "Una proposta pensata per chi vuole rallentare davvero: più tempo per godersi i Făgăraș, il monastero e il ritmo quieto della zona.",
    extras:
      "Ideale per coppie e viaggiatori attivi che cercano comfort essenziale, natura vicina e un punto di partenza comodo.",
    image: "/hero.jpg",
    imageClassName: "object-cover",
    sideTop: "/esperienza-1.jpg",
    sideBottom: "/about-1.jpg",
    note: "su richiesta",
  },
];

function RoomArrow() {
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

function RoomsHero() {
  return (
    <section className="px-5 pb-10 pt-5 sm:px-6 sm:pb-12 sm:pt-6 lg:px-8 lg:pb-14 lg:pt-8 xl:px-12">
      <div className="mx-auto max-w-[1480px]">
        <div className="flex flex-col gap-10 border-b border-[#4A5D3A]/16 pb-8 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[38rem]">
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-[#1A1A18]/36">
              <Link href="/" className="transition-colors hover:text-[#1A1A18]/70">
                Home
              </Link>
              <span className="h-px w-6 bg-[#4A5D3A]/18" />
              <span className="text-[#4A5D3A]">Camere</span>
            </div>

            <h1 className="mt-8 font-serif text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.05em] text-[#171815]">
              Camere pensate per rallentare
            </h1>

            <p className="mt-6 max-w-[32rem] text-[15px] leading-[1.9] text-[#1A1A18]/66 sm:text-[16px]">
              Una pagina ispirata al layout editoriale del riferimento, ma
              reinterpretata con i toni crema, oliva e nero caldo di Pensiunea
              Victoria.
            </p>
          </div>

          <div className="grid gap-4 text-[13px] leading-[1.8] text-[#1A1A18]/62 sm:grid-cols-2 lg:min-w-[24rem]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#1A1A18]/34">
                Tipologie
              </p>
              <p className="mt-2">Camere doppie e triple con comfort essenziale.</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#1A1A18]/34">
                Prezzi
              </p>
              <p className="mt-2">A partire da 49€ a notte, in base al periodo.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RoomCard({
  room,
  index,
}: {
  room: (typeof rooms)[number];
  index: number;
}) {
  return (
    <article className="border-b border-[#4A5D3A]/14 py-8 sm:py-10 lg:py-12">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.18fr)] lg:gap-10">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <div className="flex items-start justify-between gap-5">
              <h2 className="max-w-[14ch] font-serif text-[clamp(1.9rem,3.2vw,3rem)] leading-[1.02] tracking-[-0.04em] text-[#171815]">
                {room.name}
              </h2>
              <div className="pt-1 text-right">
                <p className="text-[1.25rem] font-medium text-[#4A5D3A]">
                  {room.price}
                  <span className="text-[0.95rem] font-normal text-[#1A1A18]/55">
                    {room.period}
                  </span>
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-[32rem] text-[15px] leading-[1.95] text-[#1A1A18]/68">
              {room.description}
            </p>
            <p className="mt-5 max-w-[32rem] text-[15px] leading-[1.95] text-[#1A1A18]/68">
              Extra: {room.extras}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contatti"
              className="group inline-flex min-w-[190px] items-center justify-between rounded-full bg-[#4A5D3A] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F0EA] transition-colors hover:bg-[#3C4B2F]"
            >
              Prenota
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <RoomArrow />
              </span>
            </Link>
            <Link
              href="/contatti"
              className="group inline-flex min-w-[190px] items-center justify-between rounded-full border border-[#4A5D3A]/24 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#1A1A18]/72 transition-colors hover:border-[#4A5D3A] hover:text-[#1A1A18]"
            >
              Richiedi dettagli
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <RoomArrow />
              </span>
            </Link>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_176px] sm:grid-rows-2">
          <div className="relative min-h-[300px] overflow-hidden rounded-[22px] sm:row-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={room.image}
              alt={room.name}
              className={`absolute inset-0 h-full w-full ${room.imageClassName}`}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,13,11,0.05),rgba(12,13,11,0.2))]" />
          </div>

          <div className="relative min-h-[145px] overflow-hidden rounded-[22px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={room.sideTop}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="relative min-h-[145px] overflow-hidden rounded-[22px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={room.sideBottom}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,16,13,0.08),rgba(15,16,13,0.58))]" />
            <div className="absolute bottom-4 left-4 text-[1.6rem] font-serif tracking-[-0.04em] text-[#F5F0EA]">
              {index === 2 ? "Weekend" : room.note}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function RoomsFooter() {
  return (
    <footer className="px-5 pb-12 pt-10 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16 xl:px-12">
      <div className="mx-auto grid max-w-[1480px] gap-10 border-t border-[#4A5D3A]/12 pt-8 text-[13px] text-[#1A1A18]/56 sm:grid-cols-2 lg:grid-cols-4">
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
            Hotel immerso nella quiete di Sâmbăta de Sus, tra natura, aria
            pulita e ritmo lento.
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#1A1A18]/36">
            Camere
          </p>
          <p className="mt-3 leading-[1.9]">
            Doppie standard, triple comfort e soggiorni più lunghi su richiesta.
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#1A1A18]/36">
            Prenotazioni
          </p>
          <p className="mt-3 leading-[1.9]">
            Contattaci per disponibilità, periodi e offerte dedicate.
          </p>
        </div>

        <div className="lg:text-right">
          <Link
            href="/contatti"
            className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#4A5D3A] transition-colors hover:text-[#3C4B2F]"
          >
            Vai ai contatti
            <RoomArrow />
          </Link>
          <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-[#1A1A18]/28">
            © 2026 Pensiunea Victoria
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function CamerePage() {
  return (
    <main className="min-h-screen bg-[#F5F0EA]">
      <InternalHeader active="camere" />
      <RoomsHero />

      <section className="px-5 pb-10 sm:px-6 sm:pb-12 lg:px-8 lg:pb-14 xl:px-12">
        <div className="mx-auto max-w-[1480px]">
          {rooms.map((room, index) => (
            <RoomCard key={room.name} room={room} index={index} />
          ))}
        </div>
      </section>

      <RoomsFooter />
    </main>
  );
}
