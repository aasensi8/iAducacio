(() => {
  const builder = document.querySelector('.builder');
  const field = id => builder.querySelector('#' + id);
  const framework = field('prompt-framework');
  const stage = field('education-stage');
  const level = field('level');
  const file = field('output-format');
  const output = field('prompt-output');
  const status = field('copy-status');
  const defaultStatus = status.textContent;
  const locale = document.documentElement.lang.split('-')[0];
  const strings = {
    ca: {
      resetDone: "Taller reiniciat.",
      selectSchoolExample: "Tria l’exemple que vols carregar.",
      school: {
        "role": "Docent del curs seleccionat",
        "tone": "Clar i adaptat al nivell",
        "source": "Material de classe revisat que adjuntaré, sense dades personals",
        "presets": {
          "primary": {
            "water": [
              "primary-3",
              "El cicle de l’aigua en situacions quotidianes.",
              "Prepara una fitxa per identificar evaporació, condensació i precipitació amb exemples quotidians.",
              "Una pàgina amb tres dibuixos descrits, tres preguntes i una pauta breu de correcció.",
              "Una gota que es forma al vidre fred és un exemple de condensació.",
              "pdf"
            ],
            "fractions": [
              "primary-5",
              "Comparació de fraccions amb tires de paper.",
              "Crea una activitat manipulativa perquè l’alumnat descobreixi i expliqui dues fraccions equivalents.",
              "Instruccions en quatre passos, dos reptes i una pregunta de justificació.",
              "Compara una meitat amb dos quarts plegant dues tires iguals.",
              "docs"
            ]
          },
          "secondary": {
            "density": [
              "eso-2",
              "Interpretació de dades simulades de massa i volum.",
              "Prepara una activitat per calcular la densitat, comparar mostres i justificar la conclusió.",
              "Taula de dades amb unitats, tres preguntes i una pauta de revisió.",
              "Una fila ha d’incloure massa, volum i densitat calculada.",
              "xlsx"
            ],
            "claims": [
              "eso-4",
              "Comparació de dues fonts sobre un mateix tema.",
              "Dissenya una tasca per identificar una afirmació de cada font i valorar quina evidència l’avala.",
              "Fitxa amb una taula de contrast i una pregunta de reflexió final.",
              "Afirmació → evidència → valoració de la font.",
              "docs"
            ]
          },
          "baccalaureate": {
            "graphs": [
              "batx-1",
              "Lectura de dos gràfics amb escales diferents.",
              "Crea una activitat per comparar els gràfics i explicar com l’escala influeix en la interpretació.",
              "Enunciat breu, tres preguntes guiades i criteris de resposta.",
              "Identifica l’interval i les unitats de l’eix abans de comparar la tendència.",
              "pdf"
            ],
            "argument": [
              "batx-2",
              "Preparació d’un text argumentatiu a partir d’un dossier.",
              "Proposa una activitat per formular una tesi, contrastar fonts i respondre a un contraargument.",
              "Guió de treball, pauta d’autorevisió i una pregunta de defensa oral.",
              "Tesi → evidència del dossier → explicació de com sosté la tesi.",
              "docs"
            ]
          }
        }
      },
      selectFramework: "Tria un marc de prompting per preparar el prompt.",
      selectAcademicExample: "Tria la plantilla de gestió acadèmica que vols carregar.",
      selectFpExample: "Tria l’exemple de cicle formatiu que vols carregar.",
      academic: {
        "role": "Personal de secretaria d’un centre educatiu",
        "tone": "Clar, respectuós i accessible",
        "source": "Informació oficial vigent i instruccions del centre que adjuntaré, sense dades personals",
        "review": "Fes servir la informació oficial i les instruccions del centre que adjunti. No inventis dates, requisits ni canals de contacte. Marca la informació que falti com a [pendent de confirmar]. No incloguis dades personals. Presenta un esborrany perquè el centre el revisi abans de difondre’l.",
        "examples": {
          "infographic": [
            "Explicar a les persones destinatàries com iniciar un tràmit del centre.",
            "Dissenya una infografia que resumeixi els passos, la documentació i el canal de consulta.",
            "Títol clar, blocs breus en ordre, icones de suport i text alternatiu.",
            "Pas 1: consulta les instruccions oficials abans de preparar la documentació.",
            "png"
          ],
          "enrolment": [
            "Les persones destinatàries necessiten saber com formalitzar la matrícula.",
            "Redacta una guia pràctica que expliqui els passos de la matrícula, què cal aportar, on es fa i com resoldre dubtes.",
            "Document amb una guia pas a pas, una llista de comprovació i un apartat de contacte.",
            "Documentació necessària: indica què cal presentar segons la font oficial.",
            "docs"
          ],
          "calendar": [
            "Cal comunicar els terminis del procés per a l’ensenyament i el curs indicats a la font.",
            "Organitza en ordre cronològic les fases de preinscripció i matrícula. Distingeix els dos processos i associa cada termini amb l’acció corresponent.",
            "Taula amb fase, data o període, acció i font oficial.",
            "Fase: presentació de sol·licituds. Període: [pendent de confirmar].",
            "xlsx"
          ],
          "procedure": [
            "L’equip necessita seguir un procediment coherent per gestionar un tràmit intern del centre.",
            "Redacta un PNT a partir del protocol que adjuntaré. Especifica qui fa cada pas, amb quin registre i què cal fer si hi ha una incidència.",
            "Document amb objectiu, abast, responsables, passos, registres i data de revisió.",
            "Pas: comprovar que la sol·licitud és completa. Responsable i registre: segons el protocol adjunt.",
            "docs"
          ],
          "email": [
            "El centre ha de comunicar una novetat o demanar una acció a les persones destinatàries seleccionades.",
            "Redacta un correu adaptat als destinataris. Explica el motiu, què han de fer, el termini si consta i com poden resoldre dubtes.",
            "Assumpte breu, salutació, missatge concís, acció destacada i signatura institucional.",
            "Assumpte: Informació sobre [tràmit o activitat].",
            "chat"
          ]
        }
      },
      academicAudience: "Destinataris de la gestió acadèmica",
      audience: 'Audiència', optional: 'opcional', context: 'Context',
      role: 'Rol', instruction: 'Instrucció', tone: 'To', action: 'Acció', result: 'Resultat', example: 'Exemple',
      task: 'Tasca', format: 'Format', structure: 'Estructura i extensió (opcional)',
      missing: '[pendent de concretar]', sources: 'Fonts',
      review: 'Adapta el vocabulari al nivell. Si fas servir les fonts, indica el fragment o la pàgina de suport i assenyala què no permeten concloure. No inventis dades ni referències. Presenta el resultat com una proposta que revisarà el docent.',
      ready: 'Prompt preparat. Revisa’l i edita’l abans d’utilitzar-lo.',
      copied: 'Prompt copiat.', copyFallback: 'Text seleccionat. Prem Ctrl+C o ⌘C per copiar-lo.',
      fp: ['Docent de formació professional', 'Comprensió d’un manual de laboratori', 'Proposa cinc preguntes per comprovar la comprensió del manual', 'Clar i pràctic', 'Taula amb pregunta, resposta orientativa i pàgina de suport', 'Quin material cal preparar abans de començar? Respon amb el nom i la pàgina del manual.', 'Manual de referència que adjuntaré, sense dades personals'],
      fpExamples: {
        "nursing": [
          "Traspàs de torn en una simulació d’aula",
          "Prepara un exercici per ordenar i comunicar la informació d’un cas fictici al canvi de torn",
          "Fitxa de pràctica amb un cas, preguntes i una pauta de revisió",
          "Exemple de dada a comunicar: hora de l’observació simulada."
        ],
        "dental": [
          "Comunicació en una visita bucodental simulada",
          "Escriu un joc de rol perquè l’alumnat practiqui com acollir i explicar la visita a una persona amb dubtes",
          "Guió breu amb els dos papers i una pauta d’observació",
          "Exemple: la persona pregunta què passarà a la visita i l’alumne ho explica amb llenguatge planer."
        ],
        "administration": [
          "Registre de factures fictícies",
          "Prepara una pràctica per registrar tres factures simulades i detectar incoherències en les dades",
          "Taula amb número, data, import i incidència, amb una solució orientativa",
          "Exemple d’incidència: dos documents tenen el mateix número de factura."
        ]
      },
    },
    es: {
      resetDone: "Taller reiniciado.",
      selectSchoolExample: "Elige el ejemplo que quieres cargar.",
      school: {
        "role": "Docente del curso seleccionado",
        "tone": "Claro y adaptado al nivel",
        "source": "Material de clase revisado que adjuntaré, sin datos personales",
        "presets": {
          "primary": {
            "water": [
              "primary-3",
              "El ciclo del agua en situaciones cotidianas.",
              "Prepara una ficha para identificar evaporación, condensación y precipitación con ejemplos cotidianos.",
              "Una página con tres dibujos descritos, tres preguntas y una pauta breve de corrección.",
              "Una gota que se forma en el cristal frío es un ejemplo de condensación.",
              "pdf"
            ],
            "fractions": [
              "primary-5",
              "Comparación de fracciones con tiras de papel.",
              "Crea una actividad manipulativa para descubrir y explicar dos fracciones equivalentes.",
              "Instrucciones en cuatro pasos, dos retos y una pregunta de justificación.",
              "Compara un medio con dos cuartos doblando dos tiras iguales.",
              "docs"
            ]
          },
          "secondary": {
            "density": [
              "eso-2",
              "Interpretación de datos simulados de masa y volumen.",
              "Prepara una actividad para calcular la densidad, comparar muestras y justificar la conclusión.",
              "Tabla de datos con unidades, tres preguntas y una pauta de revisión.",
              "Una fila debe incluir masa, volumen y densidad calculada.",
              "xlsx"
            ],
            "claims": [
              "eso-4",
              "Comparación de dos fuentes sobre un mismo tema.",
              "Diseña una tarea para identificar una afirmación de cada fuente y valorar qué evidencia la respalda.",
              "Ficha con una tabla de contraste y una pregunta de reflexión final.",
              "Afirmación → evidencia → valoración de la fuente.",
              "docs"
            ]
          },
          "baccalaureate": {
            "graphs": [
              "batx-1",
              "Lectura de dos gráficos con escalas distintas.",
              "Crea una actividad para comparar los gráficos y explicar cómo la escala influye en la interpretación.",
              "Enunciado breve, tres preguntas guiadas y criterios de respuesta.",
              "Identifica el intervalo y las unidades del eje antes de comparar la tendencia.",
              "pdf"
            ],
            "argument": [
              "batx-2",
              "Preparación de un texto argumentativo a partir de un dosier.",
              "Propón una actividad para formular una tesis, contrastar fuentes y responder a un contraargumento.",
              "Guion de trabajo, pauta de autorrevisión y una pregunta de defensa oral.",
              "Tesis → evidencia del dosier → explicación de cómo respalda la tesis.",
              "docs"
            ]
          }
        }
      },
      selectFramework: "Elige un marco de prompting para preparar el prompt.",
      selectAcademicExample: "Elige la plantilla de gestión académica que quieres cargar.",
      selectFpExample: "Elige el ejemplo de ciclo formativo que quieres cargar.",
      academic: {
        "role": "Personal de secretaría de un centro educativo",
        "tone": "Claro, respetuoso y accesible",
        "source": "Información oficial vigente e instrucciones del centro que adjuntaré, sin datos personales",
        "review": "Usa la información oficial y las instrucciones del centro que adjunte. No inventes fechas, requisitos ni canales de contacto. Marca los datos que falten como [pendiente de confirmar]. No incluyas datos personales. Presenta un borrador para que el centro lo revise antes de difundirlo.",
        "examples": {
          "infographic": [
            "Las personas destinatarias necesitan saber cómo iniciar un trámite del centro.",
            "Diseña una infografía que resuma los pasos, la documentación y el canal de consulta.",
            "Título claro, bloques breves en orden, iconos de apoyo y texto alternativo.",
            "Paso 1: consulta las instrucciones oficiales antes de preparar la documentación.",
            "png"
          ],
          "enrolment": [
            "Las personas destinatarias necesitan saber cómo formalizar la matrícula.",
            "Redacta una guía práctica que explique los pasos de la matrícula, qué hay que aportar, dónde se realiza y cómo resolver dudas.",
            "Documento con una guía paso a paso, una lista de comprobación y un apartado de contacto.",
            "Documentación necesaria: indica qué hay que presentar según la fuente oficial.",
            "docs"
          ],
          "calendar": [
            "Hay que comunicar los plazos del proceso para la enseñanza y el curso que indica la fuente.",
            "Ordena cronológicamente las fases de preinscripción y matrícula. Distingue los dos procesos y asocia cada plazo con su acción.",
            "Tabla con fase, fecha o periodo, acción y fuente oficial.",
            "Fase: presentación de solicitudes. Periodo: [pendiente de confirmar].",
            "xlsx"
          ],
          "procedure": [
            "El equipo necesita seguir un procedimiento coherente para gestionar un trámite interno del centro.",
            "Redacta un PNT a partir del protocolo que adjuntaré. Especifica quién realiza cada paso, en qué registro y qué hacer si hay una incidencia.",
            "Documento con objetivo, alcance, responsables, pasos, registros y fecha de revisión.",
            "Paso: comprobar que la solicitud está completa. Responsable y registro: según el protocolo adjunto.",
            "docs"
          ],
          "email": [
            "El centro debe comunicar una novedad o pedir una acción a las personas destinatarias seleccionadas.",
            "Redacta un correo adaptado a los destinatarios. Explica el motivo, qué deben hacer, el plazo si consta y cómo resolver dudas.",
            "Asunto breve, saludo, mensaje conciso, acción destacada y firma institucional.",
            "Asunto: Información sobre [trámite o actividad].",
            "chat"
          ]
        }
      },
      academicAudience: "Destinatarios de la gestión académica",
      audience: 'Audiencia', optional: 'opcional', context: 'Contexto',
      role: 'Rol', instruction: 'Instrucción', tone: 'Tono', action: 'Acción', result: 'Resultado', example: 'Ejemplo',
      task: 'Tarea', format: 'Formato', structure: 'Estructura y extensión (opcional)',
      missing: '[pendiente de concretar]', sources: 'Fuentes',
      review: 'Adapta el vocabulario al nivel. Si usas las fuentes, indica el fragmento o la página de apoyo y señala qué no permiten concluir. No inventes datos ni referencias. Presenta el resultado como una propuesta para que el docente la revise.',
      ready: 'Prompt preparado. Revísalo y edítalo antes de utilizarlo.',
      copied: 'Prompt copiado.', copyFallback: 'Texto seleccionado. Pulsa Ctrl+C o ⌘C para copiarlo.',
      fp: ['Docente de formación profesional', 'Comprensión de un manual de laboratorio', 'Propón cinco preguntas para comprobar la comprensión del manual', 'Claro y práctico', 'Tabla con pregunta, respuesta orientativa y página de apoyo', '¿Qué material hay que preparar antes de empezar? Responde con el nombre y la página del manual.', 'Manual de referencia que adjuntaré, sin datos personales'],
      fpExamples: {
        "nursing": [
          "Cambio de turno en una simulación de aula",
          "Prepara un ejercicio para ordenar y comunicar la información de un caso ficticio durante el cambio de turno",
          "Ficha con un caso, preguntas y una pauta de revisión",
          "Ejemplo de dato que se debe comunicar: hora de la observación simulada."
        ],
        "dental": [
          "Comunicación en una visita bucodental simulada",
          "Escribe un juego de rol para practicar cómo recibir y explicar la visita a una persona con dudas",
          "Guion breve con los dos papeles y una pauta de observación",
          "Ejemplo: la persona pregunta qué ocurrirá en la visita y el estudiante se lo explica con lenguaje claro."
        ],
        "administration": [
          "Registro de facturas ficticias",
          "Prepara una práctica para registrar tres facturas simuladas y detectar incoherencias en los datos",
          "Tabla con número, fecha, importe e incidencia, con una solución orientativa",
          "Ejemplo de incidencia: dos documentos tienen el mismo número de factura."
        ]
      },
    },
    en: {
      resetDone: "Workshop reset.",
      selectSchoolExample: "Choose the example to load.",
      school: {
        "role": "Teacher of the selected year group",
        "tone": "Clear and suited to the level",
        "source": "Reviewed class material I will attach, without personal data",
        "presets": {
          "primary": {
            "water": [
              "primary-3",
              "The water cycle in everyday situations.",
              "Prepare a worksheet to identify evaporation, condensation and precipitation using everyday examples.",
              "One page with three described drawings, three questions and a short answer guide.",
              "A drop forming on cold glass is an example of condensation.",
              "pdf"
            ],
            "fractions": [
              "primary-5",
              "Comparing fractions with paper strips.",
              "Create a hands-on activity for learners to discover and explain two equivalent fractions.",
              "Four steps, two challenges and one question asking learners to explain their reasoning.",
              "Compare one half and two quarters by folding two equal strips.",
              "docs"
            ]
          },
          "secondary": {
            "density": [
              "eso-2",
              "Interpreting simulated mass and volume data.",
              "Prepare an activity to calculate density, compare samples and justify a conclusion.",
              "Data table with units, three questions and a review guide.",
              "A row should show mass, volume and the calculated density.",
              "xlsx"
            ],
            "claims": [
              "eso-4",
              "Comparing two sources on the same topic.",
              "Design an activity to identify a claim from each source and evaluate the evidence behind it.",
              "Worksheet with a comparison table and a final reflection question.",
              "Claim → evidence → evaluation of the source.",
              "docs"
            ]
          },
          "baccalaureate": {
            "graphs": [
              "batx-1",
              "Reading two graphs with different scales.",
              "Create an activity to compare the graphs and explain how scale affects interpretation.",
              "Short brief, three guiding questions and response criteria.",
              "Identify the axis interval and units before comparing the trend.",
              "pdf"
            ],
            "argument": [
              "batx-2",
              "Preparing an argument from a source pack.",
              "Design an activity to formulate a thesis, compare sources and address a counterargument.",
              "Work plan, self-review checklist and an oral defence question.",
              "Thesis → evidence from the source pack → how it supports the thesis.",
              "docs"
            ]
          }
        }
      },
      selectFramework: "Choose a prompt framework to prepare your prompt.",
      selectAcademicExample: "Choose the academic administration template to load.",
      selectFpExample: "Choose the vocational programme example to load.",
      academic: {
        "role": "School administration staff member",
        "tone": "Clear, respectful and accessible",
        "source": "Current official information and school instructions I will attach, without personal data",
        "review": "Use the official information and school instructions I attach. Do not invent dates, requirements or contact channels. Mark missing information as [to be confirmed]. Do not include personal data. Provide a draft for the school to review before sharing it.",
        "examples": {
          "infographic": [
            "The audience needs to know how to start a school procedure.",
            "Design an infographic summarising the steps, required documents and where to ask questions.",
            "Clear title, short sections in order, supporting icons and alternative text.",
            "Step 1: check the official instructions before preparing your documents.",
            "png"
          ],
          "enrolment": [
            "The audience needs to know how to complete enrolment.",
            "Write a practical guide covering enrolment steps, required documents, where to submit them and how to get help.",
            "Document with a step-by-step guide, a checklist and a contact section.",
            "Required documents: list what the official source asks applicants to submit.",
            "docs"
          ],
          "calendar": [
            "The school needs to communicate deadlines for the programme and school year specified in the source.",
            "Put the pre-enrolment and enrolment stages in chronological order. Distinguish the two processes and link each deadline to its action.",
            "Table with stage, date or period, action and official source.",
            "Stage: submitting applications. Period: [to be confirmed].",
            "xlsx"
          ],
          "procedure": [
            "Staff need a consistent process for handling an internal school procedure.",
            "Draft an SOP based on the protocol I attach. Specify who carries out each step, where to record it and what to do if a problem arises.",
            "Document with purpose, scope, responsibilities, steps, records and review date.",
            "Step: check that the application is complete. Responsibility and record: as stated in the attached protocol.",
            "docs"
          ],
          "email": [
            "The school needs to share an update or request action from the selected recipients.",
            "Draft an email tailored to the audience. Explain the reason, the required action, the deadline if known and how to get help.",
            "Short subject line, greeting, concise message, clear action and school sign-off.",
            "Subject: Information about [procedure or activity].",
            "chat"
          ]
        }
      },
      academicAudience: "Academic administration audience",
      audience: 'Audience', optional: 'optional', context: 'Context',
      role: 'Role', instruction: 'Instruction', tone: 'Tone', action: 'Action', result: 'Result', example: 'Example',
      task: 'Task', format: 'Format', structure: 'Structure and length (optional)',
      missing: '[specify]', sources: 'Sources',
      review: 'Adapt the vocabulary to the level. If you use the sources, identify the supporting passage or page and explain what they do not establish. Do not invent data or references. Present the result as a draft for the teacher to review.',
      ready: 'Prompt ready. Review and edit it before using it.',
      copied: 'Prompt copied.', copyFallback: 'Text selected. Press Ctrl+C or ⌘C to copy it.',
      fp: ['Vocational training teacher', 'Understanding a laboratory manual', 'Suggest five questions to check understanding of the manual', 'Clear and practical', 'Table with each question, a suggested answer and a supporting page', 'What equipment should be prepared before starting? Give its name and the page in the manual.', 'Reference manual that I will attach, without personal data'],
      fpExamples: {
        "nursing": [
          "Shift handover in a classroom simulation",
          "Prepare an exercise on organising and communicating information from a fictional case at shift handover",
          "Practice sheet with a case, questions and a review guide",
          "Example information to share: the time of a simulated observation."
        ],
        "dental": [
          "Communication in a simulated dental visit",
          "Write a role-play to practise welcoming someone and explaining the visit when they have questions",
          "Short script with two roles and an observation guide",
          "Example: the person asks what will happen during the visit and the student explains in plain language."
        ],
        "administration": [
          "Recording fictional invoices",
          "Prepare an exercise on recording three simulated invoices and spotting inconsistencies in the data",
          "Table with number, date, amount and issue, with a suggested solution",
          "Example issue: two documents have the same invoice number."
        ]
      },
    },
  }[locale];

  const emptyLevel = level.options[0];
  const groups = new Map(Array.from(level.querySelectorAll('optgroup'), group => [
    group.dataset.stage, Array.from(group.children)
  ]));
  const schoolExample = field('school-example');
  const emptySchoolExample = schoolExample.options[0];
  const schoolExamplesByStage = new Map(Array.from(schoolExample.querySelectorAll('optgroup'), group => [
    group.dataset.stage, Array.from(group.children)
  ]));
  const models = {
    rita: { task: 'instruction', layout: 'structure', fields: [['role','role'], ['instruction','task'], ['tone','tone'], ['audience','audience']] },
    care: { task: 'action', layout: 'result', fields: [['context','topic'], ['action','task'], ['result','format'], ['example','model-example']] },
    rtf: { task: 'task', layout: 'format', fields: [['role','role'], ['task','task'], ['format','format']] },
  };
  const labels = id => builder.querySelector('label[for="' + id + '"]');
  const value = id => field(id).value.trim();
  const selectedLabel = select => select.selectedOptions[0]?.textContent || '';
  const line = (label, content) => label + ': ' + content;

  const courseLabel = labels('level').textContent;

  const draftFields = ['role', 'topic', 'task', 'tone', 'format', 'model-example', 'source',
    'audience-detail', 'output-format', 'custom-output', 'prompt-output'];
  const drafts = new Map();
  let activeArea = 'teaching';

  function updateDraft(area) {
    if (area === activeArea) return;
    drafts.set(activeArea, Object.fromEntries(draftFields.map(id => [id, field(id).value])));
    const draft = drafts.get(area);
    for (const id of draftFields) field(id).value = draft?.[id] ?? '';
    activeArea = area;
    status.textContent = defaultStatus;
    updateFile();
  }

  function updateLevels() {
    level.replaceChildren(emptyLevel, ...(groups.get(stage.value) || []));
    level.disabled = !stage.value;
    level.selectedIndex = 0;
    const academic = stage.value === 'academic-management';
    labels('level').textContent = academic ? strings.academicAudience : courseLabel;
    field('academic-management-panel').hidden = !academic;
    field('fp-example-panel').hidden = stage.value !== 'vocational';
    const schoolExamples = schoolExamplesByStage.get(stage.value);
    field('school-example-panel').hidden = !schoolExamples;
    schoolExample.replaceChildren(emptySchoolExample, ...(schoolExamples || []));
    schoolExample.value = '';
    field('vocational-example').value = '';
    field('academic-example').value = '';
    updateDraft(academic ? 'academic' : 'teaching');
  }
  function updateModel() {
    const model = models[framework.value] || models.rtf;
    builder.querySelectorAll('[data-models]').forEach(wrapper => {
      wrapper.hidden = !wrapper.dataset.models.split(' ').includes(framework.value);
    });
    const topic = field('topic').parentElement;
    const nextField = framework.value === 'care' ? field('task') : field('format');
    nextField.parentElement.before(topic);
    labels('task').textContent = strings[model.task];
    labels('format').textContent = strings[model.layout];
    labels('topic').textContent = strings.context + (framework.value === 'care' ? '' : ' (' + strings.optional + ')');
  }
  function updateFile() {
    field('custom-output').parentElement.hidden = file.value !== 'other';
  }

  function requireChoice(id, message) {
    const select = field(id);
    if (select.value) return true;
    status.textContent = message;
    select.focus();
    return false;
  }

  function build() {
    if (!requireChoice('prompt-framework', strings.selectFramework)) return;
    const model = models[framework.value];
    const group = framework.value === 'rita' ? value('audience-detail') : '';
    const area = stage.value === 'academic-management' ? selectedLabel(stage) : '';
    const audience = [area, selectedLabel(level) || strings.missing, group].filter(Boolean).join(' · ');
    const rows = model.fields.map(([label, id]) => line(strings[label], id === 'audience' ? audience : value(id) || strings.missing));
    if (framework.value !== 'rita') rows.push(line(strings.audience, audience));
    if (framework.value !== 'care' && value('topic')) rows.push(line(strings.context, value('topic')));
    if (framework.value === 'rita' && value('format')) rows.push(line(strings.structure, value('format')));
    const fileFormat = file.value === 'other' ? value('custom-output') || strings.missing : selectedLabel(file);
    rows.push(line(labels('output-format').textContent, fileFormat || strings.missing));
    if (value('source')) rows.push(line(strings.sources, value('source')));
    rows.push(area ? strings.academic.review : strings.review);
    output.value = rows.join('\n');
    status.textContent = strings.ready;
  }
  function loadExample() {
    if (stage.value !== 'vocational' || !requireChoice('vocational-example', strings.selectFpExample)) return;
    const cycle = value('vocational-example');
    level.value = cycle;
    const [role, labTopic, labTask, tone, labFormat, labExample, source] = strings.fp;
    const [topic, task, format, example] = strings.fpExamples[cycle] || [labTopic, labTask, labFormat, labExample];
    const fields = {role, topic, task, tone, format, 'model-example': example, source};
    Object.entries(fields).forEach(([id, content]) => {
      field(id).value = content;
    });
    field('audience-detail').value = '';
    file.value = ['lab', 'administration'].includes(cycle) ? 'xlsx' : 'pdf';
    updateFile();
    build();
  }
  function loadAcademicExample() {
    if (stage.value !== 'academic-management' || !requireChoice('academic-example', strings.selectAcademicExample)) return;
    const {role, tone, source, examples} = strings.academic;
    const [topic, task, format, example, outputFormat] = examples[value('academic-example')];
    const fields = {role, topic, task, tone, format, 'model-example': example, source};
    Object.entries(fields).forEach(([id, content]) => {
      field(id).value = content;
    });
    file.value = outputFormat;
    updateFile();
    build();
  }
  function loadSchoolExample() {
    const {role, tone, source, presets} = strings.school;
    const stagePresets = presets[stage.value];
    if (!stagePresets || !requireChoice('school-example', strings.selectSchoolExample)) return;
    const [course, topic, task, format, example, outputFormat] = stagePresets[schoolExample.value];
    const fields = {role, topic, task, tone, format, 'model-example': example, source};
    Object.entries(fields).forEach(([id, content]) => {
      field(id).value = content;
    });
    level.value = course;
    field('audience-detail').value = '';
    file.value = outputFormat;
    updateFile();
    build();
  }
  function resetWorkshop() {
    drafts.clear();
    activeArea = 'teaching';
    builder.querySelectorAll('input, select, textarea').forEach(control => {
      control.value = '';
    });
    updateLevels();
    updateModel();
    updateFile();
    status.textContent = strings.resetDone;
    framework.focus();
  }

  async function copyPrompt() {
    try {
      await Promise.race([
        navigator.clipboard.writeText(output.value),
        new Promise((_, reject) => setTimeout(reject, 1500)),
      ]);
      status.textContent = strings.copied;
    } catch {
      output.focus();
      output.select();
      status.textContent = strings.copyFallback;
    }
  }

  stage.addEventListener('change', updateLevels);
  framework.addEventListener('change', updateModel);
  file.addEventListener('change', updateFile);
  field('build').addEventListener('click', build);
  field('reset-prompt').addEventListener('click', resetWorkshop);
  field('fp').addEventListener('click', loadExample);
  field('load-school-example').addEventListener('click', loadSchoolExample);
  field('load-academic-example').addEventListener('click', loadAcademicExample);
  field('copy').addEventListener('click', copyPrompt);
  updateLevels();
  updateModel();
  updateFile();
})();
