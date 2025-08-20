export type Legend = {
  slug: string;
  nombre: string;
  apodo?: string;
  resumen: string;
  biografia: string;
  edad?: number;
  altura?: string;
  peso?: string;
  nacionalidad: string;
  fechaNacimiento: string;
  fechaFallecimiento?: string;
  logros: string[];
  especialidades: string[];
  coches: CarSpec[];
  influencia: string;
  relacionInitialD: string;
  curiosidades: string[];
  referencias?: { titulo: string; url: string }[];
};

export type CarSpec = {
  marca: string;
  modelo: string;
  chasis?: string;
  apodo?: string;
  motor?: string;
  potencia?: string;
  traccion?: string;
  transmision?: string;
  modificaciones?: string[];
  color?: string;
  año?: string;
  uso?: string;
};

export const legends: Legend[] = [
  {
    slug: "keiichi-tsuchiya",
    nombre: "Keiichi Tsuchiya",
    apodo: "Drift King",
    resumen:
      "Conocido como el 'Rey del Drift', Keiichi Tsuchiya es la figura más importante en la popularización del drifting moderno y una influencia directa en la creación de Initial D.",
    biografia: "Keiichi Tsuchiya nació el 30 de enero de 1956 en la prefectura de Gunma, Japón. Desde joven mostró un talento excepcional para la conducción, comenzando su carrera en el automovilismo a los 18 años. Su apodo 'Drift King' se ganó durante la década de 1980 cuando revolucionó la técnica del drifting en las carreteras de montaña de Japón, especialmente en el Monte Haruna (que inspiró el Monte Akina de Initial D).",
    edad: 68,
    altura: "1.73m",
    peso: "70kg",
    nacionalidad: "Japonés",
    fechaNacimiento: "30 de enero de 1956",
    especialidades: [
      "Drifting técnico",
      "Conducción en carreteras de montaña",
      "Análisis de conducción",
      "Desarrollo de técnicas de drift"
    ],
    coches: [
      {
        marca: "Toyota",
        modelo: "Sprinter Trueno GT-APEX",
        chasis: "AE86",
        apodo: "Hachi-Roku",
        motor: "4A-GEU",
        potencia: "130 CV",
        traccion: "Trasera",
        transmision: "Manual de 5 velocidades",
        color: "Blanco",
        año: "1986",
        uso: "Drifting y competición",
        modificaciones: [
          "Suspensión TRD",
          "Frenos de competición",
          "Neumáticos de drift",
          "Escape deportivo",
          "Sistema de refrigeración mejorado"
        ]
      },
      {
        marca: "Nissan",
        modelo: "Silvia",
        chasis: "S13",
        motor: "SR20DET",
        potencia: "200 CV",
        traccion: "Trasera",
        transmision: "Manual de 5 velocidades",
        color: "Azul",
        año: "1989",
        uso: "Competición profesional",
        modificaciones: [
          "Turbo mejorado",
          "Suspensión ajustable",
          "Frenos de competición",
          "Neumáticos slicks"
        ]
      }
    ],
    influencia: "Tsuchiya es considerado el padre del drifting moderno. Sus técnicas y filosofía de conducción han influido a generaciones de pilotos en todo el mundo. Su estilo se caracteriza por la precisión técnica, el control perfecto del coche y la capacidad de mantener el drift en las curvas más difíciles.",
    relacionInitialD: "Keiichi Tsuchiya es la inspiración directa para la creación de Initial D. El autor Shuichi Shigeno se basó en las técnicas y filosofía de Tsuchiya para crear el personaje de Takumi Fujiwara. El AE86 de Tsuchiya es el mismo modelo que conduce Takumi, y muchas de las técnicas mostradas en la serie están basadas en los métodos desarrollados por Tsuchiya. Además, Tsuchiya asesoró técnicamente la serie, asegurando que las técnicas de drifting mostradas fueran realistas y precisas.",
    curiosidades: [
      "Es el piloto que popularizó el término 'drift' en el automovilismo",
      "Participó en las 24 Horas de Le Mans en 1999",
      "Su AE86 es legendario por su manejo en el Monte Haruna",
      "Ha entrenado a numerosos pilotos profesionales",
      "Es autor de varios libros sobre técnicas de conducción",
      "Su estilo de drifting se caracteriza por la suavidad y precisión"
    ],
    logros: [
      "Popularizador del drift moderno en Japón",
      "Participación en 24 Horas de Le Mans",
      "Influencia directa en la creación de Initial D",
      "Desarrollo de técnicas de drifting que se usan hoy en día",
      "Formación de múltiples pilotos profesionales",
      "Autor de técnicas de conducción reconocidas mundialmente"
    ],
    referencias: [
      { titulo: "Keiichi Tsuchiya (Wikipedia)", url: "https://en.wikipedia.org/wiki/Keiichi_Tsuchiya" },
      { titulo: "Drift King - Keiichi Tsuchiya", url: "https://initiald.fandom.com/es/wiki/Keiichi_Tsuchiya" },
    ],
  },
  {
    slug: "kunimitsu-takahashi",
    nombre: "Kunimitsu Takahashi",
    apodo: "Samurái del Drift",
    resumen:
      "Pionero del automovilismo japonés y figura clave que influyó en generaciones de pilotos. Su estilo elegante y preciso sentó las bases de la cultura del grip y el drift en Japón.",
    biografia: "Kunimitsu Takahashi nació el 29 de enero de 1940 en Tokio, Japón. Comenzó su carrera en el motociclismo, convirtiéndose en el primer japonés en ganar un Gran Premio de motociclismo en 1961. Su transición al automovilismo en la década de 1970 marcó el inicio de una nueva era en el deporte motor japonés. Su estilo se caracterizaba por la precisión técnica y la elegancia, ganándose el apodo de 'Samurái del Drift' por su enfoque disciplinado y metódico.",
    edad: 84,
    altura: "1.75m",
    peso: "72kg",
    nacionalidad: "Japonés",
    fechaNacimiento: "29 de enero de 1940",
    fechaFallecimiento: "16 de marzo de 2022",
    especialidades: [
      "Conducción de precisión",
      "Técnicas de grip",
      "Desarrollo de coches de competición",
      "Formación de pilotos"
    ],
    coches: [
      {
        marca: "Nissan",
        modelo: "Skyline GT-R",
        chasis: "KPGC10",
        apodo: "Hakosuka",
        motor: "S20",
        potencia: "160 CV",
        traccion: "Trasera",
        transmision: "Manual de 5 velocidades",
        color: "Blanco",
        año: "1970",
        uso: "Competición y desarrollo",
        modificaciones: [
          "Motor de competición",
          "Suspensión ajustable",
          "Frenos de competición",
          "Neumáticos de competición",
          "Carrocería ligera"
        ]
      },
      {
        marca: "Honda",
        modelo: "NSX",
        chasis: "NA1",
        motor: "C30A",
        potencia: "270 CV",
        traccion: "Trasera",
        transmision: "Manual de 5 velocidades",
        color: "Rojo",
        año: "1990",
        uso: "Competición y demostración",
        modificaciones: [
          "Suspensión de competición",
          "Frenos de competición",
          "Neumáticos slicks",
          "Alerón trasero",
          "Kit de carrocería"
        ]
      }
    ],
    influencia: "Takahashi es considerado el padre del automovilismo japonés moderno. Su enfoque en la precisión técnica y la disciplina sentó las bases para la cultura del grip y el drift que se desarrollaría en las décadas siguientes. Su estilo elegante y metódico influyó profundamente en la filosofía de conducción japonesa.",
    relacionInitialD: "Aunque Kunimitsu Takahashi no aparece directamente en Initial D, su influencia es fundamental en la filosofía de conducción mostrada en la serie. Su enfoque en la precisión técnica y la disciplina se refleja en personajes como Ryosuke Takahashi, quien comparte su apellido y filosofía de conducción. El respeto por la técnica y la importancia de la preparación que se muestra en Initial D son conceptos que Takahashi ayudó a establecer en la cultura automovilística japonesa.",
    curiosidades: [
      "Fue el primer japonés en ganar un Gran Premio de motociclismo",
      "Fundó Team Kunimitsu que compite en Super GT",
      "Su estilo de conducción se caracterizaba por la elegancia y precisión",
      "Influenció a numerosos pilotos japoneses",
      "Fue mentor de muchos pilotos jóvenes",
      "Su filosofía de conducción se basa en la disciplina y el respeto"
    ],
    logros: [
      "Primer japonés en ganar un Gran Premio de motociclismo (1961)",
      "Fundador de Team Kunimitsu (Super GT)",
      "Pionero del automovilismo japonés moderno",
      "Referente técnico para la cultura del grip y el drift",
      "Formador de múltiples generaciones de pilotos",
      "Establecimiento de estándares de conducción en Japón"
    ],
    referencias: [
      { titulo: "Kunimitsu Takahashi (Wikipedia)", url: "https://en.wikipedia.org/wiki/Kunimitsu_Takahashi" },
      { titulo: "Samurái del Drift", url: "https://initiald.fandom.com/es/wiki/Kunimitsu_Takahashi" },
    ],
  },
];

export const getLegendBySlug = (slug: string) => legends.find((l) => l.slug === slug);


