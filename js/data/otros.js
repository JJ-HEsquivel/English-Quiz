// Each clue pairs the exam number and English wording with a Spanish gloss.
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
      summary: "Un bit clásico almacena 0 o 1. Un cúbit es la unidad básica de información cuántica. Puede estar en una superposición de 0 y 1. Al medirlo en esa base, obtienes un solo resultado, 0 o 1.",
      example: "Imagina un cúbit que interactúa con su entorno. Puede perder la coherencia necesaria para un cálculo. A esto se le llama decoherencia. La corrección de errores cuánticos utiliza varios cúbits físicos para proteger la información cuántica.",
      note: "En la pregunta 13, «eliminates the tunnel effect» es una pista del examen. Eliminar el efecto túnel no es una característica que defina a una computadora cuántica."
    },
    clues: [
      [7, "The basic unit of information in quantum computing", "Qubit", "La unidad básica de información en computación cuántica → cúbit"],
      [13, "It performs multiple simultaneous operations", "Quantum computer", "Realiza varias operaciones simultáneas → computadora cuántica"],
      [28, "Which technology uses qubits instead of traditional bits?", "Quantum Computing", "¿Qué tecnología usa cúbits en lugar de bits tradicionales? → Computación cuántica"],
      [40, "The main challenge facing quantum computing", "Decoherence and error correction", "El principal desafío de la computación cuántica → decoherencia y corrección de errores"]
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
      summary: "La computación en el borde procesa los datos cerca de su origen, en el propio dispositivo o en un servidor cercano. En la computación en la nube, el dispositivo puede enviar los datos a un centro de datos remoto para procesarlos.",
      example: "Una cámara detecta movimiento localmente y envía una alerta a la nube. La cámara realiza el análisis en el borde. Enviar solo la alerta puede ahorrar ancho de banda y reducir la demora antes de recibir una respuesta."
    },
    clues: [
      [8, "The computational processing of sensor data close to its source", "Edge Computing", "Procesamiento de datos de sensores cerca de su origen → computación en el borde"],
      [36, "Edge computing differs from cloud computing because", "It processes data closer to the data source", "La computación en el borde se diferencia de la nube porque procesa los datos más cerca de su origen."]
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
      summary: "5G es la quinta generación de tecnología de redes móviles. Es inalámbrica y puede ofrecer menor latencia que 4G. La latencia es la demora antes de recibir una respuesta. El ancho de banda es la cantidad de datos que una conexión puede transportar por segundo.",
      example: "En una videollamada, una menor latencia significa menos demora entre hablar y ser escuchado. Recuerda que aquí «lower» significa menos demora, no menos velocidad."
    },
    clues: [
      [11, "Wireless network technology that changes the way that people live and work", "5G", "Tecnología de red inalámbrica que cambia la forma en que las personas viven y trabajan → 5G"],
      [35, "Which statement about 5G technology is TRUE?", "It offers lower latency than 4G", "¿Qué afirmación sobre la tecnología 5G es verdadera? → Ofrece menor latencia que 4G."]
    ]
  }
];
