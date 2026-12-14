// Each clue pairs the exam number and English wording with its Spanish translation.
window.MESA_TOPICS = [
  {
    en: {
      title: "Quantum Computing",
      summary: "A classical bit stores 0 or 1. A qubit is the basic unit of quantum information. It can be in a superposition of 0 and 1. When you measure it in this basis, you get one result, either 0 or 1.",
      example: "Imagine a qubit interacting with its surroundings. It can lose the coherence needed for a calculation. This is called decoherence. Quantum error correction uses several physical qubits to protect quantum information.",
      note: "In #13, “eliminates the tunnel effect” is a clue from the exam. Eliminating quantum tunneling is not a defining feature of a quantum computer."
    },
    es: {
      title: "Computación cuántica",
      summary: "Un bit clásico almacena un 0 o un 1. Un cúbit es la unidad básica de la información cuántica. Puede encontrarse en una superposición de los estados 0 y 1. Si lo mides en la base formada por esos dos estados, obtienes un único resultado: 0 o 1.",
      example: "Imagina que un cúbit interactúa con lo que lo rodea. Esa interacción puede hacer que pierda la coherencia necesaria para efectuar un cálculo. A esa pérdida se le llama decoherencia. La corrección de errores cuánticos utiliza varios cúbits físicos para proteger la información cuántica.",
      note: "En la pregunta 13 del examen, «elimina el efecto túnel» se usa como pista. Eliminar ese efecto, también llamado tunelamiento cuántico, no es una característica que defina a una computadora cuántica."
    },
    clues: [
      [7, "The basic unit of information in quantum computing", "Qubit", "La unidad básica de información en computación cuántica → cúbit"],
      [13, "It performs multiple simultaneous operations", "Quantum computer", "Realiza varias operaciones simultáneas → computadora cuántica"],
      [28, "Which technology uses qubits instead of traditional bits?", "Quantum Computing", "¿Qué tecnología usa cúbits en lugar de bits tradicionales? → Computación cuántica"],
      [40, "The main challenge facing quantum computing", "Decoherence and error correction", "El principal desafío al que se enfrenta la computación cuántica → Decoherencia y corrección de errores"]
    ]
  },
  {
    en: {
      title: "Edge Computing",
      summary: "Edge computing processes data near its source, on the device itself or on a nearby server. In cloud computing, the device can send data to a remote data center for processing.",
      example: "A camera detects movement locally and sends an alert to the cloud. The camera does the analysis at the edge. Sending just the alert can save bandwidth and reduce the delay before a response."
    },
    es: {
      title: "Computación en el borde",
      summary: "La computación en el borde procesa los datos cerca de la fuente que los genera, en el propio dispositivo o en un servidor cercano. En la computación en la nube, el dispositivo puede enviar los datos a un centro de datos remoto para que se procesen allí.",
      example: "Una cámara detecta movimiento en el propio dispositivo y envía una alerta a la nube. En este caso, la cámara hace el análisis en el borde de la red. Enviar solo la alerta puede ahorrar ancho de banda y reducir el tiempo de espera hasta recibir una respuesta."
    },
    clues: [
      [8, "The computational processing of sensor data close to its source", "Edge Computing", "Procesamiento informático de los datos de sensores cerca de la fuente que los genera → Computación en el borde"],
      [36, "Edge computing differs from cloud computing because", "It processes data closer to the data source", "La computación en el borde se diferencia de la computación en la nube porque… → Procesa los datos más cerca de la fuente que los genera"]
    ]
  },
  {
    en: {
      title: "5G mobile networks",
      summary: "5G is the fifth generation of mobile network technology. It is wireless and can offer lower latency than 4G. Latency is the delay before a response. Bandwidth is the amount of data a connection can carry per second.",
      example: "In a video call, lower latency means less delay between speaking and being heard. Remember that lower means less delay, not less speed."
    },
    es: {
      title: "Redes móviles 5G",
      summary: "El 5G es la quinta generación de la tecnología de redes móviles. Es una tecnología inalámbrica que puede ofrecer una latencia menor que la del 4G. La latencia es el tiempo que transcurre hasta recibir una respuesta. El ancho de banda es la cantidad de datos que una conexión puede transmitir por segundo.",
      example: "En una videollamada, una latencia menor significa que pasa menos tiempo entre el momento en que hablas y el momento en que la otra persona te oye. En este contexto, «lower» significa que el retraso es menor, sin que eso indique una reducción de la velocidad."
    },
    clues: [
      [11, "Wireless network technology that changes the way that people live and work", "5G", "Tecnología de red inalámbrica que cambia la forma en que las personas viven y trabajan → 5G"],
      [35, "Which statement about 5G technology is TRUE?", "It offers lower latency than 4G", "¿Cuál de las siguientes afirmaciones sobre la tecnología 5G es VERDADERA? → Ofrece una latencia menor que la del 4G"]
    ]
  }
];
