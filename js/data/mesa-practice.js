(function () {
  // Each row cites the exam question and provides the term, its explanation and
  // a contrasting claim for the false statements.
  var concepts = [
    [
      [2,"Compiler|Compilador","Translates a program from a high-level language into machine code.|Traduce un programa de un lenguaje de alto nivel a código máquina.","A compiler primarily adds formatting tags to text files.|Un compilador se dedica principalmente a añadir etiquetas de formato a archivos de texto."],
      [3,"Actuator|Actuador","Converts energy into motion in a robot.|Convierte energía en movimiento en un robot.","An actuator measures distance to objects around the robot.|Un actuador mide la distancia a los objetos que rodean al robot."],
      [4,"Sensor","Measures quantities such as distance or speed.|Mide magnitudes como la distancia o la velocidad.","A sensor’s primary purpose is to generate mechanical motion.|La función principal de un sensor es generar movimiento mecánico."],
      [5,"Chatbot","Answers users through conversation.|Responde a los usuarios mediante una conversación.","A chatbot is a database of transactions linked in blocks.|Un chatbot es una base de datos de transacciones enlazadas en bloques."],
      [6,"Blockchain|Cadena de bloques","Keeps a digital record of transactions that is difficult to alter.|Mantiene un registro digital de transacciones difícil de alterar.","Blockchain records can be freely rewritten by any participant.|Cualquier participante puede reescribir libremente los registros de una cadena de bloques."],
      [7,"Qubit|Cúbit","Is the basic unit of quantum information.|Es la unidad básica de información cuántica.","A qubit is the basic unit of information in a blockchain.|Un cúbit es la unidad básica de información de una cadena de bloques."],
      [8,"Edge computing|Computación en el borde","Processes sensor data near the source.|Procesa datos de sensores cerca de su fuente.","Edge computing is defined by sending all sensor data to a distant data center.|La computación en el borde se define por enviar todos los datos de sensores a un centro remoto."],
      [9,"Firewall|Cortafuegos","Acts as a protective barrier between networks.|Actúa como barrera de protección entre redes.","The main function of a firewall is to increase Internet speed.|La función principal de un cortafuegos es aumentar la velocidad de Internet."],
      [10,"Markup language|Lenguaje de marcado","Uses tags to structure and link text.|Emplea etiquetas para estructurar y enlazar texto.","A markup language translates source code into machine instructions.|Un lenguaje de marcado traduce código fuente a instrucciones de máquina."],
      [11,"5G","Is a generation of wireless mobile network technology.|Es una generación de tecnología de redes móviles inalámbricas.","5G is the name of a network of physical objects rather than a mobile network generation.|5G es el nombre de una red de objetos físicos en lugar de una generación de redes móviles."],
      [12,"Internet of Things|Internet de las cosas","Describes a network of connected physical objects.|Describe una red de objetos físicos conectados.","The Internet of Things refers only to the software inside a single computer.|Internet de las cosas se refiere únicamente al software dentro de una computadora."],
      [16,"Legged locomotion|Locomoción con patas","Allows a robot to move using articulated legs.|Permite que un robot se desplace mediante patas articuladas.","Legged locomotion moves a robot using only wheels.|La locomoción con patas desplaza un robot únicamente mediante ruedas."],
      [20,"Python","Is commonly used in scientific computing, data mining and machine learning.|Se usa comúnmente en computación científica, minería de datos y aprendizaje automático.","Python is the markup language that uses the tags of HTML.|Python es el lenguaje de marcado que utiliza las etiquetas de HTML."],
      [21,"Software engineering|Ingeniería de software","Addresses issues such as low-quality software, delays and budget overruns.|Aborda problemas como el software de baja calidad, los retrasos y los sobrecostos.","Software engineering was introduced primarily to manufacture faster hardware.|La ingeniería de software se introdujo principalmente para fabricar hardware más rápido."],
      [23,"Low-level language|Lenguaje de bajo nivel","Provides little abstraction from machine instructions.|Ofrece poca abstracción respecto a las instrucciones de máquina.","A low-level language provides more abstraction from machine instructions than a high-level language.|Un lenguaje de bajo nivel ofrece más abstracción respecto a las instrucciones de máquina que uno de alto nivel."],
      [26,"Theory-of-mind AI|IA de teoría de la mente","Is the AI category associated with the Turing Test in the unit text.|Es la categoría de IA que el texto de la unidad asocia con la prueba de Turing.","The unit assigns the ability to pass the Turing Test to reactive AI in this question.|En esta pregunta, la unidad atribuye a la IA reactiva la capacidad de superar la prueba de Turing."],
      [27,"Machine learning|Aprendizaje automático","Includes supervised, unsupervised and reinforcement approaches.|Incluye los enfoques supervisado, no supervisado y por refuerzo.","The three main machine learning categories in the text are basic, intermediate and advanced.|Las tres categorías principales de aprendizaje automático del texto son básico, intermedio y avanzado."],
      [38,"Virtual reality|Realidad virtual","Places the user in a completely artificial environment.|Sitúa al usuario en un entorno completamente artificial.","Virtual reality is distinguished by overlaying digital content on a view of the real world.|La realidad virtual se distingue por superponer contenido digital sobre una vista del mundo real."],
      [44,"NIST cybersecurity framework|Marco de ciberseguridad del NIST","Guides protection, detection, response and recovery, according to the reading.|Orienta la protección, la detección, la respuesta y la recuperación, según la lectura.","According to the reading, the NIST framework leaves out recovery after successful attacks.|Según la lectura, el marco del NIST deja fuera la recuperación tras ataques exitosos."],
      [54,"Resilience|Resiliencia","Is what CISA seeks to strengthen alongside security, according to the reading.|Es lo que la CISA busca fortalecer junto con la seguridad, según la lectura.","The reading presents reduced resilience as a goal of CISA.|La lectura presenta la reducción de la resiliencia como un objetivo de la CISA."]
    ],
    [
      [3,"Effectors|Efectores","Are robot-mounted tools controlled by the robot’s computer.|Son herramientas montadas en un robot y controladas por su computadora.","Effectors are the part that determines the robot’s behavior.|Los efectores son la parte que determina el comportamiento del robot."],
      [7,"Assembler|Ensamblador","Translates assembly code into machine code.|Traduce código ensamblador a código máquina.","An assembler converts machine code back into Python source code.|Un ensamblador convierte código máquina de vuelta a código fuente en Python."],
      [8,"Virtual reality|Realidad virtual","Lets the user interact within an artificial three-dimensional environment.|Permite al usuario interactuar en un entorno tridimensional artificial.","Virtual reality only adds digital objects to a live view of a physical scene.|La realidad virtual solo añade objetos digitales a una vista en directo de una escena física."],
      [11,"Bridge|Puente","Connects segments of a local area network.|Conecta segmentos de una red de área local.","A network bridge is just the physical connection between a cable and a socket.|Un puente de red es únicamente la conexión física entre un cable y una toma."],
      [13,"Augmented reality|Realidad aumentada","Overlays digital information on real-world objects or scenes.|Superpone información digital sobre objetos o escenas del mundo real.","Augmented reality always replaces the entire view with a computer-generated world.|La realidad aumentada siempre sustituye toda la vista por un mundo generado por computadora."],
      [14,"Cyberattack|Ciberataque","Is an attempt to steal information, spy on, damage or destroy systems or networks.|Es un intento de robar información, espiar, dañar o destruir sistemas o redes.","Cyberattack is the name of the discipline of protecting information through encryption.|Ciberataque es el nombre de la disciplina que protege la información mediante el cifrado."],
      [15,"RPA","Stands for Robotic Process Automation.|Corresponde a Robotic Process Automation, automatización robótica de procesos.","RPA stands for Reality Power Action.|RPA corresponde a Reality Power Action."],
      [16,"Machine learning|Aprendizaje automático","Includes supervised, unsupervised and reinforcement learning.|Incluye el aprendizaje supervisado, no supervisado y por refuerzo.","Machine learning is divided into planned, executed and revised learning.|El aprendizaje automático se divide en aprendizaje planificado, ejecutado y revisado."],
      [18,"IoT lifecycle|Ciclo de vida del IoT","In the exam, follows the sequence collect, communicate, analyze and act.|En el examen, sigue la secuencia recopilar, comunicar, analizar y actuar.","In the exam’s IoT lifecycle, devices act before the collected data is analyzed.|En el ciclo de vida del IoT del examen, los dispositivos actúan antes de analizar los datos recopilados."],
      [19,"Blockchain|Cadena de bloques","Is a secure database shared across a network of participants.|Es una base de datos segura compartida en una red de participantes.","A blockchain is only a private balance available to one participant.|Una cadena de bloques es únicamente un saldo privado disponible para un participante."],
      [20,"Edge computing|Computación en el borde","Processes time-sensitive data close to its source, such as sensor data in a car.|Procesa datos urgentes cerca de su fuente, como los datos de sensores de un automóvil.","The car example illustrates sending data away solely for later analysis.|El ejemplo del automóvil ilustra el envío de datos a otro lugar únicamente para analizarlos más adelante."],
      [31,"Physical layer|Capa física","Encodes data into signals carried by a transmission medium.|Codifica los datos en señales que viajan por un medio de transmisión.","The exam describes the physical layer as a database for storing transactions.|El examen describe la capa física como una base de datos para almacenar transacciones."],
      [40,"5G","Can support new service areas, including massive IoT connectivity.|Puede admitir nuevas áreas de servicio, incluida la conectividad masiva del IoT.","The exam says that 5G cannot connect large numbers of IoT devices.|El examen afirma que 5G no puede conectar grandes cantidades de dispositivos del IoT."],
      [41,"Superposition|Superposición","Allows a qubit to have a state described by a combination of 0 and 1 before measurement.|Permite que un cúbit tenga un estado descrito por una combinación de 0 y 1 antes de medirlo.","Superposition means a qubit behaves exactly like a classical bit fixed at 0 or 1.|La superposición significa que un cúbit se comporta exactamente como un bit clásico fijo en 0 o 1."],
      [43,"Decoherence|Decoherencia","Is the loss of quantum coherence when qubits are disturbed.|Es la pérdida de coherencia cuántica cuando los cúbits sufren perturbaciones.","Decoherence makes disturbed qubits more stable and accurate.|La decoherencia vuelve más estables y precisos a los cúbits perturbados."],
      [45,"Materials science|Ciencia de materiales","Uses quantum simulations to study how molecules and materials behave.|Utiliza simulaciones cuánticas para estudiar cómo se comportan las moléculas y los materiales.","The reading says quantum simulations are useful for materials science because they increase data storage capacity.|La lectura dice que las simulaciones cuánticas son útiles para la ciencia de materiales porque aumentan la capacidad de almacenamiento."],
      [46,"Error correction|Corrección de errores","Is being developed to mitigate errors linked to decoherence.|Se desarrolla para mitigar los errores asociados con la decoherencia.","The reading says Microsoft and Quantinuum address decoherence by designing Internet protocols.|La lectura dice que Microsoft y Quantinuum afrontan la decoherencia diseñando protocolos de Internet."],
      [47,"Drug discovery|Descubrimiento de fármacos","Can benefit from simulations of drug interactions with biological targets.|Puede beneficiarse de simulaciones de interacciones entre fármacos y objetivos biológicos.","The reading proposes simulating financial markets to identify drug candidates.|La lectura propone simular mercados financieros para identificar candidatos a fármacos."],
      [48,"Superconductors|Superconductores","Eliminate electrical resistance, according to the reading.|Eliminan la resistencia eléctrica, según la lectura.","The reading says superconductors help build qubits because they generate immense heat.|La lectura afirma que los superconductores ayudan a construir cúbits porque generan un calor inmenso."],
      [50,"Carbon capture|Captura de carbono","Is the application for which ExxonMobil explores new materials in the reading.|Es la aplicación para la que ExxonMobil explora materiales nuevos en la lectura.","ExxonMobil’s example in the reading is about improving weather satellites.|El ejemplo de ExxonMobil en la lectura trata de mejorar los satélites meteorológicos."]
    ]
  ];

  function localized(text, spanish) {
    var pair = text.split("|");
    return spanish && pair.length > 1 ? pair[1] : pair[0];
  }

  // Variants target the same evidence while changing what the learner must recognize.
  var variants = [
    {
      23: ["A language gives the programmer direct control over instructions close to those executed by the processor. How is it classified?|Un lenguaje permite controlar directamente instrucciones muy cercanas a las que ejecuta el procesador. ¿Cómo se clasifica?", ["High-level language|Lenguaje de alto nivel", "Markup language|Lenguaje de marcado", "Low-level language|Lenguaje de bajo nivel", "Natural language|Lenguaje natural"], 2],
      28: ["A researcher switches from classical bits to qubits. Which type of computing is the researcher using?|Una investigadora pasa de bits clásicos a cúbits. ¿Qué tipo de computación está utilizando?", ["Cloud computing|Computación en la nube", "Quantum computing|Computación cuántica", "Edge computing|Computación en el borde", "Distributed computing|Computación distribuida"], 1],
      30: ["Which task is a typical use of robotic process automation?|¿Qué tarea es un uso típico de la automatización robótica de procesos?", ["Deciding strategy from ambiguous evidence|Decidir una estrategia con evidencia ambigua", "Designing an industrial robot’s joints|Diseñar las articulaciones de un robot industrial", "Copying form entries according to fixed rules|Copiar datos de formularios según reglas fijas", "Training a model to recognize speech|Entrenar un modelo para reconocer la voz"], 2],
      35: ["Which change corresponds to lower latency in a 5G connection?|¿Qué cambio corresponde a una menor latencia en una conexión 5G?", ["A shorter delay before a response|Menos demora antes de una respuesta", "A lower monthly subscription price|Un costo mensual de suscripción menor", "A larger monthly data allowance|Un límite mensual de datos mayor", "A smaller coverage area|Un área de cobertura menor"], 0],
      36: ["Which setup is an example of edge computing?|¿Qué configuración es un ejemplo de computación en el borde?", ["Sensors forward all readings to a remote cloud server for analysis.|Los sensores envían todas las mediciones a un servidor remoto para su análisis.", "A gateway analyzes sensor readings next to the equipment.|Una pasarela analiza las mediciones de los sensores junto al equipo.", "A cloud service archives readings from several factories.|Un servicio en la nube archiva mediciones de varias fábricas.", "A remote server prepares a monthly report from stored readings.|Un servidor remoto prepara un informe mensual con mediciones almacenadas."], 1],
      39: ["Which language does the unit describe under the heading Structured Query Language?|¿Qué lenguaje describe la unidad bajo el título Structured Query Language?", ["C++", "Python", "SQL", "JavaScript"], 2]
    },
    {
      1: ["Which option names a type of virtual reality characterized by immersion?|¿Qué opción nombra un tipo de realidad virtual caracterizado por la inmersión?", ["Immersive virtual reality|Realidad virtual inmersiva", "Cloud computing|Computación en la nube", "Robot vision|Visión robótica", "Image recognition|Reconocimiento de imágenes"], 0],
      5: ["A system performs one specific task that appears intelligent. Which concept does that illustrate?|Un sistema realiza una sola tarea específica que parece inteligente. ¿Qué concepto ilustra?", ["Strong AI|IA fuerte", "Weak AI|IA débil", "Human intelligence|Inteligencia humana", "Virtual reality|Realidad virtual"], 1],
      9: ["Which term names the attack described in the exam, where a victim’s browser runs a malicious script?|¿Cómo se llama el ataque descrito en el examen, en el que el navegador de una víctima ejecuta un script malicioso?", ["Phishing", "Cross-site scripting|Secuencias de comandos entre sitios", "Distributed denial of service|Denegación de servicio distribuida"], 1],
      11: ["A device joins two segments of a local network. What device is the question describing?|Un dispositivo une dos segmentos de una red local. ¿Qué dispositivo describe la pregunta?", ["Power outlet|Toma eléctrica", "Bridge|Puente", "Network cable|Cable de red", "Cable connector|Conector de cable"], 1],
      20: ["A car analyzes sensor readings on board so it can respond quickly. Which approach does this illustrate?|Un automóvil analiza a bordo los datos de sensores para responder rápido. ¿Qué enfoque ilustra?", ["Long-term data archiving|Archivo de datos a largo plazo", "Remote batch analysis|Análisis remoto por lotes", "Edge computing|Computación en el borde", "Manual data entry|Ingreso manual de datos"], 2]
    }
  ];

  function bank(exam, spanish) {
    var rows = concepts[exam - 1];
    var ex = exam === 1 ? (spanish ? window.MESA_ES.mesa : window.QUIZ_EXAMS.mesa)
      : (spanish ? window.MESA_ES.mesa2 : window.MESA2);
    var questions = exam === 1
      ? ex.mc.map(function (q, i) { return [i + 21, q.q, q.o, q.k]; })
      : ex.choices.map(function (q, i) { return [i + 1, q[0], q[1], q[2]]; })
        .filter(function (q) { return q[3] !== null && q[0] !== 4; })
        .concat([41, 43, 46, 50].map(function (n) {
          var q = ex.reading.questions[n - 41];
          return [n, q[0], q[1], q[2]];
        }));
    var title = (spanish ? "Práctica de la Mesa " : "Mesa exam practice ") + exam;
    function reference(n) {
      var label = (spanish ? "Mesa " : "Exam ") + exam + (spanish ? " · Pregunta " : " · Question ") + n;
      return spanish ? label : [null, label];
    }
    function value(row, field) { return localized(row[field], spanish); }
    function unmark(text) { return text.replace(/\[\[([\s\S]*?)\]\]/g, "$1"); }
    return {
      title: title,
      doc: title,
      color: "#398198",
      mc: questions.map(function (row, i) {
        var variant = variants[exam - 1][row[0]];
        var prompt = variant ? localized(variant[0], spanish) : row[1];
        var options = variant ? variant[1].map(function (option) { return localized(option, spanish); }) : row[2];
        var answer = variant ? variant[2] : row[3];
        var offset = (i + 1) % options.length;
        return {
          q: unmark(prompt), o: options.slice(offset).concat(options.slice(0, offset)).map(unmark),
          a: (answer - offset + options.length) % options.length, r: reference(row[0])
        };
      }),
      tf: rows.map(function (row, i) {
        var correct = [0, 3, 5, 6, 8, 11, 12, 14, 17, 19].includes(i);
        var statement = correct ? value(row, 1) + " — " + value(row, 2) : value(row, 3);
        return {
          s: statement, a: correct, r: reference(row[0]),
          clarification: {
            en: localized(row[1], false) + " — " + localized(row[2], false),
            es: localized(row[1], true) + " — " + localized(row[2], true)
          }
        };
      }),
      match: [0, 5, 10, 15].map(function (start, i) {
        return {
          title: (spanish ? "Conceptos " : "Concepts ") + (i + 1),
          pairs: rows.slice(start, start + 5).map(function (row) {
            return { l: value(row, 1), rt: value(row, 2), r: reference(row[0]) };
          })
        };
      })
    };
  }

  [1, 2].forEach(function (exam) {
    window.QUIZ_DATA["mesa-practice-" + exam] = bank(exam, false);
    window.QUIZ_ES["mesa-practice-" + exam] = bank(exam, true);
  });
})();
