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

// Practice based on the three topics in the review above.
(function () {
  var topics = window.MESA_TOPICS;
  var multipleChoice = [[0,"A measurement of a qubit in the 0/1 basis returns what?","¿Qué devuelve una medición de un cúbit en la base 0/1?",2,["Both values together","The underlying amplitudes","One value: 0 or 1","The probability of 0"],
    ["Ambos valores a la vez","Las amplitudes subyacentes","Un valor: 0 o 1","La probabilidad de obtener 0"],"Each measurement in this basis yields one outcome.","Cada medición en esta base da un solo resultado."],
    [0,"What is lost in the example of decoherence?","¿Qué se pierde en el ejemplo de decoherencia?",0,["Coherence needed for calculation","The latest classical result","The mapping of measurement labels","The physical qubits themselves"],
    ["Coherencia necesaria para calcular","El último resultado clásico","La correspondencia entre etiquetas","Los propios cúbits físicos"],"Interaction with the surroundings can cause a loss of coherence.","La interacción con el entorno puede causar pérdida de coherencia."],
    [0,"What resource does the review associate with quantum error correction?","¿Qué recurso asocia el repaso con la corrección de errores cuánticos?",3,["Repeated classical readouts","A remote processing service","A faster classical channel","Several physical qubits"],
    ["Lecturas clásicas repetidas","Un servicio de procesamiento remoto","Un canal clásico más rápido","Varios cúbits físicos"],"Several physical qubits can be used to protect quantum information.","Se pueden usar varios cúbits físicos para proteger la información cuántica."],
    [0,"Which description fits a qubit before a 0/1 measurement?","¿Qué descripción corresponde a un cúbit antes de medirlo en la base 0/1?",1,["It stores a pair of classical bits.","It can be in a superposition.","It returns both outputs at once.","It is fixed by the last readout."],
    ["Almacena un par de bits clásicos.","Puede estar en una superposición.","Devuelve ambas salidas a la vez.","Lo fija la última lectura."],"The qubit can be in a superposition of the two basis states.","El cúbit puede estar en una superposición de los dos estados de la base."],
    [1,"Where is motion detected in the camera example?","¿Dónde se detecta el movimiento en el ejemplo de la cámara?",1,["On a remote cloud server","On the camera itself","On the recipient’s device","At an Internet exchange"],
    ["En un servidor remoto de la nube","En la propia cámara","En el dispositivo del receptor","En un punto de intercambio de Internet"],"The camera analyzes motion locally and sends the alert to the cloud.","La cámara analiza el movimiento localmente y envía la alerta a la nube."],
    [1,"Which choice can cut the bandwidth used by the camera?","¿Qué opción puede reducir el ancho de banda que usa la cámara?",3,["Upload every frame unchanged.","Send each frame for analysis.","Mirror the raw video stream.","Send just the movement alert."],
    ["Subir cada fotograma sin cambios.","Enviar cada fotograma a analizar.","Duplicar el flujo de video en bruto.","Enviar solo la alerta de movimiento."],"An alert can use less bandwidth than sending the video itself.","Una alerta puede usar menos ancho de banda que el video."],
    [1,"What best distinguishes edge processing from the cloud example?","¿Qué distingue mejor el procesamiento en el borde del ejemplo de la nube?",0,["It runs near the data source.","It runs at a remote data center.","It runs where alerts are received.","It runs only after data is uploaded."],
    ["Ocurre cerca de la fuente de datos.","Ocurre en un centro de datos remoto.","Ocurre donde se reciben las alertas.","Ocurre solo después de cargar los datos."],"Edge refers to where data is processed, near the source that generates it.","El borde se refiere a dónde se procesan los datos: cerca de la fuente que los genera."],
    [2,"In the video-call example, what changes when latency is lower?","En el ejemplo de la videollamada, ¿qué cambia cuando la latencia baja?",2,["The speaker’s voice gets louder.","The video carries more detail.","The listener hears you sooner.","The connection sends more data."],
    ["La voz del hablante suena más fuerte.","El video muestra más detalles.","El oyente te escucha antes.","La conexión envía más datos."],"Lower latency means a shorter delay before the other person hears you.","Menor latencia significa menos espera hasta que la otra persona te oye."],
    [2,"Which metric describes how much data a link can carry per second?","¿Qué medida indica cuántos datos puede transportar una conexión por segundo?",1,["Latency","Bandwidth","Signal strength","Response time"],
    ["Latencia","Ancho de banda","Intensidad de señal","Tiempo de respuesta"],"Bandwidth concerns data per second. Latency concerns the wait for a response.","El ancho de banda mide datos por segundo y la latencia mide la espera hasta una respuesta."],
    [2,"Which statement matches the review’s comparison of 5G and 4G?","¿Qué afirmación coincide con la comparación de 5G y 4G del repaso?",0,["5G can offer lower latency.","5G always doubles bandwidth.","4G provides the shorter delay.","4G and 5G have equal latency."],
    ["El 5G puede ofrecer menor latencia.","El 5G siempre duplica el ancho de banda.","El 4G ofrece un retraso más breve.","El 4G y el 5G tienen la misma latencia."],"The review says that 5G can offer lower latency than 4G.","El repaso indica que el 5G puede ofrecer menor latencia que el 4G."]];
  var trueFalse = [[0,true,"A classical bit stores either 0 or 1.","Un bit clásico almacena un 0 o un 1.","It stores one of the two values.","Almacena uno de los dos valores."],
    [0,false,"Measuring a qubit in the 0/1 basis returns 0 and 1 together.","Medir un cúbit en la base 0/1 devuelve 0 y 1 al mismo tiempo.","A single measurement returns one outcome.","Una sola medición devuelve un resultado."],
    [0,true,"Interaction with the surroundings can cause decoherence.","La interacción con el entorno puede causar decoherencia.","This interaction can degrade the coherence needed for computation.","Esa interacción puede degradar la coherencia necesaria para calcular."],
    [0,false,"Eliminating the tunnel effect defines a quantum computer.","Eliminar el efecto túnel define a una computadora cuántica.","The review identifies this wording as an exam clue, not a defining feature.","El repaso identifica esa frase como una pista del examen y distingue esa pista de una característica definitoria."],
    [1,true,"A nearby server can perform edge processing.","Un servidor cercano puede realizar procesamiento en el borde.","Processing can run on the device itself or a nearby server.","El procesamiento puede hacerse en el dispositivo o en un servidor cercano."],
    [1,false,"Sending an alert to the cloud means the motion was detected in the cloud.","Enviar una alerta a la nube significa que el movimiento se detectó en la nube.","In the example, the camera detects motion locally before sending the alert.","En el ejemplo, la cámara detecta el movimiento localmente antes de enviar la alerta."],
    [1,true,"Sending only an alert can reduce how much data needs to be sent.","Enviar solo una alerta puede reducir la cantidad de datos que hay que transmitir.","The camera can transmit the result of the analysis instead of the video.","La cámara puede transmitir el resultado del análisis en lugar del video."],
    [2,false,"Bandwidth measures how long you wait for a response.","El ancho de banda mide cuánto esperas una respuesta.","Latency measures delay; bandwidth measures data per second.","La latencia mide la demora y el ancho de banda mide datos por segundo."],
    [2,true,"5G is a wireless mobile network technology.","El 5G es una tecnología inalámbrica de redes móviles.","The name refers to the fifth generation of mobile technology.","El nombre hace referencia a la quinta generación de la tecnología móvil."],
    [2,false,"Lower latency necessarily means lower speed.","Una latencia menor significa necesariamente menos velocidad.","Lower latency describes less waiting before a response.","Una latencia menor significa menos espera antes de una respuesta."]];
  var terms = [[0,"Classical bit","Bit clásico","Stores one of two values, 0 or 1.","Almacena uno de dos valores: 0 o 1."],
    [0,"Qubit","Cúbit","Basic unit of quantum information.","Unidad básica de información cuántica."],
    [0,"Superposition","Superposición","A qubit state combining the two basis states.","Estado de un cúbit que combina los dos estados de la base."],
    [0,"Decoherence","Decoherencia","Loss of coherence through interaction with the surroundings.","Pérdida de coherencia por interacción con el entorno."],
    [0,"Quantum error correction","Corrección de errores cuánticos","Protects quantum information using several physical qubits.","Protege información cuántica mediante varios cúbits físicos."],
    [1,"Edge computing","Computación en el borde","Processes information near where it is generated.","Procesa información cerca de donde se genera."],
    [1,"Cloud computing","Computación en la nube","Can process device data in a remote data center.","Puede procesar los datos de un dispositivo en un centro remoto."],
    [2,"5G","5G","Fifth generation of mobile network technology.","Quinta generación de tecnología de redes móviles."],
    [2,"Latency","Latencia","Time that passes before a response.","Tiempo que transcurre hasta que llega una respuesta."],
    [2,"Bandwidth","Ancho de banda","Amount of data a connection can carry per second.","Cantidad de datos que una conexión puede transportar por segundo."]];

  function practice(language) {
    var es = language === "es";
    function reference(topic) {
      return es ? topics[topic].es.title : [null, topics[topic].en.title];
    }
    return {
      title: es ? "Otros temas" : "Other topics",
      doc: "Other topics · Review",
      color: "#168b92",
      mc: multipleChoice.map(function (row) {
        return { q: row[es ? 2 : 1], o: row[es ? 5 : 4], a: row[3], r: reference(row[0]),
          clarification: { en: row[6], es: row[7] } };
      }),
      tf: trueFalse.map(function (row) {
        return { s: row[es ? 3 : 2], a: row[1], r: reference(row[0]),
          clarification: { en: row[4], es: row[5] } };
      }),
      match: [0, 5].map(function (start) {
        return {
          title: start ? (es ? "Borde, nube y redes móviles" : "Edge, cloud and mobile networks") : topics[0][language].title,
          pairs: terms.slice(start, start + 5).map(function (row) {
            return { l: row[es ? 2 : 1], rt: row[es ? 4 : 3], r: reference(row[0]) };
          })
        };
      })
    };
  }
  window.QUIZ_DATA.otros = practice("en");
  window.QUIZ_ES.otros = practice("es");
})();
