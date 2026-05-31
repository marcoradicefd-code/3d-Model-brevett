// Unica fonte dati del progetto (APPENDICE B).
// Descrizioni in tono neutro: "il brevetto descrive / rivendica…".
// Per sostituire un modello procedurale con un .glb reale, valorizza `modelUrl`.

export type Part = { id: string; name: string; description: string };

export type Shape =
  | 'triangle-craft'
  | 'em-coils'
  | 'gyro-rotor'
  | 'plasma-craft'
  | 'lift-vehicle'
  | 'monopole-beam'
  | 'stealth-vehicle'
  | 'generic-craft';

export type Category =
  | 'Vuoto quantistico & riduzione massa'
  | 'Propulsione & antigravità'
  | 'Documenti PDF brevetti';

export type Patent = {
  id: string;
  title: string;
  category: Category;
  sourceUrl: string;
  modelUrl?: string;
  shape: Shape;
  parts: Part[];
};

export const patents: Patent[] = [
  // ── Categoria 1 — Vuoto quantistico & riduzione massa ──
  {
    id: 'US10144532B2',
    title: 'Velivolo con dispositivo di riduzione della massa inerziale',
    category: 'Vuoto quantistico & riduzione massa',
    sourceUrl: 'https://patents.google.com/patent/US10144532B2/en',
    shape: 'generic-craft',
    parts: [
      {
        id: 'hull-cavity',
        name: 'Scafo / cavità risonante',
        description:
          "Il brevetto descrive uno scafo che funge da cavità risonante, all'interno della quale si genererebbe il campo che, secondo le rivendicazioni, ridurrebbe la massa inerziale del mezzo.",
      },
      {
        id: 'em-emitters',
        name: 'Generatori elettromagnetici vibranti',
        description:
          'Elementi sulla superficie dello scafo che, secondo il brevetto, vibrano e ruotano rapidamente per polarizzare il vuoto quantistico circostante.',
      },
      {
        id: 'gas-layer',
        name: 'Strato di gas eccitato',
        description:
          'Il brevetto descrive un sottile strato di gas/plasma attorno al mezzo, eccitato dai generatori per favorire l’effetto di campo.',
      },
      {
        id: 'power',
        name: 'Sorgente di energia ad alta densità',
        description:
          'Unità che alimenta i generatori EM con l’energia necessaria, descritta nel brevetto come ad altissima densità.',
      },
      {
        id: 'control',
        name: 'Sistema di controllo',
        description:
          'Modulo che, nelle rivendicazioni, coordina frequenza e fase dei generatori per orientare il campo.',
      },
    ],
  },
  {
    id: 'US20170025935A1',
    title: 'Generatore di campi elettromagnetici ad alta energia',
    category: 'Vuoto quantistico & riduzione massa',
    sourceUrl: 'https://patents.google.com/patent/US20170025935A1/en',
    shape: 'em-coils',
    parts: [
      {
        id: 'cavity',
        name: 'Cavità risonante',
        description:
          'Il brevetto descrive una cavità in cui si accumulano e amplificano i campi ad alta frequenza.',
      },
      {
        id: 'coils',
        name: 'Bobine ad alta frequenza',
        description:
          'Avvolgimenti che generano campi elettromagnetici rapidamente variabili secondo il brevetto.',
      },
      {
        id: 'piezo',
        name: 'Attuatori vibranti',
        description:
          'Elementi che fanno vibrare la cavità a frequenze elevate per produrre l’effetto descritto.',
      },
      {
        id: 'gas',
        name: 'Gas interno eccitabile',
        description:
          'Mezzo gassoso interno che, nelle rivendicazioni, viene ionizzato durante il funzionamento.',
      },
      {
        id: 'hv',
        name: 'Alimentazione ad alta tensione',
        description: 'Stadio di potenza che fornisce energia a bobine e attuatori.',
      },
    ],
  },
  {
    id: 'US20170313446A1',
    title: 'Velivolo a propulsione a campo (triangolo)',
    category: 'Vuoto quantistico & riduzione massa',
    sourceUrl: 'https://patents.google.com/patent/US20170313446A1/en',
    shape: 'triangle-craft',
    parts: [
      {
        id: 'hull',
        name: 'Scafo triangolare',
        description:
          'Il brevetto descrive una struttura triangolare che ospita il sistema di propulsione a campo.',
      },
      {
        id: 'vertex-emitters',
        name: 'Emettitori di campo sui vertici',
        description:
          'Emettitori posti agli angoli che, secondo le rivendicazioni, proiettano il campo propulsivo.',
      },
      {
        id: 'core-cavity',
        name: 'Cavità risonante centrale',
        description: 'Nucleo in cui si genera e si modula il campo principale.',
      },
      {
        id: 'generator',
        name: 'Generatore elettromagnetico',
        description: 'Unità che produce i campi ad alta intensità descritti nel brevetto.',
      },
      {
        id: 'dome',
        name: 'Cupola di controllo',
        description:
          'Sezione superiore che, nelle rivendicazioni, contiene strumentazione e controllo.',
      },
    ],
  },
  // ── Categoria 2 — Propulsione & antigravità ──
  {
    id: 'GB1479450A',
    title: 'Dispositivo propulsivo giroscopico',
    category: 'Propulsione & antigravità',
    sourceUrl: 'https://patents.google.com/patent/GB1479450A/en',
    shape: 'gyro-rotor',
    parts: [
      {
        id: 'flywheel',
        name: 'Volano / rotore',
        description:
          'Il brevetto descrive una massa rotante ad alta velocità alla base dell’effetto giroscopico.',
      },
      {
        id: 'gimbal',
        name: 'Giunto cardanico',
        description:
          'Supporto che consente al rotore di inclinarsi, sfruttando la precessione secondo il brevetto.',
      },
      {
        id: 'arm',
        name: 'Braccio oscillante',
        description:
          'Elemento che muove ciclicamente il rotore per convertire la precessione in spinta direzionale.',
      },
      {
        id: 'motor',
        name: 'Motore di azionamento',
        description: 'Aziona il rotore e/o il braccio oscillante.',
      },
      {
        id: 'frame',
        name: 'Telaio di sostegno',
        description: 'Struttura che vincola il sistema e ne trasmette la spinta.',
      },
    ],
  },
  {
    id: 'US5929732',
    title: 'Dispositivo per raggio a monopolo magnetico',
    category: 'Propulsione & antigravità',
    sourceUrl: 'https://patents.justia.com/patent/5929732',
    shape: 'monopole-beam',
    parts: [
      {
        id: 'emitter',
        name: 'Emettitore',
        description: 'Il brevetto descrive l’elemento che genera il fascio magnetico.',
      },
      {
        id: 'coil-array',
        name: 'Schiera di bobine',
        description:
          'Insieme di avvolgimenti che, secondo le rivendicazioni, conformano e intensificano il campo.',
      },
      {
        id: 'focuser',
        name: 'Elemento focalizzante',
        description: 'Componente che concentra il fascio in una direzione.',
      },
      {
        id: 'aperture',
        name: 'Apertura di uscita del fascio',
        description: 'Punto da cui il fascio esce dal dispositivo.',
      },
      {
        id: 'power',
        name: 'Alimentazione',
        description: 'Stadio che fornisce energia alle bobine.',
      },
    ],
  },
  {
    id: 'US5797563',
    title: 'Tecnologia per efficienza aerodinamica/idrodinamica',
    category: 'Propulsione & antigravità',
    sourceUrl:
      'https://patentimages.storage.googleapis.com/08/da/1c/e8d763bcd38db0/US5797563.pdf',
    shape: 'lift-vehicle',
    parts: [
      {
        id: 'body',
        name: 'Corpo aerodinamico',
        description:
          'Il brevetto descrive una forma studiata per migliorare l’efficienza aerodinamica/idrodinamica.',
      },
      {
        id: 'flow-system',
        name: 'Sistema di gestione del flusso',
        description:
          'Elementi che, nelle rivendicazioni, controllano lo strato limite e riducono la resistenza.',
      },
      {
        id: 'leading-edge',
        name: 'Bordo d’attacco',
        description: 'Profilo anteriore ottimizzato descritto nel brevetto.',
      },
      {
        id: 'control-surfaces',
        name: 'Superfici di controllo',
        description: 'Superfici mobili per l’assetto.',
      },
      {
        id: 'trailing-edge',
        name: 'Bordo d’uscita',
        description: 'Profilo posteriore per il recupero del flusso.',
      },
    ],
  },
  {
    id: 'US11027816',
    title: "Veicolo aerospaziale con struttura a portanza d'aria",
    category: 'Propulsione & antigravità',
    sourceUrl:
      'https://patentimages.storage.googleapis.com/51/ef/a0/035d0116bc183d/US11027816.pdf',
    shape: 'lift-vehicle',
    parts: [
      {
        id: 'lift-structure',
        name: 'Struttura portante',
        description:
          'Il brevetto descrive la struttura che genera portanza sfruttando il flusso d’aria.',
      },
      {
        id: 'upper-surface',
        name: 'Superficie superiore curva',
        description:
          'Profilo superiore che, nelle rivendicazioni, accelera il flusso per creare portanza.',
      },
      {
        id: 'intakes',
        name: 'Ingressi d’aria',
        description: 'Aperture che convogliano l’aria nel sistema.',
      },
      {
        id: 'propulsion',
        name: 'Sistema di propulsione',
        description: 'Unità che fornisce spinta al veicolo.',
      },
      {
        id: 'frame',
        name: 'Telaio / carrello',
        description: 'Struttura di supporto e atterraggio.',
      },
    ],
  },
  {
    id: 'US20060102795A1',
    title: 'Velivolo basato su plasma',
    category: 'Propulsione & antigravità',
    sourceUrl:
      'https://patentimages.storage.googleapis.com/36/28/e2/dd500616a8f698/US20060102795A1.pdf',
    shape: 'plasma-craft',
    parts: [
      {
        id: 'plasma-chamber',
        name: 'Camera al plasma',
        description: 'Il brevetto descrive la camera in cui il gas viene ionizzato in plasma.',
      },
      {
        id: 'electrodes',
        name: 'Elettrodi',
        description:
          'Elementi che, nelle rivendicazioni, generano e sostengono la scarica di plasma.',
      },
      {
        id: 'injectors',
        name: 'Iniettori di gas',
        description: 'Immettono il gas da ionizzare.',
      },
      {
        id: 'field-shield',
        name: 'Schermo di campo',
        description: 'Confina il plasma e, secondo il brevetto, lo indirizza.',
      },
      {
        id: 'nozzle',
        name: 'Ugello di scarico',
        description: 'Espelle il plasma per generare spinta.',
      },
    ],
  },
  // ── Categoria 3 — Documenti PDF brevetti ──
  {
    id: 'US20060145019A1',
    title: 'Velivolo spaziale triangolare',
    category: 'Documenti PDF brevetti',
    sourceUrl:
      'https://patentimages.storage.googleapis.com/31/45/3f/583bc0d7058997/US20060145019A1.pdf',
    shape: 'triangle-craft',
    parts: [
      {
        id: 'hull',
        name: 'Scafo triangolare',
        description:
          'Il brevetto descrive un mezzo a pianta triangolare con propulsione a campo elettromagnetico.',
      },
      {
        id: 'corner-electrodes',
        name: 'Elettrodi agli angoli',
        description:
          'Elettrodi posti ai tre vertici che, nelle rivendicazioni, generano il campo propulsivo.',
      },
      {
        id: 'top-dome',
        name: 'Cupola superiore',
        description: 'Sezione superiore che ospita parte del sistema.',
      },
      {
        id: 'central-ring',
        name: 'Anello centrale',
        description: 'Elemento anulare descritto come parte del circuito di campo.',
      },
      {
        id: 'hv-supply',
        name: 'Alimentazione ad alta tensione',
        description: 'Sorgente che carica gli elettrodi ad alta tensione.',
      },
    ],
  },
  {
    id: 'US5250950',
    title: 'Veicolo stealth (Lockheed)',
    category: 'Documenti PDF brevetti',
    sourceUrl:
      'https://patentimages.storage.googleapis.com/ac/85/a9/32a67326b01c12/US5250950.pdf',
    shape: 'stealth-vehicle',
    parts: [
      {
        id: 'faceted-body',
        name: 'Fusoliera sfaccettata',
        description: 'Il brevetto descrive una geometria a faccette per deviare le onde radar.',
      },
      {
        id: 'ram-coating',
        name: 'Rivestimento assorbente (RAM)',
        description: 'Materiale che, nelle rivendicazioni, assorbe le emissioni radar.',
      },
      {
        id: 'shielded-intakes',
        name: 'Prese d’aria schermate',
        description: 'Ingressi schermati per ridurre la riflessione radar.',
      },
      {
        id: 'low-sig-nozzles',
        name: 'Ugelli a bassa segnatura',
        description: 'Scarichi progettati per ridurre la firma infrarossa/radar.',
      },
      {
        id: 'aligned-edges',
        name: 'Bordi allineati',
        description: 'Spigoli allineati per concentrare le riflessioni in poche direzioni.',
      },
    ],
  },
  {
    id: 'US20210309394A1',
    title: 'Propulsore anti-gravità',
    category: 'Documenti PDF brevetti',
    sourceUrl:
      'https://patentimages.storage.googleapis.com/bd/18/95/c4e1dd98c7c482/US20210309394A1.pdf',
    shape: 'em-coils',
    parts: [
      {
        id: 'thrust-ring',
        name: 'Anello propulsivo',
        description:
          'Il brevetto descrive un anello attorno al quale si sviluppa il campo propulsivo.',
      },
      {
        id: 'sc-coils',
        name: 'Bobine superconduttrici',
        description:
          'Avvolgimenti che, nelle rivendicazioni, generano campi intensi a bassissima resistenza.',
      },
      {
        id: 'field-cavity',
        name: 'Cavità di campo',
        description: 'Regione in cui si concentra il campo per la spinta.',
      },
      {
        id: 'cryo',
        name: 'Sistema criogenico',
        description: 'Mantiene le bobine alla temperatura necessaria alla superconduttività.',
      },
      {
        id: 'control',
        name: 'Unità di controllo',
        description: 'Coordina campi e raffreddamento.',
      },
    ],
  },
];

// ── Helpers (fonte dati derivata) ─────────────────────────────────────────

export const CATEGORY_ORDER: Category[] = [
  'Vuoto quantistico & riduzione massa',
  'Propulsione & antigravità',
  'Documenti PDF brevetti',
];

export function getPatent(id: string): Patent {
  return patents.find((p) => p.id === id) ?? patents[0];
}

export function getPart(patent: Patent, partId: string): Part | undefined {
  return patent.parts.find((p) => p.id === partId);
}

export function patentsByCategory(): { category: Category; items: Patent[] }[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    items: patents.filter((p) => p.category === category),
  })).filter((g) => g.items.length > 0);
}
