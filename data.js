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
