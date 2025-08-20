import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="space-y-20 max-w-7xl mx-auto">
      <Hero />
      
      {/* Equipos Section */}
      <section id="equipos" className="space-y-12">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6 text-shadow">
            Explora los Equipos
          </h2>
          <p className="text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed font-medium">
            Sumérgete en la historia de los equipos más legendarios del drifting japonés. 
            Cada uno tiene su propia historia, zona y estilo único.
          </p>
        </div>
        
        {/* Enhanced feature cards with spectacular design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div className="interactive-card group hover-lift">
            <div className="card-content text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-3xl mb-8 flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                <div className="w-8 h-8 bg-white rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-red-400 transition-colors duration-300">Equipos Legendarios</h3>
              <p className="text-white/80 leading-relaxed text-lg mb-6">
                Descubre los equipos que marcaron una época en el mundo del drifting, 
                desde Project D hasta los equipos locales más influyentes.
              </p>
              <div className="w-full h-1 bg-gradient-to-r from-red-500/30 to-red-600/30 rounded-full group-hover:from-red-500 group-hover:to-red-600 transition-all duration-500"></div>
            </div>
          </div>
          
          <div className="interactive-card group hover-lift">
            <div className="card-content text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-black rounded-3xl mb-8 flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
                <div className="w-8 h-8 bg-white rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-red-400 transition-colors duration-300">Zonas de Drift</h3>
              <p className="text-white/80 leading-relaxed text-lg mb-6">
                Explora las rutas de montaña más famosas donde se forjaron las leyendas. 
                Cada zona tiene su propio carácter y desafíos únicos.
              </p>
              <div className="w-full h-1 bg-gradient-to-r from-red-500/30 to-red-600/30 rounded-full group-hover:from-red-500 group-hover:to-red-600 transition-all duration-500"></div>
            </div>
          </div>
          
          <div className="interactive-card group hover-lift">
            <div className="card-content text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-black to-red-500 rounded-3xl mb-8 flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                <div className="w-8 h-8 bg-white rounded-full"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-red-400 transition-colors duration-300">Miembros Destacados</h3>
              <p className="text-white/80 leading-relaxed text-lg mb-6">
                Conoce a los pilotos, mecánicos y estrategas que formaron parte de estos 
                equipos legendarios y sus contribuciones al deporte.
              </p>
              <div className="w-full h-1 bg-gradient-to-r from-red-500/30 to-red-600/30 rounded-full group-hover:from-red-500 group-hover:to-red-600 transition-all duration-500"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Personajes Principales Section */}
      <section id="personajes" className="space-y-12">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6 text-shadow">
            Personajes Principales
          </h2>
          <p className="text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed font-medium">
            Los protagonistas que definieron la historia de Initial D y revolucionaron 
            el mundo del drifting en Japón.
          </p>
        </div>
        
        {/* Spectacular main characters grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="interactive-card group hover-lift">
            <div className="card-content">
              <div className="flex items-start gap-8">
                <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <div className="w-8 h-8 bg-white rounded-full"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-3 text-white group-hover:text-red-400 transition-colors duration-300">Takumi Fujiwara</h3>
                  <p className="text-white/80 leading-relaxed text-lg mb-6">
                    El protagonista absoluto de Initial D. Hijo de Bunta Fujiwara, repartidor de tofu que se convierte en 
                    leyenda del drifting con su Toyota AE86 Trueno. Su técnica es completamente natural e instintiva, 
                    aprendida durante años de repartir tofu en el Monte Akina.
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      Protagonista
                    </span>
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      AE86 Trueno
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="interactive-card group hover-lift">
            <div className="card-content">
              <div className="flex items-start gap-8">
                <div className="w-24 h-24 bg-gradient-to-br from-red-600 to-black rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
                  <div className="w-8 h-8 bg-white rounded-full"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-3 text-white group-hover:text-red-400 transition-colors duration-300">Keisuke Takahashi</h3>
                  <p className="text-white/80 leading-relaxed text-lg mb-6">
                    El líder de Project D y piloto del Mazda RX-7 FD3S. Hermano mayor de Ryosuke, 
                    especialista en subidas con un estilo agresivo y directo. Su rivalidad con Takumi 
                    es fundamental para el desarrollo de ambos personajes.
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      Líder
                    </span>
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      RX-7 FD3S
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="interactive-card group hover-lift">
            <div className="card-content">
              <div className="flex items-start gap-8">
                <div className="w-24 h-24 bg-gradient-to-br from-black to-red-500 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <div className="w-8 h-8 bg-white rounded-full"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-3 text-white group-hover:text-red-400 transition-colors duration-300">Ryosuke Takahashi</h3>
                  <p className="text-white/80 leading-relaxed text-lg mb-6">
                    El cerebro del Project D y estratega brillante. Piloto del Mazda RX-7 FC3S, 
                    estudió medicina y es un genio del análisis de datos. Su enfoque metódico y 
                    analítico contrasta con el estilo instintivo de Takumi.
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      Estratega
                    </span>
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      RX-7 FC3S
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="interactive-card group hover-lift">
            <div className="card-content">
              <div className="flex items-start gap-8">
                <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-black rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
                  <div className="w-8 h-8 bg-white rounded-full"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-3 text-white group-hover:text-red-400 transition-colors duration-300">Bunta Fujiwara</h3>
                  <p className="text-white/80 leading-relaxed text-lg mb-6">
                    El padre de Takumi y propietario de la tienda de tofu. Ex-piloto legendario 
                    conocido como "El Fantasma del Monte Akina". Entrena a su hijo de manera indirecta 
                    durante años de repartir tofu en condiciones adversas.
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      Mentor
                    </span>
                      <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      Ex-Piloto
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leyendas Section */}
      <section id="leyendas" className="space-y-12">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6 text-shadow">
            Leyendas del Drifting
          </h2>
          <p className="text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed font-medium">
            Los maestros que cimentaron la técnica y filosofía del drift. 
            Sus enseñanzas siguen influyendo a las nuevas generaciones.
          </p>
        </div>
        
        {/* Enhanced legend cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="interactive-card group hover-lift">
            <div className="card-content">
              <div className="flex items-start gap-8">
                <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <div className="w-8 h-8 bg-white rounded-full"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-3 text-white group-hover:text-red-400 transition-colors duration-300">Keiichi Tsuchiya</h3>
                  <p className="text-white/80 leading-relaxed text-lg mb-6">
                    Conocido como el "Drift King", Tsuchiya es la figura más importante en la popularización del drifting moderno. 
                    Nacido en 1956 en Gunma, revolucionó la técnica del drifting en las carreteras de montaña de Japón durante 
                    la década de 1980, especialmente en el Monte Haruna que inspiró el Monte Akina de Initial D.
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      Drift King
                    </span>
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      Monte Haruna
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="interactive-card group hover-lift">
            <div className="card-content">
              <div className="flex items-start gap-8">
                <div className="w-24 h-24 bg-gradient-to-br from-red-600 to-black rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
                  <div className="w-8 h-8 bg-white rounded-full"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-3 text-white group-hover:text-red-400 transition-colors duration-300">Kunimitsu Takahashi</h3>
                  <p className="text-white/80 leading-relaxed text-lg mb-6">
                    El "Samurái del Drift" que combinó la precisión técnica con la elegancia japonesa. 
                    Piloto legendario que estableció estándares de estilo y técnica en el drifting. 
                    Su influencia en la cultura del drift japonés es comparable a la de Tsuchiya, 
                    creando un legado que perdura hasta hoy.
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      Samurái
                    </span>
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      Estilo
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
