/* English study notes, faithful Spanish translations, and practice for both mesa exams. */
(function () {
  var study = [
    {
      title: ["Quantum Computing","Computación cuántica"],
      lessons: [
        {"title": ["Bits, qubits and superposition", "Bits, cúbits y superposición"], "points": [["A classical bit stores either 0 or 1. A qubit is the basic unit of quantum information.", "Un bit clásico almacena un 0 o un 1. Un cúbit es la unidad básica de información cuántica."], ["It can be in a superposition of the states 0 and 1. Measuring it in that basis yields a single result, 0 or 1.", "Puede estar en una superposición de los estados 0 y 1. Al medirlo en esa base se obtiene un solo resultado, 0 o 1."]]},
        {"title": ["Entanglement and algorithms", "Entrelazamiento y algoritmos"], "points": [["Entanglement produces correlations between qubits that cannot be described by treating each qubit separately. Quantum algorithms can exploit these properties for particular problems.", "El entrelazamiento produce correlaciones entre cúbits que no se pueden describir tratando cada cúbit por separado. Los algoritmos cuánticos pueden aprovechar estas propiedades para resolver problemas específicos."]]},
        {"title": ["Decoherence and error correction", "Decoherencia y corrección de errores"], "points": [["Disturbances from the environment can cause decoherence, the loss of quantum coherence.", "Las perturbaciones del entorno pueden causar decoherencia, es decir, la pérdida de coherencia cuántica."], ["Quantum error correction protects encoded information against errors.", "La corrección de errores cuánticos protege la información codificada frente a errores."]]},
        {"title": ["How qubits are built", "Cómo se construyen los cúbits"], "points": [["Superconducting circuits and trapped ions are two ways to build qubits. Superconductors have no electrical resistance under superconducting conditions, while ion traps use electromagnetic fields to confine ions.", "Los circuitos superconductores y los iones atrapados son dos formas de construir cúbits. Los superconductores no tienen resistencia eléctrica en condiciones de superconductividad, mientras que las trampas de iones usan campos electromagnéticos para confinar iones."]]},
        {"title": ["Materials and drug discovery", "Materiales y descubrimiento de fármacos"], "points": [["The reading distinguishes two applications. Materials science uses quantum simulation to study molecules and materials, including the carbon-capture example.", "La lectura distingue dos aplicaciones. La ciencia de materiales usa la simulación cuántica para estudiar moléculas y materiales, incluido el ejemplo de captura de carbono."], ["Drug discovery uses it to study interactions between drug molecules and biological targets.", "El descubrimiento de fármacos la usa para estudiar interacciones entre moléculas de fármacos y objetivos biológicos."]]},
        {"title": ["Reading vocabulary", "Vocabulario de la lectura"], "points": [["Revolutionary — transformative", "Revolutionary — transformador"], ["Immense — very great", "Immense — enorme"], ["Sensitive — easily affected", "Sensitive — que se ve afectado con facilidad"], ["Mitigate — reduce", "Mitigate — reducir"], ["Promising — showing potential", "Promising — prometedor, que muestra potencial"]]}
      ],
      exams: [
        [1, [7, 13, 28, 40]],
        [2, [12, 25]],
        [2, [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60]]
      ],
      source: ["IBM Quantum Learning","https://quantum.cloud.ibm.com/learning/en/courses/quantum-business-foundations/quantum-computing-fundamentals"]
    },
    {
      title: ["Edge Computing","Computación en el borde"],
      lessons: [
        {"title": ["Local processing and the cloud", "Procesamiento local y en la nube"], "points": [["Edge computing processes data near where it is generated, such as on a device or at a nearby gateway.", "La computación en el borde procesa datos cerca de donde se generan, por ejemplo, en un dispositivo o una puerta de enlace cercana."], ["Cloud computing can send data to a remote data center.", "La computación en la nube puede enviar los datos a un centro remoto."], ["A system can use both: make a local decision first and send selected results to the cloud for long-term storage or analysis.", "Un sistema puede usar las dos: tomar primero una decisión local y enviar resultados seleccionados a la nube para almacenarlos o analizarlos a largo plazo."]]},
        {"title": ["Immediate decisions and later analysis", "Decisiones inmediatas y análisis posterior"], "points": [["A car’s speed readings can require an immediate decision, so processing them locally makes sense.", "Las lecturas de velocidad de un automóvil pueden exigir una decisión inmediata, por lo que tiene sentido procesarlas localmente."], ["Average temperature over several hours can be stored for later analysis.", "La temperatura media de varias horas puede almacenarse para analizarla después."], ["The exam contrast is the urgency of the decision and where processing happens.", "El contraste del examen está en la urgencia de la decisión y el lugar del procesamiento."]]}
      ],
      exams: [
        [1, [8, 36]],
        [2, [20]]
      ],
      source: ["NIST SP 800-82 Rev. 3 · Edge computing, p. 27","https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf#page=44"]
    },
    {
      title: ["5G Mobile Networks","Redes móviles 5G"],
      lessons: [
        {"title": ["What 5G offers", "Qué ofrece el 5G"], "points": [["5G is the fifth generation of mobile network technology. Its design supports lower latency, high data rates and large numbers of connected devices.", "El 5G es la quinta generación de la tecnología de redes móviles. Su diseño admite una menor latencia, altas tasas de transferencia y grandes cantidades de dispositivos conectados."]]},
        {"title": ["Three performance measures", "Tres medidas de rendimiento"], "points": [["Latency measures delay.", "La latencia mide la demora."], ["Throughput measures how much data is transferred per unit of time.", "La tasa de transferencia mide cuántos datos se transfieren por unidad de tiempo."], ["Connection density measures how many devices an area can support.", "La densidad de conexión mide cuántos dispositivos admite un área."]]},
        {"title": ["IMT-2020 use cases", "Casos de uso de IMT-2020"], "points": [["eMBB — Enhanced mobile broadband.", "eMBB — Banda ancha móvil mejorada."], ["URLLC — Ultra-reliable and low-latency communications, such as a time-critical industrial control message.", "URLLC — Comunicaciones ultrafiables y de baja latencia, como un mensaje de control industrial con un plazo crítico."], ["mMTC — Massive machine-type communications, such as connecting many low-data-rate sensors.", "mMTC — Comunicaciones masivas de tipo máquina, como la conexión de muchos sensores con bajas tasas de transferencia."], ["Actual coverage and performance depend on the deployment.", "La cobertura y el rendimiento reales dependen del despliegue."]]}
      ],
      exams: [
        [1, [11, 35]],
        [2, [22, 40]]
      ],
      source: ["ITU-T Y.3106 · IMT-2020 use cases","https://www.itu.int/epublications/publication/itu-t-y-3106-2019-04-quality-of-service-functional-requirements-for-the-imt-2020-network"]
    },
    {
      title: ["Internet of Things (IoT)","Internet de las cosas (IoT)"],
      lessons: [
        {"title": ["Devices, sensors and actuators", "Dispositivos, sensores y actuadores"], "points": [["The Internet of Things is a network of connected physical devices that can collect and exchange data.", "El Internet de las cosas es una red de dispositivos físicos conectados que pueden recopilar e intercambiar datos."], ["A sensor measures a physical condition, such as temperature.", "Un sensor mide una condición física, como la temperatura."], ["An actuator changes a physical condition, for example by opening a valve.", "Un actuador cambia una condición física, por ejemplo, al abrir una válvula."], ["Devices can exchange data through a gateway or with a cloud service.", "Los dispositivos pueden intercambiar datos a través de una puerta de enlace o con un servicio en la nube."]]},
        {"title": ["Four steps in an irrigation system", "Cuatro pasos en un sistema de riego"], "points": [["Collect — A sensor measures soil moisture.", "Recopilar (collect) — Un sensor mide la humedad del suelo."], ["Communicate — The network sends the readings.", "Comunicar (communicate) — La red envía las lecturas."], ["Analyze — A program checks whether the soil is dry.", "Analizar (analyze) — Un programa comprueba si el suelo está seco."], ["Act — A controller opens a valve.", "Actuar (act) — Un controlador abre una válvula."]], "ordered": true}
      ],
      exams: [
        [1, [12, 29]],
        [2, [18, 21, 26, 38]]
      ],
      source: ["NIST SP 800-183 · Networks of ‘Things’","https://csrc.nist.gov/pubs/sp/800/183/final"]
    },
    {
      title: ["Computer Networks: Bridges and the Physical Layer","Redes: puentes y capa física"],
      lessons: [
        {"title": ["Bridges, routers and physical devices", "Puentes, routers y dispositivos físicos"], "points": [["A bridge connects LAN segments at the data-link layer and forwards frames using MAC addresses.", "Un puente conecta segmentos de LAN en la capa de enlace de datos y reenvía tramas a partir de direcciones MAC."], ["A router connects IP networks and forwards packets using IP addresses.", "Un router conecta redes IP y reenvía paquetes a partir de direcciones IP."], ["A physical-layer device handles signals on the medium.", "Un dispositivo de la capa física maneja las señales en el medio."]]},
        {"title": ["OSI layers and data units", "Capas del modelo OSI y unidades de datos"], "points": [["The physical layer transmits bits as signals over a medium such as copper, fiber or radio.", "La capa física transmite bits como señales a través de un medio como cobre, fibra o radio."], ["In the OSI model, bits are associated with the physical layer, frames with the data-link layer and packets with the network layer.", "En el modelo OSI, los bits se asocian con la capa física, las tramas con la capa de enlace y los paquetes con la capa de red."], ["The exam sentence uses packets to refer to the data being carried; the physical layer handles the resulting signals.", "La oración del examen usa packets para referirse a los datos transportados. La capa física maneja las señales resultantes."]]},
        {"title": ["Signals and the words “across” and “along”", "Señales y uso de «across» y «along»"], "points": [["An analogue signal varies continuously.", "Una señal analógica varía de forma continua."], ["Across can describe a transmission across a network or link, while along can describe a signal traveling along a cable.", "Across puede describir una transmisión a través de una red o enlace, mientras que along puede describir una señal que viaja a lo largo de un cable."], ["Both prepositions can be natural in the exam sentence, depending on how the route is described.", "Ambas preposiciones pueden resultar naturales en la oración del examen, según cómo se describa el trayecto."]]}
      ],
      exams: [
        [2, [11, 31, 32, 33, 34, 35]]
      ],
      source: ["Cisco · Bridging and switching","https://www.cisco.com/E-Learning/bulk/guest/celc/fwl/ch11/11_2_4/content.html"]
    },
    {
      title: ["Nanotechnology and Microtechnology","Nanotecnología y microtecnología"],
      lessons: [
        {"title": null, "points": [["Nanotechnology deals with understanding and controlling matter at roughly 1 to 100 nanometers.", "La nanotecnología estudia y controla la materia en escalas de aproximadamente 1 a 100 nanómetros."], ["A nanometer is one billionth of a meter, while a micrometer is one millionth of a meter.", "Un nanómetro es una milmillonésima de metro y un micrómetro es una millonésima de metro."], ["A micrometer equals 1,000 nanometers.", "Un micrómetro equivale a 1.000 nanómetros."], ["Microtechnology generally concerns micrometer-scale structures and devices.", "La microtecnología, en general, se ocupa de estructuras y dispositivos a escala micrométrica."]]}
      ],
      exams: [
        [2, [6]]
      ],
      source: ["National Nanotechnology Coordination Office · About nanotechnology","https://www.nano.gov/about-nanotechnology/"]
    },
    {
      title: ["Computing Trends","Tendencias informáticas"],
      lessons: [
        {"title": null, "points": [["A computing trend is a direction in which technology or its use is changing.", "Una tendencia informática es una dirección en la que cambia la tecnología o su uso."], ["Hardware trends concern devices and components.", "Las tendencias de hardware se relacionan con dispositivos y componentes."], ["Software trends concern programs and platforms.", "Las de software se relacionan con programas y plataformas."], ["A trend can involve both: edge computing can rely on local processors and on software that moves some analysis closer to the data source.", "Una tendencia puede incluir ambos: la computación en el borde puede depender de procesadores locales y de software que traslada parte del análisis a un lugar más cercano a la fuente de datos."]]}
      ],
      exams: [
        [2, [39]]
      ]
    }
  ];
  var multipleChoice = [
    [0,1,["What makes it difficult to obtain accurate results from qubits?","¿Qué dificulta obtener resultados precisos de los cúbits?"],[["Wave interference","Interferencia ondulatoria"],["Environmental decoherence","Decoherencia por el entorno"],["Classical sampling","Muestreo clásico"],["Individual ion confinement","Confinamiento de iones individuales"]],["The reading says disturbances can cause decoherence and introduce errors.","La lectura afirma que las perturbaciones pueden causar decoherencia e introducir errores."]],
    [0,2,["Which material property is mentioned in the reading’s description of superconductors?","¿Qué propiedad menciona la lectura al describir los superconductores?"],[["They confine ions with fields.","Confinan iones con campos."],["They create an energy barrier.","Crean una barrera energética."],["They eliminate electrical resistance.","Eliminan la resistencia eléctrica."],["They isolate atoms in a gas.","Aíslan átomos en un gas."]],["The passage attributes elimination of electrical resistance to superconductors and confinement of ions to ion traps.","El pasaje atribuye la eliminación de resistencia eléctrica a los superconductores y el confinamiento de iones a las trampas de iones."]],
    [0,3,["In the reading, what is the purpose of simulating drug molecule interactions?","En la lectura, ¿para qué se simulan interacciones de moléculas de fármacos?"],[["To design films for carbon capture","Para diseñar películas para capturar carbono"],["To improve the stability of qubits","Para mejorar la estabilidad de los cúbits"],["To build new types of ion traps","Para construir nuevos tipos de trampas de iones"],["To identify promising drug candidates","Para identificar candidatos a fármacos prometedores"]],["The drug-discovery application helps identify candidates; carbon capture is the separate materials science example.","La aplicación al descubrimiento de fármacos ayuda a identificar candidatos. La captura de carbono es el ejemplo distinto de ciencia de materiales."]],
    [1,0,["Which task is the best candidate for edge processing?","¿Qué tarea es la más adecuada para el procesamiento en el borde?"],[["React to a hazardous speed reading.","Reaccionar a una lectura peligrosa de velocidad."],["Archive a vehicle’s maintenance records.","Archivar los registros de mantenimiento del automóvil."],["Compare annual average temperatures.","Comparar promedios anuales de temperatura."],["Back up historical trip summaries.","Respaldar resúmenes históricos de viajes."]],["An urgent speed reading benefits from a decision near the source.","Una lectura urgente de velocidad se beneficia de una decisión cerca de la fuente."]],
    [2,2,["Which 5G use case focuses on connecting a very large number of sensors?","¿Qué caso de uso de 5G se centra en conectar una gran cantidad de sensores?"],[["Enhanced mobile broadband (eMBB)","Banda ancha móvil mejorada (eMBB)"],["Ultra-reliable low-latency communications (URLLC)","Comunicaciones ultrafiables de baja latencia (URLLC)"],["Massive machine-type communications (mMTC)","Comunicaciones masivas de tipo máquina (mMTC)"],["Conventional mobile voice service","Servicio móvil convencional de voz"]],["mMTC prioritizes supporting many connections in the same area.","mMTC prioriza admitir muchas conexiones en una misma área."]],
    [2,1,["Which comparison is supported by the 5G exam material?","¿Qué comparación respalda el material de examen sobre 5G?"],[["All 4G phones can use 5G.","Todos los teléfonos 4G pueden usar 5G."],["5G can offer lower latency.","El 5G puede ofrecer una latencia menor."],["5G requires the same infrastructure.","El 5G requiere la misma infraestructura."],["5G guarantees a lower service price.","El 5G garantiza un menor precio del servicio."]],["Lower latency is a design capability. Price and device compatibility are separate matters.","La menor latencia es una capacidad de diseño. El precio y la compatibilidad son cuestiones distintas."]],
    [3,3,["In an IoT lifecycle, what happens after transmission and before taking action?","En el ciclo de IoT, ¿qué ocurre después de transmitir los datos y antes de actuar?"],[["Collect a sensor reading.","Recopilar una lectura del sensor."],["Connect the sensor to power.","Conectar el sensor a la energía."],["Send the reading over the network.","Enviar la lectura por la red."],["Analyze the reading to make a decision.","Analizar la lectura para tomar una decisión."]],["The sequence is collect, communicate, analyze and act.","El orden es recopilar, comunicar, analizar y actuar."]],
    [4,0,["Which option describes a network bridge?","¿Qué opción describe un puente de red?"],[["A connection between two LAN segments","Una conexión entre dos segmentos de LAN"],["A connection from a cable to an outlet","Una conexión de un cable a una toma"],["A connection selected by an IP router","Una conexión elegida por un router IP"],["A connection between an application and its server","Una conexión entre una aplicación y su servidor"]],["Mesa 2, Q11: a bridge connects segments of a local area network.","Mesa 2, pregunta 11: un puente conecta segmentos de una red de área local."]],
    [5,2,["The exam asks about technology at microscopic dimensions. If the range is about 1–100 nm, which option fits?","El examen pregunta por la tecnología a dimensiones microscópicas. Si el intervalo es de unos 1–100 nm, ¿qué opción encaja?"],[["Microtechnology","Microtecnología"],["Micromachinery","Micromaquinaria"],["Nanotechnology","Nanotecnología"],["Macrotechnology","Macrotecnología"]],["Mesa 2, Q6 is ambiguous as printed. The added size range makes nanotechnology the specific answer.","La pregunta 6 de la Mesa 2 es ambigua tal como está impresa. El intervalo añadido hace de nanotecnología la respuesta específica."]],
    [0,1,["In the reading, what lets a quantum computer work with many possibilities?","Según la lectura, ¿qué permite que una computadora cuántica trabaje con muchas posibilidades?"],[["Cooling and shielding","Refrigeración y blindaje"],["Superposition and entanglement","Superposición y entrelazamiento"],["Storage and transmission","Almacenamiento y transmisión"],["Measurement and decoding","Medición y decodificación"]],["Mesa 2, Q42: the first paragraph names superposition and entanglement.","Mesa 2, pregunta 42: el primer párrafo menciona la superposición y el entrelazamiento."]],
    [0,2,["Which technology for making qubits is NOT named in the reading?","¿Qué tecnología para fabricar cúbits NO se menciona en la lectura?"],[["Superconductors","Superconductores"],["Ion traps","Trampas de iones"],["Silicon chips","Chips de silicio"],["Electromagnetic fields used in ion traps","Campos electromagnéticos usados en trampas de iones"]],["Mesa 2, Q44: the third paragraph mentions the other options, including fields used in ion traps.","Mesa 2, pregunta 44: el tercer párrafo menciona las demás opciones, incluidos los campos usados en trampas de iones."]],
    [0,3,["What are Microsoft and Quantinuum working on according to the reading?","Según la lectura, ¿en qué trabajan Microsoft y Quantinuum?"],[["New materials for carbon capture","Nuevos materiales para capturar carbono"],["Techniques for screening drug candidates","Técnicas para evaluar candidatos a fármacos"],["New types of classical processors","Nuevos tipos de procesadores clásicos"],["Quantum error correction","Corrección de errores cuánticos"]],["Mesa 2, Q46: paragraph 3 links both companies with correcting errors associated with decoherence.","Mesa 2, pregunta 46: el párrafo 3 relaciona a ambas empresas con la corrección de errores asociados a la decoherencia."]],
    [1,1,["Edge computing differs from cloud computing chiefly because it…","La computación en el borde se diferencia de la computación en la nube principalmente porque…"],[["Uses a remote center to analyze data.","Usa un centro remoto para analizar datos."],["Processes data near its source.","Procesa datos cerca de su fuente."],["Sends every reading to a central store.","Envía cada lectura a un almacén central."],["Delays analysis until a batch is complete.","Posterga el análisis hasta completar un lote."]],["Mesa 1, Q36: the defining clue is where processing happens.","Mesa 1, pregunta 36: la pista decisiva es dónde se realiza el procesamiento."]],
    [1,2,["Which use case most clearly calls for processing at the edge?","¿Qué caso requiere más claramente procesamiento en el borde?"],[["Comparing monthly fuel use across a fleet","Comparar el consumo mensual de combustible de una flota"],["Keeping a long-term record of cabin temperature","Guardar un historial de temperatura del habitáculo"],["Using a speed reading for an immediate response","Usar una lectura de velocidad para responder de inmediato"],["Preparing an annual report on engine performance","Preparar un informe anual sobre rendimiento del motor"]],["Mesa 2, Q20: the key distinction is data with immediate consequences versus data for later analysis.","Mesa 2, pregunta 20: la diferencia clave es entre datos con consecuencias inmediatas y datos para un análisis posterior."]],
    [1,0,["A vehicle evaluates a sensor reading locally and sends the result to a data center. Where did the evaluation take place?","Un vehículo evalúa localmente una lectura de sensor y envía el resultado a un centro de datos. ¿Dónde ocurrió la evaluación?"],[["At the edge","En el borde"],["In the central cloud","En la nube central"],["In a batch archive","En un archivo por lotes"],["On a remote analytics server","En un servidor remoto de análisis"]],["The processing is still at the edge even if the result is sent to the cloud later.","El procesamiento sigue ocurriendo en el borde aunque el resultado se envíe después a la nube."]],
    [2,3,["Which mobile generation matches the exam clue about serving a crowded area?","¿Qué generación móvil coincide con la pista del examen sobre dar servicio en un lugar concurrido?"],[["2G","2G"],["3G","3G"],["4G","4G"],["5G","5G"]],["Mesa 2, Q22: the word bank expects 5G. Actual service depends on network deployment.","Mesa 2, pregunta 22: el banco espera 5G. El servicio real depende del despliegue de la red."]],
    [2,0,["Which 5G use case fits an industrial control signal that must arrive reliably and with little delay?","¿Qué caso de uso de 5G corresponde a una señal de control industrial que debe llegar de forma fiable y con poco retraso?"],[["URLLC","URLLC"],["eMBB","eMBB"],["mMTC","mMTC"],["LTE","LTE"]],["URLLC is the use case for ultra-reliable, low-latency communications.","URLLC es el caso de uso de comunicaciones ultrafiables y de baja latencia."]],
    [3,2,["Which sequence matches the IoT lifecycle in the exam?","¿Qué secuencia coincide con el ciclo de IoT del examen?"],[["Communicate, collect, act, analyze","Comunicar, recopilar, actuar, analizar"],["Collect, analyze, act, communicate","Recopilar, analizar, actuar, comunicar"],["Collect, communicate, analyze, act","Recopilar, comunicar, analizar, actuar"],["Analyze, communicate, collect, act","Analizar, comunicar, recopilar, actuar"]],["Mesa 2, Q18: the system gathers data, transfers it, interprets it and then acts.","Mesa 2, pregunta 18: el sistema recopila, transmite e interpreta los datos y después actúa."]],
    [3,0,["Which term describes physical devices connected to exchange data over the internet?","¿Qué término describe dispositivos físicos conectados para intercambiar datos por Internet?"],[["Internet of Things","Internet de las cosas"],["Quantum computing","Computación cuántica"],["Augmented reality","Realidad aumentada"],["Virtual reality","Realidad virtual"]],["Mesa 1, Q12 and Q29, and Mesa 2, Q21 and Q38, point to IoT.","Las preguntas 12 y 29 de la Mesa 1 y las preguntas 21 y 38 de la Mesa 2 apuntan a IoT."]],
    [6,3,["Which statement matches the exam’s description of computing trends?","¿Qué afirmación coincide con la descripción de las tendencias informáticas en el examen?"],[["They apply only to programming syntax.","Solo se aplican a la sintaxis de programación."],["They primarily describe network outages.","Describen principalmente interrupciones de red."],["They describe a fixed hardware specification.","Describen una especificación fija de hardware."],["They often involve hardware and innovation.","Suelen involucrar hardware e innovación."]],["Mesa 2, Q39: the statement says frequently, so it identifies a common feature rather than a universal rule.","Mesa 2, pregunta 39: el enunciado dice «suelen», así que identifica una característica frecuente y no una regla universal."]]
  ];
  var trueFalse = [
    [0,false,"A single measurement of a qubit in the 0/1 basis reveals both values.","Una sola medición de un cúbit en la base 0/1 revela ambos valores.","Each measurement yields one result.","Cada medición da un solo resultado."],
    [0,true,"The reading presents superconductors and ion traps as technologies for building qubits.","La lectura presenta superconductores y trampas de iones como tecnologías para construir cúbits.","Both are mentioned in paragraph 3.","Ambas se mencionan en el párrafo 3."],
    [0,false,"The carbon-capture example belongs to the paragraph on drug discovery.","El ejemplo de captura de carbono aparece en el párrafo sobre descubrimiento de fármacos.","It illustrates materials science instead.","Es un ejemplo de ciencia de materiales."],
    [1,true,"An edge system can respond locally and send selected results to the cloud.","Un sistema en el borde puede responder localmente y enviar resultados seleccionados a la nube.","Local processing and cloud storage can coexist.","El procesamiento local y el almacenamiento en la nube pueden coexistir."],
    [2,false,"Lower latency and greater connection density mean the same thing.","Menor latencia y mayor densidad de conexión significan lo mismo.","Latency measures a delay. Density counts devices in an area.","La latencia mide un retraso. La densidad indica cuántos dispositivos hay en un área."],
    [3,true,"In the exam’s IoT cycle, transmitting a reading is part of the communicate stage.","En el ciclo de IoT del examen, transmitir una lectura forma parte de la etapa de comunicar.","The network sends the data so another component can use it.","La red envía los datos para que otro componente pueda usarlos."],
    [3,false,"A valve that opens in response to a command is the sensor in an irrigation system.","Una válvula que se abre al recibir una orden es el sensor de un sistema de riego.","It is an actuator. The moisture sensor measures a condition.","Es un actuador. El sensor de humedad mide una condición."],
    [4,true,"A network bridge can connect two LAN segments.","Un puente de red puede conectar dos segmentos de LAN.","Mesa 2, Q11: the intended option is a connection of two LANs.","Mesa 2, pregunta 11: la opción esperada es una conexión entre dos LAN."],
    [5,false,"The word “microscopic” alone is enough to distinguish microtechnology from nanotechnology.","La palabra «microscópico» basta por sí sola para distinguir microtecnología de nanotecnología.","Mesa 2, Q6: the printed question needs a more precise scale. Around 1–100 nm points to nanotechnology.","Mesa 2, pregunta 6: el enunciado impreso necesita una escala más precisa. Unos 1–100 nm apuntan a la nanotecnología."],
    [6,true,"Computer trends frequently involve hardware and the release of something new and innovative.","Las tendencias informáticas suelen involucrar hardware y la aparición de algo nuevo e innovador.","Mesa 2, Q39 is broadly true because it says frequently, not always.","La pregunta 39 de la Mesa 2 se toma como verdadera porque dice «suelen», no «siempre»."],
    [0,true,"The carbon-capture example is about developing new materials.","El ejemplo de captura de carbono trata del desarrollo de nuevos materiales.","Mesa 2, Q50: the passage connects carbon capture with materials science.","Mesa 2, pregunta 50: el pasaje relaciona la captura de carbono con la ciencia de materiales."],
    [0,false,"The reading says that quantum disturbance improves the accuracy of calculations.","La lectura dice que las perturbaciones cuánticas mejoran la precisión de los cálculos.","Mesa 2, Q43 and Q49: perturbations can cause decoherence and introduce errors.","Mesa 2, preguntas 43 y 49: las perturbaciones pueden causar decoherencia e introducir errores."],
    [0,true,"In the reading, “mitigate” means to reduce the effects of decoherence.","En la lectura, «mitigate» significa reducir los efectos de la decoherencia.","Mesa 2, Q57: reduce is the closest option.","Mesa 2, pregunta 57: reduce es la alternativa más cercana."],
    [1,true,"Vehicle speed readings with short-term consequences are a plausible use of edge computing.","Las lecturas de velocidad de un automóvil con consecuencias a corto plazo son un uso posible de la computación en el borde.","Mesa 2, Q20: local processing supports a timely decision.","Mesa 2, pregunta 20: el procesamiento local facilita una decisión a tiempo."],
    [1,false,"Processing sensor data exclusively at a distant cloud data center is edge computing.","Procesar datos de sensores exclusivamente en un centro de datos lejano es computación en el borde.","Mesa 1, Q8 and Q36: the processing in the definition occurs close to the source.","Mesa 1, preguntas 8 y 36: el procesamiento de la definición ocurre cerca de la fuente."],
    [1,true,"A gateway near the sensors can analyze readings before sending a summary to the cloud.","Una puerta de enlace cercana a los sensores puede analizar las lecturas antes de enviar un resumen a la nube.","The location of the initial analysis makes this edge processing.","El lugar del análisis inicial hace que sea procesamiento en el borde."],
    [2,true,"The exam identifies lower latency than 4G as a capability of 5G.","El examen identifica una latencia menor que la del 4G como una capacidad del 5G.","Mesa 1, Q35: lower latency is the expected comparison.","Mesa 1, pregunta 35: menor latencia es la comparación esperada."],
    [2,false,"The 5G clue about crowded areas guarantees uninterrupted service at every location.","La pista de 5G sobre lugares concurridos garantiza un servicio ininterrumpido en cualquier lugar.","Mesa 2, Q22 points to 5G, but real coverage and capacity depend on the deployment.","La pregunta 22 de la Mesa 2 apunta a 5G, pero la cobertura y la capacidad reales dependen del despliegue."],
    [2,false,"Massive machine-type communications are intended mainly to connect a small number of high-bandwidth devices.","Las comunicaciones masivas de tipo máquina están pensadas principalmente para conectar pocos dispositivos que usan mucho ancho de banda.","Mesa 2, Q40: mMTC is associated with large numbers of connected devices.","Mesa 2, pregunta 40: mMTC se asocia con una gran cantidad de dispositivos conectados."],
    [3,true,"IoT devices can exchange data with other devices or with a cloud service.","Los dispositivos de IoT pueden intercambiar datos con otros dispositivos o con un servicio en la nube.","Mesa 2, Q21, Q26 and Q38: the common clue is communication among connected devices and systems.","Mesa 2, preguntas 21, 26 y 38: la pista común es la comunicación entre dispositivos y sistemas conectados."]
  ];
  var terms = [
    [0,"Superposition","Superposición","A state expressed as a combination of basis states.","Estado expresado como una combinación de estados de la base."],
    [0,"Entanglement","Entrelazamiento","Correlations between qubits that cannot be described by considering each separately.","Correlaciones entre cúbits que no se pueden describir considerando cada uno por separado."],
    [0,"Decoherence","Decoherencia","Loss of quantum coherence due to interaction with the surroundings.","Pérdida de coherencia cuántica por interacción con el entorno."],
    [0,"Superconductors","Superconductores","Materials with no electrical resistance under superconducting conditions.","Materiales sin resistencia eléctrica en condiciones de superconductividad."],
    [0,"Ion traps","Trampas de iones","Systems that use electromagnetic fields to confine ions.","Sistemas que usan campos electromagnéticos para confinar iones."],
    [0,"Qubit","Cúbit","Basic unit of quantum information.","Unidad básica de información cuántica."],
    [1,"Edge computing","Computación en el borde","Processing data close to where it is generated.","Procesamiento de datos cerca de donde se generan."],
    [1,"Near the data source","Cerca de la fuente de datos","Location that distinguishes edge processing from remote cloud analysis.","Lugar que distingue el procesamiento en el borde del análisis remoto en la nube."],
    [1,"Short-term implications","Consecuencias a corto plazo","A speed reading in a car that can require an immediate decision.","Lectura de velocidad de un automóvil que puede exigir una decisión inmediata."],
    [1,"Long-term storage","Almacenamiento a largo plazo","Keeping temperature averages for later analysis.","Conservar promedios de temperatura para analizarlos después."],
    [2,"mMTC","mMTC","5G use case for a large number of connected devices.","Caso de uso de 5G para una gran cantidad de dispositivos conectados."],
    [2,"5G","5G","Fifth generation of wireless mobile network technology.","Quinta generación de tecnología de redes móviles inalámbricas."],
    [2,"Lower latency","Menor latencia","A shorter delay before a response.","Un retraso más breve antes de recibir una respuesta."],
    [2,"URLLC","URLLC","5G scenario for reliable communication with a short delay.","Escenario de 5G para comunicaciones fiables con poco retraso."],
    [3,"Actuator","Actuador","Component that changes a physical condition in response to a command.","Componente que cambia una condición física al recibir una orden."],
    [3,"Internet of Things","Internet de las cosas","Network of connected physical devices that exchange data.","Red de dispositivos físicos conectados que intercambian datos."],
    [3,"Analyze","Analizar","Interpret the data after it has been communicated and before acting.","Interpretar los datos después de comunicarlos y antes de actuar."],
    [4,"Bridge","Puente","Device that forwards frames between LAN segments based on MAC addresses.","Dispositivo que reenvía tramas entre segmentos de LAN a partir de direcciones MAC."],
    [5,"Nanotechnology","Nanotecnología","Study and control of matter at approximately 1–100 nanometers.","Estudio y control de la materia en escalas de aproximadamente 1 a 100 nanómetros."],
    [6,"Computing trends","Tendencias informáticas","Developments that can involve new hardware and other innovations.","Cambios que pueden incluir hardware nuevo y otras innovaciones."]
  ];

  function bank(spanish) {
    var l = spanish ? 1 : 0;
    function reference(topic) {
      return spanish ? study[topic].title[1] : [null, study[topic].title[0]];
    }
    function explanation(pair) {
      return { en: pair[0], es: pair[1] };
    }
    return {
      title: spanish ? "Otros temas" : "Other topics",
      doc: "Other topics · Study guide",
      color: "#168b92",
      mc: multipleChoice.map(function (row) {
        return { q: row[2][l], o: row[3].map(function (option) { return option[l]; }),
          a: row[1], r: reference(row[0]), clarification: explanation(row[4]) };
      }),
      tf: trueFalse.map(function (row) {
        return { s: row[2 + l], a: row[1], r: reference(row[0]), clarification: explanation(row.slice(4)) };
      }),
      match: [0, 5, 10, 15].map(function (start, i) {
        return {
          title: [
            study[0].title[l],
            spanish ? "Cúbits y computación en el borde" : "Qubits and edge computing",
            spanish ? "5G e Internet de las cosas" : "5G and the Internet of Things",
            spanish ? "IoT y otros conceptos de mesa" : "IoT and other exam concepts"
          ][i],
          pairs: terms.slice(start, start + 5).map(function (row) {
            return { l: row[1 + l], rt: row[3 + l], r: reference(row[0]) };
          })
        };
      })
    };
  }

  window.MESA_TOPICS = study;
  window.QUIZ_DATA.otros = bank(false);
  window.QUIZ_ES.otros = bank(true);
})();
