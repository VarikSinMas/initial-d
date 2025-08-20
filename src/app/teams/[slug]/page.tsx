import { getTeamBySlug } from "@/data/teams";
import { notFound } from "next/navigation";
import Image from "next/image";

export default function TeamPage({ params }: { params: { slug: string } }) {
  const team = getTeamBySlug(params.slug);

  if (!team) {
    notFound();
  }

  return (
    <div className="space-y-8">
      {/* Team Header */}
      <div className="team-header">
        <h1 className="team-name">{team.nombre}</h1>
        <div className="team-zone">{team.zona}</div>
        <p className="team-description">{team.descripcion}</p>
        {team.historia && (
          <div className="mt-6">
            <h3 className="text-2xl font-bold text-white mb-3">Historia</h3>
            <p className="text-white/80 leading-relaxed">{team.historia}</p>
          </div>
        )}
        {team.filosofia && (
          <div className="mt-6">
            <h3 className="text-2xl font-bold text-white mb-3">Filosofía</h3>
            <p className="text-white/80 leading-relaxed">{team.filosofia}</p>
          </div>
        )}
      </div>

      {/* Team Members */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold text-white text-center mb-8">
          Miembros del Equipo
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {team.miembros.map((member, index) => (
            <div key={index} className="driver-card">
              {/* Driver Header */}
              <div className="driver-header">
                <div className="driver-avatar">
                  <div className="w-full h-full bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-2xl text-white font-black">
                    {member.nombre.charAt(0)}
                  </div>
                </div>
                <div className="driver-info">
                  <h3 className="text-2xl font-bold text-white mb-2">{member.nombre}</h3>
                  {member.apodo && (
                    <div className="text-red-400 font-semibold text-lg mb-1">"{member.apodo}"</div>
                  )}
                  {member.rol && (
                    <div className="driver-role">{member.rol}</div>
                  )}
                </div>
              </div>

              {/* Driver Details Grid */}
              <div className="driver-details">
                {member.edad && (
                  <div className="driver-detail">
                    <span className="label">Edad</span>
                    <span className="value">{member.edad} años</span>
                  </div>
                )}
                {member.altura && (
                  <div className="driver-detail">
                    <span className="label">Altura</span>
                    <span className="value">{member.altura}</span>
                  </div>
                )}
                {member.peso && (
                  <div className="driver-detail">
                    <span className="label">Peso</span>
                    <span className="value">{member.peso}</span>
                  </div>
                )}
                {member.especialidad && (
                  <div className="driver-detail">
                    <span className="label">Especialidad</span>
                    <span className="value">{member.especialidad}</span>
                  </div>
                )}
                {member.estilo && (
                  <div className="driver-detail">
                    <span className="label">Estilo</span>
                    <span className="value">{member.estilo}</span>
                  </div>
                )}
              </div>

              {/* Car Specifications */}
              {member.coche && (
                <div className="car-specs">
                  <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                    <span className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      🚗
                    </span>
                    {member.coche.marca} {member.coche.modelo}
                    {member.coche.apodo && (
                      <span className="text-red-400 text-lg ml-2">"{member.coche.apodo}"</span>
                    )}
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {member.coche.motor && (
                      <div className="spec-item">
                        <span className="spec-label">Motor</span>
                        <span className="spec-value">{member.coche.motor}</span>
                      </div>
                    )}
                    {member.coche.potencia && (
                      <div className="spec-item">
                        <span className="spec-label">Potencia</span>
                        <span className="spec-value">{member.coche.potencia}</span>
                      </div>
                    )}
                    {member.coche.traccion && (
                      <div className="spec-item">
                        <span className="spec-label">Tracción</span>
                        <span className="spec-value">{member.coche.traccion}</span>
                      </div>
                    )}
                    {member.coche.transmision && (
                      <div className="spec-item">
                        <span className="spec-label">Transmisión</span>
                        <span className="spec-value">{member.coche.transmision}</span>
                      </div>
                    )}
                    {member.coche.color && (
                      <div className="spec-item">
                        <span className="spec-label">Color</span>
                        <span className="spec-value">{member.coche.color}</span>
                      </div>
                    )}
                    {member.coche.año && (
                      <div className="spec-item">
                        <span className="spec-label">Año</span>
                        <span className="spec-value">{member.coche.año}</span>
                      </div>
                    )}
                  </div>

                  {member.coche.modificaciones && member.coche.modificaciones.length > 0 && (
                    <div className="mt-4">
                      <h5 className="text-lg font-bold text-white mb-3">Modificaciones</h5>
                      <div className="flex flex-wrap gap-2">
                        {member.coche.modificaciones.map((mod, modIndex) => (
                          <span 
                            key={modIndex}
                            className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm font-medium border border-red-500/30"
                          >
                            {mod}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Driver Biography */}
              {member.biografia && (
                <div className="driver-bio">
                  <h4 className="text-lg font-bold text-white mb-3">Biografía</h4>
                  <p>{member.biografia}</p>
                </div>
              )}

              {/* Driver Personality */}
              {member.personalidad && (
                <div className="px-8 pb-6">
                  <h4 className="text-lg font-bold text-white mb-3">Personalidad</h4>
                  <p className="text-white/80 leading-relaxed">{member.personalidad}</p>
                </div>
              )}

              {/* Driver Role in Series */}
              {member.papelEnSerie && (
                <div className="px-8 pb-6">
                  <h4 className="text-lg font-bold text-white mb-3">Papel en la Serie</h4>
                  <p className="text-white/80 leading-relaxed">{member.papelEnSerie}</p>
                </div>
              )}

              {/* Driver Trajectory */}
              {member.trayectoria && (
                <div className="px-8 pb-6">
                  <h4 className="text-lg font-bold text-white mb-3">Trayectoria</h4>
                  <p className="text-white/80 leading-relaxed">{member.trayectoria}</p>
                </div>
              )}

              {/* Driver Achievements */}
              {member.logros && member.logros.length > 0 && (
                <div className="px-8 pb-6">
                  <h4 className="text-lg font-bold text-white mb-3">Logros Destacados</h4>
                  <ul className="space-y-2">
                    {member.logros.map((logro, logroIndex) => (
                      <li key={logroIndex} className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-white/80">{logro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Driver Curiosities */}
              {member.curiosidades && member.curiosidades.length > 0 && (
                <div className="px-8 pb-6">
                  <h4 className="text-lg font-bold text-white mb-3">Curiosidades</h4>
                  <ul className="space-y-2">
                    {member.curiosidades.map((curiosidad, curiosidadIndex) => (
                      <li key={curiosidadIndex} className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-white/80">{curiosidad}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* References */}
      {team.referencias && team.referencias.length > 0 && (
        <div className="mt-12 p-6 bg-black/20 rounded-2xl border border-red-500/20">
          <h3 className="text-xl font-bold text-white mb-4">Referencias</h3>
          <div className="space-y-2">
            {team.referencias.map((ref, index) => (
              <a
                key={index}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-red-400 hover:text-red-300 transition-colors duration-300"
              >
                {ref.titulo} →
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


