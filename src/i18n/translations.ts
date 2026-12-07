import { ArticleCategory, InquiryStatus, InquiryTopic, LocaleCode, NewsCategory } from '../types/cms';

export interface UIStrings {
  nav: {
    home: string;
    guides: string;
    services: string;
    news: string;
    inquiry: string;
    cms: string;
  };
  utility: {
    hours: string;
    addressShort: string;
    pushEnable: string;
    pushEnabled: string;
    pushBlocked: string;
    pushUnsupported: string;
    installApp: string;
    installIOS: string;
    iosGuideTitle: string;
    iosGuideStep1: string;
    iosGuideStep2: string;
    close: string;
    offlineBadge: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageCaption: string;
    stats: {
      yearsValue: string;
      yearsLabel: string;
      languagesValue: string;
      languagesLabel: string;
      hospitalsValue: string;
      hospitalsLabel: string;
      pwaValue: string;
      pwaLabel: string;
    };
  };
  guides: {
    kicker: string;
    title: string;
    subtitle: string;
    all: string;
    readArticle: string;
    minRead: string;
    backToList: string;
    referenceCentersTitle: string;
    referenceCentersDesc: string;
    categories: Record<ArticleCategory, string>;
  };
  news: {
    kicker: string;
    title: string;
    subtitle: string;
    featuredLabel: string;
    readMore: string;
    alertsFeedTitle: string;
    alertsFeedEmpty: string;
    categories: Record<NewsCategory, string>;
  };
  inquiry: {
    kicker: string;
    title: string;
    subtitle: string;
    fullName: string;
    fullNamePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    preferredLanguage: string;
    topic: string;
    message: string;
    messagePlaceholder: string;
    consent: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    newRequest: string;
    errorValidation: string;
    errorGeneric: string;
    directCardTitle: string;
    directCardHoursLabel: string;
    directCardHoursValue: string;
    directCardAddressLabel: string;
    directCardAddressValue: string;
    directCardPhoneLabel: string;
    directCardEmailLabel: string;
    topics: Record<InquiryTopic, string>;
  };
  cms: {
    kicker: string;
    title: string;
    subtitle: string;
    signInPrompt: string;
    signInButton: string;
    signOutButton: string;
    notAdminNotice: string;
    backToPublic: string;
    tabs: {
      articles: string;
      news: string;
      inquiries: string;
      push: string;
    };
    seedButton: string;
    seeding: string;
    seedDone: string;
    newArticle: string;
    newNews: string;
    edit: string;
    save: string;
    saving: string;
    cancel: string;
    delete: string;
    published: string;
    draft: string;
    featured: string;
    slug: string;
    category: string;
    order: string;
    readTime: string;
    imageLabel: string;
    publishedDate: string;
    titleLabel: string;
    summaryLabel: string;
    excerptLabel: string;
    bodyLabel: string;
    sendPushOnPublish: string;
    inquiriesEmpty: string;
    statusLabel: string;
    adminNotesLabel: string;
    updateInquiry: string;
    statuses: Record<InquiryStatus, string>;
    pushTitleLabel: string;
    pushBodyLabel: string;
    pushTargetLabel: string;
    pushAllLanguages: string;
    pushUrlLabel: string;
    pushSendButton: string;
    pushSending: string;
    pushSuccess: string;
    pushSubscribersCount: string;
    pushHistoryTitle: string;
  };
  footer: {
    entity: string;
    foundation: string;
    rights: string;
    sourceNote: string;
  };
}

export const UI_TRANSLATIONS: Record<LocaleCode, UIStrings> = {
  ca: {
    nav: {
      home: 'Inici',
      guides: 'Malaltia',
      services: 'Serveis',
      news: 'Novetats',
      inquiry: 'Consultes',
      cms: 'Gestió CMS',
    },
    utility: {
      hours: 'Atenció: Dl–Dv 09:00–14:00 i 16:00–19:00 · Tel. 93 301 40 44',
      addressShort: 'Via Laietana 57, Barcelona',
      pushEnable: 'Activar avisos push',
      pushEnabled: 'Avisos actius',
      pushBlocked: 'Avisos bloquejats',
      pushUnsupported: 'Avisos no disponibles',
      installApp: 'Instal·lar App',
      installIOS: 'Instal·lar a iOS',
      iosGuideTitle: 'Instal·la Hemofília.cat a l’iPhone o iPad',
      iosGuideStep1: '1. Prem el botó Compartir a la barra inferior o superior de Safari.',
      iosGuideStep2: '2. Desplaça cap avall i selecciona «Afegeix a la pantalla d’inici».',
      close: 'Tancar',
      offlineBadge: 'Mode fora de línia — Continguts desats disponibles',
    },
    hero: {
      kicker: 'Associació Catalana de l’Hemofília · Fundació Privada Catalana de l’Hemofília',
      title: 'Informació rigorosa i suport integral per a persones amb hemofília i coagulopaties',
      subtitle:
        'Acompanyem pacients, portadores i famílies arreu de Catalunya amb orientació mèdica acreditada, suport psicològic, fisioteràpia especialitzada i actualitat científica.',
      primaryCta: 'Sol·licitar informació',
      secondaryCta: 'Explorar guies mèdiques',
      imageCaption: 'Fig. 1 — Atenció personalitzada i acollida a famílies a la seu de Barcelona.',
      stats: {
        yearsValue: '50+ anys',
        yearsLabel: 'Trajectòria a Catalunya des del 1975',
        languagesValue: '5 idiomes',
        languagesLabel: 'Català, castellà, anglès, francès i alemany',
        hospitalsValue: 'XUEC',
        hospitalsLabel: 'Coordinació amb unitats hospitalàries de referència',
        pwaValue: 'PWA Offline',
        pwaLabel: 'Accés immediat des del mòbil sense connexió',
      },
    },
    guides: {
      kicker: 'Coneixement i divulgació clínica',
      title: 'Què és l’hemofília, tractaments i serveis de suport',
      subtitle:
        'Continguts revisats i estructurats des del gestor de continguts de l’entitat per entendre la malaltia, el consell genètic i els recursos assistencials.',
      all: 'Tots els continguts',
      readArticle: 'Llegir guia completa',
      minRead: 'min de lectura',
      backToList: 'Tornar a les guies',
      referenceCentersTitle: 'Unitats d’Expertesa Clínica (XUEC) a Catalunya',
      referenceCentersDesc:
        'Els tractaments substitutius i el seguiment hematològic es realitzen a les unitats especialitzades dels hospitals de referència: Hospital de la Santa Creu i Sant Pau, Hospital Universitari Vall d’Hebron i Hospital Sant Joan de Déu.',
      categories: {
        disease: 'La malaltia',
        carriers: 'Portadores',
        treatment: 'Tractaments',
        services: 'Serveis ACH',
      },
    },
    news: {
      kicker: 'Actualitat i convocatòries',
      title: 'Novetats de l’associació',
      subtitle:
        'Beque d’estudi, jornades d’actualització mèdica, colònies d’estiu i activitats d’integració per a totes les edats.',
      featuredLabel: 'Destacat',
      readMore: 'Llegir notícia',
      alertsFeedTitle: 'Darrers avisos i notificacions push',
      alertsFeedEmpty: 'Encara no s’han emès avisos recents.',
      categories: {
        event: 'Esdeveniments',
        grants: 'Beques i ajuts',
        community: 'Comunitat i lleure',
        research: 'Recerca clínica',
      },
    },
    inquiry: {
      kicker: 'Atenció directa a pacients i famílies',
      title: 'Demana més informació',
      subtitle:
        'Si necessites orientació sobre un diagnòstic recent, informació per a portadores, suport psicològic, fisioteràpia o beques, escriu-nos de manera confidencial.',
      fullName: 'Nom i cognoms',
      fullNamePlaceholder: 'Ex: Maria Puig i Soler',
      email: 'Correu electrònic',
      emailPlaceholder: 'nom@exemple.cat',
      phone: 'Telèfon de contacte (opcional)',
      phonePlaceholder: '600 000 000',
      preferredLanguage: 'Idioma de resposta preferit',
      topic: 'Àmbit de la consulta',
      message: 'Explica’ns breument la teva consulta',
      messagePlaceholder: 'Indica en què et podem ajudar o quin material informatiu necessites...',
      consent:
        'Accepto que l’Associació Catalana de l’Hemofília tracti aquestes dades exclusivament per respondre la meva sol·licitud d’informació.',
      submit: 'Enviar sol·licitud',
      submitting: 'Enviant consulta...',
      successTitle: 'Sol·licitud registrada correctament',
      successBody:
        'Hem rebut la teva consulta. L’equip d’atenció de l’ACH et respondrà ben aviat en l’idioma seleccionat.',
      newRequest: 'Enviar una altra consulta',
      errorValidation: 'Revisa els camps obligatoris i assegura’t d’acceptar el consentiment.',
      errorGeneric: 'No s’ha pogut enviar la consulta en aquest moment. Torna-ho a provar o truca al 93 301 40 44.',
      directCardTitle: 'Seu social i atenció presencial',
      directCardHoursLabel: 'Horari d’atenció',
      directCardHoursValue: 'Dl a Dv · 09:00–14:00 i 16:00–19:00',
      directCardAddressLabel: 'Adreça',
      directCardAddressValue: 'C/ Via Laietana, 57, 1r 1a · 08003 Barcelona',
      directCardPhoneLabel: 'Telèfon',
      directCardEmailLabel: 'Correu',
      topics: {
        diagnosis: 'Nou diagnòstic i orientació inicial',
        carriers: 'Informació per a portadores i genètica',
        treatment: 'Tractaments i centres de referència',
        psychological: 'Suport psicològic i grups de famílies',
        physiotherapy: 'Fisioteràpia i cura articular',
        grants: 'Beques d’estudi i ajuts de la Fundació',
        other: 'Altres consultes',
      },
    },
    cms: {
      kicker: 'Administració editorial',
      title: 'Sistema de gestió de continguts (CMS)',
      subtitle:
        'Edita guies mèdiques i novetats en els 5 idiomes, revisa consultes de pacients i envia notificacions push.',
      signInPrompt:
        'Inicia sessió amb el compte Google d’administració autoritzat per gestionar els continguts i atendre les consultes.',
      signInButton: 'Accedir amb Google',
      signOutButton: 'Tancar sessió',
      notAdminNotice:
        'Aquest compte no té permisos d’administració sobre el CMS de Hemofília.cat.',
      backToPublic: 'Tornar al portal públic',
      tabs: {
        articles: 'Guies i serveis',
        news: 'Novetats',
        inquiries: 'Consultes',
        push: 'Notificacions push',
      },
      seedButton: 'Importar continguts base a Firestore',
      seeding: 'Important continguts...',
      seedDone: 'Continguts sincronitzats amb Firestore.',
      newArticle: 'Nova guia',
      newNews: 'Nova notícia',
      edit: 'Editar',
      save: 'Desar canvis',
      saving: 'Desant...',
      cancel: 'Cancel·lar',
      delete: 'Eliminar',
      published: 'Publicat',
      draft: 'Esborrany',
      featured: 'Destacat a portada',
      slug: 'Identificador URL (slug)',
      category: 'Categoria',
      order: 'Ordre',
      readTime: 'Minuts de lectura',
      imageLabel: 'Fotografia editorial',
      publishedDate: 'Data de publicació',
      titleLabel: 'Títol',
      summaryLabel: 'Resum breu',
      excerptLabel: 'Entradeta',
      bodyLabel: 'Contingut complet',
      sendPushOnPublish: 'Enviar notificació push als subscriptors en publicar',
      inquiriesEmpty: 'No hi ha consultes de pacients registrades encara.',
      statusLabel: 'Estat',
      adminNotesLabel: 'Notes internes de seguiment',
      updateInquiry: 'Actualitzar seguiment',
      statuses: {
        new: 'Nova',
        in_review: 'En revisió',
        answered: 'Resposta enviada',
      },
      pushTitleLabel: 'Títol de la notificació',
      pushBodyLabel: 'Missatge breu per als dispositius',
      pushTargetLabel: 'Idioma destinatari',
      pushAllLanguages: 'Tots els idiomes',
      pushUrlLabel: 'Enllaç de destinació',
      pushSendButton: 'Enviar notificació push',
      pushSending: 'Enviant notificacions...',
      pushSuccess: 'Notificació enviada i registrada correctament.',
      pushSubscribersCount: 'Dispositius subscrits',
      pushHistoryTitle: 'Historial d’avisos emesos',
    },
    footer: {
      entity: 'Associació Catalana de l’Hemofília (ACH)',
      foundation: 'Fundació Privada Catalana de l’Hemofília',
      rights: 'Portal PWA informatiu basat en hemofilia.cat · Via Laietana 57, 1r 1a, 08003 Barcelona',
      sourceNote: 'Contingut mèdic divulgatiu; consulteu sempre la vostra unitat d’hematologia XUEC.',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      guides: 'Enfermedad',
      services: 'Servicios',
      news: 'Novedades',
      inquiry: 'Consultas',
      cms: 'Gestión CMS',
    },
    utility: {
      hours: 'Atención: L–V 09:00–14:00 y 16:00–19:00 · Tel. 93 301 40 44',
      addressShort: 'Via Laietana 57, Barcelona',
      pushEnable: 'Activar avisos push',
      pushEnabled: 'Avisos activos',
      pushBlocked: 'Avisos bloqueados',
      pushUnsupported: 'Avisos no disponibles',
      installApp: 'Instalar App',
      installIOS: 'Instalar en iOS',
      iosGuideTitle: 'Instala Hemofília.cat en tu iPhone o iPad',
      iosGuideStep1: '1. Pulsa el botón Compartir en la barra de Safari.',
      iosGuideStep2: '2. Desliza hacia abajo y selecciona «Añadir a la pantalla de inicio».',
      close: 'Cerrar',
      offlineBadge: 'Modo sin conexión — Contenidos guardados disponibles',
    },
    hero: {
      kicker: 'Asociación Catalana de la Hemofilia · Fundación Privada Catalana de la Hemofilia',
      title: 'Información rigurosa y apoyo integral para personas con hemofilia y coagulopatías',
      subtitle:
        'Acompañamos a pacientes, portadoras y familias en toda Cataluña con orientación médica acreditada, apoyo psicológico, fisioterapia especializada y actualidad científica.',
      primaryCta: 'Solicitar información',
      secondaryCta: 'Explorar guías médicas',
      imageCaption: 'Fig. 1 — Atención personalizada y acogida a familias en la sede de Barcelona.',
      stats: {
        yearsValue: '50+ años',
        yearsLabel: 'Trayectoria en Cataluña desde 1975',
        languagesValue: '5 idiomas',
        languagesLabel: 'Catalán, castellano, inglés, francés y alemán',
        hospitalsValue: 'XUEC',
        hospitalsLabel: 'Coordinación con unidades hospitalarias de referencia',
        pwaValue: 'PWA Offline',
        pwaLabel: 'Acceso inmediato desde el móvil sin conexión',
      },
    },
    guides: {
      kicker: 'Conocimiento y divulgación clínica',
      title: 'Qué es la hemofilia, tratamientos y servicios de apoyo',
      subtitle:
        'Contenidos revisados y estructurados desde el gestor de contenidos para comprender la enfermedad, el consejo genético y los recursos asistenciales.',
      all: 'Todos los contenidos',
      readArticle: 'Leer guía completa',
      minRead: 'min de lectura',
      backToList: 'Volver a las guías',
      referenceCentersTitle: 'Unidades de Experiencia Clínica (XUEC) en Cataluña',
      referenceCentersDesc:
        'Los tratamientos sustitutivos y el seguimiento hematológico se realizan en unidades especializadas de referencia: Hospital de la Santa Creu i Sant Pau, Hospital Universitari Vall d’Hebron y Hospital Sant Joan de Déu.',
      categories: {
        disease: 'La enfermedad',
        carriers: 'Portadoras',
        treatment: 'Tratamientos',
        services: 'Servicios ACH',
      },
    },
    news: {
      kicker: 'Actualidad y convocatorias',
      title: 'Novedades de la asociación',
      subtitle:
        'Becas de estudio, jornadas de actualización médica, colonias de verano y actividades de integración para todas las edades.',
      featuredLabel: 'Destacado',
      readMore: 'Leer noticia',
      alertsFeedTitle: 'Últimos avisos y notificaciones push',
      alertsFeedEmpty: 'Todavía no se han emitido avisos recientes.',
      categories: {
        event: 'Eventos',
        grants: 'Becas y ayudas',
        community: 'Comunidad y ocio',
        research: 'Investigación clínica',
      },
    },
    inquiry: {
      kicker: 'Atención directa a pacientes y familias',
      title: 'Solicita más información',
      subtitle:
        'Si necesitas orientación sobre un diagnóstico reciente, información para portadoras, apoyo psicológico, fisioterapia o becas, escríbenos de forma confidencial.',
      fullName: 'Nombre y apellidos',
      fullNamePlaceholder: 'Ej: María Puig Soler',
      email: 'Correo electrónico',
      emailPlaceholder: 'nombre@ejemplo.es',
      phone: 'Teléfono de contacto (opcional)',
      phonePlaceholder: '600 000 000',
      preferredLanguage: 'Idioma de respuesta preferido',
      topic: 'Ámbito de la consulta',
      message: 'Explícanos brevemente tu consulta',
      messagePlaceholder: 'Indica en qué podemos ayudarte o qué material informativo necesitas...',
      consent:
        'Acepto que la Asociación Catalana de la Hemofilia trate estos datos exclusivamente para responder a mi solicitud de información.',
      submit: 'Enviar solicitud',
      submitting: 'Enviando consulta...',
      successTitle: 'Solicitud registrada correctamente',
      successBody:
        'Hemos recibido tu consulta. El equipo de atención de la ACH te responderá pronto en el idioma seleccionado.',
      newRequest: 'Enviar otra consulta',
      errorValidation: 'Revisa los campos obligatorios y asegúrate de aceptar el consentimiento.',
      errorGeneric: 'No se pudo enviar la consulta en este momento. Inténtalo de nuevo o llama al 93 301 40 44.',
      directCardTitle: 'Sede social y atención presencial',
      directCardHoursLabel: 'Horario de atención',
      directCardHoursValue: 'Lunes a Viernes · 09:00–14:00 y 16:00–19:00',
      directCardAddressLabel: 'Dirección',
      directCardAddressValue: 'C/ Via Laietana, 57, 1º 1ª · 08003 Barcelona',
      directCardPhoneLabel: 'Teléfono',
      directCardEmailLabel: 'Correo',
      topics: {
        diagnosis: 'Nuevo diagnóstico y orientación inicial',
        carriers: 'Información para portadoras y genética',
        treatment: 'Tratamientos y centros de referencia',
        psychological: 'Apoyo psicológico y grupos de familias',
        physiotherapy: 'Fisioterapia y cuidado articular',
        grants: 'Becas de estudio y ayudas de la Fundación',
        other: 'Otras consultas',
      },
    },
    cms: {
      kicker: 'Administración editorial',
      title: 'Sistema de gestión de contenidos (CMS)',
      subtitle:
        'Edita guías médicas y novedades en los 5 idiomas, revisa consultas de pacientes y envía notificaciones push.',
      signInPrompt:
        'Inicia sesión con la cuenta Google de administración autorizada para gestionar los contenidos y atender consultas.',
      signInButton: 'Acceder con Google',
      signOutButton: 'Cerrar sesión',
      notAdminNotice:
        'Esta cuenta no dispone de permisos de administración sobre el CMS de Hemofília.cat.',
      backToPublic: 'Volver al portal público',
      tabs: {
        articles: 'Guías y servicios',
        news: 'Novedades',
        inquiries: 'Consultas',
        push: 'Notificaciones push',
      },
      seedButton: 'Importar contenidos base a Firestore',
      seeding: 'Importando contenidos...',
      seedDone: 'Contenidos sincronizados con Firestore.',
      newArticle: 'Nueva guía',
      newNews: 'Nueva noticia',
      edit: 'Editar',
      save: 'Guardar cambios',
      saving: 'Guardando...',
      cancel: 'Cancelar',
      delete: 'Eliminar',
      published: 'Publicado',
      draft: 'Borrador',
      featured: 'Destacado en portada',
      slug: 'Identificador URL (slug)',
      category: 'Categoría',
      order: 'Orden',
      readTime: 'Minutos de lectura',
      imageLabel: 'Fotografía editorial',
      publishedDate: 'Fecha de publicación',
      titleLabel: 'Título',
      summaryLabel: 'Resumen breve',
      excerptLabel: 'Entradilla',
      bodyLabel: 'Contenido completo',
      sendPushOnPublish: 'Enviar notificación push a los suscriptores al publicar',
      inquiriesEmpty: 'Todavía no hay consultas de pacientes registradas.',
      statusLabel: 'Estado',
      adminNotesLabel: 'Notas internas de seguimiento',
      updateInquiry: 'Actualizar seguimiento',
      statuses: {
        new: 'Nueva',
        in_review: 'En revisión',
        answered: 'Respondida',
      },
      pushTitleLabel: 'Título de la notificación',
      pushBodyLabel: 'Mensaje breve para los dispositivos',
      pushTargetLabel: 'Idioma destinatario',
      pushAllLanguages: 'Todos los idiomas',
      pushUrlLabel: 'Enlace de destino',
      pushSendButton: 'Enviar notificación push',
      pushSending: 'Enviando notificaciones...',
      pushSuccess: 'Notificación enviada y registrada correctamente.',
      pushSubscribersCount: 'Dispositivos suscritos',
      pushHistoryTitle: 'Historial de avisos emitidos',
    },
    footer: {
      entity: 'Asociación Catalana de la Hemofilia (ACH)',
      foundation: 'Fundación Privada Catalana de la Hemofilia',
      rights: 'Portal PWA informativo basado en hemofilia.cat · Via Laietana 57, 1º 1ª, 08003 Barcelona',
      sourceNote: 'Contenido médico divulgativo; consulte siempre con su unidad de hematología XUEC.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      guides: 'Condition',
      services: 'Services',
      news: 'News',
      inquiry: 'Inquiries',
      cms: 'CMS Admin',
    },
    utility: {
      hours: 'Hours: Mon–Fri 09:00–14:00 & 16:00–19:00 · Tel. +34 93 301 40 44',
      addressShort: 'Via Laietana 57, Barcelona',
      pushEnable: 'Enable push alerts',
      pushEnabled: 'Alerts active',
      pushBlocked: 'Alerts blocked',
      pushUnsupported: 'Alerts unavailable',
      installApp: 'Install App',
      installIOS: 'Install on iOS',
      iosGuideTitle: 'Install Hemofília.cat on iPhone or iPad',
      iosGuideStep1: '1. Tap the Share button in the Safari toolbar.',
      iosGuideStep2: '2. Scroll down and tap "Add to Home Screen".',
      close: 'Close',
      offlineBadge: 'Offline Mode — Saved content available',
    },
    hero: {
      kicker: 'Catalan Hemophilia Association · Private Catalan Hemophilia Foundation',
      title: 'Trusted medical information and holistic support for people with hemophilia',
      subtitle:
        'Supporting patients, carriers, and families across Catalonia with accredited clinical guidance, psychological care, specialized physiotherapy, and research updates.',
      primaryCta: 'Request information',
      secondaryCta: 'Explore medical guides',
      imageCaption: 'Fig. 1 — Personalized family guidance at the Barcelona association center.',
      stats: {
        yearsValue: '50+ years',
        yearsLabel: 'Serving Catalonia since 1975',
        languagesValue: '5 languages',
        languagesLabel: 'Catalan, Spanish, English, French, and German',
        hospitalsValue: 'XUEC',
        hospitalsLabel: 'Coordinated with Catalan reference hematology units',
        pwaValue: 'Offline PWA',
        pwaLabel: 'Instant mobile access even without connectivity',
      },
    },
    guides: {
      kicker: 'Clinical knowledge & resources',
      title: 'Understanding hemophilia, treatments, and support services',
      subtitle:
        'Multilingual guides managed through our editorial CMS covering factor deficiencies, genetic counseling for carriers, and specialized care.',
      all: 'All resources',
      readArticle: 'Read full guide',
      minRead: 'min read',
      backToList: 'Back to guides',
      referenceCentersTitle: 'Clinical Expertise Units (XUEC) in Catalonia',
      referenceCentersDesc:
        'Factor replacement and clinical follow-up are delivered at accredited Catalan reference hospitals: Hospital de la Santa Creu i Sant Pau, Vall d’Hebron University Hospital, and Sant Joan de Déu Hospital.',
      categories: {
        disease: 'The condition',
        carriers: 'Carriers',
        treatment: 'Treatments',
        services: 'ACH Services',
      },
    },
    news: {
      kicker: 'Updates & announcements',
      title: 'Association news',
      subtitle:
        'Academic study grants, medical update symposia, summer camps, and community integration programs.',
      featuredLabel: 'Featured',
      readMore: 'Read article',
      alertsFeedTitle: 'Recent push alerts & announcements',
      alertsFeedEmpty: 'No recent alerts have been issued yet.',
      categories: {
        event: 'Events',
        grants: 'Grants & aid',
        community: 'Community',
        research: 'Research',
      },
    },
    inquiry: {
      kicker: 'Direct patient & family support',
      title: 'Request more information',
      subtitle:
        'Need guidance on a new diagnosis, carrier testing, psychological counseling, physiotherapy, or foundation grants? Send us a confidential message.',
      fullName: 'Full name',
      fullNamePlaceholder: 'e.g. Laura Serra',
      email: 'Email address',
      emailPlaceholder: 'name@example.org',
      phone: 'Phone number (optional)',
      phonePlaceholder: '+34 600 000 000',
      preferredLanguage: 'Preferred response language',
      topic: 'Inquiry topic',
      message: 'How can we help you?',
      messagePlaceholder: 'Briefly describe your question or the informational guide you need...',
      consent:
        'I consent to the Catalan Hemophilia Association processing this information solely to respond to my inquiry.',
      submit: 'Submit request',
      submitting: 'Sending inquiry...',
      successTitle: 'Inquiry registered',
      successBody:
        'Thank you. Our patient support team has received your request and will reply shortly in your chosen language.',
      newRequest: 'Submit another inquiry',
      errorValidation: 'Please complete all required fields and accept the privacy consent.',
      errorGeneric: 'Could not submit your inquiry right now. Please try again or call +34 93 301 40 44.',
      directCardTitle: 'Barcelona headquarters & in-person support',
      directCardHoursLabel: 'Office hours',
      directCardHoursValue: 'Mon–Fri · 09:00–14:00 & 16:00–19:00',
      directCardAddressLabel: 'Address',
      directCardAddressValue: 'C/ Via Laietana, 57, 1r 1a · 08003 Barcelona',
      directCardPhoneLabel: 'Telephone',
      directCardEmailLabel: 'Email',
      topics: {
        diagnosis: 'New diagnosis & initial guidance',
        carriers: 'Carrier information & genetics',
        treatment: 'Treatments & reference centers',
        psychological: 'Psychological support & family groups',
        physiotherapy: 'Physiotherapy & joint care',
        grants: 'Study grants & foundation aid',
        other: 'Other inquiries',
      },
    },
    cms: {
      kicker: 'Editorial administration',
      title: 'Content Management System (CMS)',
      subtitle:
        'Manage 5-language guides and news updates, review patient inquiries, and broadcast push notifications.',
      signInPrompt:
        'Sign in with the authorized administrator Google account to manage content and patient requests.',
      signInButton: 'Sign in with Google',
      signOutButton: 'Sign out',
      notAdminNotice:
        'This account does not have administrator permissions for the Hemofília.cat CMS.',
      backToPublic: 'Return to public portal',
      tabs: {
        articles: 'Guides & services',
        news: 'News',
        inquiries: 'Inquiries',
        push: 'Push alerts',
      },
      seedButton: 'Import baseline content to Firestore',
      seeding: 'Importing content...',
      seedDone: 'Content synchronized to Firestore.',
      newArticle: 'New guide',
      newNews: 'New article',
      edit: 'Edit',
      save: 'Save changes',
      saving: 'Saving...',
      cancel: 'Cancel',
      delete: 'Delete',
      published: 'Published',
      draft: 'Draft',
      featured: 'Featured on front page',
      slug: 'URL slug',
      category: 'Category',
      order: 'Sort order',
      readTime: 'Reading time (min)',
      imageLabel: 'Editorial photograph',
      publishedDate: 'Publication date',
      titleLabel: 'Title',
      summaryLabel: 'Short summary',
      excerptLabel: 'Excerpt',
      bodyLabel: 'Full article body',
      sendPushOnPublish: 'Send push notification to subscribers upon publishing',
      inquiriesEmpty: 'No patient inquiries have been submitted yet.',
      statusLabel: 'Status',
      adminNotesLabel: 'Internal follow-up notes',
      updateInquiry: 'Save follow-up',
      statuses: {
        new: 'New',
        in_review: 'In review',
        answered: 'Answered',
      },
      pushTitleLabel: 'Notification title',
      pushBodyLabel: 'Short message for devices',
      pushTargetLabel: 'Target language',
      pushAllLanguages: 'All languages',
      pushUrlLabel: 'Target URL',
      pushSendButton: 'Send push notification',
      pushSending: 'Sending notifications...',
      pushSuccess: 'Notification sent and logged successfully.',
      pushSubscribersCount: 'Subscribed devices',
      pushHistoryTitle: 'Broadcast history',
    },
    footer: {
      entity: 'Catalan Hemophilia Association (ACH)',
      foundation: 'Private Catalan Hemophilia Foundation',
      rights: 'Informational PWA based on hemofilia.cat · Via Laietana 57, 1r 1a, 08003 Barcelona',
      sourceNote: 'Educational health information; always consult your XUEC hematology unit.',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      guides: 'Maladie',
      services: 'Services',
      news: 'Actualités',
      inquiry: 'Demandes',
      cms: 'Gestion CMS',
    },
    utility: {
      hours: 'Accueil : Lun–Ven 09:00–14:00 et 16:00–19:00 · Tél. +34 93 301 40 44',
      addressShort: 'Via Laietana 57, Barcelone',
      pushEnable: 'Activer les alertes push',
      pushEnabled: 'Alertes actives',
      pushBlocked: 'Alertes bloquées',
      pushUnsupported: 'Alertes indisponibles',
      installApp: 'Installer l’App',
      installIOS: 'Installer sur iOS',
      iosGuideTitle: 'Installer Hemofília.cat sur iPhone ou iPad',
      iosGuideStep1: '1. Touchez le bouton Partager dans la barre Safari.',
      iosGuideStep2: '2. Faites défiler et touchez « Sur l’écran d’accueil ».',
      close: 'Fermer',
      offlineBadge: 'Mode hors ligne — Contenus enregistrés disponibles',
    },
    hero: {
      kicker: 'Association Catalane de l’Hémophilie · Fondation Privée Catalane de l’Hémophilie',
      title: 'Information rigoureuse et accompagnement global pour l’hémophilie et les coagulopathies',
      subtitle:
        'Nous accompagnons les patients, les conductrices et les familles en Catalogne avec des guides médicaux validés, un soutien psychologique, de la kinésithérapie et les avancées cliniques.',
      primaryCta: 'Demander des informations',
      secondaryCta: 'Explorer les guides',
      imageCaption: 'Fig. 1 — Accueil et accompagnement personnalisé des familles à Barcelone.',
      stats: {
        yearsValue: '50+ ans',
        yearsLabel: 'Engagement en Catalogne depuis 1975',
        languagesValue: '5 langues',
        languagesLabel: 'Catalan, espagnol, anglais, français et allemand',
        hospitalsValue: 'XUEC',
        hospitalsLabel: 'Réseau des unités hospitalières de référence',
        pwaValue: 'PWA Hors ligne',
        pwaLabel: 'Accès mobile instantané même sans réseau',
      },
    },
    guides: {
      kicker: 'Connaissances et ressources cliniques',
      title: 'Comprendre l’hémophilie, les traitements et les services',
      subtitle:
        'Contenus multilingues gérés depuis notre CMS pour comprendre la déficience en facteur, le conseil génétique et les soins de référence.',
      all: 'Tous les contenus',
      readArticle: 'Lire le guide complet',
      minRead: 'min de lecture',
      backToList: 'Retour aux guides',
      referenceCentersTitle: 'Unités d’Expertise Clinique (XUEC) en Catalogne',
      referenceCentersDesc:
        'Les traitements substitutifs et le suivi hématologique sont assurés dans les hôpitaux de référence : Hospital de la Santa Creu i Sant Pau, Vall d’Hebron et Sant Joan de Déu.',
      categories: {
        disease: 'La maladie',
        carriers: 'Conductrices',
        treatment: 'Traitements',
        services: 'Services ACH',
      },
    },
    news: {
      kicker: 'Actualités et appels à projets',
      title: 'Actualités de l’association',
      subtitle:
        'Bourses d’études, journées scientifiques, séjours d’été et ateliers pour enfants, adolescents et familles.',
      featuredLabel: 'À la une',
      readMore: 'Lire l’article',
      alertsFeedTitle: 'Dernières alertes et notifications push',
      alertsFeedEmpty: 'Aucune alerte récente publiée pour le moment.',
      categories: {
        event: 'Événements',
        grants: 'Bourses et aides',
        community: 'Communauté',
        research: 'Recherche',
      },
    },
    inquiry: {
      kicker: 'Écoute directe aux patients et familles',
      title: 'Demander plus d’informations',
      subtitle:
        'Besoin d’orientation après un diagnostic, d’informations pour les conductrices, de soutien psychologique ou de kinésithérapie ? Écrivez-nous en toute confidentialité.',
      fullName: 'Nom complet',
      fullNamePlaceholder: 'Ex : Marc Vidal',
      email: 'Adresse e-mail',
      emailPlaceholder: 'nom@exemple.fr',
      phone: 'Téléphone (facultatif)',
      phonePlaceholder: '+34 600 000 000',
      preferredLanguage: 'Langue de réponse souhaitée',
      topic: 'Sujet de la demande',
      message: 'Décrivez brièvement votre demande',
      messagePlaceholder: 'Précisez comment nous pouvons vous aider ou la documentation souhaitée...',
      consent:
        'J’accepte que l’Association Catalane de l’Hémophilie traite ces données uniquement pour répondre à ma demande.',
      submit: 'Envoyer la demande',
      submitting: 'Envoi en cours...',
      successTitle: 'Demande enregistrée',
      successBody:
        'Votre message a bien été reçu. Notre équipe vous répondra prochainement dans la langue choisie.',
      newRequest: 'Envoyer une autre demande',
      errorValidation: 'Veuillez remplir les champs requis et accepter la clause de confidentialité.',
      errorGeneric: 'Impossible d’envoyer votre demande pour le moment. Réessayez ou appelez le +34 93 301 40 44.',
      directCardTitle: 'Siège de Barcelone et accueil',
      directCardHoursLabel: 'Horaires',
      directCardHoursValue: 'Lun–Ven · 09:00–14:00 et 16:00–19:00',
      directCardAddressLabel: 'Adresse',
      directCardAddressValue: 'C/ Via Laietana, 57, 1r 1a · 08003 Barcelone',
      directCardPhoneLabel: 'Téléphone',
      directCardEmailLabel: 'E-mail',
      topics: {
        diagnosis: 'Nouveau diagnostic et orientation',
        carriers: 'Conductrices et conseil génétique',
        treatment: 'Traitements et centres de référence',
        psychological: 'Soutien psychologique et groupes',
        physiotherapy: 'Kinésithérapie et santé articulaire',
        grants: 'Bourses d’études et aides',
        other: 'Autres demandes',
      },
    },
    cms: {
      kicker: 'Administration éditoriale',
      title: 'Système de gestion de contenu (CMS)',
      subtitle:
        'Gérez les guides et actualités en 5 langues, suivez les demandes des patients et diffusez des notifications push.',
      signInPrompt:
        'Connectez-vous avec le compte Google administrateur autorisé pour gérer les contenus.',
      signInButton: 'Connexion avec Google',
      signOutButton: 'Se déconnecter',
      notAdminNotice:
        'Ce compte ne dispose pas des droits d’administration pour le CMS Hemofília.cat.',
      backToPublic: 'Retour au portail public',
      tabs: {
        articles: 'Guides et services',
        news: 'Actualités',
        inquiries: 'Demandes',
        push: 'Notifications push',
      },
      seedButton: 'Importer le contenu de base dans Firestore',
      seeding: 'Importation...',
      seedDone: 'Contenu synchronisé avec Firestore.',
      newArticle: 'Nouveau guide',
      newNews: 'Nouvelle actualité',
      edit: 'Modifier',
      save: 'Enregistrer',
      saving: 'Enregistrement...',
      cancel: 'Annuler',
      delete: 'Supprimer',
      published: 'Publié',
      draft: 'Brouillon',
      featured: 'Mis en avant',
      slug: 'Identifiant URL (slug)',
      category: 'Catégorie',
      order: 'Ordre',
      readTime: 'Temps de lecture (min)',
      imageLabel: 'Photographie éditoriale',
      publishedDate: 'Date de publication',
      titleLabel: 'Titre',
      summaryLabel: 'Résumé',
      excerptLabel: 'Extrait',
      bodyLabel: 'Texte complet',
      sendPushOnPublish: 'Envoyer une notification push aux abonnés lors de la publication',
      inquiriesEmpty: 'Aucune demande de patient enregistrée pour le moment.',
      statusLabel: 'Statut',
      adminNotesLabel: 'Notes internes de suivi',
      updateInquiry: 'Mettre à jour',
      statuses: {
        new: 'Nouvelle',
        in_review: 'En cours',
        answered: 'Répondue',
      },
      pushTitleLabel: 'Titre de la notification',
      pushBodyLabel: 'Message court pour les appareils',
      pushTargetLabel: 'Langue cible',
      pushAllLanguages: 'Toutes les langues',
      pushUrlLabel: 'Lien cible',
      pushSendButton: 'Envoyer la notification push',
      pushSending: 'Envoi en cours...',
      pushSuccess: 'Notification envoyée et enregistrée.',
      pushSubscribersCount: 'Appareils abonnés',
      pushHistoryTitle: 'Historique des diffusions',
    },
    footer: {
      entity: 'Association Catalane de l’Hémophilie (ACH)',
      foundation: 'Fondation Privée Catalane de l’Hémophilie',
      rights: 'Portail PWA basé sur hemofilia.cat · Via Laietana 57, 1r 1a, 08003 Barcelone',
      sourceNote: 'Information médicale éducative ; consultez toujours votre unité XUEC.',
    },
  },
  de: {
    nav: {
      home: 'Start',
      guides: 'Krankheit',
      services: 'Dienste',
      news: 'Aktuelles',
      inquiry: 'Anfragen',
      cms: 'CMS-Verwaltung',
    },
    utility: {
      hours: 'Sprechzeiten: Mo–Fr 09:00–14:00 & 16:00–19:00 · Tel. +34 93 301 40 44',
      addressShort: 'Via Laietana 57, Barcelona',
      pushEnable: 'Push-Mitteilungen aktivieren',
      pushEnabled: 'Mitteilungen aktiv',
      pushBlocked: 'Mitteilungen blockiert',
      pushUnsupported: 'Nicht verfügbar',
      installApp: 'App installieren',
      installIOS: 'Auf iOS installieren',
      iosGuideTitle: 'Hemofília.cat auf iPhone oder iPad installieren',
      iosGuideStep1: '1. Tippen Sie in Safari auf das Teilen-Symbol.',
      iosGuideStep2: '2. Scrollen Sie nach unten und wählen Sie „Zum Home-Bildschirm“.',
      close: 'Schließen',
      offlineBadge: 'Offline-Modus — Gespeicherte Inhalte verfügbar',
    },
    hero: {
      kicker: 'Katalanische Hämophilie-Vereinigung · Private Katalanische Hämophilie-Stiftung',
      title: 'Fundierte medizinische Information und ganzheitliche Begleitung bei Hämophilie',
      subtitle:
        'Wir unterstützen Betroffene, Konduktorinnen und Familien in ganz Katalonien mit geprüften Leitfäden, psychologischer Beratung, spezialisierter Physiotherapie und aktuellen Nachrichten.',
      primaryCta: 'Informationen anfordern',
      secondaryCta: 'Medizinische Leitfäden',
      imageCaption: 'Abb. 1 — Persönliche Familienberatung im Zentrum in Barcelona.',
      stats: {
        yearsValue: '50+ Jahre',
        yearsLabel: 'Engagement in Katalonien seit 1975',
        languagesValue: '5 Sprachen',
        languagesLabel: 'Katalanisch, Spanisch, Englisch, Französisch, Deutsch',
        hospitalsValue: 'XUEC',
        hospitalsLabel: 'Zusammenarbeit mit Referenzzentren',
        pwaValue: 'Offline-PWA',
        pwaLabel: 'Schneller mobiler Zugriff auch ohne Internet',
      },
    },
    guides: {
      kicker: 'Klinisches Wissen & Aufklärung',
      title: 'Hämophilie verstehen, Therapien und Unterstützungsangebote',
      subtitle:
        'Mehrsprachige Leitfäden aus unserem CMS zu Gerinnungsstörungen, genetischer Beratung für Konduktorinnen und Versorgungsstrukturen.',
      all: 'Alle Inhalte',
      readArticle: 'Vollständigen Leitfaden lesen',
      minRead: 'Min. Lesezeit',
      backToList: 'Zurück zur Übersicht',
      referenceCentersTitle: 'Klinische Referenzeinheiten (XUEC) in Katalonien',
      referenceCentersDesc:
        'Faktortherapien und hämatologische Betreuung erfolgen in spezialisierten Referenzzentren: Hospital de la Santa Creu i Sant Pau, Universitätsklinikum Vall d’Hebron und Sant Joan de Déu.',
      categories: {
        disease: 'Krankheitsbild',
        carriers: 'Konduktorinnen',
        treatment: 'Therapien',
        services: 'ACH-Angebote',
      },
    },
    news: {
      kicker: 'Neuigkeiten & Ausschreibungen',
      title: 'Aktuelles aus der Vereinigung',
      subtitle:
        'Studienstipendien, medizinische Fachtagungen, Sommercamps und Freizeitprogramme für Familien und Jugendliche.',
      featuredLabel: 'Hervorgehoben',
      readMore: 'Beitrag lesen',
      alertsFeedTitle: 'Aktuelle Hinweise & Push-Meldungen',
      alertsFeedEmpty: 'Derzeit liegen keine aktuellen Meldungen vor.',
      categories: {
        event: 'Veranstaltungen',
        grants: 'Stipendien & Hilfen',
        community: 'Gemeinschaft',
        research: 'Forschung',
      },
    },
    inquiry: {
      kicker: 'Direkte Hilfe für Betroffene & Familien',
      title: 'Weitere Informationen anfordern',
      subtitle:
        'Benötigen Sie Beratung nach einer Diagnose, Informationen für Konduktorinnen, psychologische Begleitung oder Physiotherapie? Schreiben Sie uns vertraulich.',
      fullName: 'Vor- und Nachname',
      fullNamePlaceholder: 'z. B. Anna Ferrer',
      email: 'E-Mail-Adresse',
      emailPlaceholder: 'name@beispiel.de',
      phone: 'Telefonnummer (optional)',
      phonePlaceholder: '+34 600 000 000',
      preferredLanguage: 'Bevorzugte Antwortsprache',
      topic: 'Themenbereich',
      message: 'Ihr Anliegen',
      messagePlaceholder: 'Beschreiben Sie kurz Ihre Frage oder welche Informationsmaterialien Sie benötigen...',
      consent:
        'Ich bin einverstanden, dass die Katalanische Hämophilie-Vereinigung diese Angaben ausschließlich zur Beantwortung meiner Anfrage verarbeitet.',
      submit: 'Anfrage senden',
      submitting: 'Wird gesendet...',
      successTitle: 'Anfrage erfolgreich übermittelt',
      successBody:
        'Vielen Dank. Unser Team hat Ihre Anfrage erhalten und antwortet Ihnen zeitnah in der gewünschten Sprache.',
      newRequest: 'Weitere Anfrage senden',
      errorValidation: 'Bitte füllen Sie alle Pflichtfelder aus und stimmen Sie dem Datenschutz zu.',
      errorGeneric: 'Anfrage konnte momentan nicht gesendet werden. Bitte versuchen Sie es erneut oder rufen Sie +34 93 301 40 44 an.',
      directCardTitle: 'Geschäftsstelle Barcelona & Beratung',
      directCardHoursLabel: 'Sprechzeiten',
      directCardHoursValue: 'Mo–Fr · 09:00–14:00 & 16:00–19:00',
      directCardAddressLabel: 'Adresse',
      directCardAddressValue: 'C/ Via Laietana, 57, 1r 1a · 08003 Barcelona',
      directCardPhoneLabel: 'Telefon',
      directCardEmailLabel: 'E-Mail',
      topics: {
        diagnosis: 'Erstdiagnose & Erstberatung',
        carriers: 'Konduktorinnen & Genetik',
        treatment: 'Therapien & Referenzzentren',
        psychological: 'Psychologische Begleitung & Gruppen',
        physiotherapy: 'Physiotherapie & Gelenkschutz',
        grants: 'Studienstipendien & Stiftungshilfen',
        other: 'Sonstige Anfragen',
      },
    },
    cms: {
      kicker: 'Redaktionelle Verwaltung',
      title: 'Content-Management-System (CMS)',
      subtitle:
        'Verwalten Sie Leitfäden und Meldungen in 5 Sprachen, bearbeiten Sie Patientenanfragen und senden Sie Push-Mitteilungen.',
      signInPrompt:
        'Melden Sie sich mit dem autorisierten Google-Administratorkonto an, um Inhalte zu verwalten.',
      signInButton: 'Mit Google anmelden',
      signOutButton: 'Abmelden',
      notAdminNotice:
        'Dieses Konto besitzt keine Administratorrechte für das CMS von Hemofília.cat.',
      backToPublic: 'Zurück zum Portal',
      tabs: {
        articles: 'Leitfäden & Dienste',
        news: 'Aktuelles',
        inquiries: 'Anfragen',
        push: 'Push-Mitteilungen',
      },
      seedButton: 'Basisinhalte in Firestore importieren',
      seeding: 'Importiere Inhalte...',
      seedDone: 'Inhalte mit Firestore synchronisiert.',
      newArticle: 'Neuer Leitfaden',
      newNews: 'Neue Meldung',
      edit: 'Bearbeiten',
      save: 'Speichern',
      saving: 'Speichere...',
      cancel: 'Abbrechen',
      delete: 'Löschen',
      published: 'Veröffentlicht',
      draft: 'Entwurf',
      featured: 'Auf Startseite hervorheben',
      slug: 'URL-Kennung (Slug)',
      category: 'Kategorie',
      order: 'Reihenfolge',
      readTime: 'Lesezeit (Min.)',
      imageLabel: 'Redaktionsbild',
      publishedDate: 'Veröffentlichungsdatum',
      titleLabel: 'Titel',
      summaryLabel: 'Kurzfassung',
      excerptLabel: 'Vorschautext',
      bodyLabel: 'Vollständiger Inhalt',
      sendPushOnPublish: 'Bei Veröffentlichung Push-Mitteilung an Abonnenten senden',
      inquiriesEmpty: 'Es liegen noch keine Patientenanfragen vor.',
      statusLabel: 'Status',
      adminNotesLabel: 'Interne Notizen',
      updateInquiry: 'Status aktualisieren',
      statuses: {
        new: 'Neu',
        in_review: 'In Prüfung',
        answered: 'Beantwortet',
      },
      pushTitleLabel: 'Titel der Mitteilung',
      pushBodyLabel: 'Kurznachricht für Endgeräte',
      pushTargetLabel: 'Zielsprache',
      pushAllLanguages: 'Alle Sprachen',
      pushUrlLabel: 'Ziel-URL',
      pushSendButton: 'Push-Mitteilung senden',
      pushSending: 'Sende Mitteilungen...',
      pushSuccess: 'Mitteilung erfolgreich versendet und protokolliert.',
      pushSubscribersCount: 'Abonnierte Geräte',
      pushHistoryTitle: 'Verlauf der Meldungen',
    },
    footer: {
      entity: 'Katalanische Hämophilie-Vereinigung (ACH)',
      foundation: 'Private Katalanische Hämophilie-Stiftung',
      rights: 'Informations-PWA basierend auf hemofilia.cat · Via Laietana 57, 1r 1a, 08003 Barcelona',
      sourceNote: 'Medizinische Aufklärung; wenden Sie sich stets an Ihr XUEC-Hämatologiezentrum.',
    },
  },
};
