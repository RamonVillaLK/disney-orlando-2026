import { useState, useRef } from 'react';

type Tab = 'home' | 'horarios' | 'comidas' | 'personajes' | 'diadia' | 'fotos';

interface Photo { id: number; url: string; caption: string; }

const parkHours = [
  { park: 'Magic Kingdom', emoji: '🏰', open: '8:00 AM', close: '11:00 PM', extra: 'Extended Evening: hasta 1:00 AM' },
  { park: 'EPCOT', emoji: '🌍', open: '9:00 AM', close: '10:00 PM', extra: 'Extended Evening: hasta 11:00 PM' },
  { park: 'Hollywood Studios', emoji: '🎬', open: '8:30 AM', close: '9:00 PM', extra: 'Early Entry: 8:00 AM' },
  { park: 'Animal Kingdom', emoji: '🦁', open: '8:00 AM', close: '7:00 PM', extra: 'Early Entry: 7:30 AM' },
  { park: 'Typhoon Lagoon', emoji: '🌊', open: '10:00 AM', close: '5:00 PM', extra: 'Parque acuatico' },
  { park: 'Blizzard Beach', emoji: '❄️', open: '11:00 AM', close: '6:00 PM', extra: 'Parque acuatico' },
];

const meals = [
  { cat: 'Desayuno', time: '7:30 - 9:30', items: [
    { name: "Chef Mickey's", loc: 'Contemporary Resort', type: 'Buffet con personajes', price: '$$$$', emoji: '🐭', tip: 'Reservar con 60 dias!' },
    { name: "Topolino's Terrace", loc: 'Riviera Resort', type: 'Con personajes', price: '$$$', emoji: '🥐', tip: 'Personajes vestidos de artistas' },
    { name: 'Starbucks', loc: 'Entrada parques', type: 'Rapido', price: '$', emoji: '☕', tip: 'En todos los parques' },
  ]},
  { cat: 'Almuerzo', time: '12:00 - 14:00', items: [
    { name: 'Be Our Guest', loc: 'Magic Kingdom', type: 'Castillo Bestia', price: '$$$', emoji: '🌹', tip: 'Dentro del castillo!' },
    { name: 'Satuli Canteen', loc: 'Animal Kingdom', type: 'Rapido', price: '$$', emoji: '🪐', tip: 'Mejor comida rapida Disney' },
    { name: "Woody's Lunch Box", loc: 'Hollywood Studios', type: 'Rapido', price: '$$', emoji: '🤠', tip: 'Totchos legendarios' },
  ]},
  { cat: 'Cena', time: '18:00 - 21:00', items: [
    { name: 'Space 220', loc: 'EPCOT', type: 'Restaurante espacial', price: '$$$$', emoji: '🚀', tip: 'Cenas en el espacio!' },
    { name: "Cinderella's Royal Table", loc: 'Magic Kingdom', type: 'Dentro del castillo', price: '$$$$', emoji: '👸', tip: 'Castillo de Cenicienta' },
    { name: 'San Angel Inn', loc: 'EPCOT Mexico', type: 'Mexicano', price: '$$$', emoji: '🇲🇽', tip: 'Piramide maya interior' },
    { name: 'Ohana', loc: 'Polynesian Resort', type: 'Familiar', price: '$$$', emoji: '🌺', tip: 'Vistas fuegos artificiales' },
  ]},
  { cat: 'Snacks', time: 'Todo el dia', items: [
    { name: 'Dole Whip', loc: 'Aloha Isle', type: 'Helado', price: '$', emoji: '🍍', tip: 'EL snack iconico Disney' },
    { name: 'Turkey Leg', loc: 'Varios', type: 'Snack', price: '$', emoji: '🍗', tip: 'Pata de pavo gigante' },
    { name: 'Churros Mickey', loc: 'Todos', type: 'Snack', price: '$', emoji: '🧈', tip: 'Forma de Mickey!' },
    { name: 'Popcorn Bucket', loc: 'Carros', type: 'Snack', price: '$$', emoji: '🍿', tip: 'Relleno ilimitado 2$' },
  ]},
];

const characters = [
  { name: 'Mickey Mouse', emoji: '🐭', loc: 'Town Square Theater', wait: '20-40 min', tip: 'Primera hora = menos cola', cat: 'Clasicos' },
  { name: 'Minnie Mouse', emoji: '🎀', loc: 'Hollywood Studios', wait: '15-30 min', tip: 'Vestuario Hollywood', cat: 'Clasicos' },
  { name: 'Princesas', emoji: '👸', loc: 'Princess Fairytale Hall', wait: '30-60 min', tip: 'Usar Lightning Lane!', cat: 'Princesas' },
  { name: 'Elsa y Anna', emoji: '❄️', loc: 'EPCOT Noruega', wait: '20-45 min', tip: 'Ir primera hora', cat: 'Princesas' },
  { name: 'Moana', emoji: '🌊', loc: 'Adventureland', wait: '20-35 min', tip: 'Canta contigo!', cat: 'Princesas' },
  { name: 'Buzz Lightyear', emoji: '🚀', loc: 'Tomorrowland', wait: '10-20 min', tip: 'Cerca de su atraccion', cat: 'Pixar' },
  { name: 'Woody y Jessie', emoji: '🤠', loc: 'Toy Story Land', wait: '15-25 min', tip: 'Son ENORMES', cat: 'Pixar' },
  { name: 'Chewbacca', emoji: '🐻', loc: "Galaxy's Edge", wait: '10-20 min', tip: 'Responde en wookiee!', cat: 'Star Wars' },
  { name: 'Kylo Ren', emoji: '⚔️', loc: "Galaxy's Edge", wait: '10-15 min', tip: 'Genial para fotos', cat: 'Star Wars' },
  { name: 'Goofy y Donald', emoji: '🐕', loc: "Pete's Silly Sideshow", wait: '10-20 min', tip: 'Disfrazados de circo', cat: 'Clasicos' },
  { name: 'Stitch', emoji: '👽', loc: 'Tomorrowland', wait: '10-15 min', tip: 'Muy travieso!', cat: 'Clasicos' },
];

const itinerary = [
  { day: 1, title: 'Llegada a Orlando', emoji: '✈️', sub: 'Dia de viaje', events: [
    { time: '🛬', desc: 'Aeropuerto MCO - Transfer al hotel' },
    { time: '🏨', desc: 'Check-in y descanso' },
    { time: '🌙', desc: 'Disney Springs (tiendas, cena, sin entrada)' },
  ]},
  { day: 2, title: 'Magic Kingdom', emoji: '🏰', sub: 'El parque clasico', events: [
    { time: '8:00', desc: 'Early Entry! Seven Dwarfs Mine Train' },
    { time: '10:00', desc: 'Space Mountain + Big Thunder Mountain' },
    { time: '12:30', desc: 'Almuerzo Be Our Guest (castillo Bestia)' },
    { time: '14:00', desc: 'Pirates + Haunted Mansion + Jungle Cruise' },
    { time: '16:00', desc: 'Fotos con Mickey + Dole Whip' },
    { time: '19:00', desc: "Cena Cinderella's Royal Table" },
    { time: '21:00', desc: 'Parade + Fuegos artificiales en el castillo' },
  ]},
  { day: 3, title: 'EPCOT', emoji: '🌍', sub: 'Vuelta al mundo', events: [
    { time: '8:30', desc: 'Guardians of the Galaxy: Cosmic Rewind' },
    { time: '10:00', desc: 'Test Track + Mission: SPACE' },
    { time: '12:00', desc: 'World Showcase - 11 paises!' },
    { time: '13:00', desc: 'Almuerzo Mexico o Japon' },
    { time: '15:00', desc: 'Frozen Ever After + Ratatouille' },
    { time: '19:00', desc: 'Cena Space 220 (restaurante espacial!)' },
    { time: '21:00', desc: 'Espectaculo nocturno EPCOT' },
  ]},
  { day: 4, title: 'Hollywood Studios', emoji: '🎬', sub: 'Star Wars + Toy Story', events: [
    { time: '8:00', desc: 'Rise of the Resistance (IMPRESCINDIBLE)' },
    { time: '9:30', desc: 'Millennium Falcon: pilotar el Falcon!' },
    { time: '10:30', desc: 'Slinky Dog Dash (Toy Story Land)' },
    { time: '12:00', desc: "Almuerzo Woody's Lunch Box" },
    { time: '14:00', desc: 'Tower of Terror + Rock n Roller Coaster' },
    { time: '16:00', desc: 'Construir sable laser en Savi\'s Workshop' },
    { time: '18:00', desc: 'Cena + Fantasmic!' },
  ]},
  { day: 5, title: 'Animal Kingdom', emoji: '🦁', sub: 'Aventura salvaje', events: [
    { time: '7:30', desc: 'Flight of Passage (Pandora) - LA atraccion' },
    { time: '9:30', desc: "Na'vi River Journey" },
    { time: '10:30', desc: 'Kilimanjaro Safaris (temprano = mas animales)' },
    { time: '12:00', desc: 'Almuerzo Satuli Canteen (Pandora)' },
    { time: '14:00', desc: 'Expedition Everest + Kali River Rapids' },
    { time: '17:00', desc: 'Hotel + piscina' },
    { time: '19:00', desc: 'Cena Ohana con vistas fuegos artificiales' },
  ]},
  { day: 6, title: 'Parque Acuatico + Relax', emoji: '🌊', sub: 'Desconexion', events: [
    { time: '10:00', desc: 'Typhoon Lagoon o Blizzard Beach' },
    { time: '13:00', desc: 'Almuerzo en parque acuatico' },
    { time: '15:00', desc: 'Piscina hotel + descanso' },
    { time: '17:00', desc: 'Disney Springs - compras y recuerdos' },
    { time: '19:00', desc: 'Cena especial familiar de despedida' },
  ]},
  { day: 7, title: 'Vuelta a Casa', emoji: '🏠', sub: 'Hasta pronto!', events: [
    { time: '8:00', desc: 'Desayuno + ultimas compras' },
    { time: '10:00', desc: 'Check-out' },
    { time: '✈️', desc: 'Vuelo de vuelta con mil recuerdos!' },
  ]},
];

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [lightbox, setLightbox] = useState<Photo | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const tabs: { id: Tab; label: string; emoji: string }[] = [
    { id: 'horarios', label: 'Horarios', emoji: '🕐' },
    { id: 'comidas', label: 'Comidas', emoji: '🍽️' },
    { id: 'personajes', label: 'Personajes', emoji: '🐭' },
    { id: 'diadia', label: 'Dia a Dia', emoji: '📅' },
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-800 via-sky-900 to-sky-800">
      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-sky-800/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-14">
          <button onClick={() => setTab('home')} className="flex items-center gap-2 text-white font-bold text-lg hover:text-yellow-300 transition">
            🏰 <span className="hidden sm:inline">Orlando 2026</span>
          </button>
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${tab === t.id ? 'bg-yellow-400 text-sky-800 shadow-lg shadow-yellow-400/25' : 'text-white/70 hover:text-white hover:bg-white/10'}`}>
                <span className="mr-1">{t.emoji}</span><span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 pb-20">

        {/* HOME */}
        {tab === 'home' && (
          <div>
            <div className="relative rounded-3xl overflow-hidden mt-6 shadow-2xl">
              <img src="https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?w=1400&h=800&fit=crop&crop=center" alt="Cinderella Castle Disney World" className="w-full h-[55vh] sm:h-[65vh] object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-sky-800 via-sky-800/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 text-center">
                <p className="text-yellow-300 text-lg sm:text-xl font-semibold mb-2 tracking-widest uppercase">Villa Diaz Luxury — Menendez Mallo</p>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 drop-shadow-lg">Viaje Planazos Orlando 2026</h1>
                <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto">Nuestra aventura familiar en Walt Disney World</p>
                <div className="flex justify-center gap-3 mt-8 flex-wrap">
                  {tabs.map((t) => (
                    <button key={t.id} onClick={() => setTab(t.id)}
                      className="bg-white/15 backdrop-blur-sm border border-white/20 text-white px-5 py-3 rounded-xl font-semibold hover:bg-yellow-400 hover:text-sky-800 hover:border-yellow-400 transition-all text-sm">
                      {t.emoji} {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
              {[{ emoji: '🏰', l: '4 Parques', s: 'tematicos' }, { emoji: '📅', l: '7 Dias', s: 'de magia' }, { emoji: '🎢', l: '+50', s: 'atracciones' }, { emoji: '👨‍👩‍👧‍👦', l: 'Familia', s: 'unida' }].map((s, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:bg-white/10 transition">
                  <div className="text-3xl mb-2">{s.emoji}</div>
                  <div className="text-white font-bold text-lg">{s.l}</div>
                  <div className="text-white/50 text-sm">{s.s}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 bg-gradient-to-r from-yellow-400/10 to-sky-400/10 border border-yellow-400/20 rounded-2xl p-8 text-center">
              <p className="text-3xl mb-4">✨</p>
              <p className="text-white/90 text-lg italic">"La magia no esta en el destino, esta en vivirlo juntos"</p>
              <p className="text-yellow-300/70 text-sm mt-3 font-semibold">— Familia Villa Diaz & Menendez Mallo</p>
            </div>
          </div>
        )}

        {/* HORARIOS */}
        {tab === 'horarios' && (
          <div className="mt-8">
            <h2 className="text-3xl font-bold text-white mb-6">🕐 Horarios de los Parques</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {parkHours.map((p) => (
                <div key={p.park} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition">
                  <div className="text-4xl mb-3">{p.emoji}</div>
                  <h3 className="text-white font-bold text-xl mb-3">{p.park}</h3>
                  <div className="flex justify-between mb-1"><span className="text-white/50">Apertura</span><span className="text-green-400 font-semibold">{p.open}</span></div>
                  <div className="flex justify-between"><span className="text-white/50">Cierre</span><span className="text-red-400 font-semibold">{p.close}</span></div>
                  <div className="mt-4 pt-3 border-t border-white/10"><p className="text-yellow-300/80 text-sm">{p.extra}</p></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* COMIDAS */}
        {tab === 'comidas' && (
          <div className="mt-8">
            <h2 className="text-3xl font-bold text-white mb-6">🍽️ Guia de Comidas</h2>
            {meals.map((m) => (
              <div key={m.cat} className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="text-2xl font-bold text-white">{m.cat}</h3>
                  <span className="bg-white/10 text-white/60 px-3 py-1 rounded-full text-sm">{m.time}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {m.items.map((i) => (
                    <div key={i.name} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition">
                      <div className="flex items-start justify-between mb-2"><span className="text-3xl">{i.emoji}</span><span className="text-yellow-300 font-bold text-sm">{i.price}</span></div>
                      <h4 className="text-white font-bold text-lg mb-1">{i.name}</h4>
                      <p className="text-white/40 text-sm mb-1">{i.loc}</p>
                      <span className="inline-block bg-sky-500/20 text-sky-300 text-xs px-2 py-0.5 rounded-full mb-3">{i.type}</span>
                      <div className="mt-2 pt-2 border-t border-white/10"><p className="text-yellow-300/70 text-sm">💡 {i.tip}</p></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PERSONAJES */}
        {tab === 'personajes' && (
          <div className="mt-8">
            <h2 className="text-3xl font-bold text-white mb-6">🐭 Personajes Disney</h2>
            {['Clasicos', 'Princesas', 'Pixar', 'Star Wars'].map((cat) => {
              const cs = characters.filter((c) => c.cat === cat);
              if (!cs.length) return null;
              return (
                <div key={cat} className="mb-8">
                  <h3 className="text-xl font-bold text-yellow-300 mb-4">{cat}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {cs.map((c) => (
                      <div key={c.name} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-3xl">{c.emoji}</span>
                          <div><h4 className="text-white font-bold">{c.name}</h4><p className="text-white/40 text-sm">{c.loc}</p></div>
                        </div>
                        <span className="bg-orange-500/20 text-orange-300 text-xs px-2 py-1 rounded-full">⏱ {c.wait}</span>
                        <p className="text-yellow-300/70 text-sm mt-3">💡 {c.tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* DIA A DIA */}
        {tab === 'diadia' && (
          <div className="mt-8">
            <h2 className="text-3xl font-bold text-white mb-6">📅 Itinerario Dia a Dia</h2>
            <div className="space-y-6">
              {itinerary.map((d) => (
                <div key={d.day} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-600/30 to-sky-500/30 p-5 border-b border-white/10">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-yellow-400 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-yellow-400/25">{d.emoji}</div>
                      <div>
                        <div className="flex items-center gap-2"><span className="bg-white/20 text-white text-xs font-bold px-2 py-0.5 rounded-full">DIA {d.day}</span><span className="text-white/40 text-sm">{d.sub}</span></div>
                        <h3 className="text-white font-bold text-xl">{d.title}</h3>
                      </div>
                    </div>
                  </div>
                  <div className="p-5 space-y-3">
                    {d.events.map((ev, i) => (
                      <div key={i} className="flex gap-4 items-start">
                        <div className="w-16 flex-shrink-0 text-right"><span className="text-yellow-300/80 text-sm font-semibold">{ev.time}</span></div>
                        <div className="w-3 h-3 bg-yellow-400 rounded-full mt-1.5 flex-shrink-0" />
                        <p className="text-white/80">{ev.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FOTOS */}
        {tab === 'fotos' && (
          <div className="mt-8">
            <h2 className="text-3xl font-bold text-white mb-6">📸 Las Mejores Fotos</h2>
            <div onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed border-white/20 rounded-2xl p-10 text-center cursor-pointer hover:border-yellow-400/50 hover:bg-white/5 transition mb-8">
              <div className="text-5xl mb-4">📷</div>
              <p className="text-white font-semibold text-lg mb-1">Haz clic para subir fotos</p>
              <p className="text-white/40 text-sm">JPG, PNG - selecciona varias</p>
              <input ref={fileRef} type="file" accept="image/*" multiple onChange={onUpload} className="hidden" />
            </div>
            {photos.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {photos.map((p) => (
                  <div key={p.id} onClick={() => setLightbox(p)} className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group">
                    <img src={p.url} alt={p.caption} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition" />
                    <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition"><p className="text-white text-sm font-semibold">{p.caption}</p></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16"><p className="text-6xl mb-4">🎠</p><p className="text-white/40 text-lg">Todavia no hay fotos!</p></div>
            )}
            {lightbox && (
              <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
                <button className="absolute top-4 right-4 text-white/70 hover:text-white text-4xl">&times;</button>
                <img src={lightbox.url} alt={lightbox.caption} className="max-w-full max-h-[85vh] rounded-xl shadow-2xl" />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
