/* Unit 6 - Blockchain */
window.QUIZ_DATA.u6 = {
  "id": "u6",
  "number": 6,
  "title": "Blockchain",
  "doc": "Unit 6 Blockchain",
  "color": "#5b6fb3",
  "mc": [
    {
      "q": "Which description best fits a blockchain?",
      "o": [
        "A central payment database",
        "A distributed digital ledger",
        "A digital asset exchange",
        "A private key storage device"
      ],
      "a": 1,
      "r": [
        "2",
        "Definition"
      ]
    },
    {
      "q": "What does “append-only” mean for a ledger?",
      "o": [
        "Old entries are replaced in order",
        "Each update erases a block",
        "Entries are sorted by amount",
        "New entries are added at the end"
      ],
      "a": 3,
      "r": [
        "2",
        "Definition"
      ]
    },
    {
      "q": "How does the text classify Bitcoin?",
      "o": [
        "A consensus mechanism",
        "A type of ledger",
        "A cryptocurrency",
        "A digital wallet"
      ],
      "a": 2,
      "r": [
        "3",
        "Bitcoin"
      ]
    },
    {
      "q": "What role does cryptocurrency play in a transfer?",
      "o": [
        "It transfers value",
        "It verifies identities",
        "It links blocks",
        "It records the time"
      ],
      "a": 0,
      "r": [
        "3",
        "Cryptocurrency"
      ]
    },
    {
      "q": "What begins the process described in section 6.2?",
      "o": [
        "A user initiates a transaction",
        "A miner receives a reward",
        "A node links two blocks",
        "A validator forms a block"
      ],
      "a": 0,
      "r": [
        "3",
        "Step 1"
      ]
    },
    {
      "q": "Where does a submitted transaction go for validation?",
      "o": [
        "To a central bank",
        "To a wallet provider",
        "To a single auditor",
        "To network nodes"
      ],
      "a": 3,
      "r": [
        "4",
        "Step 2"
      ]
    },
    {
      "q": "What do nodes check before approving a Bitcoin payment?",
      "o": [
        "The wallet brand",
        "Available funds",
        "The exchange rate",
        "Mining costs"
      ],
      "a": 1,
      "r": [
        "4",
        "Step 3"
      ]
    },
    {
      "q": "What does a block group together?",
      "o": [
        "Pending requests",
        "Validator addresses",
        "Verified transactions",
        "Private signing keys"
      ],
      "a": 2,
      "r": [
        "5",
        "Step 4"
      ]
    },
    {
      "q": "What does the parent hash identify?",
      "o": [
        "The next transaction",
        "The preceding block",
        "The current validator",
        "The first wallet"
      ],
      "a": 1,
      "r": [
        "6",
        "Blocks, transactions and chains"
      ]
    },
    {
      "q": "What happens to the link with the next block if a past block is altered?",
      "o": [
        "The timestamp resets",
        "The link stays valid",
        "The next block changes owners",
        "The hashes no longer match"
      ],
      "a": 3,
      "r": [
        "6",
        "Blocks, transactions and chains"
      ]
    },
    {
      "q": "Who earns the right to add a block under proof of work?",
      "o": [
        "The first miner to solve the puzzle",
        "The node with the oldest ledger",
        "The validator with the largest stake",
        "The sender of the first payment"
      ],
      "a": 0,
      "r": [
        "7",
        "Mining"
      ]
    },
    {
      "q": "Which property of a hash stays constant when the input grows?",
      "o": [
        "Character order",
        "The first digit",
        "Output length",
        "The final value"
      ],
      "a": 2,
      "r": [
        "7",
        "Cryptographic hashing"
      ]
    },
    {
      "q": "Which network can people join without prior approval?",
      "o": [
        "A private blockchain",
        "A consortium blockchain",
        "A restricted network",
        "A public blockchain"
      ],
      "a": 3,
      "r": [
        "7",
        "Public and private blockchains"
      ]
    },
    {
      "q": "Several trusted organizations share control over a restricted network. Which model fits?",
      "o": [
        "Private",
        "Public",
        "Consortium",
        "Hybrid"
      ],
      "a": 2,
      "r": [
        "8",
        "Consortium blockchains"
      ]
    },
    {
      "q": "Which model explicitly combines open records with restricted ones?",
      "o": [
        "Consortium",
        "Hybrid",
        "Public",
        "Private"
      ],
      "a": 1,
      "r": [
        "8",
        "Hybrid blockchains"
      ]
    },
    {
      "q": "Which benefit makes hidden changes easier for participants to spot?",
      "o": [
        "Transparency",
        "Faster settlement",
        "Automation",
        "Lower costs"
      ],
      "a": 0,
      "r": [
        "8",
        "Benefits"
      ]
    },
    {
      "q": "Which tool executes agreements when their conditions are met?",
      "o": [
        "A digital wallet",
        "A public key",
        "A consensus mechanism",
        "A smart contract"
      ],
      "a": 3,
      "r": [
        "8",
        "Benefits"
      ]
    },
    {
      "q": "Which limitation explains why a busy network may slow down?",
      "o": [
        "Regulatory uncertainty",
        "Limited scalability",
        "Permanent errors",
        "High energy use"
      ],
      "a": 1,
      "r": [
        "9",
        "Limitations"
      ]
    },
    {
      "q": "Which benefit helps track goods through a supply chain?",
      "o": [
        "Immutability",
        "Faster settlement",
        "Traceability",
        "Lower fees"
      ],
      "a": 2,
      "r": [
        "9",
        "Traceability"
      ]
    },
    {
      "q": "What can users create and control in a blockchain identity system?",
      "o": [
        "Decentralized identifiers",
        "Network validation rules",
        "Transaction fees",
        "Mining rewards"
      ],
      "a": 0,
      "r": [
        "10",
        "Digital identity"
      ]
    }
  ],
  "tf": [
    {
      "s": "The peer-to-peer model relies on a single company to approve ledger updates.",
      "a": false,
      "r": [
        "2",
        "Definition"
      ]
    },
    {
      "s": "Cryptography makes unauthorized changes to recorded transactions difficult.",
      "a": true,
      "r": [
        "2",
        "Definition"
      ]
    },
    {
      "s": "Bitcoin was launched in 2009, according to the text.",
      "a": true,
      "r": [
        "3",
        "Bitcoin"
      ]
    },
    {
      "s": "A company must issue a cryptocurrency to use blockchain for document verification.",
      "a": false,
      "r": [
        "3",
        "Cryptocurrency"
      ]
    },
    {
      "s": "A Bitcoin transfer records the amount but leaves out the receiver’s address.",
      "a": false,
      "r": [
        "3",
        "Step 1"
      ]
    },
    {
      "s": "A submitted transaction is shared across a network of connected computers.",
      "a": true,
      "r": [
        "4",
        "Step 2"
      ]
    },
    {
      "s": "Nodes choose new validation rules for each incoming payment.",
      "a": false,
      "r": [
        "4",
        "Step 3"
      ]
    },
    {
      "s": "The network approves transactions before they are grouped into a block.",
      "a": true,
      "r": [
        "5",
        "Step 4"
      ]
    },
    {
      "s": "Nodes keep copies of the ledger and communicate updates to one another.",
      "a": true,
      "r": [
        "6",
        "Blocks, transactions and chains"
      ]
    },
    {
      "s": "Changing a past block leaves the validity of later blocks unaffected.",
      "a": false,
      "r": [
        "6",
        "Blocks, transactions and chains"
      ]
    },
    {
      "s": "A mining reward can include transaction fees as well as newly created cryptocurrency.",
      "a": true,
      "r": [
        "7",
        "Mining"
      ]
    },
    {
      "s": "A small change in the input produces a predictable change in its hash.",
      "a": false,
      "r": [
        "7",
        "Cryptographic hashing"
      ]
    },
    {
      "s": "A private blockchain makes its transaction history visible to the general public.",
      "a": false,
      "r": [
        "7",
        "Public and private blockchains"
      ]
    },
    {
      "s": "A consortium can limit access while sharing governance among several groups.",
      "a": true,
      "r": [
        "8",
        "Consortium blockchains"
      ]
    },
    {
      "s": "Hybrid networks apply the same access permissions to every record.",
      "a": false,
      "r": [
        "8",
        "Hybrid blockchains"
      ]
    },
    {
      "s": "Decentralization reduces dependence on a single organization for transaction approval.",
      "a": true,
      "r": [
        "8",
        "Benefits"
      ]
    },
    {
      "s": "Smart contracts can reduce delays caused by manual processing.",
      "a": true,
      "r": [
        "8",
        "Benefits"
      ]
    },
    {
      "s": "Differences in national laws make compliance simpler for companies operating across borders.",
      "a": false,
      "r": [
        "9",
        "Limitations"
      ]
    },
    {
      "s": "An incorrect entry becomes easier to reverse once it is confirmed.",
      "a": false,
      "r": [
        "9",
        "Limitations"
      ]
    },
    {
      "s": "Separating voter identity from ballot data can help preserve anonymity.",
      "a": true,
      "r": [
        "10",
        "Voting systems"
      ]
    }
  ],
  "match": [
    {
      "title": "Ledger structure",
      "pairs": [
        {
          "l": "Blockchain",
          "rt": "A digital ledger organized into linked blocks",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Block",
          "rt": "A batch of transactions with a timestamp",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Transaction",
          "rt": "A single recorded transfer of data or value",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Node",
          "rt": "A computer that checks transactions on the network",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Distributed ledger",
          "rt": "A database replicated and synchronized across locations",
          "r": [
            "1",
            "Vocabulary"
          ]
        }
      ]
    },
    {
      "title": "Consensus and network changes",
      "pairs": [
        {
          "l": "Consensus",
          "rt": "Agreement on the valid state of the ledger",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Mining",
          "rt": "Competition to solve a puzzle and add a block",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Proof of work",
          "rt": "A mechanism requiring computational effort",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Proof of stake",
          "rt": "Validator selection based on committed cryptocurrency",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Fork",
          "rt": "A split into two paths in the chain",
          "r": [
            "1",
            "Vocabulary"
          ]
        }
      ]
    },
    {
      "title": "Keys and digital assets",
      "pairs": [
        {
          "l": "Wallet",
          "rt": "Software or hardware that stores private keys",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Private key",
          "rt": "A secret code used to sign transactions",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Public key",
          "rt": "A shareable code used to verify signatures",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Token",
          "rt": "A digital unit of value issued on a blockchain",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Double spending",
          "rt": "Using the same digital funds more than once",
          "r": [
            "1",
            "Vocabulary"
          ]
        }
      ]
    },
    {
      "title": "Properties and tools",
      "pairs": [
        {
          "l": "Decentralization",
          "rt": "Control shared among independent participants",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Cryptographic hash",
          "rt": "A function that produces a fixed-length fingerprint",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Immutability",
          "rt": "Resistance to changes in confirmed records",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Transparency",
          "rt": "The ability to inspect the same transaction history",
          "r": [
            "1",
            "Vocabulary"
          ]
        },
        {
          "l": "Smart contract",
          "rt": "A program that executes an agreement automatically",
          "r": [
            "1",
            "Vocabulary"
          ]
        }
      ]
    }
  ]
};

window.QUIZ_ES.u6 = {
  "title": "Cadena de bloques",
  "mc": [
    {
      "q": "¿Qué descripción se ajusta mejor a una cadena de bloques?",
      "o": [
        "Una base de datos central de pagos",
        "Un registro digital distribuido",
        "Una plataforma de intercambio de activos digitales",
        "Un dispositivo para almacenar claves privadas"
      ],
      "r": "Definición"
    },
    {
      "q": "¿Qué significa «append-only» en un registro?",
      "o": [
        "Las entradas antiguas se reemplazan en orden",
        "Cada actualización borra un bloque",
        "Las entradas se ordenan por monto",
        "Las entradas nuevas se añaden al final"
      ],
      "r": "Definición"
    },
    {
      "q": "¿Cómo clasifica el texto a Bitcoin?",
      "o": [
        "Un mecanismo de consenso",
        "Un tipo de registro",
        "Una criptomoneda",
        "Una billetera digital"
      ],
      "r": "Bitcoin"
    },
    {
      "q": "¿Qué función cumple la criptomoneda en una transferencia?",
      "o": [
        "Transfiere valor",
        "Verifica identidades",
        "Enlaza bloques",
        "Registra la hora"
      ],
      "r": "Criptomoneda"
    },
    {
      "q": "¿Qué inicia el proceso descrito en la sección 6.2?",
      "o": [
        "Un usuario inicia una transacción",
        "Un minero recibe una recompensa",
        "Un nodo enlaza dos bloques",
        "Un validador forma un bloque"
      ],
      "r": "Paso 1"
    },
    {
      "q": "¿Adónde se envía una transacción para su validación?",
      "o": [
        "A un banco central",
        "A un proveedor de billeteras",
        "A un único auditor",
        "A los nodos de la red"
      ],
      "r": "Paso 2"
    },
    {
      "q": "¿Qué comprueban los nodos antes de aprobar un pago en Bitcoin?",
      "o": [
        "La marca de la billetera",
        "Los fondos disponibles",
        "El tipo de cambio",
        "Los costos de minería"
      ],
      "r": "Paso 3"
    },
    {
      "q": "¿Qué agrupa un bloque?",
      "o": [
        "Solicitudes pendientes",
        "Direcciones de validadores",
        "Transacciones verificadas",
        "Claves privadas de firma"
      ],
      "r": "Paso 4"
    },
    {
      "q": "¿Qué identifica el «parent hash»?",
      "o": [
        "La siguiente transacción",
        "El bloque precedente",
        "El validador actual",
        "La primera billetera"
      ],
      "r": "Bloques, transacciones y cadenas"
    },
    {
      "q": "¿Qué ocurre con el enlace al bloque siguiente si se altera un bloque anterior?",
      "o": [
        "La marca de tiempo se reinicia",
        "El enlace sigue siendo válido",
        "El siguiente bloque cambia de propietario",
        "Los hashes dejan de coincidir"
      ],
      "r": "Bloques, transacciones y cadenas"
    },
    {
      "q": "¿Quién obtiene el derecho de añadir un bloque en la prueba de trabajo?",
      "o": [
        "El primer minero que resuelve el problema",
        "El nodo con el registro más antiguo",
        "El validador con la mayor participación",
        "El emisor del primer pago"
      ],
      "r": "Minería"
    },
    {
      "q": "¿Qué propiedad de un hash permanece constante cuando aumenta el tamaño de la entrada?",
      "o": [
        "El orden de los caracteres",
        "El primer dígito",
        "La longitud de la salida",
        "El valor final"
      ],
      "r": "Cálculo de hashes criptográficos"
    },
    {
      "q": "¿A qué red pueden unirse las personas sin autorización previa?",
      "o": [
        "Una cadena de bloques privada",
        "Una cadena de bloques de consorcio",
        "Una red restringida",
        "Una cadena de bloques pública"
      ],
      "r": "Cadenas públicas y privadas"
    },
    {
      "q": "Varias organizaciones de confianza comparten el control de una red restringida. ¿Qué modelo corresponde?",
      "o": [
        "Privado",
        "Público",
        "Consorcio",
        "Híbrido"
      ],
      "r": "Cadenas de consorcio"
    },
    {
      "q": "¿Qué modelo combina expresamente registros abiertos con registros restringidos?",
      "o": [
        "Consorcio",
        "Híbrido",
        "Público",
        "Privado"
      ],
      "r": "Cadenas híbridas"
    },
    {
      "q": "¿Qué ventaja facilita que los participantes detecten cambios ocultos?",
      "o": [
        "Transparencia",
        "Liquidación más rápida",
        "Automatización",
        "Menores costos"
      ],
      "r": "Ventajas"
    },
    {
      "q": "¿Qué herramienta ejecuta acuerdos cuando se cumplen sus condiciones?",
      "o": [
        "Una billetera digital",
        "Una clave pública",
        "Un mecanismo de consenso",
        "Un contrato inteligente"
      ],
      "r": "Ventajas"
    },
    {
      "q": "¿Qué limitación explica por qué una red con mucho tráfico puede volverse lenta?",
      "o": [
        "Incertidumbre regulatoria",
        "Escalabilidad limitada",
        "Errores permanentes",
        "Alto consumo de energía"
      ],
      "r": "Limitaciones"
    },
    {
      "q": "¿Qué ventaja ayuda a seguir el recorrido de los productos por una cadena de suministro?",
      "o": [
        "Inmutabilidad",
        "Liquidación más rápida",
        "Trazabilidad",
        "Menores comisiones"
      ],
      "r": "Trazabilidad"
    },
    {
      "q": "¿Qué pueden crear y controlar los usuarios en un sistema de identidad basado en blockchain?",
      "o": [
        "Identificadores descentralizados",
        "Reglas de validación de la red",
        "Comisiones por transacción",
        "Recompensas de minería"
      ],
      "r": "Identidad digital"
    }
  ],
  "tf": [
    {
      "s": "El modelo entre pares depende de una sola empresa para aprobar las actualizaciones del registro.",
      "r": "Definición"
    },
    {
      "s": "La criptografía dificulta los cambios no autorizados en las transacciones registradas.",
      "r": "Definición"
    },
    {
      "s": "Según el texto, Bitcoin se lanzó en 2009.",
      "r": "Bitcoin"
    },
    {
      "s": "Una empresa debe emitir una criptomoneda para usar blockchain en la verificación de documentos.",
      "r": "Criptomoneda"
    },
    {
      "s": "Una transferencia de Bitcoin registra el monto pero omite la dirección del destinatario.",
      "r": "Paso 1"
    },
    {
      "s": "Una transacción enviada se comparte en una red de computadoras conectadas.",
      "r": "Paso 2"
    },
    {
      "s": "Los nodos eligen nuevas reglas de validación para cada pago entrante.",
      "r": "Paso 3"
    },
    {
      "s": "La red aprueba las transacciones antes de que se agrupen en un bloque.",
      "r": "Paso 4"
    },
    {
      "s": "Los nodos guardan copias del registro y se comunican las actualizaciones entre sí.",
      "r": "Bloques, transacciones y cadenas"
    },
    {
      "s": "Modificar un bloque anterior no afecta la validez de los bloques posteriores.",
      "r": "Bloques, transacciones y cadenas"
    },
    {
      "s": "Una recompensa de minería puede incluir comisiones por transacción además de criptomonedas recién creadas.",
      "r": "Minería"
    },
    {
      "s": "Un pequeño cambio en la entrada produce un cambio predecible en su hash.",
      "r": "Cálculo de hashes criptográficos"
    },
    {
      "s": "Una cadena de bloques privada permite que el público en general vea su historial de transacciones.",
      "r": "Cadenas públicas y privadas"
    },
    {
      "s": "Un consorcio puede limitar el acceso y a la vez compartir la gobernanza entre varios grupos.",
      "r": "Cadenas de consorcio"
    },
    {
      "s": "Las redes híbridas aplican los mismos permisos de acceso a todos los registros.",
      "r": "Cadenas híbridas"
    },
    {
      "s": "La descentralización reduce la dependencia de una sola organización para aprobar transacciones.",
      "r": "Ventajas"
    },
    {
      "s": "Los contratos inteligentes pueden reducir las demoras causadas por el procesamiento manual.",
      "r": "Ventajas"
    },
    {
      "s": "Las diferencias entre las leyes nacionales simplifican el cumplimiento normativo para las empresas que operan en varios países.",
      "r": "Limitaciones"
    },
    {
      "s": "Una entrada incorrecta se vuelve más fácil de revertir una vez confirmada.",
      "r": "Limitaciones"
    },
    {
      "s": "Separar la identidad del votante de los datos de la papeleta puede ayudar a preservar el anonimato.",
      "r": "Sistemas de votación"
    }
  ],
  "match": [
    {
      "title": "Estructura del registro",
      "pairs": [
        {
          "l": "Cadena de bloques",
          "rt": "Registro digital organizado en bloques enlazados",
          "r": "Vocabulario"
        },
        {
          "l": "Bloque",
          "rt": "Conjunto de transacciones con una marca de tiempo",
          "r": "Vocabulario"
        },
        {
          "l": "Transacción",
          "rt": "Una transferencia registrada de datos o valor",
          "r": "Vocabulario"
        },
        {
          "l": "Nodo",
          "rt": "Computadora que comprueba transacciones en la red",
          "r": "Vocabulario"
        },
        {
          "l": "Registro distribuido",
          "rt": "Base de datos replicada y sincronizada en varias ubicaciones",
          "r": "Vocabulario"
        }
      ]
    },
    {
      "title": "Consenso y cambios en la red",
      "pairs": [
        {
          "l": "Consenso",
          "rt": "Acuerdo sobre el estado válido del registro",
          "r": "Vocabulario"
        },
        {
          "l": "Minería",
          "rt": "Competencia para resolver un problema y añadir un bloque",
          "r": "Vocabulario"
        },
        {
          "l": "Prueba de trabajo",
          "rt": "Mecanismo que exige esfuerzo computacional",
          "r": "Vocabulario"
        },
        {
          "l": "Prueba de participación",
          "rt": "Selección de validadores según la criptomoneda comprometida",
          "r": "Vocabulario"
        },
        {
          "l": "Bifurcación",
          "rt": "División de la cadena en dos caminos",
          "r": "Vocabulario"
        }
      ]
    },
    {
      "title": "Claves y activos digitales",
      "pairs": [
        {
          "l": "Billetera",
          "rt": "Software o hardware que guarda claves privadas",
          "r": "Vocabulario"
        },
        {
          "l": "Clave privada",
          "rt": "Código secreto que se usa para firmar transacciones",
          "r": "Vocabulario"
        },
        {
          "l": "Clave pública",
          "rt": "Código que se puede compartir para verificar firmas",
          "r": "Vocabulario"
        },
        {
          "l": "Token",
          "rt": "Unidad digital de valor emitida en una cadena de bloques",
          "r": "Vocabulario"
        },
        {
          "l": "Doble gasto",
          "rt": "Usar los mismos fondos digitales más de una vez",
          "r": "Vocabulario"
        }
      ]
    },
    {
      "title": "Propiedades y herramientas",
      "pairs": [
        {
          "l": "Descentralización",
          "rt": "Control compartido entre participantes independientes",
          "r": "Vocabulario"
        },
        {
          "l": "Hash criptográfico",
          "rt": "Función que produce una huella de longitud fija",
          "r": "Vocabulario"
        },
        {
          "l": "Inmutabilidad",
          "rt": "Resistencia a cambios en registros confirmados",
          "r": "Vocabulario"
        },
        {
          "l": "Transparencia",
          "rt": "Capacidad de consultar el mismo historial de transacciones",
          "r": "Vocabulario"
        },
        {
          "l": "Contrato inteligente",
          "rt": "Programa que ejecuta un acuerdo automáticamente",
          "r": "Vocabulario"
        }
      ]
    }
  ]
};

window.QUIZ_EXAMS.u6 = {
  "mcOnly": true,
  "mc": [
    {
      "q": "Which two advantages let users share control and inspect the same records?",
      "o": [
        "Automation and faster settlement",
        "Security and lower costs",
        "Decentralization and transparency",
        "Traceability and immutability"
      ],
      "k": 2,
      "es": {
        "q": "¿Qué dos ventajas permiten a los usuarios compartir el control y consultar los mismos registros?",
        "o": [
          "Automatización y liquidación más rápida",
          "Seguridad y menores costos",
          "Descentralización y transparencia",
          "Trazabilidad e inmutabilidad"
        ]
      }
    },
    {
      "q": "How do nodes agree on the current state of the ledger?",
      "o": [
        "Through consensus",
        "Through a timestamp",
        "Through a wallet",
        "Through a private key"
      ],
      "k": 0,
      "es": {
        "q": "¿Cómo se ponen de acuerdo los nodos sobre el estado actual del registro?",
        "o": [
          "Mediante el consenso",
          "Mediante una marca de tiempo",
          "Mediante una billetera",
          "Mediante una clave privada"
        ]
      }
    },
    {
      "q": "Which item is an example of a single transaction?",
      "o": [
        "A batch of approved payments",
        "A copy of the shared ledger",
        "A chain of linked blocks",
        "A transfer between addresses"
      ],
      "k": 3,
      "es": {
        "q": "¿Qué elemento es un ejemplo de una sola transacción?",
        "o": [
          "Un lote de pagos aprobados",
          "Una copia del registro compartido",
          "Una cadena de bloques enlazados",
          "Una transferencia entre direcciones"
        ]
      }
    },
    {
      "q": "What distinguishes blockchain from Bitcoin?",
      "o": [
        "Blockchain is a unit of digital currency",
        "Blockchain is the underlying technology",
        "Blockchain is the Bitcoin reward system",
        "Blockchain is a payment address"
      ],
      "k": 1,
      "es": {
        "q": "¿Qué distingue a blockchain de Bitcoin?",
        "o": [
          "Blockchain es una unidad de moneda digital",
          "Blockchain es la tecnología subyacente",
          "Blockchain es el sistema de recompensas de Bitcoin",
          "Blockchain es una dirección de pago"
        ]
      }
    },
    {
      "q": "Which detail indicates when a block was created?",
      "o": [
        "Its parent hash",
        "Its timestamp",
        "Its size",
        "Its transaction count"
      ],
      "k": 1,
      "es": {
        "q": "¿Qué dato indica cuándo se creó un bloque?",
        "o": [
          "Su hash de referencia al bloque anterior",
          "Su marca de tiempo",
          "Su tamaño",
          "Su número de transacciones"
        ]
      }
    },
    {
      "q": "Which step comes just before the verified transactions are grouped together?",
      "o": [
        "Nodes validate the transactions",
        "Miners collect their rewards",
        "The block joins the chain",
        "Users submit their requests"
      ],
      "k": 0,
      "es": {
        "q": "¿Qué paso ocurre justo antes de agrupar las transacciones verificadas?",
        "o": [
          "Los nodos validan las transacciones",
          "Los mineros cobran sus recompensas",
          "El bloque se une a la cadena",
          "Los usuarios envían sus solicitudes"
        ]
      }
    },
    {
      "q": "What creates the link between consecutive blocks?",
      "o": [
        "The next block’s timestamp",
        "The receiver’s public key",
        "The sender’s wallet address",
        "The previous block’s hash"
      ],
      "k": 3,
      "es": {
        "q": "¿Qué crea el enlace entre bloques consecutivos?",
        "o": [
          "La marca de tiempo del bloque siguiente",
          "La clave pública del destinatario",
          "La dirección de la billetera del emisor",
          "El hash del bloque anterior"
        ]
      }
    },
    {
      "q": "Which term describes a chain splitting into two paths?",
      "o": [
        "Block",
        "Token",
        "Fork",
        "Node"
      ],
      "k": 2,
      "es": {
        "q": "¿Qué término describe una cadena que se divide en dos caminos?",
        "o": [
          "Bloque",
          "Token",
          "Bifurcación",
          "Nodo"
        ]
      }
    },
    {
      "q": "Which mechanism selects validators based on the amount they commit?",
      "o": [
        "Proof of stake",
        "Proof of work",
        "Cryptographic hashing",
        "Digital signing"
      ],
      "k": 0,
      "es": {
        "q": "¿Qué mecanismo selecciona validadores según la cantidad que comprometen?",
        "o": [
          "Prueba de participación",
          "Prueba de trabajo",
          "Cálculo de hashes criptográficos",
          "Firma digital"
        ]
      }
    },
    {
      "q": "Which item must the owner keep secret to retain control of an address?",
      "o": [
        "The public key",
        "The block hash",
        "The payment address",
        "The private key"
      ],
      "k": 3,
      "es": {
        "q": "¿Qué elemento debe mantener en secreto el propietario para conservar el control de una dirección?",
        "o": [
          "La clave pública",
          "El hash del bloque",
          "La dirección de pago",
          "La clave privada"
        ]
      }
    },
    {
      "q": "What can a recipient use to verify a digital signature?",
      "o": [
        "The recipient’s private key",
        "The sender’s public key",
        "The transaction amount",
        "The block timestamp"
      ],
      "k": 1,
      "es": {
        "q": "¿Qué puede usar un destinatario para verificar una firma digital?",
        "o": [
          "La clave privada del destinatario",
          "La clave pública del emisor",
          "El monto de la transacción",
          "La marca de tiempo del bloque"
        ]
      }
    },
    {
      "q": "Which risk arises when someone tries to reuse funds already spent?",
      "o": [
        "A permanent error",
        "A network fork",
        "Double spending",
        "A validation delay"
      ],
      "k": 2,
      "es": {
        "q": "¿Qué riesgo surge cuando alguien intenta reutilizar fondos ya gastados?",
        "o": [
          "Un error permanente",
          "Una bifurcación de la red",
          "Doble gasto",
          "Una demora de validación"
        ]
      }
    },
    {
      "q": "Which type of network suits a single company that restricts all records to approved staff?",
      "o": [
        "Hybrid",
        "Public",
        "Private",
        "Consortium"
      ],
      "k": 2,
      "es": {
        "q": "¿Qué tipo de red le conviene a una sola empresa que restringe todos los registros al personal autorizado?",
        "o": [
          "Híbrida",
          "Pública",
          "Privada",
          "De consorcio"
        ]
      }
    },
    {
      "q": "What distinguishes a consortium from a network run by one owner?",
      "o": [
        "Restricted access",
        "Digital signatures",
        "Transaction records",
        "Shared governance"
      ],
      "k": 3,
      "es": {
        "q": "¿Qué distingue a un consorcio de una red dirigida por un solo propietario?",
        "o": [
          "Acceso restringido",
          "Firmas digitales",
          "Registros de transacciones",
          "Gobernanza compartida"
        ]
      }
    },
    {
      "q": "Why can blockchain reduce transaction fees?",
      "o": [
        "It removes intermediaries",
        "It shortens public keys",
        "It reduces the number of copies",
        "It limits transaction amounts"
      ],
      "k": 0,
      "es": {
        "q": "¿Por qué puede blockchain reducir las comisiones por transacción?",
        "o": [
          "Elimina intermediarios",
          "Acorta las claves públicas",
          "Reduce la cantidad de copias",
          "Limita los montos de las transacciones"
        ]
      }
    },
    {
      "q": "Which benefit refers to shorter waiting periods for payments to be finalized?",
      "o": [
        "Lower costs",
        "Faster settlement",
        "Greater transparency",
        "Stronger security"
      ],
      "k": 1,
      "es": {
        "q": "¿Qué ventaja se refiere a tiempos de espera más cortos para finalizar los pagos?",
        "o": [
          "Menores costos",
          "Liquidación más rápida",
          "Mayor transparencia",
          "Mayor seguridad"
        ]
      }
    },
    {
      "q": "Which drawback can arise when validation requires intensive computation?",
      "o": [
        "High energy consumption",
        "Uncertain regulations",
        "Permanent data errors",
        "Limited public access"
      ],
      "k": 0,
      "es": {
        "q": "¿Qué inconveniente puede surgir cuando la validación requiere cálculos intensivos?",
        "o": [
          "Alto consumo de energía",
          "Regulaciones inciertas",
          "Errores de datos permanentes",
          "Acceso público limitado"
        ]
      }
    },
    {
      "q": "Which advantage can also make a recording error difficult to correct?",
      "o": [
        "Traceability",
        "Automation",
        "Decentralization",
        "Immutability"
      ],
      "k": 3,
      "es": {
        "q": "¿Qué ventaja también puede dificultar la corrección de un error de registro?",
        "o": [
          "Trazabilidad",
          "Automatización",
          "Descentralización",
          "Inmutabilidad"
        ]
      }
    },
    {
      "q": "Which application lets individuals manage their own credentials?",
      "o": [
        "Supply chain tracking",
        "Payment settlement",
        "Digital identity",
        "Block validation"
      ],
      "k": 2,
      "es": {
        "q": "¿Qué aplicación permite a las personas gestionar sus propias credenciales?",
        "o": [
          "Seguimiento de la cadena de suministro",
          "Liquidación de pagos",
          "Identidad digital",
          "Validación de bloques"
        ]
      }
    },
    {
      "q": "How can a vote be recorded to create a permanent audit trail?",
      "o": [
        "As a validator address",
        "As a signed transaction",
        "As a private access key",
        "As a biometric identifier"
      ],
      "k": 1,
      "es": {
        "q": "¿Cómo se puede registrar un voto para crear un historial de auditoría permanente?",
        "o": [
          "Como una dirección de validador",
          "Como una transacción firmada",
          "Como una clave de acceso privada",
          "Como un identificador biométrico"
        ]
      }
    }
  ]
};
