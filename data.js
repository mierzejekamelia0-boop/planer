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
      { 
        name: 'Hip Thrust (wypychanie bioder na ławce ze sztangą)', 
        sets: 4, 
        reps: '10–12 powt.', 
        hasWeight: true,
        img: 'hip_3d.jpg',
        target: 'm. pośladkowy wielki (Gluteus Maximus), dwugłowy uda, m. brzucha',
        angle: 'Kąt 90° w kolanach w fazie skurczu',
        cue: 'Oprzyj łopatki o ławkę, podwiń miednicę u góry, zatrzymaj sztangę na 1 sekundę i mocno zepnij pośladki.',
        steps: [
          'Oprzyj <b>dolną krawędź łopatek</b> o krawędź stabilnej ławki.',
          'Umieść sztangę z gąbką <b>dokładnie na zgięciu bioder</b> i stabilizuj ją dłońmi.',
          'Ustaw stopy płasko na ziemi, tak aby w najwyższym punkcie piszczele były pionowo.',
          'Wyciśnij biodra dynamicznie w górę, pchając mocno <b>przez pięty</b>.',
          'W górnym punkcie podwiń miednicę, mocno zepnij pośladki i zatrzymaj ruch na 1s.',
          'Opuść biodra powolnym, kontrolowanym ruchem w dół.'
        ]
      },
      { 
        name: 'Rumuński Martwy Ciąg (RDL ze sztangą / hantlami)', 
        sets: 3, 
        reps: '10–12 powt.', 
        hasWeight: true,
        img: 'rdl_3d.jpg',
        target: 'grupa kulszowo-goleniowa (tył uda), m. pośladkowe, prostownik grzbietu',
        angle: 'Płaskie, naturalne krzywizny kręgosłupa, lekko ugięte kolana',
        cue: 'Prowadź sztangę blisko nóg, trzymaj proste plecy i cofaj biodra maksymalnie w tył do uczucia rozciągania dwugłowych.',
        steps: [
          'Złap gryf/hantle na szerokość barków, stań prosto i lekko ugnij kolana.',
          'Zacznij ruch od <b>cofania bioder w tył</b>, trzymając ciężar blisko ciała.',
          'Obniżaj sztangę wzdłuż uda i piszczeli, utrzymując <b>płaski grzbiet</b>.',
          'Zatrzymaj ruch, gdy poczujesz silne rozciąganie z tyłu uda.',
          'Wróć w górę przez pchanie bioder do przodu i mocne spięcie pośladków.'
        ]
      },
      { 
        name: 'Przysiad bułgarski z hantlami na ławce', 
        sets: 3, 
        reps: '10 powt. / noga', 
        hasWeight: true,
        img: 'bulgarian_3d.jpg',
        target: 'm. czworogłowy uda, m. pośladkowy wielki i średni',
        angle: 'Lekkie pochylenie tułowia (fokus na pośladek), kąt ok. 90° w stawie kolanowym',
        cue: 'Tylna stopa oparta o ławkę, tułów lekko pochylony w przód, schodzisz kontrolowanie w dół i wypychasz się z przedniej pięty.',
        steps: [
          'Oprzyj palce lub grzbiet jednej stopy na stabilnej ławce za Tobą.',
          'Zrób krok w przód drugą nogą, łapiąc hantle w dłonie.',
          'Schodź powoli w dół, aż kolano tylnej nogi znajdzie się tuż nad ziemią.',
          'Utrzymuj przednie kolano w linii ze stopą (nie pozwól mu uciekać do środka).',
          'Wypychaj się mocno w górę <b>z pięty przedniej nogi</b>.'
        ]
      },
      { 
        name: 'Odwodzenie nogi na wyciągu dolnym / z gumą', 
        sets: 3, 
        reps: '15 powt. / strona', 
        hasWeight: true,
        img: 'kickback_3d.jpg',
        target: 'm. pośladkowy średni i mały, m. naprężacz powięzi szerokiej',
        angle: 'Tors stabilny (brak ruchów lędźwiowych), biodra równoległe',
        cue: 'Złap się ramy maszyny dla stabilizacji, nie kołysz biodrami, odwódź nogę płynnie w bok.',
        steps: [
          'Złap ramię maszyny lub poręcz dla uzyskania pełnej stabilizacji.',
          'Załóż opaskę wyciągu na kostkę nogi pracującej.',
          'Wykonaj płynny ruch odwodzenia nogi w bok/tył, inicjując go z pośladka.',
          'Trzymaj stopę lekko zadartą w górę, nie rotuj bioder.',
          'Powoli wracaj do pozycji wyjściowej, przeciwdziałając oporowi.'
        ]
      }
    ]
  },
  2: {
    dayName: 'Wt',
    title: 'Wtorek: Góra Ciała + Cardio',
    subtitle: 'Wzmocnienie pleców, barków i ramion + 20 min rowerka',
    exercises: [
      { name: 'Wiosłowanie hantlami w oparciu o ławkę', sets: 3, reps: '12 powt.', hasWeight: true, img: 'row_3d.jpg', target: 'm. najszerszy grzbietu, czworoboczny, obły większy', angle: 'Płaskie plecy, łokcie blisko ciała', cue: 'Plecy proste, łokcie prowadź blisko tułowia w stronę bioder, ściągając łopatki na górze ruchu.', steps: [] },
      { name: 'Wyciskanie hantli nad głowę siedząc', sets: 3, reps: '10–12 powt.', hasWeight: true, img: 'press_3d.jpg', target: 'm. naramienny (przód i bok), trójgłowy ramienia', angle: 'Stabilny kręgosłup, lekki kąt rąk', cue: 'Napnij brzuch, wyciskaj hantle płynnie w górę bez przeprostu w odcinku lędźwiowym.', steps: [] },
      { name: 'Ściąganie drążka wyciągu górnego do klatki', sets: 3, reps: '12 powt.', hasWeight: true, img: 'lat_3d.jpg', target: 'm. najszerszy grzbietu, dwugłowy ramienia', angle: 'Lekkie odchylenie w tył', cue: 'Zablokuj uda pod wałkiem maszyny, ściągaj drążek do obojczyków prowadząc łokcie w dół.', steps: [] },
      { name: 'Rower stacjonarny (Cardio)', sets: 1, reps: '20–30 min', hasWeight: false, img: 'bike_3d.jpg', target: 'Wydolność tlenowa, m. czworogłowy', angle: '75-85 RPM', cue: 'Utrzymuj stałą kadencję ok. 75–85 obr./min w komfortowym tempie tlenowym.', steps: [] }
    ]
  },
  3: {
    dayName: 'Śr',
    title: 'Środa: Pośladki i Nogi B',
    subtitle: 'Szeroki rozstaw i wykroki • Przerwy 90s',
    exercises: [
      { name: 'Przysiad Sumo z hantlem / kettlem', sets: 4, reps: '12 powt.', hasWeight: true, img: 'sumosquat_3d.jpg', target: 'm. pośladkowe, przywodziciele, m. czworogłowe', angle: 'Szeroki rozstaw, kolana zewn.', cue: 'Szeroki rozstaw stóp, palce na zewnątrz. Schodź nisko, pilnując aby kolana szły w linii stóp.', steps: [] },
      { name: 'Zakroki w tył z hantlami', sets: 3, reps: '10 powt. / noga', hasWeight: true, img: 'lunge_3d.jpg', target: 'm. pośladkowy wielki, m. czworogłowy uda', angle: '90° przednie i tylne kolano', cue: 'Krok w tył z kontrolą, ciężar ciała utrzymuj na pięcie nogi wykrocznej.', steps: [] },
      { name: 'Glute Bridge jednonóż na macie', sets: 3, reps: '12 powt. / noga', hasWeight: false, img: 'bridge_single_3d.jpg', target: 'm. pośladkowy wielki, dwugłowy uda', angle: 'Stabilne biodra, prosta linia', cue: 'Wypychaj biodra z jednej pięty, pilnując aby kolce biodrowe były na jednej wysokości.', steps: [] },
      { name: 'Uginanie nóg na maszynie leżąc / z piłką', sets: 3, reps: '12–15 powt.', hasWeight: true, img: 'curl_3d.jpg', target: 'm. dwugłowy, półścięgnisty, półbłoniasty', angle: 'Kontrola powrotu', cue: 'Pełne dopięcie dwugłowych uda i powolny powrót ciężaru.', steps: [] }
    ]
  },
  4: {
    dayName: 'Czw',
    title: 'Czwartek: Cardio + Brzuch (Core)',
    subtitle: 'Spalanie na rowerku i stabilizacja mięśni głębokich',
    exercises: [
      { name: 'Rower stacjonarny / Marsz na bieżni pod górę', sets: 1, reps: '40–45 min', hasWeight: false, img: 'bike_3d.jpg', target: 'M. sercowy, tlenowa wytrzymałość', angle: 'Bezpieczne plecy', cue: 'Równe tempo przez całą sesję, nie opieraj całego ciężaru ciała na kierownicy.', steps: [] },
      { name: 'Dead Bug (Martwy robak) na macie', sets: 3, reps: '12 powt. / strona', hasWeight: false, img: 'deadbug_3d.jpg', target: 'm. poprzeczny brzucha, skośne brzucha', angle: 'Wciśnięty odcinek lędźwiowy', cue: 'Wciśnij lędźwia mocno w matę. Prostuj przeciwległą rękę i nogę powoli na wydechu.', steps: [] },
      { name: 'Plank (Deska na przedramionach)', sets: 3, reps: '45 sek.', hasWeight: false, img: 'plank_3d.jpg', target: 'Core, m. prosty i poprzeczny, naramienne', angle: 'Linia barki-biodra-kostki', cue: 'Łokcie pod barkami, mocno spięty brzuch i pośladki, ciało w jednej prostej linii.', steps: [] },
      { name: 'Spięcia brzucha (Crunches) na macie', sets: 3, reps: '15 powt.', hasWeight: false, img: 'crunches_3d.jpg', target: 'm. prosty brzucha', angle: 'Zgięcie w klatce piersiowej', cue: 'Odrywaj łopatki od maty wydechem, wzrok skierowany ukośnie w sufit.', steps: [] }
    ]
  },
  5: {
    dayName: 'Pt',
    title: 'Piątek: Pośladki i Nogi C',
    subtitle: 'Objętość i dopalenie pośladków • Przerwy 60–90s',
    exercises: [
      { name: 'Glute Bridge ze sztangą / hantlem (pauza 2s)', sets: 4, reps: '15 powt.', hasWeight: true, img: 'bridge_barbell_3d.jpg', target: 'm. pośladkowy wielki', angle: 'Pauza 2 sekundy w spięciu', cue: 'Zatrzymaj ruch w najwyższym punkcie na pełne 2 sekundy maksymalnego spięcia.', steps: [] },
      { name: 'Wejścia na podwyższenie (Step-Ups na skrzynię)', sets: 3, reps: '10 powt. / noga', hasWeight: true, img: 'stepup_3d.jpg', target: 'm. pośladkowy wielki, m. czworogłowy', angle: 'Praca jednej nogi', cue: 'Wychodź w górę wyłącznie siłą nogi postawionej na skrzyni, nie odbijaj się palcami z podłogi.', steps: [] },
      { name: 'Rumuński Martwy Ciąg jednonóż z hantlem', sets: 3, reps: '10 powt. / noga', hasWeight: true, img: 'singlerdl_3d.jpg', target: 'm. pośladkowe, tył uda, m. stabilizujące core', angle: 'Równoległe kolce biodrowe', cue: 'Biodra skierowane równolegle do podłogi, powolne zejście i dynamiczny powrót.', steps: [] },
      { name: 'Odwodzenie na maszynie siedząc / Frog Pumps', sets: 3, reps: '20 powt.', hasWeight: true, img: 'abductor_3d.jpg', target: 'm. pośladkowy średni i mały', angle: 'Stałe, kontrolowane napięcie', cue: 'Stałe napięcie w mięśniach pośladkowych przez całą serię.', steps: [] }
    ]
  },
  6: {
    dayName: 'Sob',
    title: 'Sobota: Góra Ciała + Wioślarz',
    subtitle: 'Kompleksowy trening wytrzymałościowo-siłowy na ergometrze',
    exercises: [
      { name: 'Ergometr wioślarski (Wioślarz)', sets: 1, reps: '20 min', hasWeight: false, img: 'rowing_3d.jpg', target: 'Plecy, barki, ramiona, nogi, układ krążenia', angle: 'Sekwencja NOGI-BIODRA-RĘCE', cue: 'Sekwencja: 1) mocne odepchnięcie nogami, 2) lekkie odchylenie pleców, 3) przyciągnięcie rączki do mostka.', steps: [] },
      { name: 'Przyciąganie uchwytu wyciągu dolnego siedząc', sets: 3, reps: '12–15 powt.', hasWeight: true, img: 'seatedrow_3d.jpg', target: 'm. najszerszy grzbietu, czworoboczny', angle: 'Klatka do przodu', cue: 'Klatka piersiowa otwarta, ściągaj łopatki razem bez bujania tułowiem.', steps: [] },
      { name: 'Wznosy hantli bokiem stojąc', sets: 3, reps: '15 powt.', hasWeight: true, img: 'lateral_3d.jpg', target: 'm. naramienny (część boczna)', angle: 'Lekko ugięte łokcie, ruch do linii barków', cue: 'Unosź łokcie do wysokości barków, kontroluj opuszczanie hantli.', steps: [] },
      { name: 'Prostowanie ramion na wyciągu górnym (Triceps)', sets: 3, reps: '12 powt.', hasWeight: true, img: 'pushdown_3d.jpg', target: 'm. trójgłowy ramienia (triceps)', angle: 'Zablokowane łokcie', cue: 'Łokcie przyklejone do boków tułowia, pełny wyprost w dole ruchu.', steps: [] }
    ]
  },
  0: {
    dayName: 'Nd',
    title: 'Niedziela: Regeneracja i Spacer 1h',
    subtitle: 'Aktywny odprężenie na świeżym powietrzu',
    exercises: [
      { name: 'Spacer na świeżym powietrzu (60 min)', sets: 1, reps: '60 minut', hasWeight: false, img: 'walk_3d.jpg', target: 'Wymiana tlenowa, regeneracja układu ruchu', angle: 'Naturalny, żwawy marsz', cue: 'Żwawy, swobodny marsz. Włącz przycisk "60m" na minutniku poniżej, aby odliczać pełną godzinę.', steps: [] },
      { name: 'Rozciąganie pośladków, dwugłowych i pleców na macie', sets: 1, reps: '10 minut', hasWeight: false, img: 'stretch_3d.jpg', target: 'Powięź, mobilność stawowa, obniżenie stresu', angle: 'Głęboki oddech', cue: 'Głębokie, spokojne oddechy przeponowe w każdej pozycji rozciągającej.', steps: [] }
    ]
  }
};
