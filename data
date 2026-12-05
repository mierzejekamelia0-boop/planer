const DEFAULT_HABITS = [
  { id: 'h1', text: 'Wypić 2L wody w ciągu dnia', period: 'morning' },
  { id: 'h2', text: 'Kreatyna (5g) + suplementy', period: 'morning' },
  { id: 'h3', text: 'Trening dnia / Aktywność', period: 'morning', isWorkoutLink: true },
  { id: 'h4', text: '8 000 kroków lub 1h ruchu', period: 'morning' },
  { id: 'h5', text: 'Wcierka do skóry głowy + masaż', period: 'evening' },
  { id: 'h6', text: 'Pielęgnacja twarzy i olejek na końcówki', period: 'evening' },
  { id: 'h7', text: 'Jedwabny czepek przed snem', period: 'evening' }
];

const WORKOUT_PLAN = {
  1: {
    dayName: 'Pon',
    title: 'Poniedziałek: Pośladki i Nogi A',
    subtitle: 'Fokus na siłę i napięcie pośladków • Przerwy 90s',
    exercises: [
      { name: 'Hip Thrust (wypychanie bioder na ławce ze sztangą)', sets: 4, reps: '10–12 powt.', anim: 'hip', cue: 'Oprzyj łopatki o stabilną ławkę, podwiń miednicę u góry, zatrzymaj sztangę na 1 sekundę i mocno zepnij pośladki.' },
      { name: 'Rumuński Martwy Ciąg (RDL ze sztangą / hantlami)', sets: 3, reps: '10–12 powt.', anim: 'rdl', cue: 'Prowadź sztangę blisko nóg, trzymaj proste plecy i cofaj biodra maksymalnie w tył do uczucia rozciągania dwugłowych.' },
      { name: 'Przysiad bułgarski z hantlami na ławce', sets: 3, reps: '10 powt. / noga', anim: 'step', cue: 'Tylna stopa oparta o ławkę, tułów lekko pochylony w przód, schodzisz kontrolowanie w dół i wypychasz się z przedniej pięty.' },
      { name: 'Odwodzenie nogi na wyciągu dolnym / z gumą', sets: 3, reps: '15 powt. / strona', anim: 'cable', cue: 'Złap się ramy maszyny dla stabilizacji, nie kołysz biodrami, odwódź nogę płynnie w bok.' }
    ]
  },
  2: {
    dayName: 'Wt',
    title: 'Wtorek: Góra Ciała + Cardio',
    subtitle: 'Wzmocnienie pleców, barków i ramion + 20 min rowerka',
    exercises: [
      { name: 'Wiosłowanie hantlami w oparciu o ławkę', sets: 3, reps: '12 powt.', anim: 'rdl', cue: 'Plecy proste, łokcie prowadź blisko tułowia w stronę bioder, ściągając łopatki na górze ruchu.' },
      { name: 'Wyciskanie hantli nad głowę siedząc', sets: 3, reps: '10–12 powt.', anim: 'press', cue: 'Napnij brzuch, wyciskaj hantle płynnie w górę bez przeprostu w odcinku lędźwiowym.' },
      { name: 'Ściąganie drążka wyciągu górnego do klatki', sets: 3, reps: '12 powt.', anim: 'press', cue: 'Zablokuj uda pod wałkiem maszyny, ściągaj drążek do obojczyków prowadząc łokcie w dół.' },
      { name: 'Rower stacjonarny (Cardio)', sets: 1, reps: '20–30 min', anim: 'bike', cue: 'Utrzymuj stałą kadencję ok. 75–85 obr./min w komfortowym tempie tlenowym.' }
    ]
  },
  3: {
    dayName: 'Śr',
    title: 'Środa: Pośladki i Nogi B',
    subtitle: 'Szeroki rozstaw i wykroki • Przerwy 90s',
    exercises: [
      { name: 'Przysiad Sumo z hantlem / kettlem', sets: 4, reps: '12 powt.', anim: 'squat', cue: 'Szeroki rozstaw stóp, palce na zewnątrz. Schodź nisko, pilnując aby kolana szły w linii stóp.' },
      { name: 'Zakroki w tył z hantlami', sets: 3, reps: '10 powt. / noga', anim: 'squat', cue: 'Krok w tył z kontrolą, ciężar ciała utrzymuj na pięcie nogi wykrocznej.' },
      { name: 'Glute Bridge jednonóż na macie', sets: 3, reps: '12 powt. / noga', anim: 'hip', cue: 'Wypychaj biodra z jednej pięty, pilnując aby kolce biodrowe były na jednej wysokości.' },
      { name: 'Uginanie nóg na maszynie leżąc / z piłką', sets: 3, reps: '12–15 powt.', anim: 'crunch', cue: 'Pełne dopięcie dwugłowych uda i powolny powrót ciężaru.' }
    ]
  },
  4: {
    dayName: 'Czw',
    title: 'Czwartek: Cardio + Brzuch (Core)',
    subtitle: 'Spalanie na rowerku i stabilizacja mięśni głębokich',
    exercises: [
      { name: 'Rower stacjonarny / Marsz na bieżni pod górę', sets: 1, reps: '40–45 min', anim: 'bike', cue: 'Równe tempo przez całą sesję, nie opieraj całego ciężaru ciała na kierownicy.' },
      { name: 'Dead Bug (Martwy robak) na macie', sets: 3, reps: '12 powt. / strona', anim: 'crunch', cue: 'Wciśnij lędźwia mocno w matę. Prostuj przeciwległą rękę i nogę powoli na wydechu.' },
      { name: 'Plank (Deska na przedramionach)', sets: 3, reps: '45 sek.', anim: 'crunch', cue: 'Łokcie pod barkami, mocno spięty brzuch i pośladki, ciało w jednej prostej linii.' },
      { name: 'Spięcia brzucha (Crunches) na macie', sets: 3, reps: '15 powt.', anim: 'crunch', cue: 'Odrywaj łopatki od maty wydechem, wzrok skierowany ukośnie w sufit.' }
    ]
  },
  5: {
    dayName: 'Pt',
    title: 'Piątek: Pośladki i Nogi C',
    subtitle: 'Objętość i dopalenie pośladków • Przerwy 60–90s',
    exercises: [
      { name: 'Glute Bridge ze sztangą / hantlem (pauza 2s)', sets: 4, reps: '15 powt.', anim: 'hip', cue: 'Zatrzymaj ruch w najwyższym punkcie na pełne 2 sekundy maksymalnego spięcia.' },
      { name: 'Wejścia na podwyższenie (Step-Ups na skrzynię)', sets: 3, reps: '10 powt. / noga', anim: 'step', cue: 'Wychodź w górę wyłącznie siłą nogi postawionej na skrzyni, nie odbijaj się palcami z podłogi.' },
      { name: 'Rumuński Martwy Ciąg jednonóż z hantlem', sets: 3, reps: '10 powt. / noga', anim: 'rdl', cue: 'Biodra skierowane równolegle do podłogi, powolne zejście i dynamiczny powrót.' },
      { name: 'Odwodzenie na maszynie siedząc / Frog Pumps', sets: 3, reps: '20 powt.', anim: 'hip', cue: 'Stałe napięcie w mięśniach pośladkowych przez całą serię.' }
    ]
  },
  6: {
    dayName: 'Sob',
    title: 'Sobota: Góra Ciała + Wioślarz',
    subtitle: 'Kompleksowy trening wytrzymałościowo-siłowy na ergometrze',
    exercises: [
      { name: 'Ergometr wioślarski (Wioślarz)', sets: 1, reps: '20 min', anim: 'rower', cue: 'Sekwencja: 1) mocne odepchnięcie nogami, 2) lekkie odchylenie pleców, 3) przyciągnięcie rączki do mostka.' },
      { name: 'Przyciąganie uchwytu wyciągu dolnego siedząc', sets: 3, reps: '12–15 powt.', anim: 'rower', cue: 'Klatka piersiowa otwarta, ściągaj łopatki razem bez bujania tułowiem.' },
      { name: 'Wznosy hantli bokiem stojąc', sets: 3, reps: '15 powt.', anim: 'press', cue: 'Unosź łokcie do wysokości barków, kontroluj opuszczanie hantli.' },
      { name: 'Prostowanie ramion na wyciągu górnym (Triceps)', sets: 3, reps: '12 powt.', anim: 'cable', cue: 'Łokcie przyklejone do boków tułowia, pełny wyprost w dole ruchu.' }
    ]
  },
  0: {
    dayName: 'Nd',
    title: 'Niedziela: Regeneracja i Spacer 1h',
    subtitle: 'Aktywny odpoczynek na świeżym powietrzu',
    exercises: [
      { name: 'Spacer na świeżym powietrzu (60 min)', sets: 1, reps: '60 minut', anim: 'bike', cue: 'Żwawy, swobodny marsz. Włącz przycisk "60m" na minutniku poniżej, aby odliczać pełną godzinę.' },
      { name: 'Rozciąganie pośladków, dwugłowych i pleców na macie', sets: 1, reps: '10 minut', anim: 'crunch', cue: 'Głębokie, spokojne oddechy przeponowe w każdej pozycji rozciągającej.' }
    ]
  }
};

function getExerciseSVG(type) {
  const body = '#fb7185';
  const skin = '#fecdd3';
  const limb = '#f43f5e';
  const machine = '#475569';
  const metal = '#94a3b8';
  const plate = '#38bdf8';

  switch (type) {
    case 'hip':
      return `<svg viewBox="0 0 260 155" width="240" height="145">
        <line x1="15" y1="138" x2="245" y2="138" stroke="#334155" stroke-width="3"/>
        <rect x="28" y="84" width="46" height="14" rx="4" fill="${machine}"/>
        <rect x="34" y="98" width="8" height="40" fill="#334155"/>
        <rect x="60" y="98" width="8" height="40" fill="#334155"/>
        <line x1="145" y1="92" x2="162" y2="134" stroke="${limb}" stroke-width="10" stroke-linecap="round"/>
        <rect x="156" y="130" width="22" height="8" rx="4" fill="#f8fafc"/>
        <g class="k-hip-torso">
          <line x1="68" y1="86" x2="118" y2="90" stroke="${body}" stroke-width="14" stroke-linecap="round"/>
          <circle cx="52" cy="76" r="10" fill="${skin}"/>
          <path d="M42 74 Q45 62 58 66" stroke="#e11d48" stroke-width="4" fill="none"/>
          <line x1="118" y1="90" x2="145" y2="92" stroke="${body}" stroke-width="11" stroke-linecap="round"/>
          <circle cx="116" cy="82" r="16" fill="none" stroke="${plate}" stroke-width="5"/>
          <circle cx="116" cy="82" r="5" fill="${metal}"/>
          <line x1="78" y1="86" x2="112" y2="82" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
        </g>
        <text x="188" y="24" fill="#64748b" font-size="10" font-weight="700">ŁAWKA + SZTANGA</text>
      </svg>`;
    case 'rower':
      return `<svg viewBox="0 0 260 155" width="240" height="145">
        <line x1="15" y1="138" x2="245" y2="138" stroke="#334155" stroke-width="3"/>
        <rect x="65" y="116" width="155" height="7" rx="3" fill="${metal}"/>
        <polygon points="75,123 65,138 82,138" fill="${machine}"/>
        <polygon points="205,123 198,138 215,138" fill="${machine}"/>
        <circle cx="65" cy="105" r="22" fill="#1e293b" stroke="${plate}" stroke-width="4"/>
        <g class="k-wheel">
          <line x1="65" y1="85" x2="65" y2="125" stroke="${plate}" stroke-width="2"/>
          <line x1="45" y1="105" x2="85" y2="105" stroke="${plate}" stroke-width="2"/>
        </g>
        <line x1="74" y1="86" x2="86" y2="62" stroke="${metal}" stroke-width="4"/>
        <rect x="80" y="52" width="16" height="12" rx="2" fill="${plate}"/>
        <line x1="96" y1="116" x2="108" y2="96" stroke="${machine}" stroke-width="6" stroke-linecap="round"/>
        <g class="k-row-seat">
          <rect x="132" y="109" width="24" height="7" rx="3" fill="${plate}"/>
          <polyline points="142,108 118,86 102,102" fill="none" stroke="${limb}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="144" y1="106" x2="154" y2="64" stroke="${body}" stroke-width="13" stroke-linecap="round"/>
          <circle cx="154" cy="48" r="10" fill="${skin}"/>
          <g class="k-row-arm">
            <line x1="150" y1="72" x2="115" y2="76" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
            <line x1="86" y1="92" x2="115" y2="76" stroke="#f8fafc" stroke-width="2" stroke-dasharray="3,2"/>
          </g>
        </g>
        <text x="155" y="24" fill="#64748b" font-size="10" font-weight="700">ERGOMETR WIOŚLARSKI</text>
      </svg>`;
    case 'bike':
      return `<svg viewBox="0 0 260 155" width="240" height="145">
        <line x1="25" y1="138" x2="235" y2="138" stroke="#334155" stroke-width="3"/>
        <rect x="65" y="130" width="130" height="8" rx="4" fill="${machine}"/>
        <line x1="90" y1="130" x2="115" y2="82" stroke="${metal}" stroke-width="6"/>
        <line x1="170" y1="130" x2="155" y2="72" stroke="${metal}" stroke-width="6"/>
        <line x1="108" y1="95" x2="160" y2="95" stroke="${metal}" stroke-width="6"/>
        <circle cx="172" cy="112" r="18" fill="#1e293b" stroke="${plate}" stroke-width="4"/>
        <rect x="102" y="76" width="24" height="7" rx="3" fill="${plate}"/>
        <path d="M150 72 L162 56 L174 58" stroke="${plate}" stroke-width="5" fill="none" stroke-linecap="round"/>
        <line x1="114" y1="74" x2="136" y2="44" stroke="${body}" stroke-width="13" stroke-linecap="round"/>
        <circle cx="142" cy="30" r="9" fill="${skin}"/>
        <line x1="136" y1="48" x2="166" y2="57" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
        <g class="k-bike-pedal">
          <circle cx="125" cy="112" r="9" fill="none" stroke="${plate}" stroke-width="3"/>
          <line x1="125" y1="112" x2="136" y2="112" stroke="#f8fafc" stroke-width="4"/>
        </g>
        <polyline points="114,76 132,94 128,112" fill="none" stroke="${limb}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="165" y="22" fill="#64748b" font-size="10" font-weight="700">ROWER STACJONARNY</text>
      </svg>`;
    case 'squat':
      return `<svg viewBox="0 0 260 155" width="240" height="145">
        <line x1="35" y1="138" x2="225" y2="138" stroke="#334155" stroke-width="3"/>
        <line x1="100" y1="112" x2="92" y2="136" stroke="${limb}" stroke-width="10" stroke-linecap="round"/>
        <line x1="160" y1="112" x2="168" y2="136" stroke="${limb}" stroke-width="10" stroke-linecap="round"/>
        <g class="k-squat-upper">
          <line x1="130" y1="88" x2="100" y2="112" stroke="${limb}" stroke-width="11" stroke-linecap="round"/>
          <line x1="130" y1="88" x2="160" y2="112" stroke="${limb}" stroke-width="11" stroke-linecap="round"/>
          <line x1="130" y1="42" x2="130" y2="88" stroke="${body}" stroke-width="15" stroke-linecap="round"/>
          <circle cx="130" cy="26" r="10" fill="${skin}"/>
          <line x1="120" y1="48" x2="130" y2="84" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
          <line x1="140" y1="48" x2="130" y2="84" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
          <circle cx="130" cy="94" r="10" fill="${plate}"/>
          <path d="M124 86 A6 6 0 0 1 136 86" stroke="${metal}" stroke-width="3" fill="none"/>
        </g>
        <text x="172" y="24" fill="#64748b" font-size="10" font-weight="700">KETTLEBELL / HANTEL</text>
      </svg>`;
    case 'rdl':
      return `<svg viewBox="0 0 260 155" width="240" height="145">
        <line x1="35" y1="138" x2="225" y2="138" stroke="#334155" stroke-width="3"/>
        <line x1="115" y1="92" x2="115" y2="136" stroke="${limb}" stroke-width="11" stroke-linecap="round"/>
        <rect x="110" y="131" width="22" height="7" rx="3" fill="#f8fafc"/>
        <g class="k-rdl-torso">
          <line x1="115" y1="42" x2="115" y2="92" stroke="${body}" stroke-width="14" stroke-linecap="round"/>
          <circle cx="115" cy="26" r="10" fill="${skin}"/>
          <line x1="115" y1="48" x2="132" y2="94" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
          <circle cx="132" cy="98" r="15" fill="none" stroke="${plate}" stroke-width="5"/>
          <circle cx="132" cy="98" r="4" fill="${metal}"/>
        </g>
        <text x="180" y="24" fill="#64748b" font-size="10" font-weight="700">SZTANGA / HANTLE</text>
      </svg>`;
    case 'step':
      return `<svg viewBox="0 0 260 155" width="240" height="145">
        <line x1="25" y1="138" x2="235" y2="138" stroke="#334155" stroke-width="3"/>
        <rect x="135" y="96" width="58" height="42" rx="4" fill="${machine}" stroke="${plate}" stroke-width="2"/>
        <text x="148" y="121" fill="${plate}" font-size="10" font-weight="800">BOX 40cm</text>
        <g class="k-step">
          <line x1="110" y1="54" x2="110" y2="94" stroke="${body}" stroke-width="13" stroke-linecap="round"/>
          <circle cx="110" cy="38" r="9" fill="${skin}"/>
          <polyline points="110,94 128,96 142,96" fill="none" stroke="${limb}" stroke-width="9" stroke-linecap="round"/>
          <line x1="110" y1="94" x2="104" y2="135" stroke="${limb}" stroke-width="9" stroke-linecap="round"/>
          <line x1="110" y1="60" x2="110" y2="92" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
          <rect x="102" y="90" width="16" height="6" rx="2" fill="${plate}"/>
        </g>
        <text x="25" y="24" fill="#64748b" font-size="10" font-weight="700">SKRZYNIA + HANTLE</text>
      </svg>`;
    case 'cable':
      return `<svg viewBox="0 0 260 155" width="240" height="145">
        <line x1="25" y1="138" x2="235" y2="138" stroke="#334155" stroke-width="3"/>
        <rect x="45" y="20" width="14" height="118" fill="${machine}"/>
        <rect x="40" y="65" width="24" height="45" rx="2" fill="${plate}"/>
        <line x1="40" y1="75" x2="64" y2="75" stroke="#0f172a" stroke-width="2"/>
        <line x1="40" y1="85" x2="64" y2="85" stroke="#0f172a" stroke-width="2"/>
        <line x1="40" y1="95" x2="64" y2="95" stroke="#0f172a" stroke-width="2"/>
        <line x1="125" y1="44" x2="125" y2="90" stroke="${body}" stroke-width="14" stroke-linecap="round"/>
        <circle cx="125" cy="28" r="10" fill="${skin}"/>
        <line x1="120" y1="90" x2="118" y2="136" stroke="${limb}" stroke-width="10" stroke-linecap="round"/>
        <g class="k-row-arm">
          <line x1="130" y1="90" x2="155" y2="128" stroke="${limb}" stroke-width="10" stroke-linecap="round"/>
          <line x1="59" y1="126" x2="155" y2="126" stroke="#f8fafc" stroke-width="2" stroke-dasharray="4,2"/>
        </g>
        <text x="165" y="24" fill="#64748b" font-size="10" font-weight="700">WYCIĄG ZE STOSEM</text>
      </svg>`;
    case 'press':
      return `<svg viewBox="0 0 260 155" width="240" height="145">
        <line x1="35" y1="138" x2="225" y2="138" stroke="#334155" stroke-width="3"/>
        <rect x="112" y="65" width="10" height="73" rx="3" fill="${machine}"/>
        <rect x="115" y="105" width="35" height="9" rx="3" fill="${machine}"/>
        <line x1="128" y1="62" x2="128" y2="104" stroke="${body}" stroke-width="14" stroke-linecap="round"/>
        <circle cx="132" cy="46" r="10" fill="${skin}"/>
        <polyline points="128,104 152,104 156,136" fill="none" stroke="${limb}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="k-press">
          <line x1="130" y1="68" x2="130" y2="38" stroke="${skin}" stroke-width="7" stroke-linecap="round"/>
          <rect x="116" y="32" width="28" height="8" rx="3" fill="${plate}"/>
        </g>
        <text x="172" y="24" fill="#64748b" font-size="10" font-weight="700">ŁAWKA + HANTLE</text>
      </svg>`;
    default:
      return `<svg viewBox="0 0 260 155" width="240" height="145">
        <rect x="35" y="128" width="190" height="8" rx="4" fill="${plate}"/>
        <polyline points="125,124 162,92 192,126" fill="none" stroke="${limb}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="k-crunch">
          <line x1="72" y1="124" x2="125" y2="124" stroke="${body}" stroke-width="14" stroke-linecap="round"/>
          <circle cx="56" cy="118" r="10" fill="${skin}"/>
          <line x1="88" y1="120" x2="112" y2="106" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
        </g>
        <text x="165" y="24" fill="#64748b" font-size="10" font-weight="700">MATA TRENINGOWA</text>
      </svg>`;
  }
}
