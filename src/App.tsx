import { useState, useRef, useCallback } from 'react';

type Tab = 'home' | 'diadia' | 'comidas' | 'transportes' | 'personajes' | 'entradas' | 'nba' | 'estas' | 'embarque' | 'fotos';

interface Photo { id: number; url: string; caption: string; }

// ─── CHARACTER GAME DATA ───
const gameCharacters = [
  {
    name: 'Mickey Mouse',
    clues: [
      'Tengo unas orejas muy grandes y redondas',
      'Mi novia se llama Minnie',
      'Soy la mascota de Disney',
    ],
    funFact: 'Mickey Mouse nacio en 1928 en el corto "Steamboat Willie"!',
    emoji: '🐭',
  },
  {
    name: 'Elsa',
    clues: [
      'Vivo en un reino muy frio',
      'Mi hermana se llama Anna',
      'Canto "Let It Go" y creo hielo con mis manos',
    ],
    funFact: 'Frozen es la pelicula animada mas taquillera de la historia!',
    emoji: '❄️',
  },
  {
    name: 'Moana',
    clues: [
      'Vivo en una isla rodeada de oceano',
      'Mi mejor amigo es un semidios llamado Maui',
      'Navego por el mar para salvar a mi pueblo',
    ],
    funFact: 'Moana significa "oceano" en muchas lenguas polinesias!',
    emoji: '🌊',
  },
  {
    name: 'Buzz Lightyear',
    clues: [
      'Creo que puedo volar pero en realidad caigo con estilo',
      'Mi mejor amigo es un vaquero',
      'Mi frase famosa es "Al infinito y mas alla!"',
    ],
    funFact: 'Buzz Lightyear fue inspirado por el astronauta Buzz Aldrin!',
    emoji: '🚀',
  },
  {
    name: 'Simba',
    clues: [
      'De pequeno vivia despreocupado con mis amigos Timon y Pumba',
      'Mi padre era el rey de la sabana',
      'Soy el Rey Leon',
    ],
    funFact: 'El Rey Leon esta basado en Hamlet de Shakespeare!',
    emoji: '🦁',
  },
  {
    name: 'Ariel',
    clues: [
      'Tengo una coleccion de objetos muy raros',
      'Mi mejor amigo es un pez llamado Flounder',
      'Soy una sirena que quiere ser humana',
    ],
    funFact: 'Ariel tiene 6 hermanas sirenas!',
    emoji: '🧜‍♀️',
  },
  {
    name: 'Woody',
    clues: [
      'Soy el juguete favorito de un nino llamado Andy',
      'Llevo un sombrero de vaquero y botas',
      'Mi frase es "Hay una serpiente en mi bota!"',
    ],
    funFact: 'Toy Story fue la primera pelicula completamente hecha por computadora!',
    emoji: '🤠',
  },
  {
    name: 'Rapunzel',
    clues: [
      'Vivo encerrada en una torre muy alta',
      'Mi pelo tiene poderes magicos y brilla',
      'Mi pelo mide mas de 20 metros de largo!',
    ],
    funFact: 'Rapunzel es la princesa Disney numero 10!',
    emoji: '👸',
  },
  {
    name: 'Stitch',
    clues: [
      'Soy azul y vengo de otro planeta',
      'Mi mejor amiga es una nina hawaiana llamada Lilo',
      'Mi numero de experimento es 626',
    ],
    funFact: 'Stitch puede levantar objetos 3000 veces su peso!',
    emoji: '👽',
  },
  {
    name: 'Minnie Mouse',
    clues: [
      'Siempre llevo un lazo muy grande',
      'Me encantan los lunares en mi vestido',
      'Mi novio tiene unas orejas redondas muy famosas',
    ],
    funFact: 'Minnie Mouse aparecio por primera vez el mismo dia que Mickey en 1928!',
    emoji: '🎀',
  },
];

// ─── SVG COMPONENTS ───
function Disneycastle() {
  return (
    <svg viewBox="0 0 400 350" className="w-64 h-56 sm:w-80 sm:h-64 mx-auto" aria-label="Disney Castle">
      {/* Stars */}
      <circle cx="50" cy="30" r="2" fill="#fde047" className="animate-pulse" />
      <circle cx="120" cy="15" r="1.5" fill="#fde047" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
      <circle cx="280" cy="20" r="2" fill="#fde047" className="animate-pulse" style={{ animationDelay: '1s' }} />
      <circle cx="350" cy="35" r="1.5" fill="#fde047" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
      <circle cx="200" cy="10" r="2.5" fill="#fde047" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
      <circle cx="330" cy="60" r="1.5" fill="#fde047" className="animate-pulse" style={{ animationDelay: '0.8s' }} />
      <circle cx="70" cy="55" r="1.5" fill="#fde047" className="animate-pulse" style={{ animationDelay: '1.2s' }} />
      {/* Center tall tower */}
      <rect x="185" y="50" width="30" height="120" fill="#7dd3fc" rx="2" />
      <polygon points="175,50 200,15 225,50" fill="#38bdf8" />
      {/* Flag */}
      <line x1="200" y1="15" x2="200" y2="5" stroke="#fde047" strokeWidth="2" />
      <polygon points="200,5 215,10 200,15" fill="#fde047" />
      {/* Side towers */}
      <rect x="125" y="100" width="25" height="80" fill="#7dd3fc" rx="2" />
      <polygon points="118,100 137,65 157,100" fill="#38bdf8" />
      <rect x="250" y="100" width="25" height="80" fill="#7dd3fc" rx="2" />
      <polygon points="243,100 262,65 282,100" fill="#38bdf8" />
      {/* Outer towers */}
      <rect x="80" y="140" width="22" height="60" fill="#7dd3fc" rx="2" />
      <polygon points="73,140 91,110 109,140" fill="#38bdf8" />
      <rect x="298" y="140" width="22" height="60" fill="#7dd3fc" rx="2" />
      <polygon points="291,140 309,110 327,140" fill="#38bdf8" />
      {/* Main body */}
      <rect x="100" y="180" width="200" height="100" fill="#7dd3fc" rx="4" />
      {/* Gate arch */}
      <ellipse cx="200" cy="280" rx="30" ry="35" fill="#0284c7" />
      <rect x="170" y="280" width="60" height="20" fill="#0284c7" />
      {/* Windows */}
      <rect x="130" y="200" width="15" height="20" rx="7" fill="#bae6fd" />
      <rect x="160" y="200" width="15" height="20" rx="7" fill="#bae6fd" />
      <rect x="225" y="200" width="15" height="20" rx="7" fill="#bae6fd" />
      <rect x="255" y="200" width="15" height="20" rx="7" fill="#bae6fd" />
      {/* Tower windows */}
      <rect x="131" y="120" width="10" height="14" rx="5" fill="#bae6fd" />
      <rect x="257" y="120" width="10" height="14" rx="5" fill="#bae6fd" />
      <rect x="193" y="80" width="14" height="18" rx="7" fill="#bae6fd" />
      {/* Base wall */}
      <rect x="60" y="280" width="280" height="30" fill="#0ea5e9" rx="2" />
      {/* Ground */}
      <rect x="30" y="310" width="340" height="20" fill="#0369a1" rx="8" />
      {/* Battlements */}
      {[100,120,140,160,260,280].map((x, i) => (
        <rect key={i} x={x} y="173" width="12" height="10" fill="#38bdf8" />
      ))}
      {/* Yellow accents on tower tips */}
      <circle cx="200" cy="15" r="4" fill="#fde047" />
      <circle cx="137" cy="65" r="3" fill="#fde047" />
      <circle cx="262" cy="65" r="3" fill="#fde047" />
      <circle cx="91" cy="110" r="3" fill="#fde047" />
      <circle cx="309" cy="110" r="3" fill="#fde047" />
    </svg>
  );
}

function MickeyHead() {
  return (
    <svg viewBox="0 0 120 100" className="w-20 h-16 mx-auto" aria-label="Mickey Mouse">
      <circle cx="60" cy="58" r="32" fill="#0ea5e9" />
      <circle cx="30" cy="30" r="20" fill="#0ea5e9" />
      <circle cx="90" cy="30" r="20" fill="#0ea5e9" />
    </svg>
  );
}

// ─── MAIN APP ───
export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [lightbox, setLightbox] = useState<Photo | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Character game state
  const [gameIndex, setGameIndex] = useState(0);
  const [clueStep, setClueStep] = useState(0);
  const [gameScore, setGameScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [guessInput, setGuessInput] = useState('');
  const [guessResult, setGuessResult] = useState<'correct' | 'wrong' | null>(null);
  const [shuffledCharacters] = useState(() => [...gameCharacters].sort(() => Math.random() - 0.5));

  const currentChar = shuffledCharacters[gameIndex];

  const handleGuess = useCallback(() => {
    if (!guessInput.trim()) return;
    const normalise = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
    if (normalise(guessInput).includes(normalise(currentChar.name)) || normalise(currentChar.name).includes(normalise(guessInput))) {
      const points = 3 - clueStep;
      setGameScore((s) => s + points);
      setGuessResult('correct');
      setShowAnswer(true);
    } else {
      setGuessResult('wrong');
      if (clueStep < 2) {
        setClueStep((s) => s + 1);
      } else {
        setShowAnswer(true);
      }
    }
    setGuessInput('');
  }, [guessInput, currentChar, clueStep]);

  const nextCharacter = useCallback(() => {
    if (gameIndex + 1 >= shuffledCharacters.length) {
      setGameFinished(true);
    } else {
      setGameIndex((i) => i + 1);
      setClueStep(0);
      setShowAnswer(false);
      setGuessResult(null);
    }
  }, [gameIndex, shuffledCharacters.length]);

  const resetGame = useCallback(() => {
    setGameIndex(0);
    setClueStep(0);
    setGameScore(0);
    setShowAnswer(false);
    setGameFinished(false);
    setGuessResult(null);
    setGuessInput('');
  }, []);

  const tabs: { id: Tab; label: string; emoji: string }[] = [
    { id: 'home', label: 'Home', emoji: '🏠' },
    { id: 'diadia', label: 'Dia a Dia', emoji: '📅' },
    { id: 'comidas', label: 'Comidas', emoji: '🍽️' },
    { id: 'transportes', label: 'Transportes', emoji: '🚐' },
    { id: 'personajes', label: 'Personajes', emoji: '🎮' },
    { id: 'entradas', label: 'Entradas', emoji: '🎟️' },
    { id: 'nba', label: 'NBA', emoji: '🏀' },
    { id: 'estas', label: 'ESTAs', emoji: '🇺🇸' },
    { id: 'embarque', label: 'Embarque', emoji: '✈️' },
    { id: 'fotos', label: 'Fotos', emoji: '📸' },
  ];

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((f) => {
      const r = new FileReader();
      r.onload = (ev) => setPhotos((p) => [...p, { id: Date.now() + Math.random(), url: ev.target?.result as string, caption: f.name.replace(/\.[^.]+$/, '') }]);
      r.readAsDataURL(f);
    });
  };

  const familyMembers = [
    { name: 'Ramon Villa', role: 'Papa', emoji: '👨', family: 'Villa Diaz' },
    { name: 'Silvia Diaz', role: 'Mama', emoji: '👩', family: 'Villa Diaz' },
    { name: 'Ramon Jr', role: '13 anos', emoji: '👦', family: 'Villa Diaz' },
    { name: 'Chloe', role: '10 anos', emoji: '👧', family: 'Villa Diaz' },
    { name: 'Cayetana', role: '8 anos', emoji: '👧', family: 'Villa Diaz' },
    { name: 'Ignacio Jose Menendez', role: 'Papa', emoji: '👨', family: 'Menendez Mallo' },
    { name: 'Andrea Mallo', role: 'Mama', emoji: '👩', family: 'Menendez Mallo' },
    { name: 'Alvaro', role: '13 anos', emoji: '👦', family: 'Menendez Mallo' },
    { name: 'Julia', role: '5 anos', emoji: '👧', family: 'Menendez Mallo' },
    { name: 'Valeria', role: '3 anos', emoji: '👶', family: 'Menendez Mallo' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-sky-100 to-sky-50" style={{ fontFamily: 'Quicksand, sans-serif' }}>
      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-sky-600/95 backdrop-blur-md border-b border-sky-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`flex-shrink-0 px-3 sm:px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                  tab === t.id
                    ? 'bg-yellow-400 text-sky-800 shadow-lg shadow-yellow-400/30 scale-105'
                    : 'text-white/80 hover:text-white hover:bg-white/15'
                }`}>
                <span className="mr-1">{t.emoji}</span>
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">

        {/* ═══════════════════ HOME ═══════════════════ */}
        {tab === 'home' && (
          <div className="py-8">
            {/* Castle and Mickey */}
            <div className="text-center mb-8">
              <Disneycastle />
              <MickeyHead />
            </div>

            {/* Title block */}
            <div className="text-center mb-10">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-sky-800 mb-3 drop-shadow-sm">
                Viaje Planazos Orlando 2026
              </h1>
              <p className="text-sky-600 text-lg sm:text-xl font-semibold mb-1">Villa Diaz Luxury &mdash; Menendez Mallo</p>
              <p className="text-sky-500 text-base sm:text-lg font-medium">30 Marzo - 5 Abril 2026</p>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 max-w-3xl mx-auto">
              {[
                { emoji: '👥', label: '10', sub: 'Viajeros' },
                { emoji: '📅', label: '6', sub: 'Dias' },
                { emoji: '🧑‍🤝‍🧑', label: '4 Adultos', sub: '+ 2 Adolescentes' },
                { emoji: '👧', label: '4 Ninas', sub: 'Pequenas' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 text-center shadow-md border border-sky-100 hover:shadow-lg transition">
                  <div className="text-3xl mb-2">{s.emoji}</div>
                  <div className="text-sky-800 font-bold text-xl">{s.label}</div>
                  <div className="text-sky-500 text-sm font-medium">{s.sub}</div>
                </div>
              ))}
            </div>

            {/* Family members */}
            <h2 className="text-2xl font-bold text-sky-800 text-center mb-6">👨‍👩‍👧‍👦 Nuestros Viajeros</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
              {familyMembers.map((m) => (
                <div key={m.name} className={`rounded-2xl p-4 text-center shadow-md border transition hover:shadow-lg hover:scale-105 ${
                  m.family === 'Villa Diaz' ? 'bg-sky-50 border-sky-200' : 'bg-indigo-50 border-indigo-200'
                }`}>
                  <div className="text-3xl mb-2">{m.emoji}</div>
                  <div className="text-sky-800 font-bold text-sm">{m.name}</div>
                  <div className="text-sky-500 text-xs font-medium">{m.role}</div>
                  <div className={`text-xs mt-1 px-2 py-0.5 rounded-full inline-block font-semibold ${
                    m.family === 'Villa Diaz' ? 'bg-sky-100 text-sky-600' : 'bg-indigo-100 text-indigo-600'
                  }`}>{m.family}</div>
                </div>
              ))}
            </div>

            {/* Quote */}
            <div className="bg-gradient-to-r from-sky-100 to-sky-200 border border-sky-300 rounded-3xl p-8 text-center max-w-2xl mx-auto shadow-inner">
              <p className="text-4xl mb-4">✨🏰✨</p>
              <p className="text-sky-800 text-xl italic font-semibold leading-relaxed">
                "La magia no esta en el destino, esta en vivirlo juntos"
              </p>
              <p className="text-sky-500 text-sm mt-4 font-bold">
                &mdash; Familia Villa Diaz & Menendez Mallo
              </p>
            </div>

            {/* Quick nav */}
            <div className="flex justify-center gap-2 flex-wrap mt-10">
              {tabs.filter(t => t.id !== 'home').map((t) => (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className="bg-white border border-sky-200 text-sky-700 px-4 py-2 rounded-xl font-bold hover:bg-sky-600 hover:text-white hover:border-sky-600 transition-all text-sm shadow-sm">
                  {t.emoji} {t.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ═══════════════════ DIA A DIA ═══════════════════ */}
        {tab === 'diadia' && (
          <div className="py-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-sky-800 mb-8 text-center">📅 Itinerario Dia a Dia</h2>

            <div className="space-y-8">
              {/* Day 1 - Magic Kingdom */}
              <div className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden">
                <div className="bg-gradient-to-r from-sky-600 to-sky-400 p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-yellow-400 rounded-2xl flex items-center justify-center text-2xl shadow-lg">🏰</div>
                    <div>
                      <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">DIA 1 &mdash; Lun 31 Mar</span>
                      <h3 className="text-white font-bold text-2xl mt-1">MAGIC KINGDOM</h3>
                      <span className="text-sky-100 text-sm font-medium">Lightning Lane</span>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h4 className="text-sky-800 font-bold text-lg mb-2">👧 Para las ninas:</h4>
                    <div className="flex flex-wrap gap-2">
                      {["It's a Small World", 'Peter Pan (LL)', 'Winnie the Pooh', 'Buzz Lightyear', 'Pirates', 'Jungle Cruise (LL)', 'Sirenita', 'Tomorrowland Speedway', 'Dumbo', 'Barnstormer'].map((a) => (
                        <span key={a} className="bg-pink-50 text-pink-700 border border-pink-200 px-3 py-1.5 rounded-full text-sm font-semibold">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sky-800 font-bold text-lg mb-2">🎢 Teens / Adultos:</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Space Mountain (LL)', 'Big Thunder (LL)', 'Seven Dwarfs (LL)', 'Haunted Mansion', 'Splash Mountain', 'TRON (LL)', 'Pirates'].map((a) => (
                        <span key={a} className="bg-sky-50 text-sky-700 border border-sky-200 px-3 py-1.5 rounded-full text-sm font-semibold">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 flex items-start gap-2">
                    <span className="text-xl">💡</span>
                    <p className="text-yellow-800 text-sm font-medium">Llegad temprano, fuegos artificiales al cierre!</p>
                  </div>
                </div>
              </div>

              {/* Day 2 - Blizzard Beach + NBA */}
              <div className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden">
                <div className="bg-gradient-to-r from-cyan-600 to-cyan-400 p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-yellow-400 rounded-2xl flex items-center justify-center text-2xl shadow-lg">❄️</div>
                    <div>
                      <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">DIA 2 &mdash; Mar 1 Abr</span>
                      <h3 className="text-white font-bold text-2xl mt-1">BLIZZARD BEACH + NBA</h3>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h4 className="text-sky-800 font-bold text-lg mb-2">🌊 Water Park:</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Summit Plummet', 'Teamboat Springs', "Tike's Peak", 'Slush Gusher', 'Cross Country Creek', 'Ski Patrol', 'Toboggan Racers', 'Snow Stormers'].map((a) => (
                        <span key={a} className="bg-cyan-50 text-cyan-700 border border-cyan-200 px-3 py-1.5 rounded-full text-sm font-semibold">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-5 text-white">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl">🏀</span>
                      <div>
                        <h4 className="font-bold text-lg">NBA 19:00h</h4>
                        <p className="text-blue-200 text-sm">Orlando Magic vs Atlanta Hawks</p>
                      </div>
                    </div>
                    <p className="text-blue-200 text-sm">Kia Center &bull; Seccion 103, Fila 18, Asientos 18-21</p>
                  </div>
                </div>
              </div>

              {/* Day 3 - Universal */}
              <div className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-600 to-purple-400 p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-yellow-400 rounded-2xl flex items-center justify-center text-2xl shadow-lg">🎢</div>
                    <div>
                      <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">DIA 3 &mdash; Mie 2 Abr</span>
                      <h3 className="text-white font-bold text-2xl mt-1">UNIVERSAL (2 PARQUES)</h3>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h4 className="text-sky-800 font-bold text-lg mb-2">🎬 Universal Studios:</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Harry Potter Diagon Alley', 'Hogwarts Express', 'Revenge of Mummy', 'Transformers', 'E.T.', 'Men in Black', 'Minion Mayhem', 'Hollywood Rip Ride Rockit'].map((a) => (
                        <span key={a} className="bg-purple-50 text-purple-700 border border-purple-200 px-3 py-1.5 rounded-full text-sm font-semibold">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sky-800 font-bold text-lg mb-2">🏝️ Islands of Adventure:</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Hogwarts Castle', "Hagrid's Motorbike", 'Spider-Man', 'VelociCoaster', 'Cat in the Hat', 'Hulk Coaster'].map((a) => (
                        <span key={a} className="bg-green-50 text-green-700 border border-green-200 px-3 py-1.5 rounded-full text-sm font-semibold">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 flex items-start gap-2">
                    <span className="text-xl">💡</span>
                    <p className="text-yellow-800 text-sm font-medium">Hogwarts Express conecta ambos parques!</p>
                  </div>
                </div>
              </div>

              {/* Day 4 - Animal Kingdom */}
              <div className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden">
                <div className="bg-gradient-to-r from-green-700 to-green-500 p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-yellow-400 rounded-2xl flex items-center justify-center text-2xl shadow-lg">🦁</div>
                    <div>
                      <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">DIA 4 &mdash; Jue 3 Abr</span>
                      <h3 className="text-white font-bold text-2xl mt-1">ANIMAL KINGDOM</h3>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h4 className="text-sky-800 font-bold text-lg mb-2">👧 Para las ninas:</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Kilimanjaro Safaris (LL)', "Na'vi River (LL)", 'Lion King show', 'Nemo Musical', 'TriceraTop Spin', 'Boneyard', 'Tough to be a Bug', 'Gorilla Falls'].map((a) => (
                        <span key={a} className="bg-pink-50 text-pink-700 border border-pink-200 px-3 py-1.5 rounded-full text-sm font-semibold">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sky-800 font-bold text-lg mb-2">🎢 Teens / Adultos:</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Flight of Passage (LL)', 'Everest (LL)', 'Kali Rapids (LL)', 'DINOSAUR', 'Maharajah Trek'].map((a) => (
                        <span key={a} className="bg-sky-50 text-sky-700 border border-sky-200 px-3 py-1.5 rounded-full text-sm font-semibold">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 flex items-start gap-2">
                    <span className="text-xl">💡</span>
                    <p className="text-yellow-800 text-sm font-medium">Safari primera hora!</p>
                  </div>
                </div>
              </div>

              {/* Day 5 - EPCOT */}
              <div className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-600 to-indigo-400 p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-yellow-400 rounded-2xl flex items-center justify-center text-2xl shadow-lg">🌍</div>
                    <div>
                      <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">DIA 5 &mdash; Vie 4 Abr</span>
                      <h3 className="text-white font-bold text-2xl mt-1">EPCOT + PRINCESAS</h3>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="bg-pink-100 border border-pink-300 rounded-xl p-4 text-center mb-2">
                    <p className="text-pink-800 font-bold text-lg">👗 RECORDATORIO: vestidos de princesas! 👑</p>
                  </div>
                  <div>
                    <h4 className="text-sky-800 font-bold text-lg mb-2">👧 Para las ninas:</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Frozen Ever After (LL)', 'Ratatouille', 'Nemo & Friends', 'Journey Imagination', 'World Showcase', 'Short Film Festival', 'Spaceship Earth'].map((a) => (
                        <span key={a} className="bg-pink-50 text-pink-700 border border-pink-200 px-3 py-1.5 rounded-full text-sm font-semibold">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sky-800 font-bold text-lg mb-2">🎢 Teens / Adultos:</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Guardians Cosmic Rewind (LL)', 'Test Track (LL)', 'Mission SPACE', 'Soarin (LL)', 'World Showcase'].map((a) => (
                        <span key={a} className="bg-sky-50 text-sky-700 border border-sky-200 px-3 py-1.5 rounded-full text-sm font-semibold">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl p-5 text-white">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">👸</span>
                      <div>
                        <h4 className="font-bold text-lg">Princess Storybook Dining</h4>
                        <p className="text-pink-100 text-sm">Reserva confirmada &bull; 12:40h</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Day 6 - Return */}
              <div className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden">
                <div className="bg-gradient-to-r from-sky-800 to-sky-600 p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-yellow-400 rounded-2xl flex items-center justify-center text-2xl shadow-lg">✈️</div>
                    <div>
                      <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">DIA 6 &mdash; Sab 5 Abr</span>
                      <h3 className="text-white font-bold text-2xl mt-1">VUELTA A CASA</h3>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-sky-800 font-bold text-lg mb-4">✅ Checklist:</h4>
                  <div className="space-y-3">
                    {['Recoger compras', 'Comprobar habitacion', 'Check-out', 'Desayuno Disney Springs', 'Devolver coche alquiler', 'Aeropuerto 2-3h antelacion', 'Foto familiar'].map((item) => (
                      <label key={item} className="flex items-center gap-3 bg-sky-50 rounded-xl p-3 border border-sky-100 cursor-pointer hover:bg-sky-100 transition">
                        <input type="checkbox" className="w-5 h-5 rounded accent-sky-600" />
                        <span className="text-sky-800 font-medium">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════ COMIDAS ═══════════════════ */}
        {tab === 'comidas' && (
          <div className="py-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-sky-800 mb-8 text-center">🍽️ Plan de Comidas</h2>
            <div className="space-y-6">
              {[
                {
                  date: '31 Mar', park: 'Magic Kingdom', emoji: '🏰', color: 'sky',
                  confirmed: 'Almuerzo confirmado: Tony\'s Town Square 12:40h',
                  options: [
                    { name: 'Main Street Bakery', type: 'Desayuno', emoji: '🥐' },
                    { name: 'Aloha Isle', type: 'Merienda', emoji: '🍍' },
                    { name: "Gaston's Tavern", type: 'Snacks', emoji: '🍗' },
                    { name: "Casey's Corner", type: 'Cena informal', emoji: '🌭' },
                  ],
                },
                {
                  date: '1 Abr', park: 'Blizzard Beach', emoji: '❄️', color: 'cyan',
                  confirmed: null,
                  note: 'Quick service',
                  options: [
                    { name: "Typhoon Tilly's", type: 'Mejor opcion', emoji: '⭐' },
                    { name: 'Leaning Palms', type: 'Quick service', emoji: '🌴' },
                    { name: 'Surf Doggies', type: 'Quick service', emoji: '🏄' },
                  ],
                },
                {
                  date: '2 Abr', park: 'Universal', emoji: '🎢', color: 'purple',
                  confirmed: null,
                  note: 'Sin reserva',
                  options: [
                    { name: 'Leaky Cauldron', type: 'Universal Studios', emoji: '🧙' },
                    { name: 'Minion Cafe', type: 'Universal Studios', emoji: '🍌' },
                    { name: 'Thunder Falls Terrace', type: 'Islands of Adventure', emoji: '🦕' },
                    { name: 'Burger Digs', type: 'Islands of Adventure', emoji: '🍔' },
                  ],
                },
                {
                  date: '3 Abr', park: 'Animal Kingdom', emoji: '🦁', color: 'green',
                  confirmed: 'Reserva confirmada: Tiffins 14:45h',
                  options: [
                    { name: "Satu'li Canteen", type: 'Quick service', emoji: '🪐' },
                    { name: 'Flame Tree BBQ', type: 'Quick service', emoji: '🔥' },
                    { name: 'Harambe Market', type: 'Snacks', emoji: '🥘' },
                    { name: 'Yak & Yeti', type: 'Table service', emoji: '🏔️' },
                  ],
                },
                {
                  date: '4 Abr', park: 'EPCOT', emoji: '🌍', color: 'indigo',
                  confirmed: 'Reserva confirmada: Princess Storybook 12:40h',
                  options: [
                    { name: 'Les Halles Boulangerie', type: 'Francia', emoji: '🥖' },
                    { name: 'Sunshine Seasons', type: 'Quick service', emoji: '☀️' },
                    { name: 'Regal Eagle', type: 'BBQ', emoji: '🦅' },
                    { name: 'La Cantina San Angel', type: 'Mexico', emoji: '🇲🇽' },
                  ],
                },
                {
                  date: '5 Abr', park: 'Regreso', emoji: '✈️', color: 'sky',
                  confirmed: null,
                  note: 'Desayuno hotel',
                  options: [
                    { name: 'Earl of Sandwich', type: 'Disney Springs', emoji: '🥪' },
                    { name: 'Chicken Guy', type: 'Disney Springs', emoji: '🍗' },
                    { name: 'D-Luxe Burger', type: 'Disney Springs', emoji: '🍔' },
                    { name: 'Blaze Pizza', type: 'Disney Springs', emoji: '🍕' },
                    { name: 'The Polite Pig', type: 'Disney Springs', emoji: '🐷' },
                  ],
                },
              ].map((day) => (
                <div key={day.date} className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden">
                  <div className={`p-4 flex items-center gap-3 border-b border-sky-100 ${
                    day.color === 'sky' ? 'bg-sky-50' :
                    day.color === 'cyan' ? 'bg-cyan-50' :
                    day.color === 'purple' ? 'bg-purple-50' :
                    day.color === 'green' ? 'bg-green-50' :
                    'bg-indigo-50'
                  }`}>
                    <span className="text-3xl">{day.emoji}</span>
                    <div>
                      <span className="text-sky-500 text-sm font-bold">{day.date}</span>
                      <h3 className="text-sky-800 font-bold text-xl">{day.park}</h3>
                    </div>
                  </div>
                  <div className="p-5 space-y-3">
                    {day.confirmed && (
                      <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-2">
                        <span className="text-green-600 text-lg">✅</span>
                        <p className="text-green-800 font-bold text-sm">{day.confirmed}</p>
                      </div>
                    )}
                    {day.note && (
                      <p className="text-sky-500 text-sm font-medium italic">{day.note}</p>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {day.options.map((o) => (
                        <div key={o.name} className="flex items-center gap-3 bg-sky-50 rounded-xl p-3 border border-sky-100">
                          <span className="text-2xl">{o.emoji}</span>
                          <div>
                            <p className="text-sky-800 font-bold text-sm">{o.name}</p>
                            <p className="text-sky-500 text-xs">{o.type}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══════════════════ TRANSPORTES ═══════════════════ */}
        {tab === 'transportes' && (
          <div className="py-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-sky-800 mb-8 text-center">🚐 Transporte</h2>

            <div className="bg-white rounded-3xl shadow-xl border border-sky-100 overflow-hidden max-w-3xl mx-auto">
              {/* Header */}
              <div className="bg-gradient-to-r from-sky-600 to-sky-400 p-6 text-center">
                <span className="text-6xl mb-4 block">🚐</span>
                <h3 className="text-white font-bold text-2xl">Ford Transit Wagon 15 plazas</h3>
                <p className="text-sky-100 text-lg font-medium mt-1">Alamo Rent a Car</p>
              </div>

              <div className="p-6 space-y-4">
                {/* Confirmation */}
                <div className="bg-sky-50 rounded-2xl p-4 text-center border border-sky-200">
                  <p className="text-sky-500 text-sm font-bold uppercase">Confirmacion</p>
                  <p className="text-sky-800 text-2xl font-bold tracking-wider">2101724533</p>
                </div>

                {/* Pick up / Return */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-2xl p-4 border border-green-200">
                    <p className="text-green-600 text-sm font-bold uppercase mb-1">📍 Pick-up</p>
                    <p className="text-green-800 font-bold">Lunes 30 Marzo 2026</p>
                    <p className="text-green-700 text-sm">22:00h &bull; Orlando MCO</p>
                  </div>
                  <div className="bg-red-50 rounded-2xl p-4 border border-red-200">
                    <p className="text-red-600 text-sm font-bold uppercase mb-1">📍 Return</p>
                    <p className="text-red-800 font-bold">Domingo 5 Abril 2026</p>
                    <p className="text-red-700 text-sm">8:30h &bull; Orlando MCO</p>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="text-sky-800 font-bold text-lg mb-3">Caracteristicas</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { emoji: '🎛️', text: 'Cruise Control' },
                      { emoji: '❄️', text: 'A/C' },
                      { emoji: '⚙️', text: 'Automatic' },
                      { emoji: '🌡️', text: 'Dual Climate' },
                      { emoji: '🛣️', text: 'Unlimited Mileage' },
                      { emoji: '👶', text: '2 sillas infantiles' },
                    ].map((f) => (
                      <div key={f.text} className="bg-sky-50 rounded-xl p-3 border border-sky-100 flex items-center gap-2">
                        <span>{f.emoji}</span>
                        <span className="text-sky-800 text-sm font-semibold">{f.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div className="bg-gradient-to-r from-sky-600 to-sky-800 rounded-2xl p-5 text-center text-white">
                  <p className="text-sky-200 text-sm font-bold uppercase">Total</p>
                  <p className="text-3xl font-bold">$2,415.47</p>
                  <p className="text-sky-200 text-sm">(aprox 2,098 EUR)</p>
                </div>

                {/* Additional info */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sky-700">
                    <span>👥</span>
                    <span className="text-sm font-medium">3 conductores adicionales incluidos</span>
                  </div>
                  <div className="flex items-center gap-2 text-sky-700">
                    <span>👶</span>
                    <span className="text-sm font-medium">2 sillas infantiles incluidas</span>
                  </div>
                </div>

                {/* Instructions */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                  <p className="text-yellow-800 font-bold text-sm mb-1">📋 Instrucciones recogida:</p>
                  <p className="text-yellow-700 text-sm">Alamo Level 1 Terminals A/B, Level 4 Terminal C</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════ PERSONAJES - JUEGO ADIVINA ═══════════════════ */}
        {tab === 'personajes' && (
          <div className="py-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-sky-800 mb-2 text-center">🎮 Adivina el Personaje Disney!</h2>
            <p className="text-sky-500 text-center mb-8 font-medium">Lee las pistas y adivina de quien se trata. Cuanto antes lo adivines, mas puntos!</p>

            {gameFinished ? (
              <div className="max-w-lg mx-auto bg-white rounded-3xl shadow-xl border border-sky-100 p-8 text-center">
                <span className="text-6xl block mb-4">🎉</span>
                <h3 className="text-sky-800 font-bold text-3xl mb-2">Juego Terminado!</h3>
                <p className="text-sky-600 text-lg mb-4">Tu puntuacion final:</p>
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl p-6 inline-block shadow-lg mb-6">
                  <p className="text-sky-800 text-5xl font-bold">{gameScore}</p>
                  <p className="text-sky-700 text-sm font-bold">de {shuffledCharacters.length * 3} puntos posibles</p>
                </div>
                <div className="mb-4">
                  {gameScore >= shuffledCharacters.length * 2.5 && <p className="text-2xl">🌟🌟🌟 Experto Disney!</p>}
                  {gameScore >= shuffledCharacters.length * 1.5 && gameScore < shuffledCharacters.length * 2.5 && <p className="text-2xl">⭐⭐ Muy bien!</p>}
                  {gameScore < shuffledCharacters.length * 1.5 && <p className="text-2xl">⭐ Buen intento!</p>}
                </div>
                <button onClick={resetGame} className="bg-sky-600 text-white px-8 py-3 rounded-xl font-bold text-lg hover:bg-sky-700 transition shadow-lg">
                  🔄 Jugar otra vez
                </button>
              </div>
            ) : (
              <div className="max-w-lg mx-auto">
                {/* Score bar */}
                <div className="flex items-center justify-between bg-white rounded-2xl p-4 shadow border border-sky-100 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">⭐</span>
                    <span className="text-sky-800 font-bold text-lg">{gameScore} puntos</span>
                  </div>
                  <span className="text-sky-500 font-medium text-sm">Personaje {gameIndex + 1} de {shuffledCharacters.length}</span>
                </div>

                {/* Character card */}
                <div className="bg-white rounded-3xl shadow-xl border border-sky-100 overflow-hidden">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-5 text-center">
                    <span className="text-5xl block mb-2">{currentChar.emoji}</span>
                    <h3 className="text-white font-bold text-xl">Quien soy?</h3>
                  </div>
                  <div className="p-6 space-y-3">
                    {/* Show clues up to current step */}
                    {currentChar.clues.slice(0, clueStep + 1).map((clue, i) => (
                      <div key={i} className={`rounded-xl p-4 border transition-all ${
                        i === 0 ? 'bg-green-50 border-green-200' :
                        i === 1 ? 'bg-yellow-50 border-yellow-200' :
                        'bg-red-50 border-red-200'
                      }`}>
                        <p className="text-sm font-bold text-sky-500 mb-1">Pista {i + 1} ({3 - i} {3 - i === 1 ? 'punto' : 'puntos'})</p>
                        <p className="text-sky-800 font-semibold text-lg">"{clue}"</p>
                      </div>
                    ))}

                    {!showAnswer ? (
                      <div className="pt-2">
                        {guessResult === 'wrong' && (
                          <p className="text-red-500 font-bold text-center mb-2">❌ Incorrecto! {clueStep < 2 ? 'Aqui va otra pista...' : ''}</p>
                        )}
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={guessInput}
                            onChange={(e) => setGuessInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleGuess()}
                            placeholder="Escribe tu respuesta..."
                            className="flex-1 border-2 border-sky-200 rounded-xl px-4 py-3 font-semibold text-sky-800 focus:outline-none focus:border-sky-400 bg-sky-50"
                          />
                          <button onClick={handleGuess} className="bg-sky-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-sky-700 transition">
                            🎯
                          </button>
                        </div>
                        {clueStep < 2 && (
                          <button onClick={() => setClueStep((s) => s + 1)} className="w-full mt-2 text-sky-500 text-sm font-medium hover:text-sky-700 transition">
                            Necesito otra pista...
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="pt-2 space-y-3">
                        {guessResult === 'correct' ? (
                          <div className="bg-green-100 border border-green-300 rounded-xl p-4 text-center">
                            <p className="text-green-800 font-bold text-xl">🎉 Correcto! Es {currentChar.name}!</p>
                            <p className="text-green-600 text-sm mt-1">+{3 - clueStep} puntos</p>
                          </div>
                        ) : (
                          <div className="bg-orange-100 border border-orange-300 rounded-xl p-4 text-center">
                            <p className="text-orange-800 font-bold text-xl">La respuesta era: {currentChar.name} {currentChar.emoji}</p>
                          </div>
                        )}
                        <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 text-center">
                          <p className="text-sky-500 text-xs font-bold uppercase mb-1">Dato curioso</p>
                          <p className="text-sky-800 font-semibold">{currentChar.funFact}</p>
                        </div>
                        <button onClick={nextCharacter} className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-bold text-lg hover:opacity-90 transition shadow-lg">
                          Siguiente personaje ➡️
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ═══════════════════ ENTRADAS ═══════════════════ */}
        {tab === 'entradas' && (
          <div className="py-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-sky-800 mb-8 text-center">🎟️ Entradas y Tickets</h2>

            <div className="space-y-6">
              {/* NBA */}
              <div className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-700 to-blue-500 p-5 flex items-center gap-4">
                  <span className="text-4xl">🏀</span>
                  <div>
                    <h3 className="text-white font-bold text-xl">NBA - Orlando Magic vs Atlanta Hawks</h3>
                    <p className="text-blue-200 text-sm font-medium">Ticketmaster</p>
                  </div>
                </div>
                <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-sky-500 text-xs font-bold uppercase">Fecha</p>
                    <p className="text-sky-800 font-bold">1 Abril 2026</p>
                    <p className="text-sky-600 text-sm">19:00h</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sky-500 text-xs font-bold uppercase">Venue</p>
                    <p className="text-sky-800 font-bold">Kia Center</p>
                    <p className="text-sky-600 text-sm">Orlando</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sky-500 text-xs font-bold uppercase">Seccion</p>
                    <p className="text-sky-800 font-bold">TERRACE WEST 103</p>
                    <p className="text-sky-600 text-sm">Row 18</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sky-500 text-xs font-bold uppercase">Asientos</p>
                    <p className="text-sky-800 font-bold">18, 19, 20, 21</p>
                    <p className="text-sky-600 text-sm">4 entradas</p>
                  </div>
                </div>
              </div>

              {/* Disney World */}
              <div className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden">
                <div className="bg-gradient-to-r from-sky-600 to-sky-400 p-5 flex items-center gap-4">
                  <span className="text-4xl">🏰</span>
                  <div>
                    <h3 className="text-white font-bold text-xl">Disney World - 4 Parques</h3>
                    <p className="text-sky-100 text-sm font-medium">10 entradas por parque</p>
                  </div>
                </div>
                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { park: 'Magic Kingdom', date: '31 Mar', emoji: '🏰', color: 'sky' },
                    { park: 'Blizzard Beach', date: '1 Abr', emoji: '❄️', color: 'cyan' },
                    { park: 'Animal Kingdom', date: '3 Abr', emoji: '🦁', color: 'green' },
                    { park: 'EPCOT', date: '4 Abr', emoji: '🌍', color: 'indigo' },
                  ].map((p) => (
                    <div key={p.park} className={`rounded-2xl p-4 border flex items-center gap-3 ${
                      p.color === 'sky' ? 'bg-sky-50 border-sky-200' :
                      p.color === 'cyan' ? 'bg-cyan-50 border-cyan-200' :
                      p.color === 'green' ? 'bg-green-50 border-green-200' :
                      'bg-indigo-50 border-indigo-200'
                    }`}>
                      <span className="text-3xl">{p.emoji}</span>
                      <div>
                        <p className="text-sky-800 font-bold">{p.park}</p>
                        <p className="text-sky-500 text-sm font-medium">{p.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Universal */}
              <div className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-600 to-purple-400 p-5 flex items-center gap-4">
                  <span className="text-4xl">🎢</span>
                  <div>
                    <h3 className="text-white font-bold text-xl">Universal Orlando</h3>
                    <p className="text-purple-100 text-sm font-medium">Park-to-Park (2 parques)</p>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="text-center">
                      <p className="text-sky-500 text-xs font-bold uppercase">Fecha</p>
                      <p className="text-sky-800 font-bold">2 Abril 2026</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sky-500 text-xs font-bold uppercase">Entradas</p>
                      <p className="text-sky-800 font-bold">10 (4 adult + 6 child)</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sky-500 text-xs font-bold uppercase">Confirmacion</p>
                      <p className="text-purple-700 font-bold">U13749430</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sky-500 text-xs font-bold uppercase mb-2">Titulares</p>
                    <div className="flex flex-wrap gap-2">
                      {['Chloe Villa Diaz', 'Silvia Diaz', 'Cayetana Villa Diaz', 'Ramon Villa', 'Julia Menendez Mallo', 'Valeria Menendez Mallo', 'Ramon Villa Diaz', 'Ignacio Jose Menendez Camin', 'Andrea Mallo Lopez', 'Alvaro Menendez Mallo'].map((n) => (
                        <span key={n} className="bg-purple-50 text-purple-700 border border-purple-200 px-3 py-1 rounded-full text-sm font-semibold">{n}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════ NBA ═══════════════════ */}
        {tab === 'nba' && (
          <div className="py-8">
            {/* Match Header */}
            <div className="bg-gradient-to-r from-blue-700 via-sky-800 to-red-700 rounded-3xl p-6 sm:p-8 shadow-xl mb-8 text-center">
              <p className="text-white/80 text-sm font-bold uppercase tracking-wider mb-4">NBA Regular Season &bull; 1 Abril 2026</p>
              <div className="flex items-center justify-center gap-4 sm:gap-8">
                <div className="text-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-blue-600 rounded-full flex items-center justify-center text-3xl sm:text-4xl shadow-lg border-4 border-blue-400 mb-2">🏀</div>
                  <h3 className="text-white font-bold text-lg sm:text-2xl">Orlando Magic</h3>
                </div>
                <span className="text-white/50 text-3xl font-bold">VS</span>
                <div className="text-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-red-600 rounded-full flex items-center justify-center text-3xl sm:text-4xl shadow-lg border-4 border-red-400 mb-2">🏀</div>
                  <h3 className="text-white font-bold text-lg sm:text-2xl">Atlanta Hawks</h3>
                </div>
              </div>
            </div>

            {/* Our seats */}
            <div className="bg-white rounded-3xl shadow-lg border border-sky-100 p-6 mb-8 text-center">
              <h3 className="text-sky-800 font-bold text-xl mb-4">🎫 Nuestros Asientos</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-blue-50 rounded-xl p-3 border border-blue-200">
                  <p className="text-blue-500 text-xs font-bold">SECCION</p>
                  <p className="text-blue-800 text-2xl font-bold">103</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-3 border border-blue-200">
                  <p className="text-blue-500 text-xs font-bold">FILA</p>
                  <p className="text-blue-800 text-2xl font-bold">18</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-3 border border-blue-200">
                  <p className="text-blue-500 text-xs font-bold">ASIENTOS</p>
                  <p className="text-blue-800 text-2xl font-bold">18-21</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-3 border border-blue-200">
                  <p className="text-blue-500 text-xs font-bold">HORA</p>
                  <p className="text-blue-800 text-2xl font-bold">19:00</p>
                </div>
              </div>
              <p className="text-sky-500 mt-3 text-sm font-medium">Kia Center, Orlando &bull; TERRACE WEST 103</p>
            </div>

            {/* Leyendas - Shaq */}
            <div className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden mb-8">
              <div className="bg-gradient-to-r from-blue-800 to-blue-600 p-5">
                <h3 className="text-white font-bold text-xl">🌟 Leyendas: Shaquille O'Neal</h3>
                <p className="text-blue-200 text-sm">Orlando Magic (1992-1996)</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  {[
                    'Fue la 1a eleccion del draft de 1992 por Orlando Magic',
                    'Mide 2.16m y pesaba 147kg en su epoca de jugador',
                    'Llevo a los Magic a las Finales de la NBA en 1995',
                    'Gano 4 campeonatos de la NBA (con Los Angeles Lakers y Miami Heat)',
                    'Fue nombrado MVP de la NBA en 2000',
                    'Tiene un doctorado en educacion!',
                  ].map((fact, i) => (
                    <div key={i} className="flex items-start gap-2 bg-blue-50 rounded-xl p-3 border border-blue-100">
                      <span className="text-blue-500 font-bold">🔹</span>
                      <p className="text-sky-800 text-sm font-medium">{fact}</p>
                    </div>
                  ))}
                </div>

                {/* YouTube placeholder */}
                <div className="bg-gray-900 rounded-2xl p-6 text-center cursor-pointer hover:bg-gray-800 transition group">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <span className="text-white text-2xl ml-1">▶</span>
                  </div>
                  <p className="text-white font-bold">Shaquille O'Neal - Best Orlando Magic Highlights</p>
                  <p className="text-gray-400 text-sm mt-1">YouTube &bull; Haz clic para ver</p>
                </div>
              </div>
            </div>

            {/* Players */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Magic players */}
              <div className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden">
                <div className="bg-blue-700 p-4">
                  <h3 className="text-white font-bold text-lg">🔵 Orlando Magic 2025-26</h3>
                </div>
                <div className="p-5 space-y-3">
                  {[
                    { name: 'Paolo Banchero', pos: 'PF', num: '#5', note: 'All-Star, ROY 2023' },
                    { name: 'Franz Wagner', pos: 'SF', num: '#22', note: 'All-Star, aleman' },
                    { name: 'Jalen Suggs', pos: 'PG', num: '#4', note: 'Defensa elite' },
                  ].map((p) => (
                    <div key={p.name} className="flex items-center gap-3 bg-blue-50 rounded-xl p-3 border border-blue-100">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">{p.num}</div>
                      <div>
                        <p className="text-sky-800 font-bold">{p.name} <span className="text-blue-400 text-sm">({p.pos})</span></p>
                        <p className="text-sky-500 text-xs">{p.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hawks players */}
              <div className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden">
                <div className="bg-red-700 p-4">
                  <h3 className="text-white font-bold text-lg">🔴 Atlanta Hawks</h3>
                </div>
                <div className="p-5 space-y-3">
                  {[
                    { name: 'Trae Young', pos: 'PG', num: '#11', note: 'All-Star, triples lejanos' },
                    { name: 'Dejounte Murray', pos: 'SG', num: '#5', note: 'All-Star, defensor' },
                    { name: 'Jalen Johnson', pos: 'SF', num: '#1', note: 'Joven promesa' },
                  ].map((p) => (
                    <div key={p.name} className="flex items-center gap-3 bg-red-50 rounded-xl p-3 border border-red-100">
                      <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-sm">{p.num}</div>
                      <div>
                        <p className="text-sky-800 font-bold">{p.name} <span className="text-red-400 text-sm">({p.pos})</span></p>
                        <p className="text-sky-500 text-xs">{p.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════ ESTAs ═══════════════════ */}
        {tab === 'estas' && (
          <div className="py-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-sky-800 mb-2 text-center">🇺🇸 Autorizaciones ESTA</h2>
            <p className="text-sky-500 text-center mb-8 font-medium">Electronic System for Travel Authorization</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                { name: 'Ramon Villa Menendez', expires: '03/25/2028' },
                { name: 'Silvia Diaz Queipo', expires: '03/26/2028' },
                { name: 'Ramon Villa Diaz', expires: '02/08/2028' },
                { name: 'Chloe Villa Diaz', expires: '03/26/2028' },
                { name: 'Cayetana Villa Diaz', expires: '02/08/2028' },
                { name: 'Ignacio Jose Menendez Camin', expires: '03/25/2028' },
                { name: 'Andrea Mallo Lopez', expires: '03/25/2028' },
                { name: 'Alvaro Menendez Mallo', expires: '09/02/2026' },
                { name: 'Julia Menendez Mallo', expires: '04/24/2027' },
                { name: 'Valeria Menendez Mallo', expires: '12/02/2026' },
              ].map((person, i) => (
                <div key={person.name} className="bg-white rounded-2xl shadow-md border border-green-200 p-4 flex items-center gap-4 hover:shadow-lg transition">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-lg flex-shrink-0">
                    ✅
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sky-400 text-xs font-bold">#{i + 1}</span>
                      <span className="text-lg">🇺🇸</span>
                    </div>
                    <p className="text-sky-800 font-bold truncate">{person.name}</p>
                    <p className="text-green-600 text-xs font-bold uppercase">AUTHORIZATION APPROVED</p>
                    <p className="text-sky-500 text-xs font-medium">Expira: {person.expires}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Hotel info */}
            <div className="bg-white rounded-3xl shadow-lg border border-sky-100 p-6 text-center">
              <span className="text-4xl block mb-3">🏨</span>
              <h3 className="text-sky-800 font-bold text-xl mb-1">JW Marriott Orlando</h3>
              <p className="text-sky-500 font-medium">4040 Central Florida Parkway, Orlando 32837</p>
            </div>
          </div>
        )}

        {/* ═══════════════════ EMBARQUE ═══════════════════ */}
        {tab === 'embarque' && (
          <div className="py-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-sky-800 mb-2 text-center">✈️ Tarjetas de Embarque</h2>
            <p className="text-sky-500 text-center mb-8 font-medium">Vuelo IB0339 Iberia &bull; 30 Marzo 2026</p>

            {/* Flight info card */}
            <div className="bg-white rounded-3xl shadow-lg border border-sky-100 overflow-hidden mb-8 max-w-2xl mx-auto">
              <div className="bg-red-700 p-5 text-center">
                <p className="text-white/80 text-sm font-bold uppercase tracking-wider">Iberia</p>
                <h3 className="text-white font-bold text-2xl">IB0339</h3>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-center">
                    <p className="text-sky-800 text-3xl font-bold">MAD</p>
                    <p className="text-sky-500 text-sm font-medium">Madrid T4S</p>
                    <p className="text-sky-400 text-xs">16:30</p>
                  </div>
                  <div className="flex-1 px-4">
                    <div className="border-t-2 border-dashed border-sky-200 relative">
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-2xl">✈️</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sky-800 text-3xl font-bold">MCO</p>
                    <p className="text-sky-500 text-sm font-medium">Orlando Terminal C</p>
                    <p className="text-sky-400 text-xs">20:30</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 bg-sky-50 rounded-xl p-3 text-center">
                  <div>
                    <p className="text-sky-500 text-xs font-bold uppercase">Gate</p>
                    <p className="text-sky-800 font-bold">S</p>
                  </div>
                  <div>
                    <p className="text-sky-500 text-xs font-bold uppercase">Boarding</p>
                    <p className="text-sky-800 font-bold">15:50</p>
                  </div>
                  <div>
                    <p className="text-sky-500 text-xs font-bold uppercase">Fecha</p>
                    <p className="text-sky-800 font-bold">30 Mar</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Boarding passes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: 'Ramon Villa Diaz', seat: '2D', group: 'Grupo 1', class: 'Fast Track' },
                { name: 'Ramon Villa Menendez', seat: '3J', group: 'Grupo 1', class: 'Fast Track, Oro-Sapphire' },
                { name: 'Cayetana Villa Diaz', seat: '3G', group: 'Grupo 1', class: 'Fast Track' },
                { name: 'Chloe Villa Diaz', seat: '3E', group: 'Grupo 1', class: 'Fast Track' },
                { name: 'Silvia Diaz Queipo', seat: '6D', group: 'Grupo 1', class: 'Fast Track' },
                { name: 'Valeria Menendez Mallo', seat: '48C', group: 'Grupo 3', class: 'Turista' },
                { name: 'Julia Menendez Mallo', seat: '48A', group: 'Grupo 3', class: 'Turista' },
                { name: 'Alvaro Menendez Mallo', seat: '44E', group: 'Grupo 3', class: 'Turista' },
                { name: 'Ignacio Jose Menendez Camin', seat: '44C', group: 'Grupo 3', class: 'Turista' },
                { name: 'Andrea Mallo Lopez', seat: '44A', group: 'Grupo 3', class: 'Turista' },
              ].map((p) => (
                <div key={p.name} className="bg-white rounded-2xl shadow-md border border-sky-100 overflow-hidden hover:shadow-lg transition">
                  {/* Red header */}
                  <div className={`p-3 flex items-center justify-between ${
                    p.group === 'Grupo 1' ? 'bg-red-700' : 'bg-red-500'
                  }`}>
                    <div className="flex items-center gap-2">
                      <span className="text-white text-sm font-bold">IBERIA</span>
                      <span className="text-white/70 text-xs">IB0339</span>
                    </div>
                    <span className="bg-white/20 text-white text-xs font-bold px-2 py-0.5 rounded-full">{p.group}</span>
                  </div>
                  <div className="p-4">
                    <p className="text-sky-800 font-bold text-lg mb-2">{p.name}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sky-500 text-xs font-bold uppercase">Asiento</p>
                        <p className="text-sky-800 text-2xl font-bold">{p.seat}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sky-500 text-xs font-bold uppercase">Clase</p>
                        <p className="text-sky-700 text-sm font-semibold">{p.class}</p>
                      </div>
                    </div>
                    <div className="flex justify-between mt-3 pt-3 border-t border-dashed border-sky-200 text-xs text-sky-500 font-medium">
                      <span>MAD → MCO</span>
                      <span>30 Mar 2026</span>
                      <span>Gate S</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══════════════════ FOTOS ═══════════════════ */}
        {tab === 'fotos' && (
          <div className="py-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-sky-800 mb-8 text-center">📸 Album de Fotos</h2>

            <div onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed border-sky-300 rounded-3xl p-10 text-center cursor-pointer hover:border-sky-500 hover:bg-white/80 transition mb-8 bg-white/50">
              <div className="text-5xl mb-4">📷</div>
              <p className="text-sky-800 font-bold text-lg mb-1">Haz clic para subir fotos</p>
              <p className="text-sky-500 text-sm">JPG, PNG - selecciona varias a la vez</p>
              <input ref={fileRef} type="file" accept="image/*" multiple onChange={onUpload} className="hidden" />
            </div>

            {photos.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {photos.map((p) => (
                  <div key={p.id} onClick={() => setLightbox(p)} className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group shadow-md border border-sky-100">
                    <img src={p.url} alt={p.caption} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-sky-900/40 opacity-0 group-hover:opacity-100 transition" />
                    <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition">
                      <p className="text-white text-sm font-bold bg-black/30 backdrop-blur-sm rounded-lg px-2 py-1">{p.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white/50 rounded-3xl border border-sky-100">
                <p className="text-6xl mb-4">🎠</p>
                <p className="text-sky-500 text-lg font-medium">Todavia no hay fotos!</p>
                <p className="text-sky-400 text-sm mt-1">Sube las fotos del viaje para recordar la magia</p>
              </div>
            )}

            {lightbox && (
              <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
                <button className="absolute top-4 right-4 text-white/70 hover:text-white text-4xl z-10">&times;</button>
                <img src={lightbox.url} alt={lightbox.caption} className="max-w-full max-h-[85vh] rounded-xl shadow-2xl" />
                <p className="absolute bottom-8 text-white font-bold text-lg bg-black/30 backdrop-blur-sm rounded-lg px-4 py-2">{lightbox.caption}</p>
              </div>
            )}
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-sky-800 text-white/50 text-center py-6 text-sm font-medium">
        <p>🏰 Viaje Planazos Orlando 2026 &bull; Villa Diaz & Menendez Mallo</p>
        <p className="mt-1">Hecho con mucho amor para nuestra familia</p>
      </footer>
    </div>
  );
}
