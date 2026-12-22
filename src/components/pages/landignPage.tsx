
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import BookingSearch from "../viagem/filtro";

interface Destination {
  id: number;
  name: string;
  country: string;
  region: string;
  description: string;
  rating: number;
  days: number;
  price: number;
  image: string;
}

interface Stat {
  value: string;
  label: string;
}

const DESTINATIONS: Destination[] = [
  {
    id: 1,
    name: "Benguela",
    country: "Angola",
    region: "África",
    description: "Conheça Benguela, a cidade das acácias rubras, com belas praias e paisagens naturais.",
    rating: 4.9,
    days: 7,
    price: 4500,
    image: "https://welcometoangola.co.ao/wp-content/uploads/2021/01/Angola-20141218-195607-00322-HIRES-2-scaled.jpg",
  },
  {
    id: 2,
    name: "Tokyo",
    country: "Japão",
    region: "Ásia",
    description: "Mistura perfeita de tradição e modernidade, com templos antigos e tecnologia de ponta.",
    rating: 4.8,
    days: 10,
    price: 6800,
    image: "https://welcometoangola.co.ao/wp-content/uploads/2021/01/luanda.jpg",
  },
  {
    id: 3,
    name: "Huíla",
    country: "Angola",
    region: "África",
    description: "Descubra a Serra da Leba, o Cristo Rei e as maravilhas naturais do Lubango.",
    rating: 4.7,
    days: 5,
    price: 3300,
    image: "https://welcometoangola.co.ao/wp-content/uploads/2021/01/lubango4.jpg",
  },
  {
    id: 4,
    name: "Roma",
    country: "Itália",
    region: "Europa",
    description: "História viva em cada esquina: Coliseu, Vaticano e gastronomia italiana.",
    rating: 4.8,
    days: 6,
    price: 4100,
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Dubai",
    country: "Emirados Árabes",
    region: "Ásia",
    description: "Arranha-céus futuristas, desertos dourados e compras de luxo.",
    rating: 4.6,
    days: 8,
    price: 5900,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Nova York",
    country: "Estados Unidos",
    region: "América",
    description: "A cidade que nunca dorme: Times Square, Central Park e Broadway.",
    rating: 4.7,
    days: 7,
    price: 5200,
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=900&q=80",
  },
];

const STATS: Stat[] = [
  { value: "10k+", label: "Viajantes felizes" },
  { value: "120+", label: "Destinos" },
  { value: "4.8", label: "Avaliação média" },
  { value: "24/7", label: "Suporte" },
];

const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-AO", {
    style: "currency",
    currency: "AOA",
    maximumFractionDigits: 0,
  }).format(value);

// Ícones
const PlaneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className="w-7 h-7">
    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
  </svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" className="w-4 h-4">
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" className="w-4 h-4">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const StarIcon = () => (
  <span className="text-red-600 text-lg">★</span>
);

// Navbar
const Navbar = () => (
  <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
    <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">

      <a href="#inicio" className="flex items-center gap-2 text-blue-700 font-bold text-2xl">
        <PlaneIcon />
        Viaja Fácil
      </a>

      <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
        <a href="#inicio" className="hover:text-blue-600 transition">Início</a>
        <a href="#destinos" className="hover:text-blue-600 transition">Destinos</a>
        <a href="#sobre" className="hover:text-blue-600 transition">Sobre nós</a>
      </nav>

      <div className="flex items-center gap-5">
        <a href="/login" className="hidden sm:block text-gray-700 hover:text-blue-600">
          Entrar
        </a>

        <a href="#cadastrar"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold transition">
          Cadastrar
        </a>
      </div>
    </div>
  </header>
);

// Hero
const Hero = () => (
  <section id="inicio"
    className="bg-gradient-to-br from-blue-100 via-white to-orange-100 py-24 md:py-36 px-5 text-center">

    <div className="max-w-4xl mx-auto">

      <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
        ✈️ Viaje com segurança e tranquilidade
      </span>

      <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
        Descubra o Mundo
        <br />
        com a <span className="text-blue-600">Viaja Fácil</span>
      </h1>

      <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-9">
        Agende as suas viagens dos sonhos com facilidade,
        segurança e os melhores preços do mercado.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <a href="#destinos"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition shadow-lg">
          Explorar Destinos
        </a>

        <a href="#cadastrar"
          className="border border-gray-300 bg-white hover:bg-gray-100 text-gray-800 px-8 py-4 rounded-lg font-semibold transition">
          Criar Conta Grátis
        </a>
      </div>
    </div>
  </section>
);

// Card de destino
const DestinationCard: React.FC<{ item: Destination }> = ({ item }) => {
  const [failed, setFailed] = useState(false);

  return (
    <article className="bg-white rounded-2xl border border-gray-200 overflow-hidden h-full flex flex-col shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

      <div className="relative h-52 overflow-hidden bg-gray-100">
        {!failed ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover hover:scale-105 transition duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-500 to-orange-400" />
        )}

        <span className="absolute top-4 right-4 bg-white/95 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold shadow">
          {item.region}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">

        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {item.name}
        </h3>

        <p className="flex items-center gap-2 text-gray-500 text-sm mb-4">
          <PinIcon />
          {item.country}
        </p>

        <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-1">
          {item.description}
        </p>

        <div className="flex justify-between items-center text-sm mb-5">
          <span className="flex items-center gap-1 font-semibold text-gray-800">
            <StarIcon /> {item.rating.toFixed(1)}
          </span>

          <span className="flex items-center gap-2 text-gray-500">
            <ClockIcon />
            {item.days} dias
          </span>
        </div>

        <div className="border-t border-gray-100 pt-4 flex items-end justify-between gap-2">

          <div>
            <span className="block text-xs text-gray-500">
              A partir de
            </span>

            <strong className="text-xl text-blue-600">
              {formatPrice(item.price)}
            </strong>
          </div>

          <a href="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition">
            Agendar
          </a>
        </div>
      </div>
    </article>
  );
};

// Carrossel
const usePerView = () => {
  const getView = () => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const [perView, setPerView] = useState(getView);

  useEffect(() => {
    const resize = () => setPerView(getView());
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return perView;
};

const DestinationsCarousel: React.FC<{ items: Destination[] }> = ({ items }) => {
  const perView = usePerView();
  const maxIndex = Math.max(0, items.length - perView);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const next = useCallback(() => {
    setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (paused || maxIndex === 0) return;

    const timer = window.setInterval(next, 4500);
    return () => window.clearInterval(timer);
  }, [paused, next, maxIndex]);

  const dots = Array.from({ length: maxIndex + 1 }, (_, i) => i);

  return (
    <div
      className="relative px-0 md:px-10 pb-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      tabIndex={0}
      aria-label="Carrossel de destinos"
    >

      <button
        onClick={prev}
        aria-label="Destino anterior"
        className="absolute left-0 md:left-1 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg border border-gray-200 rounded-full w-11 h-11 text-2xl hover:bg-blue-600 hover:text-white transition"
      >
        ‹
      </button>

      <div
        className="overflow-hidden mx-2"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;

          const delta = e.changedTouches[0].clientX - touchStartX.current;

          if (Math.abs(delta) > 50) {
            delta < 0 ? next() : prev();
          }

          touchStartX.current = null;
        }}
      >
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${(index * 100) / perView}%)` }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="shrink-0 px-2"
              style={{ flexBasis: `${100 / perView}%` }}
            >
              <DestinationCard item={item} />
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={next}
        aria-label="Próximo destino"
        className="absolute right-0 md:right-1 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg border border-gray-200 rounded-full w-11 h-11 text-2xl hover:bg-blue-600 hover:text-white transition"
      >
        ›
      </button>

      <div className="flex justify-center gap-2 absolute bottom-2 left-0 right-0">
        {dots.map((i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Ir para a posição ${i + 1}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full transition-all ${i === index ? "bg-blue-600 w-7" : "bg-gray-300 w-2.5"
              }`}
          />
        ))}
      </div>
    </div>
  );
};

// Destinos
const Destinations = () => (
  <section id="destinos" className="py-20 md:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-5">
      {/* FILTROS */}
     
      <BookingSearch/>

      <DestinationsCarousel items={DESTINATIONS} />
    </div>
  </section>
);

// Sobre nós
const About = () => (
  <section id="sobre" className="py-20 md:py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-14 items-center">

      <div>
        <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">
          Sobre nós
        </span>

        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mt-4 mb-6">
          Viajar deve ser simples, seguro e inesquecível.
        </h2>

        <p className="text-gray-600 leading-relaxed text-lg mb-7">
          A Viaja Fácil nasceu para tornar o planeamento de viagens mais simples.
          Reunimos os melhores destinos, preços transparentes e uma equipa pronta
          para ajudar em cada passo: da escolha do roteiro até ao regresso a casa.
        </p>

        <ul className="space-y-4 mb-9">
          {[
            "Reservas rápidas e pagamentos seguros",
            "Roteiros selecionados por especialistas",
            "Atendimento humano, 24 horas por dia",
          ].map((text) => (
            <li key={text} className="flex items-center gap-3 text-gray-700 font-medium">
              <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                ✓
              </span>
              {text}
            </li>
          ))}
        </ul>

        <a href="#cadastrar"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-lg font-semibold transition">
          Começar agora
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4 md:gap-5">
        {STATS.map((stat) => (
          <div key={stat.label}
            className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 text-center shadow-sm hover:shadow-md transition">

            <strong className="block text-3xl md:text-4xl text-blue-600 font-extrabold mb-2">
              {stat.value}
            </strong>

            <span className="text-gray-500 text-sm md:text-base">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

    </div>
  </section>
);

// Chamada para ação
const CallToAction = () => (
  <section id="cadastrar"
    className="bg-gradient-to-r from-blue-700 to-blue-500 py-20 px-5 text-center text-white">

    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-5">
        Pronto para a sua próxima viagem?
      </h2>

      <p className="text-blue-100 text-lg mb-9">
        Crie a sua conta e comece a organizar as suas viagens.
      </p>

      <a href="/criacao-de-conta"
        className="inline-block bg-white hover:bg-blue-50 text-blue-700 px-9 py-4 rounded-lg font-bold transition shadow-lg">
        Criar Conta Grátis
      </a>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer className="bg-gray-950 text-white py-8">
    <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-5">

      <a href="#inicio" className="flex items-center gap-2 text-blue-400 font-bold text-xl">
        <PlaneIcon />
        Viaja Fácil
      </a>

      <small className="text-gray-400 text-center">
        © {new Date().getFullYear()} Viaja Fácil. Todos os direitos reservados.
      </small>

    </div>
  </footer>
);

// Página principal
const LandingPage: React.FC = () => (
  <div className="min-h-screen bg-white text-gray-900">
    <Navbar />

    <main>
      <Hero />
      <Destinations />
      <About />
      <CallToAction />
    </main>

    <Footer />
  </div>
);

export default LandingPage;
