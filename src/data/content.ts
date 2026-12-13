export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  idealFor: string;
  highlights: string[];
  quote: string;
  author: string;
  iconName: "sparkles" | "compass" | "calendar" | "sun";
}

export interface MethodStep {
  number: string;
  title: string;
  description: string;
  iconName: "message" | "map" | "compass";
}

export type PlanetCategory = "personale" | "sociale" | "transpersonale";

export interface PlanetItem {
  id: string;
  category: PlanetCategory;
  categoryLabel: string;
  catNumber: string;
  title: string;
  role: string;
  shortDesc: string;
  deepInsight: string;
  keywords: string[];
  iconName:
    | "sun"
    | "moon"
    | "message"
    | "heart"
    | "flame"
    | "sparkles"
    | "shield"
    | "zap"
    | "waves"
    | "leaf";
}

export type ZodiacElement = "Foc" | "Pământ" | "Aer" | "Apă";

export interface ZodiacSign {
  id: string;
  name: string;
  symbol: string;
  dates: string;
  element: ZodiacElement;
  ruler: string;
  archetype: string;
  description: string;
  light: string;
  lesson: string;
  image: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  subtitle: string;
  issuer: string;
  date: string;
  image: string;
}

export interface QualityPillar {
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  text: string;
  name: string;
  city: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  bullets?: string[];
  closing?: string;
}

export const HERO_QUESTIONS = [
  "De ce trec prin aceste experiențe?",
  "Care este scopul meu în viață?",
  "Când se vor îmbunătăți lucrurile?",
];

export const JUNG_QUOTE = {
  text: "În viziunea astrologiei integrative, cerul și psihicul uman se întâlnesc în simbolurile astrelor, deschizând o cale de cunoaștere și înțelegere de sine.",
  author: "Carl Jung",
  role: "Psiholog & fondator al psihologiei analitice",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "natala",
    title: "Astrologie Natală",
    subtitle: "Potențial & tipare interioare",
    iconName: "sparkles",
    image: "/design-nou/foto/astrologie-natala.png",
    description:
      "La naștere, poziția planetelor formează o configurație unică: harta natală. Ea nu stabilește destinul, ci arată potențialul, tiparele vieții și ne ajută să privim experiențele cu mai multă conștientizare.",
    idealFor:
      "Prima ta ședință de astrologie, autocunoaștere profundă, direcția evolutivă, relații și clarificarea tiparelor personale.",
    highlights: [
      "Punctele tale forte, resursele și talentele native",
      "Dinamica emoțională și modul în care te raportezi la relații",
      "Direcția evolutivă – ceea ce avem de integrat, dezvoltat și transformat pe parcursul existenței.",
    ],
    quote:
      "Cine privește în afară, visează; cine privește înăuntru, se trezește.",
    author: "Carl Jung",
  },
  {
    id: "karmica",
    title: "Astrologie Karmică",
    subtitle: "Lecții de suflet & evoluție",
    iconName: "compass",
    image: "/design-nou/foto/karma-sign.png",
    description:
      "Harta karmică îți arată tiparele și lecțiile pe care le porți cu tine și darurile ascunse care te pot ghida acum. Este un ghid al sufletului care te ajută să trăiești mai liber, mai autentic și mai conștient.",
    idealFor:
      "Momentele în care simți că repeți aceleași lecții sau cauți sensul profund al provocărilor tale.",
    highlights: [
      "Axa Nodurilor Lunare — de unde vii și încotro evoluezi",
      "Tipare repetitive și cum le poți transforma conștient",
      "Resursele interioare care îți susțin libertatea emoțională",
    ],
    quote:
      "Până nu vei aduce în conștient ceea ce este inconștient, acesta îți va ghida viața, iar tu îl vei numi destin.",
    author: "Carl Jung",
  },
  {
    id: "previzionala",
    title: "Astrologie Previzională",
    subtitle: "Tranzite & ferestre de oportunitate",
    iconName: "calendar",
    image: "/design-nou/foto/astrologie-previzionala.png",
    description:
      "Harta previzională arată cum mișcarea planetelor în prezent influențează energiile din harta ta natală. Unele perioade aduc oportunități și inspirație, iar altele provocări care te ajută să crești.",
    idealFor:
      "Decizii importante (carieră, relocare, proiecte noi) și înțelegerea perioadei pe care o traversezi acum.",
    highlights: [
      "Tranzitele majore active în următoarele 6–12 luni",
      "Ferestre favorabile pentru inițiative și schimbări",
      "Cum să navighezi perioadele de restructurare cu calm",
    ],
    quote: "Ceea ce ignorăm persistă, iar ceea ce îmbrățișăm se transformă.",
    author: "Carl Jung",
  },
  {
    id: "revolutii",
    title: "Revoluții Solare",
    subtitle: "Temele majore ale noului tău an",
    iconName: "sun",
    image: "/design-nou/foto/revolutii-solare.png",
    description:
      "Revoluția solară relevă aspectele și direcțiile importante pentru anul ce urmează. Calculată la revenirea Soarelui în poziția natală, ea evidențiază temele majore, schimbările și oportunitățile dintre două aniversări.",
    idealFor:
      "Cadou pentru tine în preajma zilei de naștere sau la începutul unui nou capitol anual.",
    highlights: [
      "Tema centrală a anului dintre două aniversări",
      "Domeniile de viață cu cea mai mare energie și creștere",
      "Recomandări practice pentru a valorifica potențialul anului",
    ],
    quote: "Eu nu sunt ceea ce mi s-a întâmplat, sunt ceea ce aleg să devin.",
    author: "Carl Jung",
  },
];

export const METHOD_STEPS: MethodStep[] = [
  {
    number: "01",
    title: "Consultare & Intenție",
    iconName: "message",
    description:
      "Pornim de la întrebările tale reale. Stabilim împreună intenția ședinței și contextul pe care vrei să-l clarifici, fără grabă.",
  },
  {
    number: "02",
    title: "Hartă & Sinteză",
    iconName: "map",
    description:
      "Descifrăm harta sufletului tău și evidențiem mesajele esențiale, traducând simbolurile astrologice într-un limbaj clar și cald.",
  },
  {
    number: "03",
    title: "Integrare & Plan",
    iconName: "compass",
    description:
      "Transformăm interpretarea în pași concreți pentru claritate, echilibru emoțional și evoluție personală.",
  },
];

export const PLANET_CATEGORIES: { id: "toate" | PlanetCategory; label: string }[] = [
  { id: "toate", label: "Toate (10)" },
  { id: "personale", label: "01 · Personale" },
  { id: "sociale", label: "02 · Sociale" },
  { id: "transpersonale", label: "03 · Transpersonale" },
];

export const PLANETS: PlanetItem[] = [
  {
    id: "soarele",
    category: "personale",
    categoryLabel: "Planete Personale",
    catNumber: "01",
    title: "Soarele",
    role: "Identitate",
    iconName: "sun",
    shortDesc:
      "Reprezintă esența vitală, egoul conștient și voința de a fi. Este nucleul în jurul căruia se organizează restul personalității.",
    deepInsight:
      "În harta natală, semnul și casa Soarelui arată direcția în care îți construiești autenticitatea, încrederea de sine și energia vitală care te face să strălucești.",
    keywords: ["Vitalitate", "Autenticitate", "Direcție conștientă"],
  },
  {
    id: "luna",
    category: "personale",
    categoryLabel: "Planete Personale",
    catNumber: "01",
    title: "Luna",
    role: "Emoție",
    iconName: "moon",
    shortDesc:
      "Guvernează instinctele, reacțiile emoționale și nevoia de securitate. Reflectă lumea interioară și amintirile subconștiente.",
    deepInsight:
      "Luna dezvăluie felul în care ai nevoie să fii iubit(ă) și protejat(ă), tiparele din copilărie și modul în care te refaci emoțional în perioadele intense.",
    keywords: ["Siguranță emoțională", "Intuiție", "Subconștient"],
  },
  {
    id: "mercur",
    category: "personale",
    categoryLabel: "Planete Personale",
    catNumber: "01",
    title: "Mercur",
    role: "Comunicare",
    iconName: "message",
    shortDesc:
      "Guvernează mintea conștientă, felul în care gândim, învățăm și transmitem ideile către ceilalți.",
    deepInsight:
      "Poziția lui Mercur arată stilul tău de procesare a informației, cum iei decizii și cum poți crea punți mai clare în dialogurile importante.",
    keywords: ["Claritate mentală", "Învățare", "Exprimare"],
  },
  {
    id: "venus",
    category: "personale",
    categoryLabel: "Planete Personale",
    catNumber: "01",
    title: "Venus",
    role: "Valori",
    iconName: "heart",
    shortDesc:
      "Arhetipul iubirii, al frumosului și al armoniei. Indică modul în care ne raportăm la relații și ce anume prețuim.",
    deepInsight:
      "Venus vorbește atât despre limbajul iubirii și atracția în cuplu, cât și despre stima de sine, bucuria de a trăi și relația ta cu resursele.",
    keywords: ["Iubire", "Armonie", "Valoare personală"],
  },
  {
    id: "marte",
    category: "personale",
    categoryLabel: "Planete Personale",
    catNumber: "01",
    title: "Marte",
    role: "Acțiune",
    iconName: "flame",
    shortDesc:
      "Forța motrice, curajul și dorința. Reprezintă modul în care ne afirmăm, punem limite și acționăm pentru obiectivele noastre.",
    deepInsight:
      "Înțelegerea lui Marte te ajută să îți canalizezi energia constructiv, să gestionezi conflictele sănătos și să treci de la intenție la acțiune.",
    keywords: ["Curaj", "Inițiativă", "Limite sănătoase"],
  },
  {
    id: "jupiter",
    category: "sociale",
    categoryLabel: "Planete Sociale",
    catNumber: "02",
    title: "Jupiter",
    role: "Expansiune",
    iconName: "sparkles",
    shortDesc:
      "Marele benefic. Simbolizează creșterea, optimismul, credința și căutarea sensului. Este busola noastră morală și spirituală.",
    deepInsight:
      "Jupiter indică domeniile în care viața îți deschide uși cu ușurință, unde te dezvolți prin încredere și cum poți atrage abundență prin viziune.",
    keywords: ["Abundență", "Sens", "Filosofie de viață"],
  },
  {
    id: "saturn",
    category: "sociale",
    categoryLabel: "Planete Sociale",
    catNumber: "02",
    title: "Saturn",
    role: "Structură",
    iconName: "shield",
    shortDesc:
      "Lordul Karmei. Reprezintă disciplina, responsabilitatea, limitele și lecțiile de viață necesare pentru maturizarea sufletului.",
    deepInsight:
      "Acolo unde se află Saturn întâlnim adesea primele temeri, dar și potențialul de a deveni adevărați maeștri prin răbdare, consecvență și integritate.",
    keywords: ["Maturizare", "Disciplină", "Construcție solidă"],
  },
  {
    id: "uranus",
    category: "transpersonale",
    categoryLabel: "Transpersonale",
    catNumber: "03",
    title: "Uranus",
    role: "Inovație",
    iconName: "zap",
    shortDesc:
      "Scânteia geniului și a eliberării. Guvernează schimbările bruște, originalitatea și ieșirea din tiparele rigide.",
    deepInsight:
      "Uranus te invită să îți onorezi unicitatea și să îmbrățișezi schimbările eliberatoare atunci când vechile structuri nu îți mai susțin evoluția.",
    keywords: ["Libertate", "Originalitate", "Trezire"],
  },
  {
    id: "neptun",
    category: "transpersonale",
    categoryLabel: "Transpersonale",
    catNumber: "03",
    title: "Neptun",
    role: "Transcendență",
    iconName: "waves",
    shortDesc:
      "Lumea viselor, a misticismului și a dizolvării granițelor. Reprezintă compasiunea universală și inspirația creativă.",
    deepInsight:
      "Neptun ne învață diferența dintre iluzie și intuiție autentică, deschizând ușa către empatie profundă, artă și conexiune spirituală.",
    keywords: ["Inspirație", "Compasiune", "Spiritualitate"],
  },
  {
    id: "pluto",
    category: "transpersonale",
    categoryLabel: "Transpersonale",
    catNumber: "03",
    title: "Pluto",
    role: "Transformare",
    iconName: "leaf",
    shortDesc:
      "Moartea simbolică și renașterea. Guvernează procesele profunde de alchimie interioară, puterea personală și regenerarea.",
    deepInsight:
      "Pluto scoate la lumină forța ta interioară reală, arătându-ți cum să lași în urmă ceea ce s-a încheiat pentru a renaște mai puternic(ă).",
    keywords: ["Regenerare", "Putere interioară", "Alchimie"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "natala",
    title: "Astrologie Natală",
    subtitle: "Interpretare & structură psihologică",
    issuer: "Școala de Științe Spirituale · Barbara Băcăuanu",
    date: "01.07.2024",
    image: "/certificates/natala.jpg",
  },
  {
    id: "karmica",
    title: "Astrologie Karmică",
    subtitle: "Noduri lunare & evoluția sufletului",
    issuer: "Școala de Științe Spirituale · Barbara Băcăuanu",
    date: "01.07.2024",
    image: "/certificates/astrologie-karmica.jpg",
  },
  {
    id: "previzionala",
    title: "Astrologie Previzională",
    subtitle: "Tranzite, progresii & cicluri de timp",
    issuer: "Școala de Științe Spirituale · Barbara Băcăuanu",
    date: "01.07.2024",
    image: "/certificates/previzionala.jpg",
  },
  {
    id: "relationala",
    title: "Astrologie Relațională",
    subtitle: "Sinastrie & dinamica de cuplu",
    issuer: "Școala de Științe Spirituale · Barbara Băcăuanu",
    date: "01.07.2024",
    image: "/certificates/relationala.jpg",
  },
  {
    id: "arhetipuri",
    title: "Arhetipuri și Linii de Destin",
    subtitle: "Psihologie analitică & simbolism",
    issuer: "Școala de Științe Spirituale · Barbara Băcăuanu",
    date: "31.05.2024",
    image: "/certificates/arhetipuri.jpg",
  },
  {
    id: "orara",
    title: "Astrologie Orară",
    subtitle: "Răspunsuri punctuale & decizii",
    issuer: "AstroAnima · Sanda Ionescu",
    date: "25.05.2025",
    image: "/certificates/orara.jpg",
  },
  {
    id: "karmica-specializare",
    title: "Ateliere de Specializare în Astrologie Karmică",
    subtitle: "Aprofundare & practică karmică aplicată",
    issuer: "AstroAnima · Sanda Ionescu",
    date: "2026",
    image: "/certificates/karmica-astroanima.jpg",
  },
  {
    id: "relationala-astroanima",
    title: "Curs de Astrologie Relațională",
    subtitle: "Compatibilitate, sinastrie & dinamici relaționale",
    issuer: "AstroAnima · Sanda Ionescu",
    date: "7 noiembrie",
    image: "/certificates/relationala-astroanima.jpg",
  },
];

export const QUALITY_PILLARS: QualityPillar[] = [
  {
    title: "Acreditare",
    description:
      "Formări recunoscute și studii aprofundate în cadrul unor școli de renume, oferind o bază solidă interpretărilor oferite.",
  },
  {
    title: "Etică",
    description:
      "Confidențialitate deplină și o abordare empatică, ghidată de principii de integritate și profesionalism în fiecare sesiune.",
  },
  {
    title: "Dedicare",
    description:
      "Studiu permanent al dinamicii planetare și perfecționarea continuă a metodelor de analiză pentru o interpretare precisă și pertinentă.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "andreea-m",
    text: "Claritatea asupra direcției mele este mult mai mare. Știu ce pași să fac pentru a-mi urma intențiile și a crește.",
    name: "Andreea M.",
    city: "Cluj-Napoca",
  },
  {
    id: "radu-p",
    text: "Am primit claritate asupra energiei și oportunităților din viața mea. Acum știu cum să le privesc și să le folosesc în avantajul meu.",
    name: "Radu P.",
    city: "București",
  },
  {
    id: "elena-v",
    text: "O ședință de astrologie caldă și primitoare, unde am primit claritate, empatie și direcție — exact ce aveam nevoie.",
    name: "Elena V.",
    city: "Râmnicu Vâlcea",
  },
  {
    id: "mihai-d",
    text: "Mă așteptam la termeni greu de înțeles, dar totul a fost simplu, clar și prezentat ca o poveste. Pasiunea cu care Marilena explică face totul ușor și plăcut.",
    name: "Mihai D.",
    city: "Iași",
  },
  {
    id: "andreea-vl",
    text: "Dragă Mari, felul cald și autentic în care explici astrologia face ca totul să capete sens. Mulțumesc! Se văd și se simt pasiunea ta, dedicarea și mai ales talentul! Mult succes!",
    name: "Andreea",
    city: "Râmnicu Vâlcea",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "durata",
    question: "Cât durează o ședință și cum are loc?",
    answer:
      "O ședință durează între 60 și 90 de minute și poate avea loc online (pe Zoom) sau față în față, în funcție de preferința ta.",
  },
  {
    id: "ce-primesc",
    question: "Ce primesc după ședință?",
    answer:
      "După o ședință nu pleci doar cu informații, ci cu o înțelegere mai profundă a propriei tale vieți. Concret, vei primi:",
    bullets: ["Claritate", "Răspunsuri punctuale", "Direcție", "Conștientizare"],
    closing: "Încredere în propriul parcurs și în alegerile tale.",
  },
  {
    id: "intrebari-punctuale",
    question: "Pot pune întrebări punctuale (carieră, relații)?",
    answer:
      "Da, putem lucra pe întrebări specifice folosind harta natală, tranzitele actuale și, la nevoie, astrologia orară.",
  },
  {
    id: "predictiva",
    question: "Este astrologia predictivă?",
    answer:
      "Nu în sens fatalist. Lucrăm cu potențiale, cicluri de timp și momente oportune, nu cu verdicte rigide — liberul arbitru rămâne mereu în centrul ședinței.",
  },
];

export const SESSION_PREP_ITEMS = [
  {
    title: "Data completă a nașterii",
    detail: "Ziua, luna și anul exact (conform certificatului de naștere).",
  },
  {
    title: "Ora nașterii",
    detail:
      "Cât mai precisă posibil, pentru calculul Ascendentului și al Caselor astrologice.",
  },
  {
    title: "Localitatea nașterii",
    detail: "Orașul sau comuna în care te-ai născut.",
  },
  {
    title: "Intenția ta",
    detail:
      "1–3 întrebări sau teme pe care vrei să le clarificăm împreună în timpul ședinței.",
  },
];

export const ZODIAC_ELEMENTS: ("Toate" | ZodiacElement)[] = [
  "Toate",
  "Foc",
  "Pământ",
  "Aer",
  "Apă",
];

/**
 * Pentru fotografiile dedicate fiecărei zodii, le poți salva în
 * `public/images/zodii/<id>.jpg` și actualiza câmpul `image` de mai jos.
 */
export const ZODIAC_SIGNS: ZodiacSign[] = [
  {
    id: "berbec",
    name: "Berbec",
    symbol: "♈\uFE0E",
    dates: "21 Martie – 19 Aprilie",
    element: "Foc",
    ruler: "Marte",
    archetype: "Pionierul Curajos",
    description:
      "Primul semn al zodiacului aduce scânteia începuturilor, inițiativa pură și curajul de a deschide drumuri noi acolo unde alții ezită.",
    light: "Autenticitate, entuziasm molipsitor și forță de a acționa rapid.",
    lesson: "Răbdarea blândă și transformarea impulsului în direcție conștientă.",
    image: "/images/zodii/berbec.jpg",
  },
  {
    id: "taur",
    name: "Taur",
    symbol: "♉\uFE0E",
    dates: "20 Aprilie – 20 Mai",
    element: "Pământ",
    ruler: "Venus",
    archetype: "Păstrătorul Armoniei",
    description:
      "Energia Taurului ancorează sufletul în prezent, prețuind frumusețea simplă, stabilitatea profundă și construcțiile care rezistă în timp.",
    light: "Loialitate, calm interior și simț rafinat al valorii personale.",
    lesson: "Flexibilitatea în fața schimbării și eliberarea de atașamente rigide.",
    image: "/images/zodii/taur.jpg",
  },
  {
    id: "gemeni",
    name: "Gemeni",
    symbol: "♊\uFE0E",
    dates: "21 Mai – 20 Iunie",
    element: "Aer",
    ruler: "Mercur",
    archetype: "Mesagerul Ideilor",
    description:
      "Semn al curiozității vii și al dialogului, Gemenii leagă lumi prin cuvinte, întrebări inteligente și o adaptabilitate remarcabilă.",
    light: "Agilitate mentală, umor fin și deschidere către perspective noi.",
    lesson: "Prezența adâncă și ascultarea liniștii din spatele gândurilor.",
    image: "/images/zodii/gemeni.jpg",
  },
  {
    id: "rac",
    name: "Rac",
    symbol: "♋\uFE0E",
    dates: "21 Iunie – 22 Iulie",
    element: "Apă",
    ruler: "Luna",
    archetype: "Gardianul Sufletului",
    description:
      "Racul trăiește prin memorie afectivă, intuiție protectoare și nevoia profundă de a crea un spațiu sigur pentru sine și cei dragi.",
    light: "Empatie autentică, grijă maternă și inteligență emoțională.",
    lesson: "Stabilirea limitelor sănătoase fără a închide inima.",
    image: "/images/zodii/rac.jpg",
  },
  {
    id: "leu",
    name: "Leu",
    symbol: "♌\uFE0E",
    dates: "23 Iulie – 22 August",
    element: "Foc",
    ruler: "Soarele",
    archetype: "Creatorul Solar",
    description:
      "Guvernat de Soare, Leul radiază căldură, generozitate și bucuria de a se exprima creativ din centrul propriei inimi.",
    light: "Noblețe sufletească, încredere caldă și capacitatea de a inspira.",
    lesson: "Strălucirea autentică ce nu depinde de validarea exterioară.",
    image: "/images/zodii/leu.jpg",
  },
  {
    id: "fecioara",
    name: "Fecioară",
    symbol: "♍\uFE0E",
    dates: "23 August – 22 Septembrie",
    element: "Pământ",
    ruler: "Mercur",
    archetype: "Alchimistul Detaliului",
    description:
      "Fecioara caută sens în ordine, vindecare prin gesturi concrete și perfecționarea continuă a darurilor puse în slujba binelui.",
    light: "Discernământ clar, grijă practică și devotament sincer.",
    lesson: "Blândețea față de propriile imperfecțiuni și renunțarea la autocritică.",
    image: "/images/zodii/fecioara.jpg",
  },
  {
    id: "balanta",
    name: "Balanță",
    symbol: "♎\uFE0E",
    dates: "23 Septembrie – 22 Octombrie",
    element: "Aer",
    ruler: "Venus",
    archetype: "Artizanul Echilibrului",
    description:
      "Balanța explorează armonia dintre sine și celălalt, căutând frumusețea, dreptatea blândă și dialogul care unește.",
    light: "Diplomație naturală, grație estetică și spirit de echitate.",
    lesson: "Asumarea propriului adevăr chiar și atunci când aduce contrast.",
    image: "/images/zodii/balanta.jpg",
  },
  {
    id: "scorpion",
    name: "Scorpion",
    symbol: "♏\uFE0E",
    dates: "23 Octombrie – 21 Noiembrie",
    element: "Apă",
    ruler: "Pluto",
    archetype: "Phoenixul Transformării",
    description:
      "Scorpionul pătrunde dincolo de aparențe, având forța rară de a traversa umbrele emoționale și de a renaște mai profund și mai lucid.",
    light: "Intensitate sinceră, loialitate absolută și intuiție pătrunzătoare.",
    lesson: "Încrederea în vulnerabilitate și eliberarea nevoii de control.",
    image: "/images/zodii/scorpion.jpg",
  },
  {
    id: "sagetator",
    name: "Săgetător",
    symbol: "♐\uFE0E",
    dates: "22 Noiembrie – 21 Decembrie",
    element: "Foc",
    ruler: "Jupiter",
    archetype: "Căutătorul de Sens",
    description:
      "Cu privirea spre orizonturi largi, Săgetătorul caută adevărul filosofic, libertatea interioară și aventura cunoașterii.",
    light: "Optimism vizionar, sinceritate luminoasă și sete de înțelepciune.",
    lesson: "Ancorarea marilor idealuri în pași concreți de zi cu zi.",
    image: "/images/zodii/sagetator.jpg",
  },
  {
    id: "capricorn",
    name: "Capricorn",
    symbol: "♑\uFE0E",
    dates: "22 Decembrie – 19 Ianuarie",
    element: "Pământ",
    ruler: "Saturn",
    archetype: "Arhitectul Destinului",
    description:
      "Capricornul urcă treaptă cu treaptă spre măiestrie, transformând răbdarea, responsabilitatea și disciplina în rezultate durabile.",
    light: "Maturitate calmă, reziliență și integritate în tot ce construiește.",
    lesson: "Îngăduința de a se bucura de drum, nu doar de vârful muntelui.",
    image: "/images/zodii/capricorn.jpg",
  },
  {
    id: "varsator",
    name: "Vărsător",
    symbol: "♒\uFE0E",
    dates: "20 Ianuarie – 18 Februarie",
    element: "Aer",
    ruler: "Uranus",
    archetype: "Vizionarul Viitorului",
    description:
      "Vărsătorul privește lumea din perspectivă de ansamblu, aducând idei originale, libertate de spirit și grijă pentru comunitate.",
    light: "Originalitate curajoasă, luciditate și deschidere umanitară.",
    lesson: "Coborârea viziunii din minte în conexiune caldă cu inima.",
    image: "/images/zodii/varsator.jpg",
  },
  {
    id: "pesti",
    name: "Pești",
    symbol: "♓\uFE0E",
    dates: "19 Februarie – 20 Martie",
    element: "Apă",
    ruler: "Neptun",
    archetype: "Misticul Compasiunii",
    description:
      "Ultimul semn al cercului zodiacal sintetizează întreaga experiență umană prin empatie profundă, inspirație creativă și conexiune spirituală.",
    light: "Sensibilitate artistică, iertare vindecătoare și intuiție fină.",
    lesson: "Păstrarea propriei ancore între lumea visului și realitatea concretă.",
    image: "/images/zodii/pesti.jpg",
  },
];
