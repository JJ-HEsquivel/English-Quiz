(function () {
  function assignText(row, text, key) {
    return Object.assign({}, row, { [key]: text });
  }

  var original = window.QUIZ_EXAMS.mesa;
  var banks = [
    { A: "Computadora cuántica", B: "Internet de las cosas", C: "Robótica", D: "5G", E: "Cadena de bloques" },
    { A: "desarrolladores", B: "sensores de visión", C: "Python", D: "locomoción con patas", E: "C++" }
  ];
  var fill = [
    "Es una tecnología de redes inalámbricas que cambia la forma en que las personas viven y trabajan. _____",
    "Describe la red de objetos físicos. _____",
    "Realiza múltiples operaciones simultáneas y elimina el efecto túnel que limita la programación actual a escala nanométrica. _____",
    "Cada bloque de la cadena contiene varias transacciones. _____",
    "El objetivo del campo de la _____ es crear máquinas inteligentes que puedan ayudar a los seres humanos de diversas maneras.",
    "La _____ requiere más motores para realizar un movimiento. Es adecuada tanto para terrenos accidentados como lisos, donde la superficie es irregular o demasiado lisa.",
    "Los _____ de un robot le permiten recopilar información sobre su entorno.",
    "La mayoría de los _____ usan el lenguaje de scripts PHP para añadir funciones que HTML no puede manejar o para interactuar con MySQL.",
    "_____ se usa comúnmente en computación científica, minería de datos y aprendizaje automático. interactuar con MySQL.",
    "_____ se usa comúnmente en computación científica, minería de datos y aprendizaje automático."
  ];
  var mc = [
    ["La ingeniería de software se introdujo principalmente para abordar:", "La necesidad de computadoras más rápidas", "Los problemas de proyectos de software de baja calidad que excedían los plazos y presupuestos", "La creación de videojuegos", "Los problemas de fabricación de hardware"],
    ["¿Cuál de los siguientes NO es un tipo de ingeniería de software mencionado en el texto?", "Ingeniería de software operativa", "Ingeniería de software de transición", "Ingeniería de software creativa", "Mantenimiento de ingeniería de software"],
    ["¿Cómo se llama un lenguaje de programación más cercano al lenguaje máquina y con poca abstracción?", "Lenguaje de alto nivel", "Lenguaje de marcado", "Lenguaje de bajo nivel", "Lenguaje natural"],
    ["¿Qué lenguaje se describe como el «rey de los lenguajes de programación» y lo utiliza aproximadamente el 80 % de los desarrolladores?", "Java", "C++", "Python", "JavaScript"],
    ["La principal diferencia entre un compilador y un intérprete es:", "Los compiladores son más rápidos que los intérpretes", "Los compiladores convierten todo el programa de una vez, mientras que los intérpretes traducen línea por línea", "Los intérpretes se usan solo para el desarrollo web", "Los compiladores se escriben en lenguajes de bajo nivel"],
    ["Según el texto, ¿qué tipo de IA puede superar la prueba de Turing?", "IA reactiva", "IA de memoria limitada", "IA de teoría de la mente", "IA autoconsciente"],
    ["¿En qué tres tipos se puede dividir el aprendizaje automático?", "Simple, complejo y neuronal", "Supervisado, no supervisado y por refuerzo", "Básico, intermedio y avanzado", "Lineal, exponencial y logarítmico"],
    ["¿Qué tecnología utiliza cúbits en lugar de bits tradicionales?", "Inteligencia artificial", "Cadena de bloques", "Computación cuántica", "Computación en la nube"],
    ["¿Qué significa IoT?", "Internet de la tecnología", "Internet de las cosas", "Tecnología operativa integrada", "Comercio internacional en línea"],
    ["¿Cuál de las siguientes es una característica de la automatización robótica de procesos (RPA)?", "Requiere robots humanoides físicos", "Es automatización sin scripts ni código", "Puede reproducir funciones cognitivas humanas", "Posee habilidades de pensamiento lógico"],
    ["El término «robot» proviene de una palabra checa que significa:", "Máquina", "Trabajador", "Esclavitud o trabajo forzado", "Ayudante"],
    ["Según el texto, ¿cuál de los siguientes NO es un componente de los robots?", "Sensores", "Actuadores", "Sistemas de control", "Conexión a Internet"],
    ["HTML es un ejemplo de:", "Un lenguaje de programación", "Un lenguaje de marcado", "Un lenguaje de bajo nivel", "Un lenguaje máquina"],
    ["La función principal de un cortafuegos es:", "Aumentar la velocidad de Internet", "Actuar como barrera de protección entre redes", "Almacenar datos", "Escribir código"],
    ["Según el texto, ¿qué afirmación sobre la tecnología 5G es VERDADERA?", "Utiliza la misma infraestructura que 4G", "Ofrece menor latencia que 4G", "Los dispositivos 4G actuales se pueden actualizar a 5G", "Será menos costosa que 4G"],
    ["La computación en el borde se diferencia de la computación en la nube porque:", "Es más costosa", "Procesa los datos más cerca de su fuente", "Requiere más ancho de banda", "Es más lenta"],
    ["¿Cuál de las siguientes es una ventaja de la tecnología de cadena de bloques?", "Alta eficiencia energética", "Anonimato total", "Descentralización y transparencia", "Escalabilidad sencilla"],
    ["La realidad virtual (RV) se diferencia de la realidad aumentada (RA) porque:", "La RV es más barata", "La RV es más fácil de usar", "La RV crea un entorno completamente artificial", "La RV utiliza menos capacidad de procesamiento"],
    ["¿Qué lenguaje de programación es particularmente útil para la ciencia de datos y la computación estadística?", "C++", "Python", "SQL", "JavaScript"],
    ["El principal desafío que enfrenta actualmente la computación cuántica es:", "La falta de financiación", "La decoherencia y la corrección de errores", "La investigación insuficiente", "La falta de aplicaciones prácticas"]
  ];
  var reading = [
    "En el mundo actual, Internet y la tecnología digital son cada vez más indispensables en nuestra vida cotidiana. A medida que aumenta nuestra conexión, también aumentan los riesgos asociados con este estilo de vida hiperconectado. Los titulares recientes están llenos de historias de filtraciones masivas de datos, empresas que venden información personal y navegadores que espían las sesiones de los usuarios. Estos son solo algunos ejemplos de las nuevas amenazas de seguridad que requieren profesionales de ciberseguridad capacitados y bien preparados para contenerlas y eliminarlas.",
    "La ciberdelincuencia, incluido el robo de identidad y el fraude, preocupa cada vez más a personas de todo el mundo. Un estudio del Instituto Ponemon reveló que el 61 % de las pequeñas y medianas empresas sufrió algún tipo de ataque contra sus datos en 2017. Sin embargo, esto también significa que las oportunidades para expertos en ciberseguridad crecen rápidamente. La ciberseguridad, antes un área especializada dentro de la informática, ahora es un campo propio.",
    "La definición de ciberseguridad ha evolucionado con el tiempo. Al principio se refería a quienes administraban bases de datos sensibles y redes informáticas que contenían transacciones financieras o inteligencia militar. Sin embargo, con el crecimiento de la computación en la nube y móvil, y con el acceso cada vez más fácil a aplicaciones e información por Internet, la profesión se amplió para abarcar riesgos de seguridad más diversos. Las empresas dedicadas a videojuegos multijugador o aplicaciones de productividad basadas en navegadores ahora deben priorizar la seguridad de sus usuarios. Este cambio ha dado lugar a numerosas vacantes y salarios competitivos.",
    "Las instituciones educativas, desde las certificaciones del sector hasta los programas de doctorado, están desarrollando nuevos cursos y planes de estudio para satisfacer la demanda creciente de profesionales cualificados que conozcan los últimos avances en ciberseguridad. La ciberseguridad implica proteger sistemas, redes y programas frente a ataques digitales. Estos ataques suelen buscar acceder a información sensible, modificarla o destruirla, extorsionar mediante ransomware o interrumpir las operaciones normales de un negocio.",
    "Una ciberseguridad eficaz requiere varias capas de protección en computadoras, redes, programas y datos. En las organizaciones, un sistema de pasarela de gestión unificada de amenazas puede automatizar la integración entre productos y acelerar operaciones esenciales de seguridad, como la detección, la investigación y la remediación. Las personas, los procesos y la tecnología deben trabajar en conjunto para crear una defensa sólida frente a los ciberataques. Los usuarios deben comprender y seguir principios básicos de protección de datos y privacidad, como usar contraseñas seguras, ser cautelosos con los archivos adjuntos de correo y respaldar sus datos.",
    "Las organizaciones deben establecer marcos para gestionar tanto los intentos de ciberataque como los ataques exitosos. El marco de ciberseguridad del NIST es un modelo reconocido que orienta a las organizaciones para identificar ataques, proteger sistemas, detectar amenazas, responder a ellas y recuperarse de ataques exitosos. La tecnología cumple un papel crucial al proporcionar a organizaciones y personas las herramientas de seguridad informática necesarias para protegerse de los ciberataques. Entre las áreas clave de protección están los dispositivos finales, las redes y la nube, mediante tecnologías como cortafuegos de nueva generación, filtrado DNS, protección contra malware, software antivirus y soluciones de seguridad del correo electrónico.",
    "Proteger el ciberespacio es particularmente difícil debido a que los actores maliciosos pueden operar en todo el mundo, a las conexiones entre el ciberespacio y los sistemas físicos y a la dificultad de reducir las vulnerabilidades en redes informáticas complejas. Aplicar buenas prácticas de ciberseguridad es esencial para personas y organizaciones. Las prácticas básicas de higiene digital, como usar contraseñas seguras, actualizar el software, actuar con cautela ante enlaces sospechosos y activar la autenticación multifactor, mejoran considerablemente la seguridad en línea.",
    "Desarrollar y aplicar planes y procesos de ciberseguridad adaptados es crucial para que las entidades públicas y privadas protejan y mantengan sus operaciones. A medida que la tecnología de la información se integra más en la sociedad, crece el riesgo de incidentes informáticos a gran escala o de graves consecuencias que podrían interrumpir servicios esenciales. La CISA (Agencia de Ciberseguridad y Seguridad de Infraestructura) fortalece la seguridad y la resiliencia del ciberespacio ofreciendo servicios y recursos centrados en la resiliencia operativa, las prácticas de ciberseguridad y la gestión organizacional de dependencias externas.",
    "A nivel empresarial, la ciberseguridad es un componente clave de la gestión integral de riesgos, en particular de los riesgos informáticos. Entre las amenazas comunes están el ransomware, el malware, las estafas de phishing, el robo de datos y los ataques impulsados por IA. A medida que las amenazas se vuelven más sofisticadas y frecuentes, las organizaciones aumentan sus inversiones en prevención y mitigación. La Corporación Internacional de Datos (IDC) prevé que el gasto en seguridad alcance los 377 mil millones de dólares para 2028. La evolución de estas amenazas también ha impulsado el empleo en ciberseguridad. La Oficina de Estadísticas Laborales de Estados Unidos proyecta un crecimiento del 32 % en el empleo de analistas de seguridad de la información entre 2022 y 2032. Se estima que la ciberdelincuencia costará a la economía mundial 10,5 billones de dólares anuales para 2025. Los ciberdelincuentes aprovechan tecnologías como la computación en la nube y la web oscura para potenciar sus ataques. El índice de inteligencia de amenazas IBM X-Force 2025 indica que los actores sofisticados usan la web oscura para adquirir herramientas y recursos, demostrando niveles sin precedentes de coordinación, automatización y destreza."
  ];
  var tf = [
    "La ciberseguridad siempre se consideró un campo separado de la informática.",
    "Más del 60 % de las pequeñas y medianas empresas sufrió un ataque contra sus datos en 2017.",
    "La definición de ciberseguridad ha permanecido igual con el tiempo.",
    "El marco de ciberseguridad del NIST ayuda a las organizaciones a prevenir ciberataques, pero no facilita la recuperación.",
    "Se espera que la ciberdelincuencia cueste a la economía mundial más de 10 billones de dólares anuales para 2025."
  ];
  var gaps = [
    "Muchas empresas ya usan _____ impulsada por IA para detectar amenazas más rápidamente.",
    "Los piratas informáticos suelen aprovechar _____ de seguridad para acceder a datos privados.",
    "El auge de los estilos de vida _____ ha incrementado riesgos como el robo de identidad.",
    "Los gobiernos desarrollan _____ para orientar a las empresas sobre cómo gestionar ciberataques.",
    "Algunos ciberdelincuentes usan ransomware para _____ a sus víctimas y obtener dinero.",
    "La _____ de la computación en la nube ha ampliado los desafíos de ciberseguridad.",
    "Los ciberataques modernos son cada vez más _____ y difíciles de detectar.",
    "Invertir en la _____ de amenazas ayuda a reducir los daños por fallos de seguridad.",
    "La CISA se centra en mejorar la _____ de la infraestructura crítica.",
    "La _____ incluye actividades ilegales realizadas en línea, como el fraude y el robo de datos."
  ];
  window.MESA_ES = {
    mesa: Object.assign({}, original, {
      match: {
        a: ["Algoritmo", "Compilador", "Actuador", "Sensor", "Chatbot", "Cadena de bloques", "Cúbit", "Computación en el borde", "Cortafuegos", "Lenguaje de marcado"].map(function (term, i) {
          return assignText(original.match.a[i], term, "t");
        }),
        b: {
          A: "Un dispositivo que convierte energía en movimiento en los robots",
          B: "Un programa que traduce un lenguaje de alto nivel a código máquina",
          C: "Un dispositivo que mide magnitudes como la distancia o la velocidad",
          D: "Un dispositivo que mide magnitudes como la distancia o la velocidad",
          E: "Un registro digital de transacciones difícil de alterar",
          F: "Un agente conversacional que responde a preguntas de los usuarios",
          G: "El procesamiento informático de datos de sensores cerca de su fuente",
          H: "La unidad básica de información en la computación cuántica",
          I: "Una barrera de protección entre una red y las conexiones externas",
          J: "Un lenguaje que utiliza etiquetas para dar formato a archivos de texto y enlazarlos"
        }
      },
      fill: original.fill.map(function (box, i) {
        return { box: banks[i], items: box.items.map(function (row, j) { return assignText(row, fill[i * 5 + j], "q"); }) };
      }),
      mc: mc.map(function (row, i) { return Object.assign({}, original.mc[i], { q: row[0], o: row.slice(1) }); }),
      reading: {
        title: "Comprensión lectora",
        text: reading,
        tf: tf.map(function (row, i) { return assignText(original.reading.tf[i], row, "s"); }),
        words: { A: "ciberdelincuencia", B: "marcos", C: "resiliencia", D: "automatización", E: "vulnerabilidades", F: "sofisticados", G: "mitigación", H: "integración", I: "extorsionar", J: "hiperconectados" },
        gaps: gaps.map(function (row, i) { return assignText(original.reading.gaps[i], row, "q"); })
      }
    })
  };
})();

(function () {
  var original = window.MESA2;
  function choices(rows, translations) {
    return rows.map(function (row, i) { return [translations[i][0], translations[i].slice(1)].concat(row.slice(2)); });
  }

  var mc = [
    ["«Virtual» es real y «realidad» es lo que experimentamos como seres humanos, así que estos son los tipos", "realidad virtual inmersiva", "realidad que sumerge", "realidad de escenario virtual", "realidad en la nube"],
    ["El lenguaje de programación es fácil de aprender porque se integra con facilidad con los servicios web.", "Java", "Python", "SWIFT", "C++"],
    ["Pueden ser herramientas de cualquier tipo montadas en un robot y controladas por la computadora del robot.", "movimiento", "sensores", "mecánica", "efectores"],
    ["Las características de un sistema informático capaz de pensar, razonar y aprender se conocen como", "inteligencia de máquina", "inteligencia humana", "inteligencia artificial", "i[[nteligencia]] virtual"],
    ["La IA débil consiste en _____", "producir resultados que se considerarían un reflejo de inteligencia si[[ los produjera una persona.]]", "El estudio de las facultades mentales mediante modelos mentales implementados en una computadora", "La materialización de las capacidades intelectuales humanas en una computadora", "Todas las anteriores"],
    ["¿Cómo se conoce la rama de la tecnología que estudia dimensiones de proporciones microscópicas?", "Nanytech", "Nanotecnología", "Microtecnología", "Micromaquinaria"],
    ["Se puede usar para traducir código ensamblador a código máquina.", "Un ensamblador", "Un traductor", "Un procesador", "Una má[[quina]]"],
    ["Lo conocemos como el concepto de realidad virtual.", "Se refiere a una simulación generada por computadora en la que una persona puede interactuar en un [[entorno ]]tridimensional artificial.", "Un automóvil autónomo también se conoce como automóvil robot o vehículo autónomo.", "Cada persona puede identificarse con precisión por sus características físicas.", "Se usa comúnmente como sinónimo de computadoras y redes informáticas."],
    ["Ocurre cuando el navegador de la víctima ejecuta un script malicioso y, sin saberlo, información deseada.", "Phising", "Secuencias de comandos entre sitios (XSS)", "Una denegación de servicio distribuida"],
    ["La automatización RPA requiere…", "el desarrollo de código", "solo funciona con datos estructurados", "software y software de robots con trabajo autónomo", "es un software complicado en las computadoras"],
    ["Este es el concepto de puente.", "La conexión de un cable a una toma", "una conexión entre dos LAN", "combinación usada para conectar l[[os dispositivos de red]]", "conectar un cable"],
    ["¿Qué sabemos de la computación cuántica? _____", "es una tecnología antigua utilizada en la computación", "se utiliza en computación para resolver únicamente ciertos problemas de física", "consiste en aplicar fenómenos de la mecánica cuántica a la computación para resolver ciertos problemas", "Ninguna de las anteriores"],
    ["La «realidad aumentada» es _____", "Tecnología que convierte objetos físicos en objetos digitales", "Tecnología que puede comprender imágenes al nivel humano", "Tecnología que superpone información digital sobre elementos del mundo real", "Tecnología que sumerge por completo a los usuarios en un nuevo entorno digital"],
    ["Se define como un intento de robar información, espiar, dañar o destruir sistemas informáticos, redes o su información asociada.", "Criptografía", "Hackeo digital", "Ciberataque", "Cibercriptografía"],
    ["¿Qué es RPA?", "Es la sigla de Reality Power Action", "Es un tipo de realidad virtual", "Es un dispositivo que nos permite entrar en contacto con la IA", "Es la sigla de Robotic Process Automation (automatización robótica de procesos)"],
    ["El aprendizaje automático se divide en tres categorías:", "Supervisado, no supervisado y por refuerzo", "Planificado, ejecutado y revisado", "Todas las anteriores", "Ninguna de las anteriores"],
    ["Las tres categorías principales de RV son las siguientes:", "No inmersiva y totalmente inmersiva", "No inmersiva, totalmente inmersiva, inmersiva", "Semiinmersiva, subinmersiva y realidad virtu[[al]] subinmersiva", "Todas las anteriores"],
    ["¿Cuáles son los componentes del ciclo de vida del IoT?", "Comprobar, recopilar, analizar y actuar", "Recopilar, llevar a cabo y analizar", "Recopilar, comunicar, analizar y actuar", "Todas las anteriores"],
    ["Este es el concepto de cadena de bloques.", "Es información para que todos los participantes controlen su dinero", "Es información disponible para todos los líderes al mismo tiempo", "Es una base de datos con un número que indica la cantidad d[[e]] dinero que tienes", "Es una base de datos segura compartida en una red de participantes"],
    ["¿Cómo funciona la computación en el borde?", "Datos redundantes o irrelevantes y sensores distribuidos cada cinco minutos", "Datos útiles que requieren almacenamiento a largo plazo, como la temperatura promedio durante unas horas", "Datos con implicaciones a corto plazo, como la velocidad y la calefacción incorporada en un automóvil", "Velocidad de los datos para las computadoras"]
  ];
  var banks = [
    ["Com[[putadoras]] cuánticas", "5G", "RV", "IoT", "RA"],
    ["ram[[as]] de distinto alcance", "entorno", "re[[d]] colectiva", "una escena real", "irreversible"],
    ["paquetes", "analógica", "capa", "a través de", "a lo largo de"]
  ];
  var fill = [
    "El propósito de conectarse e intercambiar datos con otros dispositivos y sistemas a través de Internet. _____",
    "Eso significa que ya no habrá un servicio intermitente cuando estés en una zona concurrida. _____",
    "Añade elementos digitales a una vista en directo, a menudo usando la cámara de un teléfono inteligente. _____",
    "Los usuarios pueden ser transportados a diversos lugares del mundo real. _____",
    "Las _____ son increíblemente potentes. Son máquinas que adoptan un nuevo enfoque para procesar la información.",
    "Internet de las cosas se refiere a la _____ de dispositivos conectados que facilita la comunicación entre ellos y la nube.",
    "La IA es una de las _____ de la informática que se ocupan de construir máquinas inteligentes.",
    "Las cadenas de bloques descentralizadas son inmutables, lo que significa que la información ingresada es _____.",
    "La RA combina objetos reales y virtuales en un _____ real.",
    "La realidad aumentada combina _____ que ve el usuario con una escena virtual generada por computadora.",
    "La _____ física", "codifica los _____", "una [[señal ]]_____", "el mensaje pasa _____ una línea telefónica", "envía los paquetes _____ ese medio"
  ];
  var tf = [
    "El sensor de un robot es la parte que determina el comportamiento del robot.",
    "En la cadena de bloques se usa una base de datos semiinmersiva con un número.",
    "Internet de las cosas es como una red de dispositivos inteligentes que pueden comunicarse entre sí y con Internet.",
    "Las tendencias informáticas suelen involucrar hardware y el lanzamiento de algo nuevo e innovador.",
    "La tecnología 5G se expandirá a nuevas áreas de servicio, como las comunicaciones y la conexión masiva de dispositivos del IoT."
  ];
  var paragraphs = [
    "La computación cuántica es un campo revolucionario que aprovecha los principios de la mecánica cuántica para realizar cálculos complejos que superan con creces la capacidad de las computadoras actuales. A diferencia de las computadoras clásicas, que almacenan información como bits que representan 0 o 1, las computadoras cuánticas utilizan cúbits. Los cúbits pueden existir en un estado de superposición, lo que significa que pueden representar 0, 1 o ambos simultáneamente. Esto, junto con otro fenómeno cuántico llamado entrelazamiento, permite a las computadoras cuánticas explorar una gran cantidad de posibilidades al mismo tiempo, con la posibilidad de obtener aceleraciones exponenciales en ciertos tipos de cálculos.",
    "Aunque todavía se encuentra en sus primeras etapas de desarrollo, la computación cuántica tiene un potencial enorme para transformar diversas industrias y campos científicos. Sin embargo, construir y mantener computadoras cuánticas es sumamente difícil. Los cúb[[its]] son extremadamente sensibles a su entorno y cualquier perturbación puede hacer que pierdan sus propiedades cuánticas[[, un]] fenómeno conocido como decoherencia. Esto introduce errores en los cálculos y dificulta obtener resultados precisos.",
    "A pesar de estos desafíos, se avanza considerablemente en el desarrollo de cúbits más estables y fiables. Los investigador[[es]] exploran varias tecnologías para construir cúbits, entre ellas los superconductores y las trampas de iones. Los superconductores eliminan la resistencia eléctrica para aislar corrientes eléctricas, mientras que las trampas de iones utilizan campos electromagnéticos para confinar partículas atómicas individuales. Empresas como Microsoft y Quantinuum también trabajan en técn[[icas]] de corrección de errores [[para]] mitigar los efectos de la decoherencia.",
    "Una de las aplicaciones potenciales más interesantes de la computación cuántica se encuentra en la ciencia de materiales. Las computadoras cuántica[[s]] pueden simular el comportamiento de moléculas y materiales a nivel cuántico, lo que aporta conocimientos que [[son]] imposibles de obtener con computadoras clásicas. Esto podría facilitar el descubrimiento de materiales con propiedades mejoradas, como mayor resistencia, menor peso o mayor eficiencia energética. Por ejemplo, ExxonMobil explora [[el uso de]] la computación cuántica para desarrollar materiales que capturen carbono con mayor eficiencia.",
    "La computación cuántica también podría revolucionar el descubrimiento de fármacos. Al simular las interacciones de las molécul[[as]] de los fármacos con objetivos biológicos, las computadoras cuánticas pueden ayudar a los investigadores a identificar candidatos prometedores con mayor rapidez [[y]] eficiencia. Esto podría acelerar el desarrollo de nuevos tratamientos para enfermedades como el cáncer y el alzhéimer."
  ];
  var comprehension = [
    ["¿Cuál es la diferencia principal entre un bit clásico y un bit cuántico (cúbit)?", "Los cúbits tienen un tamaño físico menor.", "Los cúbits pueden estar en un estado de 0, 1 o ambos simultáneamente.", "Los cúbits consumen menos electricidad.", "El entorno no afecta a los cúbits."],
    ["¿Qué permite a las computadoras cuánticas procesar muchas posibilidades a la vez?", "Su mayor tamaño físico.", "La superposición y el entrelazamiento.", "Su capacidad de conectarse a Internet.", "El uso de sistemas avanzados de refrigeración."],
    ["¿Cómo se denomina el fenómeno por el que los cúbits pierden su estado cuántico debido a una perturbación?", "Superposición", "Entrelazamiento", "Decoherencia", "Corrección"],
    ["¿Cuál de las siguientes opciones NO se menciona como tecnología para construir cúbits?", "Superconductores", "Trampas de iones", "Chips de silicio", "Campos electromagnéticos (se usan para operar las trampas de ion[[es)]]"],
    ["¿Por qué la computación cuántica es especialmente prometedora para la ciencia de materiales?", "Puede abaratar las computadoras.", "Puede simular moléculas a nivel cuántico.", "Consume menos energía que las computadoras clásicas.", "Puede almacenar más datos."],
    ["Según el texto, ¿qué están desarrollando activamente empresas como Microsoft y Quantinuum?", "Nuevos tipos de computadoras clásicas.", "Técnicas de corrección de errores.", "Métodos para fabricar cúbits en masa.", "Nuevos [[protocolos]] de Internet."],
    ["¿Qué aplicación potencial podría acelerar el descubrimiento de nuevos medicamentos?", "Simular mercados financieros.", "Simular interacciones de moléculas de fármacos.", "Mejorar los gráficos de los videojuegos.", "Crear nuevos motores de búsqueda."],
    ["¿Qué propiedad de los superconductores ayuda a crear cúbits?", "Generan un calor inmenso.", "Eliminan la resistencia eléctrica.", "Se encuentran fácilmente en la naturaleza.", "Son magnéticos."],
    ["¿Cuál es el principal desafío mencionado al construir computadoras cuánticas?", "Son demasiado grandes para ser prácticas.", "Los cúbits son extremadamente sensibles y propensos a errores.", "Requieren demasiada programación.", "No pueden realizar cálculos sencillos."],
    ["¿Qué ejemplo da el texto de una aplicación industrial concreta de la computación cuántica?", "Diseñar automóviles más rápidos.", "Desarrollar nuevos materiales para capturar carbono.", "Crear inteligencia artificial.", "Mejorar los satélites meteorológicos."]
  ];
  var vocabulary = [
    ["«La computación cuántica es un campo revolucionario…»", "anticuado", "que produce cambios profundos", "militar", "impopular"],
    ["«…para realizar cálculos complejos que superan con creces…»", "sencillos", "complicados", "financieros", "rápidos"],
    ["«Esto… ofrece la posibilidad de obtener aceleraciones exponenciales…»", "muy pequeñas", "lineales y constantes", "rápidas y crecientes", "predecibles"],
    ["«La computación cuántica tiene un potencial enorme…»", "muy pequeño", "grande", "incierto", "secreto"],
    ["«Los cúbits son extremadamente sensibles a su entorno…»", "resistentes", "atractivos", "fáciles de afectar", "conectados"],
    ["«…un fenómeno conocido como decoherencia».", "unión", "pérdida de un estado especial", "fortalecimiento", "enfriamiento"],
    ["«…para mitigar los efectos de la decoherencia».", "aumentar", "ignorar", "reducir", "estudiar"],
    ["«…lo que aporta conocimientos imposibles de obtener…»", "comprensión profunda", "herramientas físicas", "apoyo financiero", "luces brillantes"],
    ["«…materiales nuevos con propiedades mejoradas…»", "peores", "mejores", "extrañas", "antiguas"],
    ["«…identificar candidatos prometedores a fármacos…»", "sin esperanza", "caros", "con potencial", "simples"]
  ];

  window.MESA_ES.mesa2 = {
    date: original.date,
    choices: choices(original.choices, mc),
    fill: original.fill.map(function (box, i) {
      return {
        words: banks[i],
        rows: box.rows.map(function (row, j) { return [fill[i * 5 + j]].concat(row.slice(1)); }),
        passage: box.passage && ["La ", " física codifica los ", " en el medio que los transportará, como una [[señal ]]",
          " si el mensaje pasa ", " una línea telefónica, y envía los paquetes ", " ese medio."]
      };
    }),
    trueFalse: original.trueFalse.map(function (row, i) { return [tf[i]].concat(row.slice(1)); }),
    reading: {
      title: "Computación cuántica: la próxima frontera",
      paragraphs: paragraphs,
      questions: choices(original.reading.questions, comprehension),
      vocabulary: choices(original.reading.vocabulary, vocabulary),
      targetWords: ["revolucionario", "complejos", "exponenciales", "enorme", "sensibles", "decoherencia", "mitigar", "conocimientos", "mejoradas", "prometedores"]
    }
  };
})();
