import { AllowedChatModel, ChatRolePreset, LocaleCode } from '../types/cms';

export interface PortalHubStrings {
  navTools: string;
  navGuides: string;
  directoryHeading: string;
  directoryCards: {
    guidesTitle: string;
    guidesDesc: string;
    guidesAction: string;
    toolsTitle: string;
    toolsDesc: string;
    toolsAction: string;
    newsTitle: string;
    newsDesc: string;
    newsAction: string;
    inquiryTitle: string;
    inquiryDesc: string;
    inquiryAction: string;
  };
  latestGuidesTitle: string;
  latestNewsTitle: string;
  openAll: string;
  locateHospitalAction: string;
  locateOfficeAction: string;
  footerNavTitle: string;
}

export interface ToolsUIStrings {
  portal: PortalHubStrings;
  sectionKicker: string;
  sectionTitle: string;
  sectionSubtitle: string;
  tabs: {
    chat: string;
    maps: string;
    live: string;
  };
  chat: {
    title: string;
    subtitle: string;
    roleLabel: string;
    roles: Record<ChatRolePreset, string>;
    modelLabel: string;
    models: Record<AllowedChatModel, string>;
    placeholder: string;
    send: string;
    sending: string;
    clear: string;
    disclaimer: string;
    welcomeMessage: string;
    quickPrompts: string[];
  };
  maps: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchButton: string;
    searching: string;
    useLocation: string;
    locationActive: string;
    locationDenied: string;
    presetsLabel: string;
    presets: Array<{ label: string; query: string }>;
    linksHeading: string;
    noLinks: string;
  };
  live: {
    title: string;
    subtitle: string;
    targetLangLabel: string;
    startButton: string;
    stopButton: string;
    connecting: string;
    listening: string;
    idle: string;
    micHint: string;
    inputHeading: string;
    outputHeading: string;
    clearButton: string;
    micError: string;
  };
  triage: {
    analyzeButton: string;
    analyzing: string;
    applyTopicButton: string;
    applyToNotesButton: string;
    heading: string;
    urgentAlertTitle: string;
    urgentAlertDesc: string;
    urgentProbLabel: string;
    recommendedTopicLabel: string;
    priorityScoreLabel: string;
    confidenceLabel: string;
    needLongerMessage: string;
  };
}

export const TOOLS_TRANSLATIONS: Record<LocaleCode, ToolsUIStrings> = {
  ca: {
    portal: {
      navTools: 'Eines',
      navGuides: 'Guies',
      directoryHeading: 'Accés directe als serveis del portal',
      directoryCards: {
        guidesTitle: 'Guies mèdiques i serveis',
        guidesDesc: 'Informació clínica sobre hemofília A i B, consell per a portadores, tractaments i fisioteràpia.',
        guidesAction: 'Explorar guies',
        toolsTitle: 'Assistent, XUEC i intèrpret',
        toolsDesc: 'Xat educatiu multilingüe, localitzador d’hospitals XUEC amb Google Maps i traductor de veu.',
        toolsAction: 'Obrir eines',
        newsTitle: 'Novetats i avisos',
        newsDesc: 'Beque d’estudi, jornades d’actualització mèdica, colònies i comunicats recents.',
        newsAction: 'Veure novetats',
        inquiryTitle: 'Consultes a pacients',
        inquiryDesc: 'Atenció confidencial directa amb l’equip de l’ACH i avaluació prèvia de prioritat.',
        inquiryAction: 'Enviar consulta',
      },
      latestGuidesTitle: 'Guies destacades',
      latestNewsTitle: 'Darrera actualitat',
      openAll: 'Veure-ho tot',
      locateHospitalAction: 'Veure al localitzador Maps',
      locateOfficeAction: 'Localitzar seu a Google Maps',
      footerNavTitle: 'Seccions',
    },
    sectionKicker: 'Eines d’orientació i accessibilitat',
    sectionTitle: 'Assistent multilingüe, localitzador XUEC i intèrpret de veu',
    sectionSubtitle:
      'Eines interactives pensades per a pacients, portadores i famílies: orientació clínica en converses multi-torn, cerca verificada d’unitats hospitalàries i traducció simultània de veu.',
    tabs: {
      chat: 'Assistent informatiu',
      maps: 'Centres XUEC (Maps)',
      live: 'Intèrpret de veu',
    },
    chat: {
      title: 'Consulta divulgativa multi-torn',
      subtitle:
        'Fes preguntes en català o en qualsevol dels 5 idiomes suportats escollint el perfil d’orientació i el mode de resposta.',
      roleLabel: 'Perfil d’orientació',
      roles: {
        clinical_guide: 'Guia clínica divulgativa',
        carrier_counselor: 'Consell per a portadores',
        xuec_navigator: 'Navegador XUEC i ajuts',
      },
      modelLabel: 'Mode de model',
      models: {
        'gemini-4-hydrogen': 'Equilibrat (Hydrogen)',
        'gemini-3.1-flash-lite': 'Resposta ràpida (Flash Lite)',
      },
      placeholder: 'Escriu la teva consulta sobre hemofília, tractaments, genètica o serveis...',
      send: 'Enviar',
      sending: 'Elaborant resposta...',
      clear: 'Nova conversa',
      disclaimer:
        'Aquest assistent ofereix informació educativa basada en els recursos de hemofilia.cat. Davant qualsevol sagnat agut o dubte de dosificació, contacta amb la teva unitat XUEC.',
      welcomeMessage:
        'Hola! Soc l’assistent divulgatiu de Hemofília.cat. Pots preguntar-me sobre profilaxi, consell genètic per a portadores, fisioteràpia articular o com arribar a les unitats XUEC.',
      quickPrompts: [
        'Quina diferència hi ha entre hemofília A i B?',
        'Quines proves necessita una possible portadora?',
        'Com s’organitzen les unitats XUEC a Catalunya?',
      ],
    },
    maps: {
      title: 'Localitzador de centres de referència i recursos',
      subtitle:
        'Consulta ubicacions reals verificades amb Google Maps Grounding per als hospitals XUEC i la seu de l’ACH a Barcelona.',
      searchPlaceholder: 'Ex: Unitat d’Hemofília Hospital Vall d’Hebron o farmàcia prop meu...',
      searchButton: 'Cercar ubicacions',
      searching: 'Consultant Google Maps...',
      useLocation: 'Usar ubicació actual',
      locationActive: 'Ubicació GPS activa',
      locationDenied: 'Ubicació no autoritzada',
      presetsLabel: 'Cerques ràpides de referència:',
      presets: [
        { label: 'Sant Pau (XUEC)', query: 'Hospital de la Santa Creu i Sant Pau Hematologia Barcelona' },
        { label: 'Vall d’Hebron (XUEC)', query: 'Hospital Universitari Vall d Hebron Barcelona' },
        { label: 'Sant Joan de Déu', query: 'Hospital Sant Joan de Déu Esplugues de Llobregat' },
        { label: 'Seu ACH (Barcelona)', query: 'Via Laietana 57 Barcelona Associacio Catalana Hemofilia' },
      ],
      linksHeading: 'Enllaços verificats a Google Maps',
      noLinks: 'No s’han retornat enllaços de Google Maps per a aquesta consulta.',
    },
    live: {
      title: 'Traducció de veu en temps real',
      subtitle:
        'Parla pel micròfon i escolta la traducció simultània en l’idioma seleccionat amb transcripció en directe per facilitar l’atenció a famílies nouvingudes.',
      targetLangLabel: 'Idioma de destinació (veu traduïda)',
      startButton: 'Iniciar intèrpret de veu',
      stopButton: 'Aturar intèrpret',
      connecting: 'Connectant sessió d’àudio en directe...',
      listening: 'Escoltant i traduint en directe',
      idle: 'Llest per iniciar el micròfon',
      micHint: 'Entrada PCM 16 kHz · Sortida d’àudio 24 kHz en temps real',
      inputHeading: 'Transcripció detectada (entrada)',
      outputHeading: 'Veu traduïda (sortida)',
      clearButton: 'Netejar transcripció',
      micError: 'Cal permís de micròfon i connexió activa per iniciar l’intèrpret en directe.',
    },
    triage: {
      analyzeButton: 'Analitzar i orientar consulta',
      analyzing: 'Avaluant prioritat...',
      applyTopicButton: 'Aplicar àmbit suggerit',
      applyToNotesButton: 'Copiar resum a notes',
      heading: 'Avaluació calibrada de prioritat i àmbit',
      urgentAlertTitle: 'Possible senyal clínica urgent detectada',
      urgentAlertDesc:
        'Si hi ha sagnat actiu, traumatisme o dolor articular intens, contacta immediatament amb urgències de la teva unitat d’hematologia XUEC o truca al 112/061.',
      urgentProbLabel: 'Risc clínic urgent',
      recommendedTopicLabel: 'Àmbit recomanat',
      priorityScoreLabel: 'Nivell de prioritat (0–3)',
      confidenceLabel: 'Confiança',
      needLongerMessage: 'Escriu almenys 8 caràcters al missatge per executar l’avaluació.',
    },
  },
  es: {
    portal: {
      navTools: 'Herramientas',
      navGuides: 'Guías',
      directoryHeading: 'Acceso directo a los servicios del portal',
      directoryCards: {
        guidesTitle: 'Guías médicas y servicios',
        guidesDesc: 'Información clínica sobre hemofilia A y B, consejo genético, tratamientos y fisioterapia.',
        guidesAction: 'Explorar guías',
        toolsTitle: 'Asistente, XUEC e intérprete',
        toolsDesc: 'Chat informativo multilingüe, localizador de hospitales XUEC en Maps y traductor por voz.',
        toolsAction: 'Abrir herramientas',
        newsTitle: 'Novedades y avisos',
        newsDesc: 'Becas de estudio, jornadas científicas, colonias de verano y comunicados recientes.',
        newsAction: 'Ver novedades',
        inquiryTitle: 'Consultas a pacientes',
        inquiryDesc: 'Atención confidencial directa con el equipo de la ACH y evaluación previa de prioridad.',
        inquiryAction: 'Enviar consulta',
      },
      latestGuidesTitle: 'Guías destacadas',
      latestNewsTitle: 'Última actualidad',
      openAll: 'Ver todo',
      locateHospitalAction: 'Ver en el localizador Maps',
      locateOfficeAction: 'Localizar sede en Google Maps',
      footerNavTitle: 'Secciones',
    },
    sectionKicker: 'Herramientas de orientación y accesibilidad',
    sectionTitle: 'Asistente multilingüe, localizador XUEC e intérprete de voz',
    sectionSubtitle:
      'Herramientas interactivas para pacientes, portadoras y familias: orientación clínica multi-turno, búsqueda verificada de hospitales y traducción simultánea por voz.',
    tabs: {
      chat: 'Asistente informativo',
      maps: 'Centros XUEC (Maps)',
      live: 'Intérprete de voz',
    },
    chat: {
      title: 'Consulta divulgativa multi-turno',
      subtitle:
        'Formula preguntas en cualquiera de los 5 idiomas eligiendo el perfil de orientación y el modo de respuesta.',
      roleLabel: 'Perfil de orientación',
      roles: {
        clinical_guide: 'Guía clínica divulgativa',
        carrier_counselor: 'Consejo para portadoras',
        xuec_navigator: 'Navegador XUEC y ayudas',
      },
      modelLabel: 'Modo de modelo',
      models: {
        'gemini-4-hydrogen': 'Equilibrado (Hydrogen)',
        'gemini-3.1-flash-lite': 'Respuesta rápida (Flash Lite)',
      },
      placeholder: 'Escribe tu consulta sobre hemofilia, tratamientos, genética o servicios...',
      send: 'Enviar',
      sending: 'Elaborando respuesta...',
      clear: 'Nueva conversación',
      disclaimer:
        'Este asistente ofrece información educativa basada en hemofilia.cat. Ante cualquier sangrado agudo o duda de dosificación, contacta con tu unidad XUEC.',
      welcomeMessage:
        '¡Hola! Soy el asistente informativo de Hemofília.cat. Puedes consultarme sobre profilaxis, consejo genético para portadoras, fisioterapia o unidades hospitalarias XUEC.',
      quickPrompts: [
        '¿Qué diferencia hay entre hemofilia A y B?',
        '¿Qué pruebas necesita una posible portadora?',
        '¿Cómo funcionan las unidades XUEC en Cataluña?',
      ],
    },
    maps: {
      title: 'Localizador de centros de referencia y recursos',
      subtitle:
        'Consulta ubicaciones reales verificadas con Google Maps Grounding para hospitales XUEC y la sede de la ACH en Barcelona.',
      searchPlaceholder: 'Ej: Unidad de Hemofilia Hospital Vall d Hebron o farmacia cercana...',
      searchButton: 'Buscar ubicaciones',
      searching: 'Consultando Google Maps...',
      useLocation: 'Usar ubicación actual',
      locationActive: 'Ubicación GPS activa',
      locationDenied: 'Ubicación no autorizada',
      presetsLabel: 'Búsquedas rápidas de referencia:',
      presets: [
        { label: 'Sant Pau (XUEC)', query: 'Hospital de la Santa Creu i Sant Pau Hematologia Barcelona' },
        { label: 'Vall d’Hebron (XUEC)', query: 'Hospital Universitari Vall d Hebron Barcelona' },
        { label: 'Sant Joan de Déu', query: 'Hospital Sant Joan de Déu Esplugues de Llobregat' },
        { label: 'Sede ACH (Barcelona)', query: 'Via Laietana 57 Barcelona Associacio Catalana Hemofilia' },
      ],
      linksHeading: 'Enlaces verificados en Google Maps',
      noLinks: 'No se devolvieron enlaces de Google Maps para esta búsqueda.',
    },
    live: {
      title: 'Traducción de voz en tiempo real',
      subtitle:
        'Habla por el micrófono y escucha la traducción simultánea en el idioma elegido con transcripción en vivo.',
      targetLangLabel: 'Idioma de destino (voz traducida)',
      startButton: 'Iniciar intérprete de voz',
      stopButton: 'Detener intérprete',
      connecting: 'Conectando sesión de audio en directo...',
      listening: 'Escuchando y traduciendo en vivo',
      idle: 'Listo para activar el micrófono',
      micHint: 'Entrada PCM 16 kHz · Salida de audio 24 kHz en tiempo real',
      inputHeading: 'Transcripción detectada (entrada)',
      outputHeading: 'Voz traducida (salida)',
      clearButton: 'Limpiar transcripción',
      micError: 'Se requiere permiso de micrófono y conexión activa para iniciar el intérprete.',
    },
    triage: {
      analyzeButton: 'Analizar y orientar consulta',
      analyzing: 'Evaluando prioridad...',
      applyTopicButton: 'Aplicar ámbito sugerido',
      applyToNotesButton: 'Copiar resumen a notas',
      heading: 'Evaluación calibrada de prioridad y ámbito',
      urgentAlertTitle: 'Posible señal clínica urgente detectada',
      urgentAlertDesc:
        'Si existe sangrado activo, traumatismo o dolor articular intenso, acude o llama de inmediato a urgencias de tu unidad de hematología XUEC o al 112/061.',
      urgentProbLabel: 'Risc clínico urgente',
      recommendedTopicLabel: 'Ámbito recomendado',
      priorityScoreLabel: 'Nivel de prioridad (0–3)',
      confidenceLabel: 'Confianza',
      needLongerMessage: 'Escribe al menos 8 caracteres en el mensaje para evaluar la consulta.',
    },
  },
  en: {
    portal: {
      navTools: 'Tools',
      navGuides: 'Guides',
      directoryHeading: 'Direct access across the portal',
      directoryCards: {
        guidesTitle: 'Medical guides & services',
        guidesDesc: 'Clinical guides on hemophilia A & B, carrier counseling, prophylaxis, and physiotherapy.',
        guidesAction: 'Explore guides',
        toolsTitle: 'Assistant, XUEC Maps & voice',
        toolsDesc: 'Multilingual chat assistant, XUEC hospital locator via Google Maps, and live voice translator.',
        toolsAction: 'Open tools',
        newsTitle: 'News & announcements',
        newsDesc: 'Study grants, clinical symposia, summer camps, and verified push broadcasts.',
        newsAction: 'View news',
        inquiryTitle: 'Patient inquiries',
        inquiryDesc: 'Confidential direct support from ACH staff with calibrated priority triage.',
        inquiryAction: 'Send inquiry',
      },
      latestGuidesTitle: 'Featured guides',
      latestNewsTitle: 'Latest updates',
      openAll: 'View all',
      locateHospitalAction: 'Open in Maps locator',
      locateOfficeAction: 'Locate office on Google Maps',
      footerNavTitle: 'Sections',
    },
    sectionKicker: 'Guidance & accessibility tools',
    sectionTitle: 'Multilingual assistant, XUEC hospital locator & live voice interpreter',
    sectionSubtitle:
      'Interactive support tools for patients, carriers, and families: multi-turn guidance, verified hospital lookup, and real-time speech-to-speech translation.',
    tabs: {
      chat: 'Care assistant',
      maps: 'XUEC Centers (Maps)',
      live: 'Live voice interpreter',
    },
    chat: {
      title: 'Multi-turn educational assistant',
      subtitle:
        'Ask questions in any of the 5 supported languages while selecting a guidance profile and model speed.',
      roleLabel: 'Guidance profile',
      roles: {
        clinical_guide: 'Clinical educational guide',
        carrier_counselor: 'Carrier & genetics counselor',
        xuec_navigator: 'XUEC & services navigator',
      },
      modelLabel: 'Model mode',
      models: {
        'gemini-4-hydrogen': 'Balanced (Hydrogen)',
        'gemini-3.1-flash-lite': 'Fast response (Flash Lite)',
      },
      placeholder: 'Ask about hemophilia types, prophylaxis, genetics, physiotherapy, or XUEC...',
      send: 'Send',
      sending: 'Generating response...',
      clear: 'New conversation',
      disclaimer:
        'Educational guidance based on hemofilia.cat. For active bleeding or dosing decisions, always contact your XUEC hematology unit.',
      welcomeMessage:
        'Hello! I am the Hemofília.cat educational assistant. Feel free to ask about prophylaxis, carrier genetic counseling, joint physiotherapy, or Catalan XUEC units.',
      quickPrompts: [
        'What is the difference between hemophilia A and B?',
        'What tests are recommended for a potential carrier?',
        'How do Catalan XUEC reference units operate?',
      ],
    },
    maps: {
      title: 'Reference centers & care locator',
      subtitle:
        'Find verified real-world locations powered by Google Maps Grounding for Catalan XUEC units and the ACH Barcelona office.',
      searchPlaceholder: 'e.g. Vall d Hebron Hematology Barcelona or nearby pharmacy...',
      searchButton: 'Search locations',
      searching: 'Querying Google Maps...',
      useLocation: 'Use my location',
      locationActive: 'GPS location active',
      locationDenied: 'Location permission denied',
      presetsLabel: 'Quick reference lookups:',
      presets: [
        { label: 'Sant Pau (XUEC)', query: 'Hospital de la Santa Creu i Sant Pau Hematologia Barcelona' },
        { label: 'Vall d’Hebron (XUEC)', query: 'Hospital Universitari Vall d Hebron Barcelona' },
        { label: 'Sant Joan de Déu', query: 'Hospital Sant Joan de Déu Esplugues de Llobregat' },
        { label: 'ACH Office (Barcelona)', query: 'Via Laietana 57 Barcelona Associacio Catalana Hemofilia' },
      ],
      linksHeading: 'Verified Google Maps links',
      noLinks: 'No Google Maps links were returned for this query.',
    },
    live: {
      title: 'Real-time speech-to-speech translation',
      subtitle:
        'Speak into your microphone to hear simultaneous audio translation in your chosen target language with live transcripts.',
      targetLangLabel: 'Target language (spoken output)',
      startButton: 'Start live interpreter',
      stopButton: 'Stop interpreter',
      connecting: 'Connecting live audio session...',
      listening: 'Listening and translating live',
      idle: 'Ready to start microphone',
      micHint: '16 kHz PCM mic input · 24 kHz real-time audio playback',
      inputHeading: 'Detected speech (input)',
      outputHeading: 'Translated speech (output)',
      clearButton: 'Clear transcripts',
      micError: 'Microphone permission and an active connection are required for live translation.',
    },
    triage: {
      analyzeButton: 'Analyze & route inquiry',
      analyzing: 'Evaluating priority...',
      applyTopicButton: 'Apply suggested topic',
      applyToNotesButton: 'Copy summary to notes',
      heading: 'Calibrated priority & topic triage',
      urgentAlertTitle: 'Possible urgent clinical indicator detected',
      urgentAlertDesc:
        'If there is active bleeding, head trauma, or acute joint pain, contact your XUEC hematology emergency team or call 112/061 immediately.',
      urgentProbLabel: 'Urgent clinical risk',
      recommendedTopicLabel: 'Suggested topic',
      priorityScoreLabel: 'Priority level (0–3)',
      confidenceLabel: 'Confidence',
      needLongerMessage: 'Please enter at least 8 characters in your message to evaluate.',
    },
  },
  fr: {
    portal: {
      navTools: 'Outils',
      navGuides: 'Guides',
      directoryHeading: 'Accès direct aux services du portail',
      directoryCards: {
        guidesTitle: 'Guides médicaux et services',
        guidesDesc: 'Fiches cliniques sur l’hémophilie A et B, conductrices, prophylaxie et kinésithérapie.',
        guidesAction: 'Explorer les guides',
        toolsTitle: 'Assistant, XUEC et interprète',
        toolsDesc: 'Chat éducatif multilingue, recherche d’hôpitaux XUEC sur Maps et traduction vocale.',
        toolsAction: 'Ouvrir les outils',
        newsTitle: 'Actualités et alertes',
        newsDesc: 'Bourses d’études, colloques médicaux, séjours d’été et communiqués récents.',
        newsAction: 'Voir les actualités',
        inquiryTitle: 'Demandes des patients',
        inquiryDesc: 'Écoute confidentielle avec l’équipe de l’ACH et évaluation calibrée de priorité.',
        inquiryAction: 'Envoyer une demande',
      },
      latestGuidesTitle: 'Guides à la une',
      latestNewsTitle: 'Dernières actualités',
      openAll: 'Tout voir',
      locateHospitalAction: 'Voir dans Maps',
      locateOfficeAction: 'Localiser le siège sur Google Maps',
      footerNavTitle: 'Sections',
    },
    sectionKicker: 'Outils d’orientation et d’accessibilité',
    sectionTitle: 'Assistant multilingue, localisateur XUEC et interprète vocal',
    sectionSubtitle:
      'Outils interactifs pour les patients, conductrices et familles : orientation multi-tours, recherche vérifiée d’hôpitaux et traduction vocale simultanée.',
    tabs: {
      chat: 'Assistant d’information',
      maps: 'Centres XUEC (Maps)',
      live: 'Interprète vocal',
    },
    chat: {
      title: 'Consultation éducative multi-tours',
      subtitle:
        'Posez vos questions dans l’une des 5 langues en choisissant le profil d’accompagnement et le mode de réponse.',
      roleLabel: 'Profil d’orientation',
      roles: {
        clinical_guide: 'Guide clinique éducatif',
        carrier_counselor: 'Conseil aux conductrices',
        xuec_navigator: 'Navigateur XUEC et aides',
      },
      modelLabel: 'Mode du modèle',
      models: {
        'gemini-4-hydrogen': 'Équilibré (Hydrogen)',
        'gemini-3.1-flash-lite': 'Réponse rapide (Flash Lite)',
      },
      placeholder: 'Posez une question sur l’hémophilie, les traitements, la génétique ou les services...',
      send: 'Envoyer',
      sending: 'Rédaction en cours...',
      clear: 'Nouvelle conversation',
      disclaimer:
        'Information éducative basée sur hemofilia.cat. En cas de saignement aigu ou de doute posologique, contactez votre unité XUEC.',
      welcomeMessage:
        'Bonjour ! Je suis l’assistant éducatif d’Hemofília.cat. Interrogez-moi sur la prophylaxie, le conseil génétique, la kinésithérapie ou les unités XUEC.',
      quickPrompts: [
        'Quelle est la différence entre l’hémophilie A et B ?',
        'Quels examens sont recommandés pour une conductrice ?',
        'Comment fonctionnent les unités XUEC en Catalogne ?',
      ],
    },
    maps: {
      title: 'Localisateur des centres de référence',
      subtitle:
        'Consultez les lieux réels vérifiés via Google Maps Grounding pour les hôpitaux XUEC et le siège de l’ACH à Barcelone.',
      searchPlaceholder: 'Ex : Unité d’hémophilie Vall d Hebron Barcelone ou pharmacie proche...',
      searchButton: 'Rechercher',
      searching: 'Consultation de Google Maps...',
      useLocation: 'Utiliser ma position',
      locationActive: 'Position GPS active',
      locationDenied: 'Localisation refusée',
      presetsLabel: 'Recherches rapides de référence :',
      presets: [
        { label: 'Sant Pau (XUEC)', query: 'Hospital de la Santa Creu i Sant Pau Hematologia Barcelona' },
        { label: 'Vall d’Hebron (XUEC)', query: 'Hospital Universitari Vall d Hebron Barcelona' },
        { label: 'Sant Joan de Déu', query: 'Hospital Sant Joan de Déu Esplugues de Llobregat' },
        { label: 'Siège ACH (Barcelone)', query: 'Via Laietana 57 Barcelona Associacio Catalana Hemofilia' },
      ],
      linksHeading: 'Liens Google Maps vérifiés',
      noLinks: 'Aucun lien Google Maps renvoyé pour cette requête.',
    },
    live: {
      title: 'Traduction vocale en temps réel',
      subtitle:
        'Parlez au microphone et écoutez la traduction simultanée dans la langue choisie avec transcription en direct.',
      targetLangLabel: 'Langue cible (voix traduite)',
      startButton: 'Démarrer l’interprète vocal',
      stopButton: 'Arrêter l’interprète',
      connecting: 'Connexion de la session audio en direct...',
      listening: 'Écoute et traduction en direct',
      idle: 'Prêt à activer le microphone',
      micHint: 'Entrée PCM 16 kHz · Sortie audio 24 kHz en temps réel',
      inputHeading: 'Parole détectée (entrée)',
      outputHeading: 'Parole traduite (sortie)',
      clearButton: 'Effacer les transcriptions',
      micError: 'L’autorisation du microphone et une connexion active sont requises.',
    },
    triage: {
      analyzeButton: 'Analyser et orienter la demande',
      analyzing: 'Évaluation en cours...',
      applyTopicButton: 'Appliquer le sujet suggéré',
      applyToNotesButton: 'Copier le résumé dans les notes',
      heading: 'Évaluation calibrée de priorité et de sujet',
      urgentAlertTitle: 'Signal clinique urgent potentiel détecté',
      urgentAlertDesc:
        'En cas de saignement actif, traumatisme ou douleur articulaire aiguë, contactez immédiatement votre unité XUEC ou appelez le 112/061.',
      urgentProbLabel: 'Risque clinique urgent',
      recommendedTopicLabel: 'Sujet recommandé',
      priorityScoreLabel: 'Niveau de priorité (0–3)',
      confidenceLabel: 'Confiance',
      needLongerMessage: 'Saisissez au moins 8 caractères pour lancer l’évaluation.',
    },
  },
  de: {
    portal: {
      navTools: 'Tools',
      navGuides: 'Leitfäden',
      directoryHeading: 'Direktzugriff auf alle Portalbereiche',
      directoryCards: {
        guidesTitle: 'Medizinische Leitfäden',
        guidesDesc: 'Fachartikel zu Hämophilie A und B, Konduktorinnen, Prophylaxe und Physiotherapie.',
        guidesAction: 'Leitfäden öffnen',
        toolsTitle: 'Assistent, XUEC & Dolmetscher',
        toolsDesc: 'Mehrsprachiger Chat-Assistent, XUEC-Kliniksuche per Maps und Live-Sprachübersetzung.',
        toolsAction: 'Tools öffnen',
        newsTitle: 'Aktuelles & Hinweise',
        newsDesc: 'Stipendien, medizinische Fachtagungen, Sommercamps und aktuelle Meldungen.',
        newsAction: 'Aktuelles ansehen',
        inquiryTitle: 'Patientenanfragen',
        inquiryDesc: 'Vertrauliche Direktberatung mit kalibrierter Prioritätsbewertung.',
        inquiryAction: 'Anfrage senden',
      },
      latestGuidesTitle: 'Ausgewählte Leitfäden',
      latestNewsTitle: 'Aktuelle Meldungen',
      openAll: 'Alle ansehen',
      locateHospitalAction: 'In Maps-Suche öffnen',
      locateOfficeAction: 'Standort in Google Maps suchen',
      footerNavTitle: 'Bereiche',
    },
    sectionKicker: 'Orientierungs- und Barrierefreiheitstools',
    sectionTitle: 'Mehrsprachiger Assistent, XUEC-Finder & Echtzeit-Dolmetscher',
    sectionSubtitle:
      'Interaktive Hilfsmittel für Betroffene, Konduktorinnen und Familien: Dialogberatung, geprüfte Kliniksuche und simultane Sprachübersetzung.',
    tabs: {
      chat: 'Informationsassistent',
      maps: 'XUEC-Zentren (Maps)',
      live: 'Live-Dolmetscher',
    },
    chat: {
      title: 'Mehrstufiger Informationsassistent',
      subtitle:
        'Stellen Sie Fragen in jeder der 5 Sprachen und wählen Sie Beratungsprofil sowie Antwortmodus.',
      roleLabel: 'Beratungsprofil',
      roles: {
        clinical_guide: 'Medizinischer Leitfaden',
        carrier_counselor: 'Beratung für Konduktorinnen',
        xuec_navigator: 'XUEC- & Service-Lotse',
      },
      modelLabel: 'Modellmodus',
      models: {
        'gemini-4-hydrogen': 'Ausgewogen (Hydrogen)',
        'gemini-3.1-flash-lite': 'Schnellantwort (Flash Lite)',
      },
      placeholder: 'Fragen Sie zu Hämophilie, Prophylaxe, Genetik, Physiotherapie oder XUEC...',
      send: 'Senden',
      sending: 'Antwort wird erstellt...',
      clear: 'Neues Gespräch',
      disclaimer:
        'Aufklärungsinformationen basierend auf hemofilia.cat. Bei akuten Blutungen wenden Sie sich sofort an Ihre XUEC-Hämatologieeinheit.',
      welcomeMessage:
        'Hallo! Ich bin der Informationsassistent von Hemofília.cat. Fragen Sie mich zu Prophylaxe, genetischer Beratung, Physiotherapie oder den katalanischen XUEC-Zentren.',
      quickPrompts: [
        'Was ist der Unterschied zwischen Hämophilie A und B?',
        'Welche Tests werden für Konduktorinnen empfohlen?',
        'Wie arbeiten die katalanischen XUEC-Zentren?',
      ],
    },
    maps: {
      title: 'Referenzzentren & Standortsuche',
      subtitle:
        'Finden Sie verifizierte Standorte über Google Maps Grounding für katalanische XUEC-Kliniken und die ACH-Geschäftsstelle in Barcelona.',
      searchPlaceholder: 'z. B. Vall d Hebron Hämatologie Barcelona oder Apotheke in der Nähe...',
      searchButton: 'Standorte suchen',
      searching: 'Google Maps wird abgefragt...',
      useLocation: 'Meinen Standort nutzen',
      locationActive: 'GPS-Standort aktiv',
      locationDenied: 'Standortzugriff verweigert',
      presetsLabel: 'Schnellsuche Referenzzentren:',
      presets: [
        { label: 'Sant Pau (XUEC)', query: 'Hospital de la Santa Creu i Sant Pau Hematologia Barcelona' },
        { label: 'Vall d’Hebron (XUEC)', query: 'Hospital Universitari Vall d Hebron Barcelona' },
        { label: 'Sant Joan de Déu', query: 'Hospital Sant Joan de Déu Esplugues de Llobregat' },
        { label: 'ACH-Büro (Barcelona)', query: 'Via Laietana 57 Barcelona Associacio Catalana Hemofilia' },
      ],
      linksHeading: 'Verifizierte Google-Maps-Links',
      noLinks: 'Für diese Anfrage wurden keine Google-Maps-Links zurückgegeben.',
    },
    live: {
      title: 'Echtzeit-Sprachübersetzung',
      subtitle:
        'Sprechen Sie ins Mikrofon und hören Sie die simultane Übersetzung in der gewählten Zielsprache samt Live-Transkript.',
      targetLangLabel: 'Zielsprache (gesprochene Ausgabe)',
      startButton: 'Live-Dolmetscher starten',
      stopButton: 'Dolmetscher stoppen',
      connecting: 'Live-Audiositzung wird verbunden...',
      listening: 'Hört zu und übersetzt live',
      idle: 'Bereit für Mikrofonstart',
      micHint: '16 kHz PCM Mikrofoneingang · 24 kHz Echtzeit-Wiedergabe',
      inputHeading: 'Erkannte Sprache (Eingang)',
      outputHeading: 'Übersetzte Sprache (Ausgang)',
      clearButton: 'Transkript leeren',
      micError: 'Mikrofonberechtigung und aktive Verbindung sind erforderlich.',
    },
    triage: {
      analyzeButton: 'Anfrage analysieren & einordnen',
      analyzing: 'Priorität wird geprüft...',
      applyTopicButton: 'Vorgeschlagenes Thema übernehmen',
      applyToNotesButton: 'Zusammenfassung in Notizen kopieren',
      heading: 'Kalibrierte Prioritäts- & Themenbewertung',
      urgentAlertTitle: 'Möglicher dringender klinischer Hinweis erkannt',
      urgentAlertDesc:
        'Bei aktiven Blutungen, Verletzungen oder starken Gelenkschmerzen kontaktieren Sie sofort Ihre XUEC-Notaufnahme oder wählen Sie 112/061.',
      urgentProbLabel: 'Dringendes klinisches Risiko',
      recommendedTopicLabel: 'Empfohlenes Thema',
      priorityScoreLabel: 'Prioritätsstufe (0–3)',
      confidenceLabel: 'Konfidenz',
      needLongerMessage: 'Bitte geben Sie mindestens 8 Zeichen in Ihrer Nachricht ein.',
    },
  },
};
