(() => {
  const builder = document.querySelector('.builder');
  const field = id => builder.querySelector('#' + id);
  const framework = field('prompt-framework');
  const stage = field('education-stage');
  const level = field('level');
  const file = field('output-format');
  const output = field('prompt-output');
  const status = field('copy-status');
  const locale = document.documentElement.lang.split('-')[0];
  const strings = {
    ca: {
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

  const groups = new Map(Array.from(level.querySelectorAll('optgroup'), group => [
    group.dataset.stage, Array.from(group.children)
  ]));
  const models = {
    rita: { task: 'instruction', layout: 'structure', fields: [['role','role'], ['instruction','task'], ['tone','tone'], ['audience','audience']] },
    care: { task: 'action', layout: 'result', fields: [['context','topic'], ['action','task'], ['result','format'], ['example','model-example']] },
    rtf: { task: 'task', layout: 'format', fields: [['role','role'], ['task','task'], ['format','format']] },
  };
  const labels = id => builder.querySelector('label[for="' + id + '"]');
  const value = id => field(id).value.trim();
  const selectedLabel = select => select.selectedOptions[0].textContent;
  const line = (label, content) => label + ': ' + content;

  const courseLabel = labels('level').textContent;

  function updateLevels() {
    level.replaceChildren(...groups.get(stage.value));
    level.selectedIndex = 0;
    const academic = stage.value === 'academic-management';
    labels('level').textContent = academic ? strings.academicAudience : courseLabel;
    field('academic-management-note').hidden = !academic;
  }
  function updateModel() {
    const model = models[framework.value];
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

  function build(announce = true) {
    const model = models[framework.value];
    const group = framework.value === 'rita' ? value('audience-detail') : '';
    const area = stage.value === 'academic-management' ? selectedLabel(stage) : '';
    const audience = [area, selectedLabel(level), group].filter(Boolean).join(' · ');
    const rows = model.fields.map(([label, id]) => line(strings[label], id === 'audience' ? audience : value(id) || strings.missing));
    if (framework.value !== 'rita') rows.push(line(strings.audience, audience));
    if (framework.value !== 'care' && value('topic')) rows.push(line(strings.context, value('topic')));
    if (framework.value === 'rita' && value('format')) rows.push(line(strings.structure, value('format')));
    const fileFormat = file.value === 'other' ? value('custom-output') || strings.missing : selectedLabel(file);
    rows.push(line(labels('output-format').textContent, fileFormat));
    if (value('source')) rows.push(line(strings.sources, value('source')));
    rows.push(strings.review);
    output.value = rows.join('\n');
    if (announce) status.textContent = strings.ready;
  }
  function loadExample() {
    stage.value = 'vocational';
    updateLevels();
    const cycle = field('fp-example').value;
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
  field('build').addEventListener('click', () => build());
  field('fp').addEventListener('click', loadExample);
  field('copy').addEventListener('click', copyPrompt);
  updateLevels();
  updateModel();
  updateFile();
  build(false);
})();
