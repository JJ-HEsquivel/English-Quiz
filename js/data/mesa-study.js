(function () {
  // Reasons follow the original answer order. Shared banks describe what each
  // alternative refers to, so the same definitions apply across their questions.
  var matching = [
    ["Describes an actuator, which produces motion.", "Describe un actuador, que produce movimiento."],
    ["Describes a compiler, which translates code.", "Describe un compilador, que traduce código."],
    ["Describes a sensor, which measures a physical quantity.", "Describe un sensor, que mide una magnitud física."],
    ["Repeats the sensor definition in C.", "Repite la definición de sensor de la opción C."],
    ["Describes a blockchain, a ledger of transactions.", "Describe una cadena de bloques, un registro de transacciones."],
    ["Describes a chatbot, an agent that answers questions.", "Describe un chatbot, un agente que responde preguntas."],
    ["Identifies edge computing by where processing happens: close to the sensors collecting the data.", "Identifica la computación en el borde por dónde se procesa: cerca de los sensores que recopilan los datos."],
    ["Defines the qubit as the unit of quantum information, analogous to the classical bit.", "Define el cúbit como la unidad de información cuántica, análoga al bit clásico."],
    ["Describes a firewall, a barrier for network traffic.", "Describe un cortafuegos, una barrera para el tráfico de red."],
    ["Describes a markup language, which uses tags.", "Describe un lenguaje de marcado, que usa etiquetas."]
  ];
  var firstBank = [
    ["A quantum computer processes information using qubits. This is the bank’s intended match in Q13. Eliminating tunneling is a claim in the exam wording and does not define a quantum computer.", "Una computadora cuántica procesa información con cúbits. Es la opción prevista en la pregunta 13. Eliminar el efecto túnel es una afirmación del enunciado y no define una computadora cuántica."],
    ["IoT is the network of connected physical objects. The Robotics document mentions it on page 6 under Future of Robotics.", "El IoT es la red de objetos físicos conectados. El documento de Robótica lo menciona en la página 6, en «Future of Robotics»."],
    ["Robotics develops machines that can assist people.", "La robótica desarrolla máquinas que pueden ayudar a las personas."],
    ["5G is a generation of wireless mobile network technology. The clue here is ‘wireless network technology’.", "5G es una generación de tecnología de redes móviles inalámbricas. La pista es «tecnología de redes inalámbricas»."],
    ["Blockchain records transactions in linked blocks.", "La cadena de bloques registra transacciones en bloques enlazados."]
  ];
  var secondBank = [
    ["The reading distinguishes quantum computers by their use of qubits and quantum mechanics to process information.", "La lectura distingue a las computadoras cuánticas por el uso de cúbits y de la mecánica cuántica para procesar información."],
    ["The intended answer is 5G because the clue is service in crowded areas. Actual service depends on coverage and deployment.", "La respuesta esperada es 5G por la pista del servicio en zonas concurridas. El servicio real depende de la cobertura y el despliegue."],
    ["VR places the user in a simulated environment.", "La RV sitúa al usuario en un entorno simulado."],
    ["Exchanging data between connected devices and systems is the purpose of IoT.", "Intercambiar datos entre dispositivos y sistemas conectados es el propósito del IoT."],
    ["AR adds virtual elements to a view of the real world.", "La RA añade elementos virtuales a una vista del mundo real."]
  ];
  var iotBank = [
    ["Branches names fields of study.", "Ramas designa campos de estudio."],
    ["An environment is the setting in which something exists.", "Un entorno es el espacio en el que algo existe."],
    ["Collective network names the set of connected devices that communicate with each other and with the cloud.", "Red colectiva designa el conjunto de dispositivos conectados que se comunican entre sí y con la nube."],
    ["A real scene is what the user sees in the physical world.", "Una escena real es lo que el usuario ve en el mundo físico."],
    ["Irreversible describes something that cannot be undone.", "Irreversible describe algo que no se puede deshacer."]
  ];
  var physicalBank = [
    ["Packets are the units of data that the sentence says are encoded for transmission.", "Los paquetes son las unidades de datos que, según la oración, se codifican para transmitirlas."],
    ["Analogue describes the signal carried by the telephone line in the example.", "Analógica describe la señal que transporta la línea telefónica del ejemplo."],
    ["Layer completes the name physical layer.", "Capa completa el nombre «capa física»."],
    ["Across expresses movement through or over something. The exam accepts it for either direction blank.", "«A través de» expresa el paso por algo. El examen la acepta en ambos espacios de dirección."],
    ["Along expresses movement following a line or medium. The exam also accepts it for either direction blank.", "«A lo largo de» expresa un recorrido que sigue una línea o un medio. El examen también la acepta en ambos espacios de dirección."]
  ];

  function reasons(en, es) {
    var translated = es.split("|");
    return en.split("|").map(function (reason, i) { return [reason, translated[i]]; });
  }

  var first = {
    7: matching, 8: matching, 11: firstBank, 12: firstBank, 13: firstBank,
    28: reasons("AI is concerned with systems that perform tasks associated with intelligence.|Blockchain uses linked records of transactions.|Quantum computing uses qubits, as explained in paragraph 1 of the second exam’s reading.|Cloud computing provides remote computing resources.",
      "La IA estudia sistemas que realizan tareas asociadas con la inteligencia.|La cadena de bloques utiliza registros enlazados de transacciones.|La computación cuántica usa cúbits, como explica el párrafo 1 de la lectura de la Mesa 2.|La computación en la nube proporciona recursos informáticos remotos."),
    29: reasons("Technology replaces the word Things in the term.|Internet of Things is the term written in Unit 4, page 6, Future of Robotics.|This expansion names operating technology instead of connected things.|This expression concerns online commerce.",
      "«Tecnología» reemplaza a «cosas» en el término.|«Internet of Things» es el término que aparece en la unidad 4, página 6, «Future of Robotics».|Esta expansión menciona tecnología operativa en lugar de cosas conectadas.|Esta expresión se refiere al comercio en línea."),
    35: reasons("The question identifies a performance characteristic. 5G deployment can involve new radio and network equipment.|Lower latency means less delay in transmitting or responding to data. It is the characteristic tested here.|A 4G-only device lacks the hardware needed for 5G radio access.|Price depends on the service and deployment.",
      "La pregunta busca una característica de rendimiento. El despliegue de 5G puede requerir nuevos equipos de radio y red.|Una menor latencia significa menos demora al transmitir datos o responder. Es la característica que se evalúa aquí.|Un dispositivo exclusivamente 4G carece del hardware necesario para el acceso por radio 5G.|El precio depende del servicio y del despliegue."),
    36: reasons("Cost varies with the system and deployment.|Processing near the data source is what distinguishes edge computing. See definition G in question 8.|Processing locally can reduce how much data needs to be sent upstream.|Processing nearby can reduce network delay.",
      "El costo varía según el sistema y el despliegue.|Procesar cerca de la fuente distingue a la computación en el borde. Consulta la definición G de la pregunta 8.|Procesar localmente puede reducir la cantidad de datos enviados a un servidor remoto.|Procesar cerca de la fuente puede reducir la demora de red."),
    40: reasons("Funding concerns resources for development.|Disturbances cause decoherence and introduce calculation errors. Paragraphs 2 and 3 of Mesa 2 explain the problem and the role of error correction.|The Mesa 2 reading describes ongoing research on qubit technologies and error correction.|Paragraphs 4 and 5 of Mesa 2 identify applications in materials and drug discovery.",
      "La financiación se refiere a los recursos para el desarrollo.|Las perturbaciones causan decoherencia e introducen errores de cálculo. Los párrafos 2 y 3 de la Mesa 2 explican el problema y la función de la corrección de errores.|La lectura de la Mesa 2 describe investigaciones sobre tecnologías de cúbits y corrección de errores.|Los párrafos 4 y 5 de la Mesa 2 identifican aplicaciones en materiales y descubrimiento de fármacos.")
  };
  var second = {
    6: reasons("The photographed option is written ‘Nanytech’; it does not identify a recognized scale in the question.|Nanotechnology concerns the nanoscale. The wording would need to specify that scale to select B confidently.|The word ‘microscopic’ points most directly to microtechnology, although the prompt gives no dimensions.|Micromachinery refers to very small machinery, a narrower concept than the branch asked for.",
      "La opción fotografiada dice «Nanytech» y no identifica una escala reconocida en la pregunta.|La nanotecnología trata la nanoescala. El enunciado tendría que especificar esa escala para elegir B con seguridad.|«Microscópicas» apunta más directamente a la microtecnología, aunque el enunciado no indica dimensiones.|La micromaquinaria se refiere a máquinas muy pequeñas, un concepto más limitado que la rama solicitada."),
    11: reasons("This describes a physical socket connection.|A bridge joins LAN segments and forwards frames between them.|The reconstructed option is too broad. Switches, routers and other equipment can also connect devices.|Connecting a cable describes a physical action.",
      "Esto describe una conexión física a una toma.|Un puente une segmentos de LAN y reenvía tramas entre ellos.|La opción reconstruida es demasiado general. Los switches, routers y otros equipos también conectan dispositivos.|Conectar un cable describe una acción física."),
    12: reasons("The question asks how the technology works. Paragraph 2 presents its development as being in its early stages.|Paragraphs 4 and 5 also give applications in materials and drug discovery.|Paragraph 1 defines quantum computing by its use of quantum mechanics to perform calculations.|C gives the definition stated in paragraph 1.",
      "La pregunta pide en qué consiste la tecnología. El segundo párrafo dice que su desarrollo está en etapas iniciales.|Los párrafos 4 y 5 también mencionan aplicaciones en materiales y descubrimiento de fármacos.|El primer párrafo define la computación cuántica por el uso de la mecánica cuántica para realizar cálculos.|C coincide con la definición del primer párrafo."),
    18: reasons("Checking leaves out the communication of collected data.|This omits communication and puts action before analysis.|Devices collect data, communicate it, analyze it and then act on the results.|A and B omit steps, so the sequences are not equivalent.",
      "Comprobar deja fuera la comunicación de los datos recopilados.|Esta opción omite la comunicación y coloca la acción antes del análisis.|Los dispositivos recopilan datos, los comunican, los analizan y luego actúan según los resultados.|A y B omiten etapas, así que las secuencias no son equivalentes."),
    20: reasons("Redundancy and a five-minute interval do not describe where processing takes place.|Data retained for long-term analysis does not illustrate the immediate local response tested by the question.|A car can process time-sensitive sensor data near the source for a prompt response. This is the intended example of edge computing.|Speed alone says nothing about where data is processed.",
      "La redundancia y el intervalo de cinco minutos no indican dónde se procesan los datos.|Los datos conservados para análisis a largo plazo no ilustran la respuesta local inmediata que evalúa la pregunta.|Un automóvil puede procesar datos urgentes de sensores cerca de la fuente para responder pronto. Es el ejemplo esperado de computación en el borde.|La velocidad por sí sola no indica dónde se procesan los datos."),
    21: secondBank, 22: secondBank, 25: secondBank, 26: iotBank,
    31: physicalBank, 32: physicalBank, 33: physicalBank, 34: physicalBank, 35: physicalBank,
    38: reasons("Connected smart devices exchanging data with one another or with Internet services are central to IoT. See Unit 4, page 6, Future of Robotics.|The statement describes the connectivity that makes the network the Internet of Things.",
      "Los dispositivos inteligentes conectados que intercambian datos entre sí o con servicios de Internet son centrales en el IoT. Consulta la unidad 4, página 6, «Future of Robotics».|El enunciado describe la conectividad propia de Internet de las cosas."),
    39: reasons("The general claim is plausible: new hardware can be part of a computing trend. ‘Frequently’ allows for trends in other areas.|Trends in software can also exist without invalidating the statement, which says ‘frequently’.",
      "La afirmación general es razonable: el hardware nuevo puede formar parte de una tendencia informática. «Suelen» admite tendencias en otras áreas.|También puede haber tendencias en software sin invalidar el enunciado, que dice «suelen»."),
    40: reasons("The exam treats expanded communication services and massive IoT connectivity as 5G use cases.|The statement is about possible service areas. It does not claim that every deployment already offers those services.",
      "El examen presenta la ampliación de servicios de comunicación y la conectividad masiva del IoT como aplicaciones de 5G.|El enunciado se refiere a posibles áreas de servicio y no afirma que todos los despliegues ya las ofrezcan.")
  };
  var quantum = [
    ["Physical size is not the distinction given.|The passage contrasts classical bits with qubit superposition. A measurement yields one result.|Electricity use is not part of the comparison.|Paragraph 2 explicitly says the environment can disturb qubits.", "El tamaño físico no es la diferencia indicada.|El pasaje contrasta los bits clásicos con la superposición de los cúbits. Una medición da un solo resultado.|El consumo eléctrico no forma parte de la comparación.|El párrafo 2 dice expresamente que el entorno puede perturbar los cúbits."],
    ["Size is not the cause named in the reading.|The paragraph explicitly names superposition and entanglement together.|An Internet connection is unrelated to the quantum phenomena described.|Cooling can help maintain some hardware, but the paragraph attributes the effect to quantum phenomena.", "El tamaño no es la causa que indica la lectura.|El párrafo nombra expresamente la superposición y el entrelazamiento juntos.|La conexión a Internet no interviene en los fenómenos cuánticos descritos.|La refrigeración puede ayudar a mantener ciertos equipos, pero el párrafo atribuye el efecto a fenómenos cuánticos."],
    ["Superposition is a property of the quantum state described in paragraph 1.|Entanglement is the quantum relationship cited in paragraph 1.|The reading names the loss of quantum coherence due to disturbance ‘decoherence’.|Error correction is a technique for addressing errors, discussed in paragraph 3.", "La superposición es una propiedad del estado cuántico descrito en el párrafo 1.|El entrelazamiento es la relación cuántica citada en el párrafo 1.|La lectura llama «decoherencia» a la pérdida de coherencia cuántica por perturbaciones.|La corrección de errores es una técnica para afrontar errores, tratada en el párrafo 3."],
    ["Superconductors are explicitly listed.|Ion traps are explicitly listed.|Silicon chips do not appear in the passage, making C the expected key.|The fields are mentioned as part of operating ion traps. The wording is imprecise because the fields aren’t listed as a standalone technology.", "Los superconductores aparecen en la lista.|Las trampas de iones aparecen en la lista.|Los chips de silicio no aparecen en el pasaje, por lo que C es la clave esperada.|Los campos se mencionan al explicar el funcionamiento de las trampas de iones. El enunciado es impreciso porque no aparecen como tecnología independiente."],
    ["The passage makes no claim about cheaper computers.|Simulating molecules and materials at the quantum level can reveal properties for materials design.|The energy-efficiency example describes new materials, not the energy consumption of the computers.|The paragraph explains simulation rather than storage capacity.", "El pasaje no afirma que las computadoras sean más baratas.|Simular moléculas y materiales a nivel cuántico puede revelar propiedades útiles para diseñar materiales.|El ejemplo de eficiencia energética describe materiales nuevos, no el consumo de las computadoras.|El párrafo explica la simulación, no la capacidad de almacenamiento."],
    ["The paragraph concerns quantum hardware and errors.|The companies are explicitly named in the sentence on techniques to mitigate errors linked to decoherence.|The paragraph discusses more stable qubits without attributing mass production to these companies.|Internet protocols are outside the work described.", "El párrafo trata de equipos cuánticos y sus errores.|Las empresas se nombran en la oración sobre técnicas para mitigar los errores asociados con la decoherencia.|El párrafo habla de cúbits más estables sin atribuir la producción masiva a estas empresas.|Los protocolos de Internet quedan fuera del trabajo descrito."],
    ["Financial markets do not address the drug example.|Simulating interactions with biological targets helps identify promising drug candidates.|Video game graphics are unrelated to the screening described.|The application simulates molecular interactions instead of searching the web.", "Los mercados financieros no corresponden al ejemplo de medicamentos.|Simular interacciones con objetivos biológicos ayuda a identificar candidatos a fármacos prometedores.|Los gráficos de videojuegos no guardan relación con la identificación descrita.|La aplicación simula interacciones moleculares, no búsquedas en Internet."],
    ["Heat generation is not the property cited.|The paragraph says superconductors eliminate electrical resistance.|Ease of finding them in nature is not discussed.|The electromagnetic fields in the passage explain ion traps.", "La generación de calor no es la propiedad citada.|El párrafo dice que los superconductores eliminan la resistencia eléctrica.|El texto no habla de lo fácil que sea encontrarlos en la naturaleza.|Los campos electromagnéticos del pasaje explican las trampas de iones."],
    ["Physical size is not the challenge named.|The paragraph connects qubit sensitivity to decoherence and errors.|The challenge described is caused by environmental disturbances rather than programming volume.|The paragraph discusses the accuracy of calculations, not an inability to perform simple ones.", "El tamaño físico no es el desafío mencionado.|El párrafo relaciona la sensibilidad de los cúbits con la decoherencia y los errores.|El desafío descrito se debe a perturbaciones del entorno, no a la cantidad de programación.|El párrafo trata de la precisión de los cálculos, no de una incapacidad para realizar operaciones sencillas."],
    ["The industrial example does not describe cars.|ExxonMobil is mentioned as exploring new materials that capture carbon more efficiently.|The example concerns materials science, not developing AI.|The paragraph contains no example about satellites.", "El ejemplo industrial no se refiere a automóviles.|Se menciona que ExxonMobil explora nuevos materiales que capturen carbono con mayor eficiencia.|El ejemplo trata de ciencia de materiales, no del desarrollo de IA.|El párrafo no da ningún ejemplo sobre satélites."],
    ["Old-fashioned describes something outdated.|Revolutionary here describes a field capable of bringing about profound change.|Military refers to armed forces.|Unpopular describes how people receive something.", "Anticuado describe algo pasado de moda.|Revolucionario describe aquí un campo capaz de producir un cambio profundo.|Militar se relaciona con las fuerzas armadas.|Impopular describe la aceptación de algo."],
    ["Simple is the opposite in this context.|Complex describes calculations that are difficult or complicated.|Financial names a subject area.|Quick describes speed rather than difficulty.", "Sencillos expresa lo contrario en este contexto.|Complejos describe cálculos difíciles o complicados.|Financieros indica un área temática.|Rápidos describe velocidad, no dificultad."],
    ["Very small concerns magnitude rather than the growth pattern.|Linear growth increases by a constant amount per step.|Rapid and increasing is the closest option. Exponential growth increases by a constant factor over equal steps.|Predictability alone does not describe the growth pattern.", "Muy pequeñas indica magnitud, no un patrón de crecimiento.|El crecimiento lineal aumenta en una cantidad constante en cada paso.|Rápidas y crecientes es la opción más cercana. El crecimiento exponencial aumenta por un factor constante en pasos iguales.|La previsibilidad por sí sola no describe el patrón de crecimiento."],
    ["Very little is the opposite of immense.|Immense means very great; it describes the magnitude of the promise.|Uncertain describes confidence about what will happen.|Secret describes information being kept hidden.", "Muy pequeño expresa lo contrario de enorme.|Enorme significa muy grande y describe la magnitud del potencial.|Incierto describe la falta de certeza sobre lo que ocurrirá.|Secreto describe información que se mantiene oculta."],
    ["Resistant suggests that disturbances have little effect.|Attractive describes appeal or attraction.|Sensitive means that small disturbances can affect the qubits.|Connected describes a link.", "Resistentes sugiere que las perturbaciones tienen poco efecto.|Atractivos describe lo que atrae.|Sensibles significa que pequeñas perturbaciones pueden afectar los cúbits.|Conectados describe un vínculo."],
    ["Coming together suggests combination.|The passage uses decoherence for loss of quantum coherence when the qubits are disturbed.|Becoming stronger does not describe the loss mentioned.|Cooling down describes a change in temperature.", "Unión sugiere una combinación.|El pasaje usa decoherencia para la pérdida de coherencia cuántica cuando se perturban los cúbits.|Fortalecimiento no describe la pérdida mencionada.|Enfriamiento describe un cambio de temperatura."],
    ["Increase would make the effects greater.|Ignore means pay no attention to the effects.|Mitigate means reduce the severity of the effects.|Study means investigate the effects.", "Aumentar haría mayores los efectos.|Ignorar significa no prestar atención a los efectos.|Mitigar significa reducir la gravedad de los efectos.|Estudiar significa investigar los efectos."],
    ["Insights are new or deeper understandings gained from simulations.|Physical tools are objects used to perform work.|Financial support is funding.|Bright lights is a literal reference to illumination.", "Los conocimientos son ideas o comprensiones nuevas o más profundas obtenidas de las simulaciones.|Las herramientas físicas son objetos usados para trabajar.|El apoyo financiero es financiación.|Luces brillantes se refiere literalmente a iluminación."],
    ["Worse implies deterioration.|Improved means better. The text gives greater strength and energy efficiency as examples.|Strange means unusual.|Old refers to age.", "Peores implica deterioro.|Mejoradas significa mejores. El texto da como ejemplos mayor resistencia y eficiencia energética.|Extrañas significa poco usuales.|Antiguas se refiere a la edad."],
    ["Hopeless conveys a lack of prospects.|Expensive concerns price.|Promising means showing potential as a future treatment.|Simple concerns complexity.", "Sin esperanza indica falta de perspectivas.|Caros se refiere al precio.|Prometedores significa que muestran potencial como tratamiento futuro.|Simples se refiere a la complejidad."]
  ];
  quantum.forEach(function (row, i) { second[41 + i] = reasons(row[0], row[1]); });

  function answer(question, options, keys, paragraph) {
    return { question: question, options: options, keys: keys, paragraph: paragraph };
  }

  function examOne(ex, n) {
    if (n <= 10) {
      var row = ex.match.a[n - 1];
      return answer(row.t, Object.entries(ex.match.b), row.accept || [row.k]);
    }
    if (n <= 20) {
      var box = ex.fill[Math.floor((n - 11) / 5)];
      var fill = box.items[(n - 11) % 5];
      return answer(fill.q, Object.entries(box.box), [fill.k]);
    }
    var mc = ex.mc[n - 21];
    return answer(mc.q, lettered(mc.o), [letter(mc.k)]);
  }

  function letter(n) { return String.fromCharCode(65 + n); }
  function lettered(options) {
    return options.map(function (option, i) { return [letter(i), option]; });
  }

  function examTwo(ex, n, es) {
    if (n >= 36 && n <= 40) {
      var tf = ex.trueFalse[n - 36];
      return answer(tf[0], [[true, es ? "Verdadero" : "True"], [false, es ? "Falso" : "False"]], [tf[1]]);
    }
    if (n >= 21 && n <= 35) {
      var box = ex.fill[Math.floor((n - 21) / 5)];
      var fill = box.rows[(n - 21) % 5];
      var prompt = fill[0];
      if (box.passage) {
        prompt = box.passage[0] + box.passage.slice(1).map(function (part, i) {
          return (31 + i === n ? "_____" : box.words[box.rows[i][1]]) + part;
        }).join("");
      }
      return answer(prompt, lettered(box.words), (fill[4] || [fill[1]]).map(letter));
    }
    var row = n <= 20 ? ex.choices[n - 1] : n <= 50 ? ex.reading.questions[n - 41] : ex.reading.vocabulary[n - 51];
    return answer(row[0], lettered(row[1]), row[2] === null ? [] : (row[5] || [row[2]]).map(letter), n >= 41 ? row[4] : n === 12 || n === 25 ? 1 : null);
  }

  window.mesaStudyQuestion = function (exam, n, spanish) {
    var ex = exam === 1
      ? (spanish ? window.MESA_ES.mesa : window.QUIZ_EXAMS.mesa)
      : (spanish ? window.MESA_ES.mesa2 : window.MESA2);
    var result = exam === 1 ? examOne(ex, n) : examTwo(ex, n, spanish);
    var explanations = (exam === 1 ? first : second)[n];
    result.options = result.options.map(function (option, i) {
      return { key: option[0], text: option[1], reason: explanations[i][spanish ? 1 : 0] };
    });
    return result;
  };
})();
