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
  /**
   * Paragrafo descrittivo a doppio registro: prima frase accessibile a chi non
   * è esperto, poi i dettagli tecnici rivendicati. Tono neutro, mai presentato
   * come fisica dimostrata. Niente em-dash (regola EXTERNAL-RULES §1).
   */
  abstract: string;
  parts: Part[];
};

export const patents: Patent[] = [
  // ── Categoria 1 — Vuoto quantistico & riduzione massa ──
  {
    id: 'US10144532B2',
    title: 'Velivolo con dispositivo di riduzione della massa inerziale',
    category: 'Vuoto quantistico & riduzione massa',
    sourceUrl: 'https://patents.google.com/patent/US10144532B2/en',
    abstract:
      'Brevetto depositato dalla US Navy (autore S. C. Pais, concesso nel 2018). In parole semplici: descrive un veicolo che diventerebbe "più leggero da accelerare" riducendo la propria massa inerziale, cioè la resistenza che ogni oggetto oppone ai cambi di velocità. Per il lettore tecnico: lo scafo conico è una cavità risonante a doppia parete; emettitori a microonde fanno vibrare le pareti ad alta frequenza e, secondo le rivendicazioni, la rotazione accelerata di queste cariche polarizzerebbe il vuoto quantistico circostante, creando attorno al mezzo uno strato di plasma che lo "disaccoppia" dal campo inerziale. Nessuna verifica sperimentale indipendente è documentata: la comunità scientifica considera l\'effetto non dimostrato.',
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
    abstract:
      'Domanda di brevetto della famiglia Pais / US Navy. In termini semplici: un guscio metallico cavo (a sfera o a disco) viene caricato elettricamente, messo in rotazione e fatto vibrare; secondo l\'autore questa combinazione genererebbe campi elettromagnetici di intensità straordinaria. Per chi è del mestiere: il guscio è una cavità risonante a doppia parete con ceramiche piezoelettriche PZT annegate nello spessore, eccitate a frequenze radio; l\'interno è riempito di gas SF6 a circa 20 bar per tenuta dielettrica, e la catena di alimentazione prevede un generatore elettrostatico tipo Pelletron. Il documento rivendica applicazioni che vanno dalla schermatura alla propulsione, senza dati sperimentali pubblicati.',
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
    abstract:
      'Variante "a triangolo" del velivolo Pais a riduzione di massa inerziale. Per il lettore non tecnico: un mezzo a pianta triangolare piatta, simile ai famosi avvistamenti "TR-3B", che secondo il testo volerebbe riducendo la propria inerzia invece di spingere aria o espellere gas. Per il lettore tecnico: tra la parete esterna carica e una parete interna isolata corre una cavità anulare riempita di xeno che entra in regime di plasma; array di emettitori a microonde concentrati ai tre vertici modulano il campo, e un frustum conico rotante sul muso completa la configurazione. Le figure sono dichiaratamente schematiche e il principio fisico invocato resta privo di conferme sperimentali.',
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
    abstract:
      'Brevetto britannico degli anni Settanta (E. J. C. Rickman), famiglia dei propulsori giroscopici alla Laithwaite. Idea di base, spiegata semplice: far girare velocemente dei dischi pesanti montati storti su un albero rotante e ricavarne una spinta verso l\'alto senza espellere nulla. In termini tecnici: due volani controrotanti sono calettati su sub-assi inclinati in direzioni opposte rispetto all\'albero verticale, e il testo sostiene che la precessione giroscopica produrrebbe una forza netta. La meccanica classica esclude che un sistema isolato generi spinta senza scambiare quantità di moto: l\'ufficio brevetti classifica infatti il documento tra i presunti moti perpetui (classe F03G 7/125).',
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
    abstract:
      'Brevetto concesso nel 1999 a B. Bushman (all\'epoca in Lockheed Martin). Detto in parole povere: cinque magneti permanenti vengono disposti a croce con i poli uguali rivolti verso il centro, così che il campo, non potendo richiudersi comodamente, verrebbe "spremuto" fuori in un fascio lungo e stretto, come un getto magnetico. Per il lettore tecnico: magneti cilindrici al neodimio con foro assiale formano due coppie contrapposte sugli assi Y e Z più un quinto magnete non opposto sull\'asse X; il documento rivendica un flusso collimato simile a quello di un monopolo esteso per oltre un metro e amplificabile con bobine. Il magnetismo classico non prevede monopoli: l\'interpretazione resta quella dell\'autore.',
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
    abstract:
      'Brevetto del 1998 su un sistema attivo di riduzione della resistenza aerodinamica. Versione semplice: un aereo dall\'aspetto convenzionale irradia microonde davanti a sé per scaldare e rarefare l\'aria, creando una "bolla" in cui il velivolo scivola con meno attrito, un po\' come muoversi nell\'acqua già smossa. Versione tecnica: gyrotron a onda continua alloggiati nei motori alimentano antenne e radome sui bordi d\'attacco e d\'uscita delle ali; l\'aria ionizzata forma un plasma debole e un sottosistema magnetico, con bobine nelle ali, devia gli ioni dalle superfici per ridurre ulteriormente l\'attrito viscoso. Il concetto è affine alle ricerche reali su plasma e ipersonica, ma il brevetto non riporta prove in volo.',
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
    abstract:
      'Brevetto concesso nel 2021 su strutture "più leggere dell\'aria" senza gas di sollevamento. L\'idea, spiegata semplice: un pallone galleggia perché contiene gas più leggero dell\'aria; qui invece si propone un anello cavo svuotato quasi del tutto, perché il vuoto pesa ancora meno dell\'elio. La sfida, ben nota agli ingegneri, è che un guscio abbastanza leggero tende a implodere sotto la pressione atmosferica: il testo propone una scocca toroidale a parete sottile, geometria che distribuisce bene i carichi di compressione, con pompe da vuoto per regolare la spinta, pannelli solari sul dorso, eliche perimetrali per il moto orizzontale e un modulo di carico utile sospeso al centro dell\'anello.',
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
    abstract:
      'Domanda di brevetto di G. Gochnour (2006) per un velivolo a forma di disco. In sintesi per tutti: un "disco volante" classico che, secondo l\'autore, genererebbe energia con reazioni di fusione nucleare a bordo e si muoverebbe espellendo e orientando vortici di plasma. Per il lettore tecnico: il documento descrive uno scafo lenticolare ferromagnetico a doppia calotta che si magnetizza come un elettromagnete, una camera centrale dove idrogeno e boro-11 verrebbero portati a fusione aneutronica, elettrodi di uscita sul tetto con un cono centrale sormontato da una sfera, e un anello equatoriale di circa 32 pale con ugelli che dirige i flussi. La fusione boro-idrogeno controllata e compatta resta oggi irrealizzata: le rivendicazioni vanno lette come speculative.',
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
    abstract:
      'Domanda di brevetto di J. Q. St. Clair (2006), autore noto per decine di depositi su propulsioni non convenzionali. Spiegazione semplice: un triangolo piatto i cui tre angoli vengono caricati ad altissima tensione, due positivi dietro e uno negativo davanti; la differenza di campo elettrico attorno agli spigoli dovrebbe, secondo il testo, trascinare il mezzo in avanti. Per il lettore tecnico: gli angoli sono coppie di piastre di rame che formano spigoli verticali netti, i lati ospitano antenne a fessura e sul fondo compaiono una parabola centrale e tre emisferi di controllo; la spinta rivendicata deriverebbe dal gradiente del campo elettrostatico sul plasma d\'aria. Un campo statico su un veicolo isolato non produce spinta netta nota: il principio non è riconosciuto dalla fisica.',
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
    abstract:
      'Unico brevetto della raccolta basato su ingegneria pienamente consolidata (Lockheed, anni Novanta). In parole semplici: un aereo fatto di tante facce piatte, come un diamante tagliato, riflette il segnale radar in poche direzioni precise invece che verso chi lo cerca, diventando quasi invisibile agli strumenti. Per il lettore tecnico: è la filosofia del faceting resa celebre dall\'F-117, con bordi allineati su pochi angoli condivisi (planform alignment) per concentrare i ritorni radar, rivestimenti radar-assorbenti (RAM), prese d\'aria schermate da griglie e ugelli a fessura piatta che abbattono la firma infrarossa. Qui niente fisica speculativa: solo gestione della sezione radar equivalente.',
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
    abstract:
      'Domanda di brevetto del 2021 il cui titolo promette "anti-gravità", ma le figure mostrano un apparato interamente meccanico. Versione per tutti: un corpo centrale in orbita estende e ritrae due masse uguali alle estremità di lunghi bracci, come un equilibrista che allunga il bilanciere, e così facendo modificherebbe la propria traiettoria senza espellere propellente. Versione tecnica: un hub con pulegge, cuscinetti e avvolgitori gestisce cavi o bracci telescopici e a forbice che dispiegano le masse lungo un unico asse; il principio richiama lo sfruttamento del gradiente gravitazionale dei tether orbitali, ma il testo rivendica effetti ben oltre quelli riconosciuti a queste tecniche.',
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
