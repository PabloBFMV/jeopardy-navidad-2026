// =====================================================================
//  JEOPARDY NAVIDEÑO 2026 — PREGUNTAS
//  Este es el único archivo que tienes que editar.
//
//  Cada pregunta:
//    question:    el texto de la pregunta
//    options:     3 respuestas. ¡LA PRIMERA SIEMPRE ES LA CORRECTA!
//                 (el juego las revuelve al mostrarlas)
//    video:       de dónde sale el meme (opcional, puede ser null)
//                   YouTube:  { youtube: "dQw4w9WgXcQ", start: 42, end: 55 }
//                   Local:    { file: "videos/adame.mp4", start: 3, end: 12 }
//                   GIF:      { file: "https://media.tenor.com/....mp4", loop: true }
//                   Imagen:   { image: "img/foto.jpg" }
//                 start/end en segundos, opcionales.
//    dailyDouble: true  → "¡Doble o Nada!" (el equipo apuesta). Opcional.
//
//  El ID de YouTube es lo que va después de "watch?v=" en el link.
//  Las preguntas van en orden de valor: 200, 400, 600, 800, 1000.
// =====================================================================

const GAME_DATA = {
  title: "Navidad Sánchez Hernández/Hermosillo Pérez/Chacón Alanis 2026",
  homeTitle: "Navidad Sánchez Hernández/Hermosillo Pérez/Chacón Alanis 2026",
  values: [200, 400, 600, 800, 1000],

  categories: [
    {
      name: "Alfredo Adame",
      questions: [
        {
          // Luisito Rey Show, enero 2024
          question: "¿Con quién confundió Alfredo Adame a su exnovia Magaly Chávez?",
          options: ["Goku", "Pikachu", "Naruto"],
          video: { youtube: "GaEkRzE5pDQ", start: 718 }, // 11:58
        },
        {
          question: "¿A quién le dijo Adame \"¡Quítate, perra!\" en pleno programa matutino?",
          options: ["Andrea Legarreta", "Galilea Montijo", "Magaly Chávez"],
          video: { youtube: "oZexDdQYSL8" }, // Hoy, 1999
        },
        {
          question: "Menciona uno de los consejos de Alfredo Adame para verse joven",
          options: ["Tonayán del Oxxo", "WD-40", "Leche de burra"],
          video: { youtube: "TadJhm6nAVM" },
        },
        {
          // "Ojalá pase por 50 más"
          question: "¿Qué le deseó Alfredo Adame a Andrea Legarreta cuando le dijeron que estaba pasando por malos momentos?",
          options: ["Que se queme en leña verde en el infierno", "Que se la lleve el Chupacabras y no la devuelva", "Que le caiga un piano encima, con todo y pianista"],
          video: { youtube: "F8UkYC2b1LA", start: 45 },
        },
        {
          // 3 recomendaciones a Carlos Trejo
          question: "¿Cuál es uno de los 3 consejos que Alfredo Adame le dio a Carlos Trejo?",
          options: ["Que te perfumes", "Que seas más hombre", "Que te mueras"],
          video: { youtube: "rJKvBAC8vzE", start: 4602 }, // 1:16:42
        },
      ],
    },
    {
      name: "Presidentes",
      questions: [
        {
          // Elección 2006
          question: "¿Qué presidente dijo \"haiga sido como haiga sido\"?",
          options: ["Felipe Calderón", "Vicente Fox", "Enrique Peña Nieto"],
          video: { youtube: "1aCs2oo-DYs", start: 114 }, // 1:54
        },
        {
          // Primer debate presidencial, 22 de abril de 2018
          question: "En el debate de 2018, ¿qué propuso El Bronco para los funcionarios que roben?",
          options: ["Mocharles la mano", "Encerrarlos en las Islas Marías", "Ponerlos a barrer el Zócalo"],
          video: { youtube: "9q84tMRNG88" },
        },
        {
          // Último Grito, 15 de septiembre de 2018
          question: "En su último Grito, ¿qué intentó hacer Peña Nieto con las manos?",
          options: ["Un corazón", "La señal de amor y paz", "Un pulgar arriba"],
          video: { file: "https://media.tenor.com/ds3AJk1N1QEAAAPo/pe%C3%B1a-love.mp4", loop: true }, // GIF de Tenor
        },
        {
          question: "Peña Nieto dijo que estaba a un minuto de aterrizar... \"no, menos, como a...\"",
          options: ["Cinco minutos", "Treinta segundos", "Diez segundos"],
          video: { youtube: "WvnUYkHN2qA" },
        },
        {
          question: "¿Qué dos ciudades confundió Peña Nieto con estados?",
          options: ["León y Lagos de Moreno", "Monterrey y Saltillo", "Cancún y Acapulco"],
          video: { youtube: "TcneyYxE5EY", start: 25 },
        },
      ],
    },
    {
      name: "Rosa de Guadalupe",
      questions: [
        {
          // Capítulo "Un corazón no tiene color" (temporada 9)
          question: "¿Qué dijo el papá al ver por primera vez a su bebé?",
          options: ["\"¿Negro? ¿Mi hijo es negro?\"", "\"¿Güero? ¿Mi hijo es güero?\"", "\"¿Pelón? ¿Mi hijo es pelón?\""],
          video: { youtube: "K1GhBfCG0F8" },
        },
        {
          question: "Completa la frase: \"No hay duda, eres...\"",
          options: ["Emo", "Gótico", "Darketo"],
          video: { youtube: "Yk_gFkUu5Bg", start: 30 },
        },
        {
          question: "Completa la frase: \"No somos emos, sólo somos...\"",
          options: ["Diferentes", "Incomprendidos", "Artistas"],
          video: { youtube: "IySKxzaTinc", start: 13 },
        },
        {
          question: "Completa la frase: \"Hija, ¿eres...?\"",
          options: ["Lesbiana", "Emo", "Vegana"],
          video: { youtube: "MXJzPfKGYSQ" },
        },
        {
          // La abuela ve a su nieta disfrazada de Blancanieves
          question: "¿Cómo le dijo la abuela a su nieta morena disfrazada de Blancanieves?",
          options: ["Negranieves", "Blancanoches", "La Morenita del Bosque"],
          video: { youtube: "sMlhi-tr9gs", start: 9 },
        },
      ],
    },
    {
      name: "Noticieros",
      questions: [
        {
          // Febrero 2011, entrevista por la película "The Rite"
          question: "¿A qué actor le preguntó López Dóriga \"Juay de rito?\"",
          options: ["Anthony Hopkins", "Robert De Niro", "Al Pacino"],
          video: { youtube: "QxJN6q1GRiw", start: 10 },
        },
        {
          question: "¿Qué le pasó a Lolita Ayala en pleno noticiero?",
          options: ["Se le atoró una flema", "Se quedó dormida", "Se le cayó la peluca"],
          video: { youtube: "eUjv0XF1jy4" },
        },
        {
          // Marcos Martínez Soriano, 2015
          question: "En el meme de \"Avísenme\", ¿qué le pasó al conductor?",
          options: ["Siguió hablando sin saber que estaba al aire", "Se le olvidó la noticia que iba a leer", "Se le fue la luz al estudio"],
          video: { youtube: "D3pMV5e_g04" },
        },
        {
          // Después de una entrevista con un hombre con hipertricosis
          question: "¿Qué dijo Danielle Dithurbide, sin saber que seguía al aire, después de entrevistar a un hombre con hipertricosis?",
          options: ["\"No, qué cabrón\"", "\"Qué bárbaro, ¿no?\"", "\"Pobrecito señor\""],
          video: { youtube: "6Coug-IzG-k" },
        },
        {
          // Lo trolearon en los saludos de los televidentes
          question: "Leyendo comentarios de los televidentes, ¿a qué familia le mandó saludos el conductor?",
          options: ["Familia Ledezma Madas", "Familia Rosas Pinto", "Familia Garza Pérez"],
          video: { youtube: "DrA0VfhpnTY" },
        },
      ],
    },
    {
      name: "TV Mexicana",
      questions: [
        {
          // Ventaneando, anuncio en vivo de Hellmann's
          question: "Anunciando mayonesa Hellmann's en vivo, ¿qué marca dijo Pedro Sola?",
          options: ["McCormick", "Kraft", "La Costeña"],
          video: { youtube: "mUf2vTaRolI" },
        },
        {
          // Sopa de Videos (Cámara Infraganti), 1995
          question: "¿Qué canción bailaba la botarga del Cacahuatazo antes de caerse?",
          options: ["El Ratón Vaquero", "La Macarena", "Payaso de Rodeo"],
          video: { youtube: "glaFn_mdqdQ" },
        },
        {
          // Ventaneando
          question: "¿Qué se tragó Pedro Sola en vivo junto con su café?",
          options: ["Una mosca de panteón", "Una cucaracha", "Un arete de Pati Chapoy"],
          video: { youtube: "DJWii5hB3tI" },
        },
        {
          // 16 de marzo de 2008
          question: "¿Quién detuvo la pelea de punks vs emos en 2008?",
          options: ["Un grupo de Hare Krishna", "Los granaderos", "Un mariachi"],
          video: { youtube: "rwFDXYmbqnQ", start: 109 }, // 1:49,
        },
        {
          // "Masturbante"
          question: "¿Qué estaba enseñando a hacer Galilea Montijo cuando tuvo su famoso error de palabra?",
          options: ["Un turbante", "Una trenza", "Un chongo"],
          video: { youtube: "nVcU3DyZuik" },
        },
      ],
    },
    {
      name: "Entrevistas",
      questions: [
        {
          // "Las aventuras del trapo"
          question: "¿Qué quería el señor que te comieras antes de ponerse a cantar en esta famosa entrevista?",
          options: ["Un pan", "Unos tacos", "Un Gansito"],
          video: { youtube: "bH9bSyIE8_8", start: 50 },
        },
        {
          question: "¿Qué tiene este señor en una parada de tránsito?",
          options: ["Miedo", "Prisa", "Hambre"],
          video: { youtube: "p7zevPed3Ss" },
        },
        {
          question: "¿Cuánto dinero le robaron al señor borracho conocido como \"El Canaca\"?",
          options: ["50 mil pesos", "500 pesos", "5 millones de pesos"],
          video: { youtube: "Df5NJymyR8Q", start: 6 },
        },
        {
          // Show de la barandilla
          question: "¿Qué le pide este señor borracho a su mamá?",
          options: ["Unos lonches", "Las llaves del carro", "Otra cerveza"],
          video: { youtube: "tRfaK9-1o7o" },
        },
        {
          question: "Este entrevistador se cae de una \"píldora\". ¿Qué es realmente?",
          options: ["Un montón de tierra", "Una duna de arena", "Un tope"],
          video: { youtube: "lZ5-vSDaGTc" },
        },
      ],
    },
  ],

  // Jeopardy Final: cada equipo apuesta en secreto antes de ver la pregunta.
  final: {
    category: "Comentarios de YouTube",
    question: "Según un famoso comentario de YouTube, ¿qué es Cepillín?",
    options: ["Naco y estúpido", "Un genio incomprendido", "El rey de las fiestas infantiles"],
    video: { image: "img/nacoyestupido.jpg" },
  },
};
