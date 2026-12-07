import { Article, ImageKey, NewsItem } from '../types/cms';

export const IMAGE_MAP: Record<ImageKey, { src: string; alt: string }> = {
  hero_care: {
    src: '/src/assets/images/hero_catalan_care_1796659587782.jpg',
    alt: 'Atenció i orientació a famílies a la seu de l’Associació Catalana de l’Hemofília a Barcelona',
  },
  genetics_lab: {
    src: '/src/assets/images/medical_genetics_factor_1796659587299.jpg',
    alt: 'Laboratori d’hematologia i diagnòstic de factors de coagulació',
  },
  family_camp: {
    src: '/src/assets/images/family_support_camp_1796659587769.jpg',
    alt: 'Colònies d’estiu i tallers educatius per a infants i famílies a Catalunya',
  },
  physiotherapy: {
    src: '/src/assets/images/physiotherapy_mobility_1796659587839.jpg',
    alt: 'Sessió de fisioteràpia especialitzada per a la cura articular',
  },
  symposium: {
    src: '/src/assets/images/news_symposium_ach_1796659587975.jpg',
    alt: 'Jornada d’actualització clínica i commemoració institucional de l’ACH a Barcelona',
  },
};

export const SEED_ARTICLES: Article[] = [
  {
    id: 'guide-que-es-hemofilia',
    slug: 'que-es-hemofilia',
    category: 'disease',
    order: 1,
    published: true,
    imageKey: 'genetics_lab',
    readTimeMin: 5,
    authorId: 'ach-editorial',
    isSeed: true,
    translations: {
      ca: {
        title: 'Què és l’hemofília? Hemofília A, B i nivells de factor',
        summary:
          'Coneix el mecanisme de la coagulació, la diferència entre el dèficit de Factor VIII i Factor IX i els graus de severitat clínica.',
        body: `L’hemofília és una malaltia congènita i hereditària que afecta el mecanisme de coagulació de la sang. Quan una persona sense hemofília pateix una lesió, una cadena de proteïnes plasmàtiques anomenades factors de coagulació actuen de manera coordinada per formar un coàgul estable i aturar el sagnat.\n\nEn l’hemofília, un d’aquests factors falta o no funciona adequadament:\n• Hemofília A: causada per un dèficit del Factor VIII de la coagulació (aproximadament el 80–85% dels casos).\n• Hemofília B: causada per un dèficit del Factor IX de la coagulació.\n\nLa gravetat clínica depèn del percentatge d’activitat del factor a la sang:\n• Hemofília greu (< 1% de factor): pot presentar sagnats espontanis en articulacions (hemartrosis) i músculs.\n• Hemofília moderada (1% – 5%): sagnats davant traumatismes lleus o intervencions quirúrgiques.\n• Hemofília lleu (5% – 40%): sagnats prolongats sobretot després d’extraccions dentals, cirurgies o accidents.\n\nAmb un seguiment especialitzat i profilaxi adequada, les persones amb hemofília gaudeixen avui d’una qualitat i esperança de vida plenament normalitzades.`,
      },
      es: {
        title: '¿Qué es la hemofilia? Hemofilia A, B y niveles de factor',
        summary:
          'Conoce el mecanismo de la coagulación, la diferencia entre el déficit de Factor VIII y Factor IX y los grados de severidad clínica.',
        body: `La hemofilia es una enfermedad congénita y hereditaria que afecta al mecanismo de coagulación de la sangre. Cuando se produce una lesión, una cascada de proteínas plasmáticas denominadas factores de coagulación actúan de forma coordinada para formar un coágulo estable.\n\nEn la hemofilia, uno de estos factores falta o presenta actividad reducida:\n• Hemofilia A: déficit del Factor VIII de la coagulación (alrededor del 80–85% de los casos).\n• Hemofilia B: déficit del Factor IX de la coagulación.\n\nSegún el porcentaje de factor circulante, se clasifica en:\n• Grave (< 1%): puede provocar hemorragias espontáneas en articulaciones (hemartrosis) y músculos.\n• Moderada (1% – 5%): sangrados ante traumatismos leves o procedimientos quirúrgicos.\n• Leve (5% – 40%): hemorragias prolongadas tras cirugías, extracciones dentales o traumatismos.\n\nCon el tratamiento profiláctico y el seguimiento en unidades especializadas, las personas con hemofilia llevan una vida activa y plenamente integrada.`,
      },
      en: {
        title: 'What is hemophilia? Hemophilia A, B, and factor levels',
        summary:
          'Understand how blood clotting works, the difference between Factor VIII and Factor IX deficiency, and clinical severity levels.',
        body: `Hemophilia is a congenital, inherited bleeding disorder that affects the blood’s ability to clot properly. When a blood vessel is injured, proteins called clotting factors work in sequence to form a stable clot.\n\nIn hemophilia, one specific clotting factor is missing or reduced:\n• Hemophilia A: deficiency of clotting Factor VIII (approx. 80–85% of cases).\n• Hemophilia B: deficiency of clotting Factor IX.\n\nClinical severity depends on baseline factor activity:\n• Severe (< 1% factor): may cause spontaneous bleeding into joints (hemarthrosis) and muscles.\n• Moderate (1% – 5%): bleeding typically follows minor injuries or surgery.\n• Mild (5% – 40%): prolonged bleeding mostly after dental procedures, surgery, or trauma.\n\nWith modern prophylaxis and coordinated hematology care, individuals with hemophilia live active, full lives.`,
      },
      fr: {
        title: 'Qu’est-ce que l’hémophilie ? Hémophilie A, B et taux de facteur',
        summary:
          'Comprendre la coagulation sanguine, la distinction entre déficit en Facteur VIII et IX et les degrés de sévérité.',
        body: `L’hémophilie est une maladie héréditaire rare qui altère la capacité du sang à coaguler normalement. Lors d’une blessure, des protéines plasmatiques appelées facteurs de coagulation interviennent en cascade pour former un caillot.\n\nDeux formes principales existent :\n• Hémophilie A : déficit en Facteur VIII (environ 80 à 85 % des cas).\n• Hémophilie B : déficit en Facteur IX.\n\nLa sévérité dépend du taux résiduel de facteur :\n• Sévère (< 1 %) : saignements spontanés possibles dans les articulations (hémarthroses) et les muscles.\n• Modérée (1 % – 5 %) : saignements lors de traumatismes légers ou d’actes chirurgicaux.\n• Mineure (5 % – 40 %) : saignements prolongés après chirurgie ou soins dentaires.\n\nGrâce à la prophylaxie et au suivi hospitalier spécialisé, la qualité de vie est aujourd’hui largement préservée.`,
      },
      de: {
        title: 'Was ist Hämophilie? Hämophilie A, B und Faktorwerte',
        summary:
          'Wie die Blutgerinnung funktioniert, worin sich Faktor-VIII- und Faktor-IX-Mangel unterscheiden und welche Schweregrade es gibt.',
        body: `Hämophilie ist eine angeborene, erbliche Gerinnungsstörung. Bei einer Verletzung greifen Gerinnungsfaktoren im Blut ineinander, um ein stabiles Gerinnsel zu bilden und die Blutung zu stillen.\n\nMan unterscheidet zwei Hauptformen:\n• Hämophilie A: Mangel an Gerinnungsfaktor VIII (ca. 80–85 % der Fälle).\n• Hämophilie B: Mangel an Gerinnungsfaktor IX.\n\nDer Schweregrad richtet sich nach der Restaktivität des Faktors:\n• Schwer (< 1 %): spontane Gelenkblutungen (Hämarthrosen) und Muskelblutungen möglich.\n• Mittelschwer (1 % – 5 %): Blutungen nach leichten Verletzungen oder Eingriffen.\n• Mild (5 % – 40 %): verlängerte Blutungen vor allem nach Operationen oder Zahnbehandlungen.\n\nDurch moderne Prophylaxe und spezialisierte Betreuung ist heute ein weitgehend normales, aktives Leben möglich.`,
      },
    },
  },
  {
    id: 'guide-von-willebrand',
    slug: 'malaltia-von-willebrand-coagulopaties',
    category: 'disease',
    order: 2,
    published: true,
    imageKey: 'hero_care',
    readTimeMin: 4,
    authorId: 'ach-editorial',
    isSeed: true,
    translations: {
      ca: {
        title: 'Malaltia de von Willebrand i altres coagulopaties congènites',
        summary:
          'La coagulopatia congènita més freqüent, que afecta tant homes com dones, i altres dèficits rars de factors de coagulació.',
        body: `La malaltia de von Willebrand (MvW) és el trastorn hemorràgic hereditari més freqüent. Es produeix per una quantitat insuficient o un funcionament anòmal del factor de von Willebrand, una proteïna clau perquè les plaquetes s’adhereixin als vasos sanguinis lesionats i per protegir el Factor VIII.\n\nA diferència de l’hemofília, té generalment un patró d’herència autosòmica, de manera que afecta per igual homes i dones.\n\nSímptomes habituals:\n• Sagnats nasals (epistaxis) freqüents o prolongats.\n• Hematomes fàcils i sagnat de genives.\n• Sagnat menstrual abundant (menorràgia) en dones.\n• Hemorràgies després de cirurgies o parts.\n\nL’ACH també dona suport a persones amb altres coagulopaties poc freqüents (dèficits dels factors I, II, V, VII, X, XI o XIII), integrades a Catalunya dins la Xarxa d’Unitats d’Expertesa Clínica (XUEC).`,
      },
      es: {
        title: 'Enfermedad de von Willebrand y otras coagulopatías congénitas',
        summary:
          'La coagulopatía congénita más frecuente, que afecta por igual a hombres y mujeres, y otros déficits poco comunes.',
        body: `La enfermedad de von Willebrand (EvW) es el trastorno hemorrágico hereditario más frecuente. Se debe a un déficit cuantitativo o cualitativo de la proteína de von Willebrand, esencial para que las plaquetas se adhieran a la pared vascular y para estabilizar el Factor VIII.\n\nA diferencia de la hemofilia, suele transmitirse de forma autosómica, afectando por igual a hombres y mujeres.\n\nManifestaciones habituales:\n• Epistaxis (sangrados nasales) frecuentes.\n• Hematomas fáciles y sangrado gingival.\n• Menstruaciones abundantes en mujeres.\n• Sangrados prolongados tras extracciones o cirugías.\n\nLa ACH acompaña igualmente a pacientes con déficits raros de factores (I, II, V, VII, X, XI y XIII), atendidos en Cataluña dentro de la red XUEC.`,
      },
      en: {
        title: 'Von Willebrand disease and rare congenital bleeding disorders',
        summary:
          'The most common inherited bleeding disorder affecting both men and women equally, alongside rare factor deficiencies.',
        body: `Von Willebrand disease (VWD) is the most prevalent inherited bleeding disorder. It occurs when the von Willebrand factor protein is deficient or dysfunctional, impairing platelet adhesion and Factor VIII stability.\n\nUnlike hemophilia A and B, VWD usually follows an autosomal inheritance pattern and affects men and women equally.\n\nCommon symptoms include:\n• Frequent or prolonged nosebleeds.\n• Easy bruising and gum bleeding.\n• Heavy menstrual bleeding in women.\n• Prolonged bleeding after dental work, surgery, or childbirth.\n\nACH also supports individuals with rare factor deficiencies (Factors I, II, V, VII, X, XI, and XIII) cared for within Catalonia’s XUEC clinical expertise network.`,
      },
      fr: {
        title: 'Maladie de von Willebrand et autres coagulopathies congénitales',
        summary:
          'La coagulopathie héréditaire la plus fréquente chez les femmes et les hommes, ainsi que les déficits rares en facteurs.',
        body: `La maladie de von Willebrand est le trouble hémorragique héréditaire le plus répandu. Elle résulte d’un déficit ou d’une anomalie du facteur de von Willebrand, essentiel à l’adhésion des plaquettes et à la protection du Facteur VIII.\n\nContrairement à l’hémophilie, sa transmission est généralement autosomique et touche autant les femmes que les hommes.\n\nSignes fréquents :\n• Saignements de nez récurrents.\n• Ecchymoses faciles et saignements des gencives.\n• Règles abondantes chez la femme.\n• Saignements prolongés après une intervention ou un accouchement.\n\nL’ACH accompagne également les personnes atteintes de déficits rares en facteurs (I, II, V, VII, X, XI, XIII) suivies au sein du réseau XUEC.`,
      },
      de: {
        title: 'Von-Willebrand-Syndrom und seltene Gerinnungsstörungen',
        summary:
          'Die häufigste angeborene Blutungsneigung bei Frauen und Männern sowie weitere seltene Faktormängel.',
        body: `Das Von-Willebrand-Syndrom (vWS) ist die häufigste erbliche Blutgerinnungsstörung. Ursache ist ein Mangel oder eine Fehlfunktion des Von-Willebrand-Faktors, der Blutplättchen an verletzte Gefäße bindet und Faktor VIII stabilisiert.\n\nIm Gegensatz zur Hämophilie wird es meist autosomal vererbt und betrifft Männer und Frauen gleichermaßen.\n\nTypische Anzeichen:\n• Häufiges oder lang anhaltendes Nasenbluten.\n• Neigung zu blauen Flecken und Zahnfleischbluten.\n• Starke Monatsblutungen bei Frauen.\n• Verstärkte Blutungen nach Eingriffen oder Geburten.\n\nDie ACH begleitet zudem Menschen mit seltenen Faktormängeln (Faktor I, II, V, VII, X, XI, XIII) im katalanischen XUEC-Netzwerk.`,
      },
    },
  },
  {
    id: 'guide-portadores-genetica',
    slug: 'informacio-portadores-consell-genetic',
    category: 'carriers',
    order: 3,
    published: true,
    imageKey: 'genetics_lab',
    readTimeMin: 5,
    authorId: 'ach-editorial',
    isSeed: true,
    translations: {
      ca: {
        title: 'Guia per a portadores d’hemofília i consell genètic',
        summary:
          'Orientació específica sobre l’herència lligada al cromosoma X, els nivells de factor en dones portadores i el seguiment mèdic.',
        body: `L’hemofília A i B s’hereten lligades al cromosoma X. Les dones que tenen una còpia del gen alterat s’anomenen portadores. Tot i que tradicionalment es considerava que no presentaven símptomes, avui sabem que un percentatge significatiu de portadores tenen nivells de factor reduïts (per sota del 40–50%) i poden presentar tendència al sagnat.\n\nRecomanacions clau de l’ACH per a portadores:\n1. Determinació dels nivells de Factor VIII o IX i estudi genètic a la unitat d’hematologia.\n2. Informar els equips mèdics abans de cirurgies, extraccions dentals o parts per planificar mesures preventives.\n3. Accedir a consell genètic abans o durant l’embaràs per conèixer totes les opcions reproductives i el seguiment perinatal segur.\n\nDes de l’Associació oferim documentació específica per a portadores i espais d’acompanyament amb psicologia clínica.`,
      },
      es: {
        title: 'Guía para portadoras de hemofilia y consejo genético',
        summary:
          'Orientación específica sobre la herencia ligada al cromosoma X, los niveles de factor en mujeres portadoras y el control clínico.',
        body: `La hemofilia A y B siguen una herencia ligada al cromosoma X. Las mujeres con una copia del gen alterado se denominan portadoras. Hoy se sabe que muchas portadoras presentan niveles de factor por debajo del rango habitual y pueden experimentar hemorragias.\n\nRecomendaciones esenciales:\n1. Medir los niveles de Factor VIII o IX y realizar el estudio genético en la unidad de referencia.\n2. Comunicar la condición de portadora ante cirugías, odontología o partos.\n3. Solicitar asesoramiento genético para planificar embarazos con total seguridad perinatal.\n\nLa ACH dispone de guías específicas para portadoras y apoyo psicológico adaptado.`,
      },
      en: {
        title: 'Guide for hemophilia carriers & genetic counseling',
        summary:
          'Focused guidance on X-linked inheritance, clotting factor levels in female carriers, and coordinated clinical monitoring.',
        body: `Hemophilia A and B are inherited in an X-linked pattern. Women carrying one altered gene copy are known as carriers. While previously thought to be asymptomatic, clinical evidence confirms that many carriers have reduced clotting factor levels (< 40–50%) and may experience bleeding symptoms.\n\nKey recommendations:\n1. Have Factor VIII or IX levels checked and complete genetic testing at a reference unit.\n2. Inform medical and dental teams prior to procedures or childbirth.\n3. Access specialized genetic counseling for family planning and safe perinatal care.\n\nACH provides dedicated carrier documentation and confidential psychological support.`,
      },
      fr: {
        title: 'Guide pour les femmes conductrices et conseil génétique',
        summary:
          'Informations sur la transmission liée au chromosome X, le dosage du facteur chez les conductrices et le suivi médical.',
        body: `L’hémophilie A et B se transmettent sur le mode récessif lié à l’X. De nombreuses femmes conductrices présentent un taux de facteur réduit et peuvent ressentir une tendance hémorragique.\n\nPoints essentiels :\n1. Faire doser le Facteur VIII ou IX et réaliser un bilan génétique en centre spécialisé.\n2. Prévenir les équipes soignantes avant toute chirurgie, soin dentaire ou accouchement.\n3. Bénéficier d’un conseil génétique pour préparer une grossesse en toute sécurité.\n\nL’ACH propose une documentation dédiée aux conductrices et un accompagnement psychologique.`,
      },
      de: {
        title: 'Leitfaden für Konduktorinnen & genetische Beratung',
        summary:
          'Informationen zur X-chromosomalen Vererbung, Faktorwerten bei Überträgerinnen und medizinischer Vorsorge.',
        body: `Hämophilie A und B werden X-chromosomal vererbt. Viele Konduktorinnen weisen selbst erniedrigte Faktorwerte auf und können eine Blutungsneigung zeigen.\n\nWichtige Empfehlungen:\n1. Faktor-VIII- oder Faktor-IX-Aktivität sowie genetische Diagnostik im Zentrum bestimmen lassen.\n2. Ärzteteams vor Operationen, Zahnbehandlungen oder Geburten informieren.\n3. Genetische Beratung zur sicheren Familienplanung nutzen.\n\nDie ACH stellt spezielle Unterlagen für Konduktorinnen sowie psychologische Begleitung bereit.`,
      },
    },
  },
  {
    id: 'guide-tractaments-unitats',
    slug: 'tractaments-unitats-referencia',
    category: 'treatment',
    order: 4,
    published: true,
    imageKey: 'physiotherapy',
    readTimeMin: 6,
    authorId: 'ach-editorial',
    isSeed: true,
    translations: {
      ca: {
        title: 'Tractaments actuals, profilaxi i hospitals de referència',
        summary:
          'Concentrats de factor, teràpies de vida mitjana estesa, tractaments no substitutius i l’organització assistencial a Catalunya.',
        body: `Els tractaments de l’hemofília han experimentat una transformació profunda. L’objectiu principal de la profilaxi moderna és prevenir els episodis hemorràgics abans que es produeixin i protegir la salut articular al llarg de tota la vida.\n\nModalitats terapèutiques principals:\n• Concentrats de factor VIII o IX recombinants i de vida mitjana estesa.\n• Teràpies no substitutives d’administració subcutània per a l’hemofília A.\n• Noves aproximacions de teràpia gènica en assaigs i pràctica clínica regulada.\n• Autotractament domiciliari i registre del factor administrat.\n\nA Catalunya, el tractament s’administra i coordina exclusivament des de les unitats especialitzades de la Xarxa d’Unitats d’Expertesa Clínica (XUEC): Hospital de la Santa Creu i Sant Pau, Hospital Universitari Vall d’Hebron i Hospital Sant Joan de Déu.`,
      },
      es: {
        title: 'Tratamientos actuales, profilaxis y hospitales de referencia',
        summary:
          'Concentrados de factor, terapias de vida media extendida, tratamientos no sustitutivos y atención hospitalaria en Cataluña.',
        body: `El abordaje de la hemofilia busca prevenir los sangrados mediante profilaxis regular para proteger las articulaciones.\n\nPrincipales opciones terapéuticas:\n• Concentrados de Factor VIII y IX recombinantes y de vida media prolongada.\n• Terapias no sustitutivas subcutáneas para hemofilia A.\n• Terapia génica y seguimiento en centros acreditados.\n• Autotratamiento domiciliario y registro del factor.\n\nEn Cataluña, los tratamientos se coordinan desde las unidades especializadas XUEC: Sant Pau, Vall d’Hebron y Sant Joan de Déu.`,
      },
      en: {
        title: 'Modern treatments, prophylaxis, and reference hospitals',
        summary:
          'Clotting factor concentrates, extended half-life therapies, non-factor treatments, and specialized hospital care in Catalonia.',
        body: `Modern hemophilia care focuses on regular prophylaxis to prevent bleeds and preserve long-term joint health.\n\nCore treatment options include:\n• Recombinant and extended half-life Factor VIII or IX concentrates.\n• Subcutaneous non-factor therapies for hemophilia A.\n• Gene therapy advances under specialized clinical supervision.\n• Home self-infusion training and factor administration logs.\n\nIn Catalonia, clinical treatments are coordinated through the XUEC reference network: Hospital de Sant Pau, Vall d’Hebron, and Sant Joan de Déu.`,
      },
      fr: {
        title: 'Traitements actuels, prophylaxie et centres de référence',
        summary:
          'Concentrés de facteur, thérapies à demi-vie prolongée, traitements non substitutifs et hôpitaux de référence en Catalogne.',
        body: `La prise en charge moderne repose sur la prophylaxie afin de prévenir les saignements et préserver les articulations.\n\nOptions thérapeutiques :\n• Concentrés de Facteur VIII ou IX recombinants et à demi-vie prolongée.\n• Traitements non substitutifs par voie sous-cutanée.\n• Thérapie génique sous contrôle hospitalier.\n• Éducation thérapeutique à l’auto-traitement à domicile.\n\nEn Catalogne, les soins sont assurés par les centres XUEC : Sant Pau, Vall d’Hebron et Sant Joan de Déu.`,
      },
      de: {
        title: 'Moderne Therapien, Prophylaxe und Referenzzentren',
        summary:
          'Faktorkonzentrate, Präparate mit verlängerter Halbwertszeit, Nicht-Faktor-Therapien und Versorgungszentren.',
        body: `Ziel der modernen Hämophilie-Therapie ist eine regelmäßige Prophylaxe zur Vermeidung von Gelenkblutungen.\n\nTherapieoptionen:\n• Rekombinante Faktor-VIII-/IX-Konzentrate mit verlängerter Halbwertszeit.\n• Subkutane Nicht-Faktor-Therapien.\n• Gentherapie-Verfahren in spezialisierten Zentren.\n• Heimbehandlung und Dokumentation der Faktorgaben.\n\nIn Katalonien erfolgt die Versorgung über die XUEC-Zentren Sant Pau, Vall d’Hebron und Sant Joan de Déu.`,
      },
    },
  },
  {
    id: 'guide-serveis-suport-ach',
    slug: 'serveis-suport-psicologic-fisioterapia-lleure',
    category: 'services',
    order: 5,
    published: true,
    imageKey: 'family_camp',
    readTimeMin: 5,
    authorId: 'ach-editorial',
    isSeed: true,
    translations: {
      ca: {
        title: 'Serveis de l’ACH: suport psicològic, fisioteràpia i colònies',
        summary:
          'Acompanyament integral per a pacients i famílies: grups de suport mutu, fisioteràpia articular, lleure infantil i beques.',
        body: `L’Associació Catalana de l’Hemofília treballa per la salut sanitària, social i emocional de les persones amb coagulopaties i el seu entorn.\n\nServeis principals disponibles:\n• Suport psicològic i acollida: atenció individual en moments crítics o nou diagnòstic, grups per a pares i mares, tallers per a adolescents i grups presencials per a avis i àvies cuidadors.\n• Fisioteràpia i rehabilitació: orientació i seguiment per mantenir la mobilitat i tractar l’artropatia hemofílica.\n• Lleure i integració: colònies d’estiu, esplai i trobades d’esquí adaptades per fomentar l’autonomia dels infants i joves.\n• Beques i ajuts: convocatòries anuals de la Fundació Privada Catalana de l’Hemofília per a estudis i necessitats assistencials.`,
      },
      es: {
        title: 'Servicios de la ACH: apoyo psicológico, fisioterapia y colonias',
        summary:
          'Acompañamiento integral para pacientes y familias: grupos de apoyo mutuo, fisioterapia articular, ocio infantil y becas.',
        body: `La Asociación Catalana de la Hemofilia impulsa la atención sanitaria, social y emocional de las personas con coagulopatías.\n\nServicios destacados:\n• Apoyo psicológico: atención individual en nuevos diagnósticos, grupos para padres/madres, talleres juveniles y grupos para abuelos cuidadores.\n• Fisioterapia: mejora de la movilidad y cuidado articular.\n• Ocio educativo: colonias de verano y salidas adaptadas de esquí.\n• Becas y ayudas: convocatorias anuales de la Fundación Privada Catalana de la Hemofilia.`,
      },
      en: {
        title: 'ACH Services: psychological support, physiotherapy & camps',
        summary:
          'Holistic community care for patients and families: peer support groups, joint physiotherapy, summer camps, and study grants.',
        body: `The Catalan Hemophilia Association supports the medical, social, and emotional wellbeing of people living with bleeding disorders.\n\nCore services include:\n• Psychological support: individual counseling at diagnosis, parent support groups, adolescent workshops, and caregiver grandparent groups.\n• Physiotherapy: specialized guidance for joint mobility and rehabilitation.\n• Youth & family camps: summer camps and adapted ski weekends fostering autonomy and community.\n• Foundation grants: annual study scholarships and financial assistance programs.`,
      },
      fr: {
        title: 'Services de l’ACH : soutien psychologique, kinésithérapie et séjours',
        summary:
          'Accompagnement complet des patients et familles : groupes d’entraide, kinésithérapie articulaire, séjours d’été et bourses.',
        body: `L’Association Catalane de l’Hémophilie accompagne la santé physique, sociale et psychologique des personnes concernées.\n\nNos services :\n• Soutien psychologique : accompagnement individuel, groupes de parents, ateliers adolescents et groupes pour grands-parents.\n• Kinésithérapie : préservation de la mobilité articulaire.\n• Loisirs éducatifs : colonies d’été et séjours de ski adaptés.\n• Bourses d’études : aides annuelles de la Fondation.`,
      },
      de: {
        title: 'ACH-Angebote: Psychologische Begleitung, Physiotherapie & Camps',
        summary:
          'Ganzheitliche Unterstützung für Betroffene und Familien: Gesprächsgruppen, Gelenk-Physiotherapie, Sommercamps und Stipendien.',
        body: `Die Katalanische Hämophilie-Vereinigung fördert die medizinische, soziale und emotionale Lebensqualität.\n\nUnsere Angebote:\n• Psychologische Beratung: Einzelbegleitung, Elterngruppen, Jugendworkshops und Gruppen für Großeltern.\n• Physiotherapie: Gelenkschutz und Mobilitätstraining.\n• Freizeit & Gemeinschaft: Sommercamps und begleitete Skifreizeiten.\n• Stipendien: Jährliche Ausbildungs- und Unterstützungsprogramme der Stiftung.`,
      },
    },
  },
];

export const SEED_NEWS: NewsItem[] = [
  {
    id: 'news-50-aniversari-ach',
    category: 'event',
    featured: true,
    published: true,
    publishedDate: '2026-10-18',
    imageKey: 'symposium',
    authorId: 'ach-editorial',
    isSeed: true,
    translations: {
      ca: {
        title: 'Commemoració del 50è Aniversari de l’Associació Catalana de l’Hemofília',
        excerpt:
          'Cinc dècades d’història, defensa dels drets sanitaris i acompanyament a les famílies amb coagulopaties a Catalunya.',
        body: `L’Associació Catalana de l’Hemofília celebra més de cinquanta anys de compromís continuat amb les persones afectades per coagulopaties congènites a Catalunya.\n\nL’acte commemoratiu a Barcelona ha reunit pacients, famílies, professionals de les unitats d’hematologia XUEC i representants institucionals per repassar l’evolució dels tractaments —des dels primers crioprecipitats fins a les teràpies innovadores actuals— i presentar el recull històric i gràfic de l’entitat.`,
      },
      es: {
        title: 'Conmemoración del 50.º Aniversario de la Asociación Catalana de la Hemofilia',
        excerpt:
          'Cinco décadas de historia, defensa de derechos sanitarios y acompañamiento a las familias en Cataluña.',
        body: `La Asociación Catalana de la Hemofilia celebra más de cincuenta años de trabajo junto a las personas con coagulopatías congénitas.\n\nEl encuentro en Barcelona reunió a pacientes, familias y equipos médicos de las unidades XUEC para recorrer la evolución terapéutica y presentar el archivo histórico de la entidad.`,
      },
      en: {
        title: '50th Anniversary of the Catalan Hemophilia Association',
        excerpt:
          'Five decades of patient advocacy, clinical progress, and community support across Catalonia.',
        body: `The Catalan Hemophilia Association marks over fifty years supporting people living with congenital bleeding disorders.\n\nThe commemorative gathering in Barcelona brought together families, patients, and hematology teams from Catalonia’s XUEC network to celebrate five decades of care and unveil the association’s historical archive.`,
      },
      fr: {
        title: '50e Anniversaire de l’Association Catalane de l’Hémophilie',
        excerpt:
          'Cinquante ans d’histoire, de défense des droits des patients et d’accompagnement des familles en Catalogne.',
        body: `L’Association Catalane de l’Hémophilie célèbre plus de cinquante ans d’engagement auprès des personnes atteintes de coagulopathies congénitales.\n\nLa cérémonie à Barcelone a réuni familles et équipes médicales des centres XUEC autour de l’histoire et de l’avenir des soins.`,
      },
      de: {
        title: '50-jähriges Jubiläum der Katalanischen Hämophilie-Vereinigung',
        excerpt:
          'Fünf Jahrzehnte Patientenvertretung, medizinischer Fortschritt und Familienbegleitung in Katalonien.',
        body: `Die Katalanische Hämophilie-Vereinigung blickt auf über fünfzig Jahre Engagement für Menschen mit angeborenen Gerinnungsstörungen zurück.\n\nBei der Jubiläumsveranstaltung in Barcelona kamen Familien, Betroffene und Hämatologie-Teams des XUEC-Netzwerks zusammen.`,
      },
    },
  },
  {
    id: 'news-beques-fundacio',
    category: 'grants',
    featured: false,
    published: true,
    publishedDate: '2026-11-04',
    imageKey: 'hero_care',
    authorId: 'ach-editorial',
    isSeed: true,
    translations: {
      ca: {
        title: 'Oberta la convocatòria de beques d’estudi i ajuts assistencials',
        excerpt:
          'La Fundació Privada Catalana de l’Hemofília publica les bases de les beques escolars, universitàries i ajuts per a sòcies i socis.',
        body: `La Fundació Privada Catalana de l’Hemofília ha obert el termini anual de sol·licitud de beques d’estudi (ensenyament obligatori, batxillerat, formació professional i estudis universitaris) i ajuts assistencials dirigits a persones amb hemofília o altres coagulopaties.\n\nPodeu sol·licitar les bases completes i l’orientació personalitzada mitjançant el formulari de consultes d’aquesta aplicació o trucant al 93 301 40 44.`,
      },
      es: {
        title: 'Abierta la convocatoria de becas de estudio y ayudas asistenciales',
        excerpt:
          'La Fundación Privada Catalana de la Hemofilia publica las bases de las becas escolares, universitarias y ayudas sociales.',
        body: `La Fundación Privada Catalana de la Hemofilia abre el plazo anual para solicitar becas académicas y ayudas asistenciales dirigidas a personas con coagulopatías.\n\nLas bases y formularios pueden solicitarse directamente desde el apartado de consultas de esta PWA.`,
      },
      en: {
        title: 'Study scholarships and foundation assistance grants now open',
        excerpt:
          'The Private Catalan Hemophilia Foundation announces annual academic grants and social aid for members.',
        body: `The Private Catalan Hemophilia Foundation has opened its annual call for school, vocational, and university study scholarships as well as welfare assistance grants.\n\nContact our Barcelona office through the inquiry form to receive the guidelines.`,
      },
      fr: {
        title: 'Ouverture des bourses d’études et aides de la Fondation',
        excerpt:
          'La Fondation Privée Catalane de l’Hémophilie publie les modalités de ses bourses scolaires et universitaires.',
        body: `La Fondation ouvre sa campagne annuelle de bourses d’études et d’aides sociales destinées aux personnes atteintes de coagulopathies.\n\nDemandez le dossier complet via le formulaire de contact de l’application.`,
      },
      de: {
        title: 'Bewerbungsphase für Studienstipendien und Hilfen eröffnet',
        excerpt:
          'Die Private Katalanische Hämophilie-Stiftung veröffentlicht die Richtlinien für Schul- und Hochschulstipendien.',
        body: `Die Stiftung startet die jährliche Ausschreibung für Ausbildungsstipendien und soziale Unterstützungsleistungen.\n\nFordern Sie die Unterlagen einfach über das Anfrageformular dieser App an.`,
      },
    },
  },
  {
    id: 'news-colonies-tallers',
    category: 'community',
    featured: false,
    published: true,
    publishedDate: '2026-11-19',
    imageKey: 'family_camp',
    authorId: 'ach-editorial',
    isSeed: true,
    translations: {
      ca: {
        title: 'Colònies d’estiu, tallers per a adolescents i grups d’avis',
        excerpt:
          'Nous materials audiovisuals i inscripcions obertes per als programes de lleure educatiu i suport mutu intergeneracional.',
        body: `Ja estan disponibles el resum fotogràfic de les darreres trobades de lleure i el calendari de nous tallers per a adolescents i grups presencials per a àvies i avis cuidadors.\n\nAquestes iniciatives faciliten l’aprenentatge de l’autotractament en un entorn segur i reforcen els vincles entre famílies de tot Catalunya.`,
      },
      es: {
        title: 'Colonias de verano, talleres para adolescentes y grupos de abuelos',
        excerpt:
          'Nuevos materiales audiovisuales e inscripciones para los programas de ocio educativo y apoyo intergeneracional.',
        body: `Ya está disponible el resumen de los últimos encuentros y el calendario de talleres para jóvenes y grupos de apoyo para abuelos cuidadores.`,
      },
      en: {
        title: 'Summer camps, adolescent workshops, and grandparent groups',
        excerpt:
          'New audiovisual recaps and upcoming schedules for youth autonomy camps and intergenerational support.',
        body: `Photos from our recent camps and the upcoming calendar for adolescent autonomy workshops and caregiver grandparent sessions are now available.`,
      },
      fr: {
        title: 'Colonies d’été, ateliers adolescents et groupes grands-parents',
        excerpt:
          'Nouveaux retours en images et calendrier des prochains ateliers d’autonomie et d’entraide familiale.',
        body: `Retrouvez le bilan des dernières rencontres ainsi que le calendrier des ateliers pour adolescents et grands-parents accompagnants.`,
      },
      de: {
        title: 'Sommercamps, Jugendworkshops und Großeltern-Gruppen',
        excerpt:
          'Neue Rückblicke und Termine für Freizeitprogramme sowie generationsübergreifenden Austausch.',
        body: `Aktuelle Eindrücke der letzten Freizeiten sowie neue Termine für Jugendworkshops und Großelterngruppen stehen bereit.`,
      },
    },
  },
  {
    id: 'news-jornada-actualitzacio',
    category: 'research',
    featured: false,
    published: true,
    publishedDate: '2026-12-01',
    imageKey: 'genetics_lab',
    authorId: 'ach-editorial',
    isSeed: true,
    translations: {
      ca: {
        title: 'Jornada d’Actualització sobre Coagulopaties Congènites',
        excerpt:
          'Especialistes de Sant Pau, Vall d’Hebron i Sant Joan de Déu analitzen les darreres novetats en profilaxi i salut articular.',
        body: `La nova edició de la Jornada d’Actualització reuneix hematòlegs, fisioterapeutes i psicòlegs per compartir els avenços en teràpies de llarga durada, maneig de portadores i prevenció de l’artropatia.\n\nActiva les notificacions push de l’aplicació per rebre l’enllaç d’inscripció i les ponències publicades.`,
      },
      es: {
        title: 'Jornada de Actualización sobre Coagulopatías Congénitas',
        excerpt:
          'Especialistas de Sant Pau, Vall d’Hebron y Sant Joan de Déu analizan las novedades en profilaxis y salud articular.',
        body: `La nueva edición reúne a hematólogos, fisioterapeutas y psicólogos para abordar las terapias de larga duración y el cuidado articular.`,
      },
      en: {
        title: 'Clinical Update Symposium on Congenital Bleeding Disorders',
        excerpt:
          'Specialists from Sant Pau, Vall d’Hebron, and Sant Joan de Déu review advances in prophylaxis and joint care.',
        body: `Hematologists, physiotherapists, and psychologists gather to discuss extended therapies, carrier care, and arthropathy prevention.`,
      },
      fr: {
        title: 'Journée d’Actualisation sur les Coagulopathies Congénitales',
        excerpt:
          'Les spécialistes des centres XUEC analysent les avancées en prophylaxie et santé articulaire.',
        body: `Hématologues, kinésithérapeutes et psychologues partagent les dernières avancées cliniques et la prévention articulaire.`,
      },
      de: {
        title: 'Fachtagung zu angeborenen Gerinnungsstörungen',
        excerpt:
          'Fachärzte aus Sant Pau, Vall d’Hebron und Sant Joan de Déu berichten über Fortschritte in Prophylaxe und Gelenkschutz.',
        body: `Hämatologen, Physiotherapeuten und Psychologen stellen aktuelle Entwicklungen bei Langzeittherapien und Gelenkgesundheit vor.`,
      },
    },
  },
];
