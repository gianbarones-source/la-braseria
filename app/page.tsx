export default function Home() {
  return (
    <main className="min-h-screen bg-stone-950 text-stone-100">

      {/* NAV */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-stone-800">
        <div className="text-2xl font-bold tracking-widest text-amber-500">LA BRASERÍA</div>
        <div className="flex gap-8 text-sm text-stone-400">
          <a href="#menu" className="hover:text-amber-500 transition-colors">Menú</a>
          <a href="#nosotros" className="hover:text-amber-500 transition-colors">Nosotros</a>
          <a href="#reservas" className="hover:text-amber-500 transition-colors">Reservas</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center px-8 py-32 border-b border-stone-800">
        <p className="text-amber-500 text-xs tracking-[6px] uppercase mb-6">Buenos Aires · Desde 1987</p>
        <h1 className="text-6xl font-bold tracking-tight mb-6">El sabor que<br/>no se olvida</h1>
        <p className="text-stone-400 text-lg max-w-md mb-10">Cortes premium, fuego lento y una carta de vinos cuidada. La experiencia completa.</p>
        <a href="#reservas" className="bg-amber-500 text-stone-950 px-8 py-3 font-semibold hover:bg-amber-400 transition-colors">
          Reservar mesa
        </a>
      </section>

      {/* MENU */}
      <section id="menu" className="px-8 py-24 max-w-4xl mx-auto border-b border-stone-800">
        <p className="text-amber-500 text-xs tracking-[6px] uppercase mb-2">Lo mejor de la casa</p>
        <h2 className="text-4xl font-bold mb-12">Nuestra carta</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { nombre: "Bife de Chorizo", desc: "500g, punto a elección, chimichurri de la casa", precio: "$8.500" },
            { nombre: "Entraña Premium", desc: "Corte fino, marinado 24hs, guarnición incluida", precio: "$7.200" },
            { nombre: "Costillar al asador", desc: "Para compartir, cocción lenta 4 horas", precio: "$18.000" },
            { nombre: "Lomo Wellington", desc: "Con masa hojaldrada, salsa de hongos", precio: "$11.500" },
          ].map((item) => (
            <div key={item.nombre} className="border border-stone-800 p-6 hover:border-amber-500 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-lg">{item.nombre}</h3>
                <span className="text-amber-500 font-bold">{item.precio}</span>
              </div>
              <p className="text-stone-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RESERVAS */}
      <section id="reservas" className="px-8 py-24 max-w-2xl mx-auto">
        <p className="text-amber-500 text-xs tracking-[6px] uppercase mb-2">Asegurá tu lugar</p>
        <h2 className="text-4xl font-bold mb-12">Reservar mesa</h2>
        <div className="flex flex-col gap-4">
          <input className="bg-stone-900 border border-stone-700 px-4 py-3 text-stone-100 focus:border-amber-500 outline-none" placeholder="Tu nombre" />
          <input className="bg-stone-900 border border-stone-700 px-4 py-3 text-stone-100 focus:border-amber-500 outline-none" placeholder="Teléfono o email" type="email" />
          <div className="grid grid-cols-2 gap-4">
            <input className="bg-stone-900 border border-stone-700 px-4 py-3 text-stone-100 focus:border-amber-500 outline-none" placeholder="Fecha" type="date" />
            <select className="bg-stone-900 border border-stone-700 px-4 py-3 text-stone-400 focus:border-amber-500 outline-none">
              <option>2 personas</option>
              <option>3-4 personas</option>
              <option>5-6 personas</option>
              <option>+6 personas</option>
            </select>
          </div>
          <button className="bg-amber-500 text-stone-950 py-3 font-semibold hover:bg-amber-400 transition-colors mt-2">
            Confirmar reserva
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-stone-800 px-8 py-8 text-center text-stone-600 text-sm">
        <p className="text-amber-500 font-bold tracking-widest mb-2">LA BRASERÍA</p>
        <p>Av. del Libertador 4200, Buenos Aires · Abierto todos los días 12hs–00hs</p>
      </footer>

    </main>
  )
}