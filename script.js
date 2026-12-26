(function () {
  "use strict";

  function C(row) {
    return {
      id: row[0],
      pl: row[1],
      en: row[2],
      alias: row[3],
      region: row[4],
      plugs: row[5],
      volts: row[6],
      hz: row[7],
      kind: row[8],
      c: row[9],
      ef: row[10],
      adapter: row[11],
      note: row[12]
    };
  }

  const COUNTRIES = [
    C(["pl", "Polska", "Poland", "poland", "eu", "C, E", "230 V", "50 Hz", "high", "ok", "ok", "typ E", ""]),
    C(["de", "Niemcy", "Germany", "germany deutschland", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["fr", "Francja", "France", "france", "eu", "C, E", "230 V", "50 Hz", "high", "ok", "ok", "typ E", ""]),
    C(["es", "Hiszpania", "Spain", "spain espana", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["it", "Włochy", "Italy", "italy italia", "eu", "C, F, L", "230 V", "50 Hz", "high", "ok", "maybe", "typ L albo F", "Część gniazd to typ L, trzy bolce w linii. Europlug zwykle wchodzi, gruba wtyczka nie w każde."]),
    C(["gb", "Wielka Brytania", "United Kingdom", "uk anglia angielia england britain szkocja wales", "eu", "G", "230 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["ie", "Irlandia", "Ireland", "ireland eire", "eu", "G", "230 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["pt", "Portugalia", "Portugal", "portugal", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["nl", "Holandia", "Netherlands", "netherlands niderlandy holland", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["be", "Belgia", "Belgium", "belgium", "eu", "C, E", "230 V", "50 Hz", "high", "ok", "ok", "typ E", ""]),
    C(["lu", "Luksemburg", "Luxembourg", "luxembourg", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["at", "Austria", "Austria", "austria", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["ch", "Szwajcaria", "Switzerland", "switzerland schweiz", "eu", "C, J", "230 V", "50 Hz", "high", "ok", "no", "typ J", "Europlug wchodzi. Uziemiona wtyczka E/F nie mieści się w typie J."]),
    C(["li", "Liechtenstein", "Liechtenstein", "liechtenstein", "eu", "C, J", "230 V", "50 Hz", "high", "ok", "no", "typ J", "Europlug wchodzi. Uziemiona wtyczka E/F nie mieści się w typie J."]),
    C(["cz", "Czechy", "Czechia", "czechy czech republic cesko", "eu", "C, E", "230 V", "50 Hz", "high", "ok", "ok", "typ E", ""]),
    C(["sk", "Słowacja", "Slovakia", "slovakia slowacja", "eu", "C, E", "230 V", "50 Hz", "high", "ok", "ok", "typ E", ""]),
    C(["hu", "Węgry", "Hungary", "hungary wegry", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["ro", "Rumunia", "Romania", "romania rumunia", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["bg", "Bułgaria", "Bulgaria", "bulgaria bulharia", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["gr", "Grecja", "Greece", "greece grecja hellas", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["hr", "Chorwacja", "Croatia", "croatia chorwacja", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["si", "Słowenia", "Slovenia", "slovenia slowenia", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["rs", "Serbia", "Serbia", "serbia", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["ba", "Bośnia i Hercegowina", "Bosnia and Herzegovina", "bosnia hercegowina", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["me", "Czarnogóra", "Montenegro", "montenegro czarnogora", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["al", "Albania", "Albania", "albania", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["mk", "Macedonia Północna", "North Macedonia", "macedonia", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["dk", "Dania", "Denmark", "denmark dania", "eu", "C, F, K", "230 V", "50 Hz", "high", "ok", "maybe", "typ K albo F", "Europlug wchodzi. Starsze gniazdo K może nie przyjąć grubej wtyczki E/F."]),
    C(["se", "Szwecja", "Sweden", "sweden szwecja", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["no", "Norwegia", "Norway", "norway norwegia", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["fi", "Finlandia", "Finland", "finland finlandia", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["is", "Islandia", "Iceland", "iceland islandia", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["ee", "Estonia", "Estonia", "estonia", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["lv", "Łotwa", "Latvia", "latvia lotwa", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["lt", "Litwa", "Lithuania", "lithuania litwa", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["ua", "Ukraina", "Ukraine", "ukraine ukraina", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["md", "Mołdawia", "Moldova", "moldova moldawia", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["by", "Białoruś", "Belarus", "belarus bialorus", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["cy", "Cypr", "Cyprus", "cyprus cypr", "eu", "G", "230 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["mt", "Malta", "Malta", "malta", "eu", "G", "230 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["ad", "Andora", "Andorra", "andorra andora", "eu", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["mc", "Monako", "Monaco", "monaco monako", "eu", "C, E", "230 V", "50 Hz", "high", "ok", "ok", "typ E", ""]),
    C(["tr", "Turcja", "Turkey", "turkey turcja", "az", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["ge", "Gruzja", "Georgia", "georgia gruzja", "az", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["am", "Armenia", "Armenia", "armenia", "az", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["az", "Azerbejdżan", "Azerbaijan", "azerbaijan azerbejdzan", "az", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["il", "Izrael", "Israel", "israel izrael", "az", "C, H", "230 V", "50 Hz", "high", "ok", "no", "typ H", "Europlug zwykle wchodzi. Uziemienie ma osobny typ H."]),
    C(["ae", "Zjednoczone Emiraty Arabskie", "United Arab Emirates", "uae emiraty dubaj dubai abu dhabi", "az", "G", "230 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["sa", "Arabia Saudyjska", "Saudi Arabia", "saudi arabia saudyjska", "az", "G", "230 V", "60 Hz", "high", "no", "no", "typ G", ""]),
    C(["qa", "Katar", "Qatar", "qatar katar", "az", "G", "240 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["om", "Oman", "Oman", "oman", "az", "G", "230 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["bh", "Bahrajn", "Bahrain", "bahrain bahrajn", "az", "G", "230 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["kw", "Kuwejt", "Kuwait", "kuwait kuwejt", "az", "G", "240 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["jo", "Jordania", "Jordan", "jordan jordania", "az", "C, F, G", "230 V", "50 Hz", "high", "maybe", "maybe", "typ C, F albo G", "Gniazda mieszane. Europlug często wchodzi, ale nie jest to reguła."]),
    C(["th", "Tajlandia", "Thailand", "thailand tajlandia", "az", "A, B, C, O", "230 V", "50 Hz", "high", "maybe", "no", "typ A albo C", "Dużo gniazd uniwersalnych, ale nie każde przyjmie europlug."]),
    C(["vn", "Wietnam", "Vietnam", "vietnam wietnam", "az", "A, B, C", "230 V", "50 Hz", "high", "maybe", "no", "typ A albo C", "Gniazda mieszane A, B i C przy 230 V."]),
    C(["sg", "Singapur", "Singapore", "singapore singapur", "az", "G", "230 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["my", "Malezja", "Malaysia", "malaysia malezja", "az", "G", "230 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["id", "Indonezja", "Indonesia", "indonesia indonezja", "az", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["ph", "Filipiny", "Philippines", "philippines filipiny", "az", "A, B, C", "230 V", "60 Hz", "high", "maybe", "no", "typ A albo C", "Często wtyczka amerykańska, przy około 230 V i 60 Hz."]),
    C(["jp", "Japonia", "Japan", "japan japonia tokio tokyo osaka kioto kyoto", "az", "A, B", "100 V", "50/60 Hz", "jp", "no", "no", "typ A", "Około 100 V. Tokio i wschód 50 Hz, Osaka, Kioto i zachód 60 Hz."]),
    C(["kr", "Korea Południowa", "South Korea", "korea poludniowa south korea", "az", "C, F", "220 V", "60 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["cn", "Chiny", "China", "china chiny", "az", "A, I", "230 V", "50 Hz", "high", "no", "no", "typ I albo A", "Typ I i płaskie bolce A. Europlug nie pasuje."]),
    C(["hk", "Hongkong", "Hong Kong", "hongkong hong kong", "az", "G", "230 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["tw", "Tajwan", "Taiwan", "taiwan tajwan", "az", "A, B", "110 V", "60 Hz", "low", "no", "no", "typ A", "110 V i płaska wtyczka amerykańska."]),
    C(["in", "Indie", "India", "india indie", "az", "D, M", "230 V", "50 Hz", "high", "no", "no", "typ D albo M", "Standard to grube bolce D i M. Nie licz na sam europlug."]),
    C(["lk", "Sri Lanka", "Sri Lanka", "sri lanka cejlon", "az", "G", "230 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["mv", "Malediwy", "Maldives", "maldives malediwy", "az", "C, D, G", "230 V", "50 Hz", "high", "maybe", "no", "typ D albo G", "Resorty mieszają typy gniazd. Najbezpieczniej mieć adapter uniwersalny."]),
    C(["kh", "Kambodża", "Cambodia", "cambodia kambodza", "az", "A, C, G", "230 V", "50 Hz", "high", "maybe", "maybe", "adapter uniwersalny", "W praktyce często gniazdo uniwersalne."]),
    C(["kz", "Kazachstan", "Kazakhstan", "kazakhstan kazachstan", "az", "C, F", "220 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["uz", "Uzbekistan", "Uzbekistan", "uzbekistan", "az", "C, F", "220 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["eg", "Egipt", "Egypt", "egypt egipt", "af", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["ma", "Maroko", "Morocco", "morocco maroko", "af", "C, E", "220 V", "50 Hz", "high", "ok", "ok", "typ E", ""]),
    C(["tn", "Tunezja", "Tunisia", "tunisia tunezja", "af", "C, E", "230 V", "50 Hz", "high", "ok", "ok", "typ E", ""]),
    C(["dz", "Algieria", "Algeria", "algeria algieria", "af", "C, F", "230 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["za", "Republika Południowej Afryki", "South Africa", "rpa south africa poludniowa afryka", "af", "C, M, N", "230 V", "50 Hz", "high", "maybe", "no", "typ M albo N", "Do uziemienia służy typ M albo nowszy N. Mały europlug bywa przyjmowany."]),
    C(["ke", "Kenia", "Kenya", "kenya kenia", "af", "G", "240 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["tz", "Tanzania", "Tanzania", "tanzania", "af", "G", "230 V", "50 Hz", "high", "no", "no", "typ G", ""]),
    C(["mu", "Mauritius", "Mauritius", "mauritius", "af", "C, E, G", "230 V", "50 Hz", "high", "ok", "ok", "typ E albo G", "Oprócz gniazd C i E trafia się typ G."]),
    C(["cv", "Republika Zielonego Przylądka", "Cape Verde", "cape verde cabo verde zielonego przyladka", "af", "C, F", "220 V", "50 Hz", "high", "ok", "ok", "typ F", ""]),
    C(["mg", "Madagaskar", "Madagascar", "madagascar madagaskar", "af", "C, E", "220 V", "50 Hz", "high", "ok", "ok", "typ E", ""]),
    C(["us", "Stany Zjednoczone", "United States", "usa us ameryka america stany", "am", "A, B", "120 V", "60 Hz", "low", "no", "no", "typ A", ""]),
    C(["ca", "Kanada", "Canada", "canada kanada", "am", "A, B", "120 V", "60 Hz", "low", "no", "no", "typ A", ""]),
    C(["mx", "Meksyk", "Mexico", "mexico meksyk", "am", "A, B", "127 V", "60 Hz", "low", "no", "no", "typ A", ""]),
    C(["cu", "Kuba", "Cuba", "cuba kuba", "am", "A, B", "120 V", "60 Hz", "low", "no", "no", "typ A", ""]),
    C(["jm", "Jamajka", "Jamaica", "jamaica jamajka", "am", "A, B", "110 V", "50 Hz", "low", "no", "no", "typ A", ""]),
    C(["do", "Dominikana", "Dominican Republic", "dominikana dominican", "am", "A, B", "120 V", "60 Hz", "low", "no", "no", "typ A", ""]),
    C(["br", "Brazylia", "Brazil", "brazil brazylia", "am", "C, N", "127/220 V", "60 Hz", "dual", "ok", "no", "typ N", "127 V albo 220 V, zależnie od miasta, a czasem od konkretnego gniazdka."]),
    C(["ar", "Argentyna", "Argentina", "argentina argentyna", "am", "I", "230 V", "50 Hz", "high", "no", "no", "typ I", "Typ I. Polaryzacja bywa odwrotna niż w Australii, mechanicznie adapter I pasuje."]),
    C(["cl", "Chile", "Chile", "chile", "am", "C, L", "220 V", "50 Hz", "high", "ok", "no", "typ L", "Europlug tak. Typ L nie przyjmie grubej wtyczki E/F."]),
    C(["pe", "Peru", "Peru", "peru", "am", "A, B, C", "230 V", "60 Hz", "high", "maybe", "no", "typ A albo C", "Bolce często amerykańskie, a napięcie i tak około 230 V."]),
    C(["co", "Kolumbia", "Colombia", "colombia kolumbia", "am", "A, B", "110 V", "60 Hz", "low", "no", "no", "typ A", ""]),
    C(["ec", "Ekwador", "Ecuador", "ecuador ekwador", "am", "A, B", "120 V", "60 Hz", "low", "no", "no", "typ A", ""]),
    C(["cr", "Kostaryka", "Costa Rica", "costa rica kostaryka", "am", "A, B", "120 V", "60 Hz", "low", "no", "no", "typ A", ""]),
    C(["pa", "Panama", "Panama", "panama", "am", "A, B", "120 V", "60 Hz", "low", "no", "no", "typ A", ""]),
    C(["au", "Australia", "Australia", "australia", "oc", "I", "230 V", "50 Hz", "high", "no", "no", "typ I", ""]),
    C(["nz", "Nowa Zelandia", "New Zealand", "new zealand nowa zelandia", "oc", "I", "230 V", "50 Hz", "high", "no", "no", "typ I", ""]),
    C(["fj", "Fidżi", "Fiji", "fiji fidzi", "oc", "I", "240 V", "50 Hz", "high", "no", "no", "typ I", ""]),
    C(["pf", "Polinezja Francuska", "French Polynesia", "tahiti polinezja french polynesia", "oc", "C, E", "230 V", "60 Hz", "high", "ok", "ok", "typ E", ""])
  ];

  const REGIONS = [
    ["eu", "Europa"],
    ["az", "Azja"],
    ["af", "Afryka"],
    ["am", "Ameryka"],
    ["oc", "Oceania"]
  ];

  const POPULAR = ["hr", "it", "es", "gr", "gb", "fr", "tr", "de", "us", "th", "eg", "ae", "jp", "cz"];

  const PLUG_HELP = [
    ["C", "Europlug", "Dwa okrągłe otwory. Cienkie ładowarki z Polski wchodzą też do gniazd E i F."],
    ["E", "Francuski", "Dwa otwory i bolec uziemienia wystający z gniazda. Polska, Francja, Czechy, Belgia."],
    ["F", "Schuko", "Dwa otwory i blaszki po bokach. Niemcy i większość Europy."],
    ["G", "Brytyjski", "Trzy prostokątne bolce. Wielka Brytania, Irlandia, Malta, Cypr, Singapur, ZEA."],
    ["A", "Amerykański", "Dwie pionowe szczeliny. USA, Kanada, Japonia, część Azji i Ameryki Łacińskiej."],
    ["B", "Amerykański z uziemieniem", "Jak A, plus okrągły bolec uziemienia."],
    ["I", "Australijski", "Skośne bolce. Australia, Nowa Zelandia, Chiny, Argentyna."],
    ["J", "Szwajcarski", "Trzy okrągłe bolce w trójkącie. Szwajcaria. Europlug tak, schuko nie."],
    ["L", "Włoski", "Trzy okrągłe bolce w jednej linii."],
    ["K", "Duński", "Okrągłe bolce i osobne uziemienie. Europlug wchodzi."],
    ["D", "Indyjski", "Trzy duże okrągłe bolce. Indie i część Azji."],
    ["M", "Południowoafrykański", "Podobny do D, inny rozstaw. RPA."],
    ["H", "Izraelski", "Trzy bolce. Mały europlug zwykle wchodzi."],
    ["N", "Brazylijski", "Trzy okrągłe bolce. Napięcie w Brazylii i tak trzeba sprawdzić osobno."],
    ["O", "Tajski", "Miejscowy standard obok gniazd A i C. W hotelu częściej trafisz gniazdo uniwersalne."]
  ];

  const KEY = "wtyczka-v1";
  const TONE_RANK = { ok: 0, info: 1, warn: 2, bad: 3 };

  function fold(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/ł/g, "l")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function tokensOf(country) {
    return [country.id, fold(country.pl), fold(country.en)]
      .concat(fold(country.alias).split(" ").filter(Boolean));
  }

  function rank(country, query) {
    const pl = fold(country.pl);
    const en = fold(country.en);
    const tokens = tokensOf(country);
    if (tokens.includes(query)) return 0;
    if (pl.startsWith(query) || en.startsWith(query)) return 1;
    if (tokens.some((token) => token.startsWith(query))) return 2;
    if (query.length >= 4 && tokens.some((token) => token.includes(query))) return 3;
    return 4;
  }

  function searchCountries(query) {
    const folded = fold(query);
    if (!folded) return [];
    return COUNTRIES
      .map((country) => ({ country: country, score: rank(country, folded) }))
      .filter((item) => item.score < 4)
      .sort((a, b) => a.score - b.score || a.country.pl.localeCompare(b.country.pl, "pl"))
      .slice(0, 8)
      .map((item) => item.country);
  }

  function getCountry(id) {
    return COUNTRIES.find((country) => country.id === id) || null;
  }

  function letters(country) {
    return country.plugs.split(",").map((part) => part.trim()).filter(Boolean);
  }

  function judgePlug(country, plug) {
    if (plug === "adapter") {
      return {
        tone: "ok",
        title: "Adapter już masz",
        text: "Sprawdź, czy obejmuje " + country.adapter + ". Gniazda na miejscu: " + country.plugs + ".",
        short: "Adapter już masz."
      };
    }
    if (plug === "euro") {
      if (country.c === "ok") {
        return {
          tone: "ok",
          title: "Europlug wejdzie",
          text: "Cienka wtyczka ładowarki pasuje. Grubszej wtyczki z uziemieniem to nie dotyczy.",
          short: "Europlug pasuje."
        };
      }
      if (country.c === "maybe") {
        return {
          tone: "warn",
          title: "Europlug wejdzie nie wszędzie",
          text: "Część gniazd przyjmie typ C, część nie. Na zapas weź " + country.adapter + ".",
          short: "Weź adapter na zapas."
        };
      }
      return {
        tone: "bad",
        title: "Potrzebny adapter",
        text: "Europlug nie pasuje do gniazd " + country.plugs + ". Kup " + country.adapter + ".",
        short: "Potrzebny adapter: " + country.adapter + "."
      };
    }
    if (plug === "ef") {
      if (country.ef === "ok") {
        return {
          tone: "ok",
          title: "Wtyczka E/F pasuje",
          text: "Uniwersalna wtyczka europejska CEE 7/7, ta z dziurką i blaszkami, powinna wejść w gniazdo " + country.plugs + ".",
          short: "Wtyczka E/F pasuje."
        };
      }
      if (country.ef === "maybe") {
        return {
          tone: "warn",
          title: "Nie w każde gniazdo",
          text: "Gruba wtyczka E/F nie wejdzie w część gniazd (" + country.plugs + "). Na zapas: " + country.adapter + ".",
          short: "Weź adapter na zapas."
        };
      }
      return {
        tone: "bad",
        title: country.c === "no" ? "Potrzebny adapter" : "Gruba wtyczka nie wejdzie",
        text: "Uziemiona wtyczka E/F nie pasuje do gniazd " + country.plugs + ". Adapter: " + country.adapter + ".",
        short: "Potrzebny adapter: " + country.adapter + "."
      };
    }
    if (plug === "uk") {
      if (letters(country).includes("G")) {
        return {
          tone: "ok",
          title: "Wtyczka brytyjska pasuje",
          text: "Typ G jest tutaj używany. Zestaw gniazd: " + country.plugs + ".",
          short: "Wtyczka brytyjska pasuje."
        };
      }
      return {
        tone: "bad",
        title: "Potrzebny adapter",
        text: "Typ G nie jest tutejszym standardem (" + country.plugs + "). Adapter: " + country.adapter + ".",
        short: "Potrzebny adapter: " + country.adapter + "."
      };
    }
    if (plug === "us") {
      const set = letters(country);
      if (set.includes("A") || set.includes("B")) {
        return {
          tone: "ok",
          title: "Wtyczka amerykańska pasuje",
          text: "Płaskie bolce mieszczą się w gnieździe (" + country.plugs + "). Sam kształt nie oznacza, że napięcie jest bezpieczne.",
          short: "Wtyczka amerykańska pasuje."
        };
      }
      return {
        tone: "bad",
        title: "Potrzebny adapter",
        text: "Płaska wtyczka A/B nie pasuje do gniazd " + country.plugs + ". Adapter: " + country.adapter + ".",
        short: "Potrzebny adapter: " + country.adapter + "."
      };
    }
    return { tone: "warn", title: "Wybierz wtyczkę", text: "Zaznacz, co wieziesz.", short: "Wybierz wtyczkę." };
  }

  function voltsNum(country) {
    const match = String(country.volts).match(/\d+/);
    return match ? Number(match[0]) : 0;
  }

  function judgeVolt(country, device) {
    if (device === "wide") {
      if (country.kind === "jp") {
        return {
          tone: "ok",
          title: "Ładowarka znosi 100 V",
          text: "Zakres 100–240 V obejmuje Japonię. Potwierdź napis INPUT na zasilaczu.",
          short: "Napięcie pasuje do ładowarki."
        };
      }
      if (country.kind === "dual") {
        return {
          tone: "ok",
          title: "Ładowarka znosi oba napięcia",
          text: "W tym kraju bywa " + country.volts + ". Przy INPUT 100–240 V oba są dopuszczalne.",
          short: "Napięcie pasuje do ładowarki."
        };
      }
      if (country.kind === "low") {
        return {
          tone: "ok",
          title: "Ładowarka znosi niższe napięcie",
          text: country.volts + " mieści się w zakresie 100–240 V. Dotyczy zasilacza, nie suszarki ani prostownicy.",
          short: "Napięcie pasuje do ładowarki."
        };
      }
      return {
        tone: "ok",
        title: "Napięcie pasuje do ładowarki",
        text: country.volts + " jest w typowym zakresie 100–240 V.",
        short: "Napięcie pasuje do ładowarki."
      };
    }
    if (device === "v230") {
      if (country.kind === "high") {
        return {
          tone: "ok",
          title: "Napięcie zgodne ze sprzętem 230 V",
          text: "Gniazdo ma " + country.volts + ". Sprzęt na 220–240 V może działać.",
          short: "Napięcie pasuje."
        };
      }
      if (country.kind === "dual") {
        return {
          tone: "warn",
          title: "Sprawdź opis gniazdka",
          text: "Część obwodów ma 127 V, część 220 V. Sprzęt tylko na 230 V włączaj wyłącznie tam, gdzie jest oznaczenie 220 V.",
          short: "Sprawdź napięcie w gniazdku."
        };
      }
      if (country.kind === "jp") {
        return {
          tone: "bad",
          title: "Nie podłączaj sprzętu na 230 V",
          text: "W Japonii jest około 100 V. Suszarka bez przetwornicy prawie nie grzeje. Przetwornica musi mieć moc większą niż urządzenie.",
          short: "Nie podłączaj sprzętu na 230 V."
        };
      }
      return {
        tone: "bad",
        title: "Za niskie napięcie",
        text: "W gnieździe jest " + country.volts + ". Urządzenie wyłącznie na 230 V potrzebuje przetwornicy o odpowiedniej mocy albo zostaje w domu.",
        short: "Nie podłączaj sprzętu na 230 V."
      };
    }
    if (device === "v110") {
      if (country.kind === "high") {
        return {
          tone: "bad",
          title: "Nie podłączaj sprzętu na 110 V",
          text: "Gniazdo ma " + country.volts + ". Sprzęt na 110 V może się spalić. Potrzebna jest przetwornica obniżająca, nie sam adapter wtyczki.",
          short: "Nie podłączaj sprzętu na 110 V."
        };
      }
      if (country.kind === "dual") {
        return {
          tone: "warn",
          title: "Tylko obwód 127 V",
          text: "Nie wkładaj sprzętu na 110 V do gniazda 220 V. Szukaj oznaczenia 127 V i sprawdź zakres na obudowie.",
          short: "Sprawdź napięcie w gniazdku."
        };
      }
      const value = voltsNum(country);
      if (value <= 105) {
        return {
          tone: "ok",
          title: "Napięcie bliskie 110 V",
          text: "Jest około " + country.volts + ". Większość sprzętu na 110–120 V działa. Sprawdź dolną granicę na obudowie.",
          short: "Napięcie jest bliskie 110 V."
        };
      }
      if (value >= 125) {
        return {
          tone: "warn",
          title: "Lekko powyżej 120 V",
          text: "Gniazdo ma " + country.volts + ". Część sprzętu 110–120 V to wytrzyma. Czytaj zakres na tabliczce.",
          short: "Sprawdź zakres na urządzeniu."
        };
      }
      return {
        tone: "ok",
        title: "Napięcie zgodne ze sprzętem 110 V",
        text: "Gniazdo ma " + country.volts + ".",
        short: "Napięcie pasuje."
      };
    }
    return { tone: "warn", title: "Wybierz sprzęt", text: "Zaznacz, co chcesz podłączyć.", short: "Wybierz sprzęt." };
  }

  function judgeFreq(country, device) {
    if (device === "wide" || country.hz === "50 Hz") return null;
    return {
      tone: "info",
      title: "Inna częstotliwość",
      text: "Tutaj jest " + country.hz + ", w Polsce 50 Hz. Zasilaczom impulsowym to nie przeszkadza. Silniki, stare zegary i część suszarek mogą chodzić inaczej."
    };
  }

  function decide(country, plug, device) {
    const plugVerdict = judgePlug(country, plug);
    const voltVerdict = judgeVolt(country, device);
    const freqVerdict = judgeFreq(country, device);
    const tone = TONE_RANK[plugVerdict.tone] >= TONE_RANK[voltVerdict.tone] ? plugVerdict.tone : voltVerdict.tone;
    return {
      tone: tone,
      summary: plugVerdict.short + " " + voltVerdict.short,
      plug: plugVerdict,
      volt: voltVerdict,
      freq: freqVerdict
    };
  }

  function socketSvg(kind) {
    const hole = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="currentColor"/>';
    const slot = (x, y, w, h, rot) => {
      const turn = rot ? ' transform="rotate(' + rot + " " + x + " " + y + ')"' : "";
      return '<rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="1.2"' + turn + ' fill="currentColor"/>';
    };
    const pin = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="3.3" fill="none" stroke="currentColor" stroke-width="2"/>';
    const shapes = {
      C: hole(26, 34, 3.2) + hole(38, 34, 3.2),
      E: pin(32, 22) + hole(26, 40, 3.2) + hole(38, 40, 3.2),
      F: hole(26, 32, 3.2) + hole(38, 32, 3.2) + '<path d="M16 22h4.2v18H16zM43.8 22H48v18h-4.2z" fill="currentColor"/>',
      G: slot(32, 22, 8, 3.4, 0) + slot(24, 40, 3.4, 9, 0) + slot(40, 40, 3.4, 9, 0),
      A: slot(26, 32, 3.4, 12, 0) + slot(38, 32, 3.4, 12, 0),
      B: slot(26, 36, 3.4, 11, 0) + slot(38, 36, 3.4, 11, 0) + hole(32, 22, 3),
      I: slot(24, 38, 3.3, 11, -28) + slot(40, 38, 3.3, 11, 28) + slot(32, 22, 3.3, 9, 0),
      J: hole(32, 22, 2.8) + hole(25, 40, 2.8) + hole(39, 40, 2.8),
      L: hole(20, 32, 2.9) + hole(32, 32, 2.9) + hole(44, 32, 2.9),
      K: hole(26, 38, 3) + hole(38, 38, 3) + pin(32, 22),
      D: hole(32, 20, 3.5) + hole(22, 40, 3.5) + hole(42, 40, 3.5),
      M: hole(32, 18, 3.7) + hole(20, 42, 3.7) + hole(44, 42, 3.7),
      H: slot(25, 40, 3.2, 9, 0) + slot(39, 40, 3.2, 9, 0) + hole(32, 22, 3.1),
      N: hole(32, 21, 2.9) + hole(24, 40, 2.9) + hole(40, 40, 2.9),
      O: slot(24, 34, 3.2, 10, -24) + slot(40, 34, 3.2, 10, 24)
    };
    const inner = shapes[kind] || hole(32, 32, 3);
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="8" width="48" height="48" rx="12" fill="none" stroke="currentColor" stroke-width="2"/>' + inner + "</svg>";
  }

  function regionName(code) {
    const found = REGIONS.find((item) => item[0] === code);
    return found ? found[1] : code;
  }

  const api = {
    countries: COUNTRIES,
    regions: REGIONS,
    popular: POPULAR,
    fold: fold,
    searchCountries: searchCountries,
    getCountry: getCountry,
    decide: decide
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;

  const input = document.getElementById("kraj");
  const list = document.getElementById("podpowiedzi");
  const popularBox = document.getElementById("popularne");
  const result = document.getElementById("wynik");
  const savedBox = document.getElementById("zapisane");
  const catalog = document.getElementById("katalog");
  const atlas = document.getElementById("atlas");

  let matches = [];
  let active = -1;
  let state = loadState();

  function loadState() {
    const fresh = { country: "pl", plug: "euro", device: "wide", saved: [] };
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!raw || typeof raw !== "object") return fresh;
      if (!getCountry(raw.country)) raw.country = "pl";
      if (["euro", "ef", "uk", "us", "adapter"].indexOf(raw.plug) === -1) raw.plug = "euro";
      if (["wide", "v230", "v110"].indexOf(raw.device) === -1) raw.device = "wide";
      raw.saved = Array.isArray(raw.saved) ? raw.saved.filter((id, index, all) => getCountry(id) && all.indexOf(id) === index).slice(0, 12) : [];
      return {
        country: raw.country,
        plug: raw.plug,
        device: raw.device,
        saved: raw.saved
      };
    } catch (err) {
      return fresh;
    }
  }

  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (err) {
      const note = document.getElementById("zapis-info");
      if (note) note.textContent = "Przeglądarka nie zapisała wyboru. Wynik i tak widać w tej karcie.";
    }
  }

  function el(tag, props, kids) {
    const node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach((key) => {
        const value = props[key];
        if (value == null || value === false) return;
        if (key === "class") node.className = value;
        else if (key === "html") node.innerHTML = value;
        else node.setAttribute(key, String(value));
      });
    }
    (kids || []).forEach((kid) => {
      if (kid == null || kid === false) return;
      node.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    });
    return node;
  }

  function paintList(items, open) {
    matches = items;
    active = items.length ? 0 : -1;
    list.replaceChildren();
    if (!open || !items.length) {
      list.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      return;
    }
    items.forEach((country, index) => {
      const option = el("li", {
        role: "option",
        id: "op-" + country.id,
        class: index === 0 ? "active" : "",
        "aria-selected": index === 0 ? "true" : "false"
      }, [
        el("span", { class: "opt-pl" }, [country.pl]),
        el("span", { class: "opt-meta" }, [country.en + " · " + country.plugs])
      ]);
      option.addEventListener("mousedown", (event) => {
        event.preventDefault();
        choose(country.id);
      });
      list.append(option);
    });
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    input.setAttribute("aria-activedescendant", "op-" + items[0].id);
  }

  function moveActive(step) {
    if (!matches.length) {
      paintList(searchCountries(input.value), true);
      return;
    }
    active = (active + step + matches.length) % matches.length;
    Array.prototype.forEach.call(list.children, (node, index) => {
      const on = index === active;
      node.classList.toggle("active", on);
      node.setAttribute("aria-selected", on ? "true" : "false");
    });
    const current = list.children[active];
    if (current) {
      input.setAttribute("aria-activedescendant", current.id);
      current.scrollIntoView({ block: "nearest" });
    }
  }

  function choose(id) {
    if (!getCountry(id)) return;
    state.country = id;
    input.value = getCountry(id).pl;
    paintList([], false);
    persist();
    renderSafe();
  }

  function toggleSaved(id) {
    const index = state.saved.indexOf(id);
    if (index === -1) state.saved.unshift(id);
    else state.saved.splice(index, 1);
    state.saved = state.saved.slice(0, 12);
    persist();
    renderSafe();
  }

  function card(verdict) {
    return el("section", { class: "card tone-" + verdict.tone }, [
      el("h3", null, [verdict.title]),
      el("p", null, [verdict.text])
    ]);
  }

  function renderResult() {
    const country = getCountry(state.country) || COUNTRIES[0];
    const decision = decide(country, state.plug, state.device);
    const saved = state.saved.indexOf(country.id) !== -1;
    const sockets = el("div", { class: "sockets" });
    letters(country).forEach((letter) => {
      const fig = el("figure", { class: "socket" }, [
        el("span", { html: socketSvg(letter) }),
        el("figcaption", null, ["typ " + letter])
      ]);
      sockets.append(fig);
    });
    const saveBtn = el("button", { type: "button", class: saved ? "ghost" : "solid" }, [
      saved ? "Usuń z zapisanych" : "Zapamiętaj kraj"
    ]);
    saveBtn.addEventListener("click", () => toggleSaved(country.id));
    const cards = el("div", { class: "cards" }, [card(decision.plug), card(decision.volt)]);
    if (decision.freq) cards.append(card(decision.freq));
    const kids = [
      el("p", { class: "region" }, [regionName(country.region)]),
      el("h2", { id: "nazwa-kraju" }, [country.pl]),
      el("p", { class: "en-name" }, [country.en]),
      el("p", { class: "summary tone-" + decision.tone, role: "status" }, [decision.summary]),
      sockets,
      el("dl", { class: "stats" }, [
        el("div", null, [el("dt", null, ["Napięcie"]), el("dd", null, [country.volts])]),
        el("div", null, [el("dt", null, ["Częstotliwość"]), el("dd", null, [country.hz])]),
        el("div", null, [el("dt", null, ["Gniazda"]), el("dd", null, [country.plugs])])
      ]),
      cards
    ];
    if (country.note) kids.push(el("p", { class: "note" }, [country.note]));
    kids.push(saveBtn);
    result.replaceChildren(el("article", { class: "panel" }, kids));
  }

  function renderSaved() {
    savedBox.replaceChildren();
    if (!state.saved.length) {
      savedBox.append(el("p", { class: "hint", id: "zapis-info" }, ["Nic jeszcze nie zapisano. Wybór kraju i ustawień i tak zostaje w tej przeglądarce."]));
      return;
    }
    const wrap = el("div", { class: "chips", id: "zapis-info" });
    state.saved.forEach((id) => {
      const country = getCountry(id);
      const button = el("button", { type: "button" }, [country.pl]);
      button.addEventListener("click", () => choose(id));
      wrap.append(button);
    });
    savedBox.append(wrap);
  }

  function renderSafe() {
    try {
      renderResult();
      renderSaved();
    } catch (err) {
      result.replaceChildren(el("p", { class: "summary tone-bad" }, [
        "Nie udało się pokazać wyniku. Odśwież stronę. Zapis w przeglądarce pozostaje."
      ]));
    }
  }

  function bindStatic() {
    POPULAR.forEach((id) => {
      const country = getCountry(id);
      const button = el("button", { type: "button" }, [country.pl]);
      button.addEventListener("click", () => choose(id));
      popularBox.append(button);
    });

    REGIONS.forEach((region) => {
      const group = COUNTRIES
        .filter((country) => country.region === region[0])
        .sort((a, b) => a.pl.localeCompare(b.pl, "pl"));
      const box = el("div", { class: "dir" });
      group.forEach((country) => {
        const button = el("button", { type: "button" }, [country.pl]);
        button.addEventListener("click", () => choose(country.id));
        box.append(button);
      });
      catalog.append(el("details", null, [
        el("summary", null, [region[1] + " (" + group.length + ")"]),
        box
      ]));
    });

    PLUG_HELP.forEach((item) => {
      atlas.append(el("article", { class: "plug" }, [
        el("span", { class: "socket", html: socketSvg(item[0]) }),
        el("div", null, [
          el("h3", null, ["Typ " + item[0] + " · " + item[1]]),
          el("p", null, [item[2]])
        ])
      ]));
    });
  }

  function bindInputs() {
    document.querySelectorAll('input[name="plug"]').forEach((node) => {
      node.checked = node.value === state.plug;
      node.addEventListener("change", () => {
        if (!node.checked) return;
        state.plug = node.value;
        persist();
        renderSafe();
      });
    });
    document.querySelectorAll('input[name="device"]').forEach((node) => {
      node.checked = node.value === state.device;
      node.addEventListener("change", () => {
        if (!node.checked) return;
        state.device = node.value;
        persist();
        renderSafe();
      });
    });
    input.value = (getCountry(state.country) || COUNTRIES[0]).pl;
    input.addEventListener("input", () => {
      const query = input.value.trim();
      paintList(searchCountries(query), query.length > 0);
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (list.hidden) paintList(searchCountries(input.value), true);
        else moveActive(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (!list.hidden) moveActive(-1);
      } else if (event.key === "Enter") {
        if (list.hidden && !matches.length) return;
        event.preventDefault();
        const picked = matches[active] || matches[0] || searchCountries(input.value)[0];
        if (picked) choose(picked.id);
      } else if (event.key === "Escape") {
        paintList([], false);
      }
    });
    input.addEventListener("blur", () => {
      paintList([], false);
      const current = getCountry(state.country);
      if (current) input.value = current.pl;
    });
  }

  if (!input || !list || !popularBox || !result || !savedBox || !catalog || !atlas) return;

  bindStatic();
  bindInputs();
  renderSafe();
})();
