const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

const discoverButton = document.querySelector("#discover-element");
if (discoverButton) {
  const discoveries = [
    { number: 8, symbol: "O", name: "Оттегі", fact: "Ауадағы оттегі көлемінің шамамен 21%-ын құрайды және тыныс алуға қажет." },
    { number: 6, symbol: "C", name: "Көміртек", fact: "Көміртек атомдары тірі ағзалардағы көптеген органикалық молекулалардың негізін құрайды." },
    { number: 29, symbol: "Cu", name: "Мыс", fact: "Мыс электр тогын жақсы өткізеді, сондықтан сымдарда жиі қолданылады." },
    { number: 14, symbol: "Si", name: "Кремний", fact: "Кремний жартылай өткізгіш материал ретінде компьютер чиптерін жасауда маңызды." },
    { number: 2, symbol: "He", name: "Гелий", fact: "Гелий ауадан жеңіл және химиялық тұрғыдан өте енжар асыл газдарға жатады." },
    { number: 79, symbol: "Au", name: "Алтын", fact: "Алтын тоттануға төзімді, иілгіш металл; электроникада да қолданылады." },
    { number: 1, symbol: "H", name: "Сутегі", fact: "Сутегі — ғаламда ең көп таралған элемент." }
  ];
  let previous = -1;
  discoverButton.addEventListener("click", () => {
    let index = Math.floor(Math.random() * discoveries.length);
    if (discoveries.length > 1) while (index === previous) index = Math.floor(Math.random() * discoveries.length);
    previous = index;
    const item = discoveries[index];
    const reveal = document.querySelector("#element-reveal");
    reveal.querySelector(".reveal-number").textContent = item.number;
    reveal.querySelector("strong").textContent = item.symbol;
    reveal.querySelector("span:last-child").textContent = item.name.toLocaleUpperCase("kk");
    document.querySelector("#daily-element-fact").textContent = item.fact;
    reveal.classList.remove("revealed");
    requestAnimationFrame(() => reveal.classList.add("revealed"));
  });
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.focus();
    }
  });
}

const periodicTable = document.querySelector("#periodic-table");
if (periodicTable) {
  const elements = [
    [1,"H","Сутегі","1,008","metal"],[2,"He","Гелий","4,003","noble"],[3,"Li","Литий","6,94","metal"],[4,"Be","Бериллий","9,012","metal"],[5,"B","Бор","10,81","metalloid"],[6,"C","Көміртек","12,011","nonmetal"],[7,"N","Азот","14,007","nonmetal"],[8,"O","Оттегі","15,999","nonmetal"],[9,"F","Фтор","18,998","nonmetal"],[10,"Ne","Неон","20,180","noble"],
    [11,"Na","Натрий","22,990","metal"],[12,"Mg","Магний","24,305","metal"],[13,"Al","Алюминий","26,982","metal"],[14,"Si","Кремний","28,085","metalloid"],[15,"P","Фосфор","30,974","nonmetal"],[16,"S","Күкірт","32,06","nonmetal"],[17,"Cl","Хлор","35,45","nonmetal"],[18,"Ar","Аргон","39,948","noble"],[19,"K","Калий","39,098","metal"],[20,"Ca","Кальций","40,078","metal"],[21,"Sc","Скандий","44,956","metal"],[22,"Ti","Титан","47,867","metal"],[23,"V","Ванадий","50,942","metal"],[24,"Cr","Хром","51,996","metal"],[25,"Mn","Марганец","54,938","metal"],[26,"Fe","Темір","55,845","metal"],[27,"Co","Кобальт","58,933","metal"],[28,"Ni","Никель","58,693","metal"],[29,"Cu","Мыс","63,546","metal"],[30,"Zn","Мырыш","65,38","metal"],[31,"Ga","Галлий","69,723","metal"],[32,"Ge","Германий","72,630","metalloid"],[33,"As","Мышьяк","74,922","metalloid"],[34,"Se","Селен","78,971","nonmetal"],[35,"Br","Бром","79,904","nonmetal"],[36,"Kr","Криптон","83,798","noble"],
    [37,"Rb","Рубидий","85,468","metal"],[38,"Sr","Стронций","87,62","metal"],[39,"Y","Иттрий","88,906","metal"],[40,"Zr","Цирконий","91,224","metal"],[41,"Nb","Ниобий","92,906","metal"],[42,"Mo","Молибден","95,95","metal"],[43,"Tc","Технеций","[98]","metal"],[44,"Ru","Рутений","101,07","metal"],[45,"Rh","Родий","102,906","metal"],[46,"Pd","Палладий","106,42","metal"],[47,"Ag","Күміс","107,868","metal"],[48,"Cd","Кадмий","112,414","metal"],[49,"In","Индий","114,818","metal"],[50,"Sn","Қалайы","118,710","metal"],[51,"Sb","Сурьма","121,760","metalloid"],[52,"Te","Теллур","127,60","metalloid"],[53,"I","Иод","126,904","nonmetal"],[54,"Xe","Ксенон","131,293","noble"],
    [55,"Cs","Цезий","132,905","metal"],[56,"Ba","Барий","137,327","metal"],[57,"La","Лантан","138,905","metal"],[58,"Ce","Церий","140,116","metal"],[59,"Pr","Празеодим","140,908","metal"],[60,"Nd","Неодим","144,242","metal"],[61,"Pm","Прометий","[145]","metal"],[62,"Sm","Самарий","150,36","metal"],[63,"Eu","Европий","151,964","metal"],[64,"Gd","Гадолиний","157,25","metal"],[65,"Tb","Тербий","158,925","metal"],[66,"Dy","Диспрозий","162,500","metal"],[67,"Ho","Гольмий","164,930","metal"],[68,"Er","Эрбий","167,259","metal"],[69,"Tm","Тулий","168,934","metal"],[70,"Yb","Иттербий","173,045","metal"],[71,"Lu","Лютеций","174,967","metal"],[72,"Hf","Гафний","178,49","metal"],[73,"Ta","Тантал","180,948","metal"],[74,"W","Вольфрам","183,84","metal"],[75,"Re","Рений","186,207","metal"],[76,"Os","Осмий","190,23","metal"],[77,"Ir","Иридий","192,217","metal"],[78,"Pt","Платина","195,084","metal"],[79,"Au","Алтын","196,967","metal"],[80,"Hg","Сынап","200,592","metal"],[81,"Tl","Таллий","204,38","metal"],[82,"Pb","Қорғасын","207,2","metal"],[83,"Bi","Висмут","208,980","metal"],[84,"Po","Полоний","[209]","metalloid"],[85,"At","Астат","[210]","nonmetal"],[86,"Rn","Радон","[222]","noble"],
    [87,"Fr","Франций","[223]","metal"],[88,"Ra","Радий","[226]","metal"],[89,"Ac","Актиний","[227]","metal"],[90,"Th","Торий","232,038","metal"],[91,"Pa","Протактиниум","231,036","metal"],[92,"U","Уран","238,029","metal"],[93,"Np","Нептуний","[237]","metal"],[94,"Pu","Плутоний","[244]","metal"],[95,"Am","Америций","[243]","metal"],[96,"Cm","Кюрий","[247]","metal"],[97,"Bk","Берклий","[247]","metal"],[98,"Cf","Калифорний","[251]","metal"],[99,"Es","Эйнштейний","[252]","metal"],[100,"Fm","Фермий","[257]","metal"],[101,"Md","Менделевий","[258]","metal"],[102,"No","Нобелий","[259]","metal"],[103,"Lr","Лоуренсий","[266]","metal"],[104,"Rf","Резерфордий","[267]","metal"],[105,"Db","Дубний","[268]","metal"],[106,"Sg","Сиборгий","[269]","metal"],[107,"Bh","Борий","[270]","metal"],[108,"Hs","Хассий","[277]","metal"],[109,"Mt","Майтнерий","[278]","metal"],[110,"Ds","Дармштадий","[281]","metal"],[111,"Rg","Рентгений","[282]","metal"],[112,"Cn","Коперниций","[285]","metal"],[113,"Nh","Нихоний","[286]","metal"],[114,"Fl","Флеровий","[289]","metal"],[115,"Mc","Московий","[290]","metal"],[116,"Lv","Ливерморий","[293]","metal"],[117,"Ts","Теннесин","[294]","nonmetal"],[118,"Og","Оганесон","[294]","noble"]
  ];
  const positions = {
    1:[1,1],2:[1,18],3:[2,1],4:[2,2],5:[2,13],6:[2,14],7:[2,15],8:[2,16],9:[2,17],10:[2,18],
    11:[3,1],12:[3,2],13:[3,13],14:[3,14],15:[3,15],16:[3,16],17:[3,17],18:[3,18],
    19:[4,1],20:[4,2],21:[4,3],22:[4,4],23:[4,5],24:[4,6],25:[4,7],26:[4,8],27:[4,9],28:[4,10],29:[4,11],30:[4,12],31:[4,13],32:[4,14],33:[4,15],34:[4,16],35:[4,17],36:[4,18],
    37:[5,1],38:[5,2],39:[5,3],40:[5,4],41:[5,5],42:[5,6],43:[5,7],44:[5,8],45:[5,9],46:[5,10],47:[5,11],48:[5,12],49:[5,13],50:[5,14],51:[5,15],52:[5,16],53:[5,17],54:[5,18],
    55:[6,1],56:[6,2],72:[6,4],73:[6,5],74:[6,6],75:[6,7],76:[6,8],77:[6,9],78:[6,10],79:[6,11],80:[6,12],81:[6,13],82:[6,14],83:[6,15],84:[6,16],85:[6,17],86:[6,18],
    87:[7,1],88:[7,2],104:[7,4],105:[7,5],106:[7,6],107:[7,7],108:[7,8],109:[7,9],110:[7,10],111:[7,11],112:[7,12],113:[7,13],114:[7,14],115:[7,15],116:[7,16],117:[7,17],118:[7,18]
  };
  const categoryNames = {metal:"Металл",nonmetal:"Металл емес",metalloid:"Жартылай металл",noble:"Инертті газ"};
  const categoryColors = {metal:"#62a5d8",nonmetal:"#58bda5",metalloid:"#e0ad52",noble:"#9c89dc"};
  let selectedElement = null;
  const lanthanides = document.querySelector("#lanthanide-table");
  const actinides = document.querySelector("#actinide-table");
  elements.forEach(([number,symbol,name,mass,category]) => {
    const target = number >= 57 && number <= 71 ? lanthanides : number >= 89 && number <= 103 ? actinides : null;
    if (!target) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `element category-${category}`;
    button.innerHTML = `<strong>${number}</strong><b>${symbol}</b><span>${name}</span>`;
    button.dataset.number = number;
    button.dataset.symbol = symbol;
    button.dataset.name = name;
    button.dataset.mass = mass;
    button.dataset.category = categoryNames[category];
    button.dataset.color = categoryColors[category];
    button.dataset.electrons = number;
    button.dataset.info = `${name} — периодтық кестедегі химиялық элемент. Реттік нөмірі ${number}, химиялық таңбасы ${symbol}.`;
    button.dataset.use = `${categoryNames[category]} элементі; өнеркәсіпте және ғылымда қолданылады.`;
    target.appendChild(button);
  });
  elements.forEach(([number,symbol,name,mass,category]) => {
    if (number >= 57 && number <= 71) return;
    if (number >= 89 && number <= 103) return;
    const position = positions[number];
    if (!position) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `element category-${category}`;
    button.style.gridRow = position[0];
    button.style.gridColumn = position[1];
    button.innerHTML = `<strong>${number}</strong><b>${symbol}</b><span>${name}</span>`;
    button.dataset.number = number;
    button.dataset.symbol = symbol;
    button.dataset.name = name;
    button.dataset.mass = mass;
    button.dataset.category = categoryNames[category];
    button.dataset.color = categoryColors[category];
    button.dataset.electrons = number;
    button.dataset.info = `${name} — периодтық кестедегі химиялық элемент. Реттік нөмірі ${number}, химиялық таңбасы ${symbol}.`;
    button.dataset.use = `${categoryNames[category]} элементі; өнеркәсіпте және ғылымда қолданылады.`;
    periodicTable.appendChild(button);
  });
  const first = periodicTable.querySelector(".element");
  if (first) first.click();
  document.querySelectorAll(".periodic-table .element, .series-table .element").forEach((element) => {
    element.addEventListener("click", () => {
      document.querySelectorAll(".periodic-table .element, .series-table .element").forEach((item) => item.classList.remove("selected"));
      element.classList.add("selected");
      selectedElement = element;
      const lab = document.querySelector("#element-lab");
      lab.style.setProperty("--element-color", element.dataset.color);
      lab.style.setProperty("--element-glow", `${element.dataset.color}55`);
      document.querySelector("#atom-symbol").textContent = element.dataset.symbol;
      document.querySelector("#element-name").textContent = element.dataset.name;
      document.querySelector("#element-category").textContent = element.dataset.category;
      document.querySelector("#element-info").textContent = element.dataset.info;
      document.querySelector("#element-mass").textContent = element.dataset.mass;
      document.querySelector("#element-electrons").textContent = element.dataset.electrons;
      document.querySelector("#element-use").textContent = element.dataset.use;
      document.querySelectorAll(".electron-orbit").forEach((orbit, index) => orbit.classList.toggle("hidden", Number(element.dataset.electrons) < [1,3,11][index]));
      const nucleus = document.querySelector(".nucleus");
      nucleus.classList.remove("pulse");
      void nucleus.offsetWidth;
      nucleus.classList.add("pulse");
    });
  });
  periodicTable.querySelector('[data-number="1"]')?.click();
  const elementSearch = document.querySelector("#element-search");
  const searchHint = document.querySelector("#element-search-hint");
  if (elementSearch) {
    const allElements = [...document.querySelectorAll(".periodic-table .element, .series-table .element")];
    elementSearch.addEventListener("input", () => {
      const query = elementSearch.value.trim().toLocaleLowerCase("kk");
      let matches = 0;
      allElements.forEach((element) => {
        const found = !query || [element.dataset.name, element.dataset.symbol, element.dataset.number]
          .some((value) => value.toLocaleLowerCase("kk").includes(query));
        element.hidden = !found;
        if (found) matches++;
      });
      searchHint.textContent = query
        ? (matches ? `${matches} элемент табылды. Элементті басып, мәліметін көріңіз.` : "Сәйкес элемент табылмады. Атауын немесе таңбасын тексеріңіз.")
        : "118 элементтің бірін таңдап, қасиеттерін көріңіз.";
    });
  }

  const addToMixerButton = document.querySelector("#mixer-add-selected");
  const mixerSymbols = document.querySelector("#mixer-symbols");
  const mixerFlask = document.querySelector("#mixer-flask");
  const mixerReset = document.querySelector("#mixer-reset");
  const mixerResultLabel = document.querySelector("#mixer-result-label");
  const mixerResultName = document.querySelector("#mixer-result-name");
  const mixerResultInfo = document.querySelector("#mixer-result-info");
  const mixerResultSymbol = document.querySelector("#mixer-result-symbol");

  if (addToMixerButton && mixerSymbols) {
    const mixerElements = [];
    const recipes = [
      { symbols: ["H","H","O"], formula: "H₂O", name: "Су", info: "Сутегі мен оттегі бірігіп, суды түзеді.", color: "#55c7f3" },
      { symbols: ["H","H","H","H","C"], formula: "CH₄", name: "Метан", info: "Бір көміртек және төрт сутегі атомы метан молекуласын құрайды.", color: "#75dbc7" },
      { symbols: ["H","H","Cl","Cl"], formula: "H₂Cl₂", name: "Тұз қышқылы молекулалық қоспа", info: "Сутегі мен хлор атомдары химиялық реакцияға ұшырауы мүмкін.", color: "#b4c5e8" },
      { symbols: ["H","Cl"], formula: "HCl", name: "Тұз қышқылы", info: "Сутегі мен хлордың қосылысынан тұз қышқылы түзіледі.", color: "#79d8b4" },
      { symbols: ["Na","Cl"], formula: "NaCl", name: "Ас тұзы", info: "Натрий мен хлор натрий хлоридін — ас тұзын түзеді.", color: "#cfd8ef" },
      { symbols: ["Na","H","O"], formula: "NaOH", name: "Натрий гидроксиді", info: "Натрий, сутегі және оттегі натрий гидроксидін түзеді.", color: "#70dcb9" },
      { symbols: ["C","O","O"], formula: "CO₂", name: "Көмірқышқыл газ", info: "Көміртек және оттегі көмірқышқыл газын түзеді.", color: "#bac8dc" },
      { symbols: ["S","O","O"], formula: "SO₂", name: "Күкірт диоксиді", info: "Күкірт және оттегі күкірт диоксидін түзеді.", color: "#efd08a" },
      { symbols: ["Mg","O"], formula: "MgO", name: "Магний оксиді", info: "Магний оттегімен қоса отырып, ақ ұнтақ — магний оксидін түзеді.", color: "#e6edf7" },
      { symbols: ["Ca","O"], formula: "CaO", name: "Өртем тұз", info: "Кальций мен оттегі кальций оксидін түзеді.", color: "#ece4b9" },
      { symbols: ["Cu","O"], formula: "CuO", name: "Мыс(II) оксиді", info: "Мыс оттегімен реакцияға түсіп, қара мыс оксидін түзеді.", color: "#5a5e69" },
      { symbols: ["Fe","Fe","O","O","O"], formula: "Fe₂O₃", name: "Темір(III) оксиді", info: "Темір мен оттегіден темір оксиді түзіледі.", color: "#ca8a64" },
      { symbols: ["Na","Na","O"], formula: "Na₂O", name: "Натрий оксиді", info: "Натрий мен оттегі натрий оксидін түзеді.", color: "#b5b9d2" },
      { symbols: ["K","Cl"], formula: "KCl", name: "Калий хлориді", info: "Калий мен хлор калий хлоридін — тұздық қоспаны түзеді.", color: "#f0b2b6" },
      { symbols: ["N","H","H","H"], formula: "NH₃", name: "Аммиак", info: "Азот және сутегі аммиак молекуласын түзеді.", color: "#69b8ce" },
      { symbols: ["O","O"], formula: "O₂", name: "Оттегі молекуласы", info: "Екі оттегі атомы оттегі молекуласын түзеді.", color: "#66c8f1" },
      { symbols: ["H","H"], formula: "H₂", name: "Сутегі молекуласы", info: "Екі сутегі атомы сутегі молекуласын түзеді.", color: "#9da9ec" }
    ];

    const countsKey = (items) => {
      const counts = {};
      items.forEach((symbol) => counts[symbol] = (counts[symbol] || 0) + 1);
      return Object.keys(counts).sort().map((symbol) => `${symbol}:${counts[symbol]}`).join("|");
    };
    const recipeKey = (symbols) => countsKey(symbols);

    const renderMixer = () => {
      if (!mixerElements.length) {
        mixerSymbols.innerHTML = '<span class="mixer-empty">Әлі бос</span>';
      } else {
        mixerSymbols.replaceChildren();
        mixerElements.forEach((item) => {
          const chip = document.createElement("span");
          chip.className = "mixer-element-chip";
          chip.textContent = item.symbol;
          chip.title = item.name;
          mixerSymbols.append(chip);
        });
      }

      const recipe = recipes.find((item) => recipeKey(item.symbols) === countsKey(mixerElements.map((item) => item.symbol)));
      mixerFlask.classList.toggle("active", mixerElements.length > 0);
      mixerFlask.classList.remove("react");
      void mixerFlask.offsetWidth;

      if (recipe) {
        mixerFlask.classList.add("react", "active");
        mixerFlask.style.setProperty("--liquid", recipe.color);
        mixerFlask.parentElement.style.setProperty("--mixer-glow", `${recipe.color}55`);
        mixerResultLabel.textContent = "Жаңа зат түзіледі";
        mixerResultName.textContent = `${recipe.name} · ${recipe.formula}`;
        mixerResultInfo.textContent = recipe.info;
        mixerResultSymbol.textContent = recipe.formula;
      } else if (mixerElements.length >= 2) {
        mixerFlask.style.setProperty("--liquid", "#8b7ee8");
        mixerFlask.parentElement.style.setProperty("--mixer-glow", "rgba(139,126,232,.32)");
        mixerResultLabel.textContent = "Қоспа";
        mixerResultName.textContent = "Әзірге белгілі реакция жоқ";
        mixerResultInfo.textContent = "Басқа элемент комбинациясын қолданып көріңіз.";
        mixerResultSymbol.textContent = mixerElements.length;
      } else {
        mixerFlask.style.setProperty("--liquid", "#6f62ec");
        mixerFlask.parentElement.style.setProperty("--mixer-glow", "rgba(110,98,236,.22)");
        mixerResultLabel.textContent = mixerElements.length ? "Қосу жалғасуда" : "Қоспа дайын емес";
        mixerResultName.textContent = mixerElements.length ? `${mixerElements[0].name} қосылды` : "Элементтерді біртіндеп қосыңыз";
        mixerResultInfo.textContent = mixerElements.length ? "Енді реакцияға түсетін екінші элементті таңдаңыз." : "Периодтық кестеден элемент таңдап, «Колбаға қосу» батырмасын басыңыз.";
        mixerResultSymbol.textContent = mixerElements.length ? mixerElements[0].symbol : "?";
      }
    };

    addToMixerButton.addEventListener("click", () => {
      if (!selectedElement) return;
      if (mixerElements.length >= 8) {
        mixerResultLabel.textContent = "Колба толды";
        mixerResultInfo.textContent = "Жаңа тәжірибе бастау үшін «Тазалау» батырмасын басыңыз.";
        return;
      }
      mixerElements.push({
        symbol: selectedElement.dataset.symbol,
        name: selectedElement.dataset.name
      });
      renderMixer();
    });

    mixerReset.addEventListener("click", () => {
      mixerElements.length = 0;
      renderMixer();
    });
  }
}

const quizGame = document.querySelector("#quiz-game");
if (quizGame) {
  const questions = [
    { question: "Судың химиялық формуласы қандай?", answers: ["CO₂", "H₂O", "NaCl"], correct: "H₂O", explain: "Су молекуласы екі сутегі және бір оттегі атомынан тұрады." },
    { question: "Химиялық элементтің реттік нөмірі нені көрсетеді?", answers: ["Нейтрон санын", "Протон санын", "Молекула санын"], correct: "Протон санын", explain: "Реттік нөмір атом ядросындағы протон санымен тең." },
    { question: "Қышқыл ортада көк лакмус қандай түске өзгереді?", answers: ["Қызылға", "Жасылға", "Өзгермейді"], correct: "Қызылға", explain: "Көк лакмус қышқыл ортада қызыл түске айналады." },
    { question: "Ас тұзының формуласы қайсы?", answers: ["HCl", "NaOH", "NaCl"], correct: "NaCl", explain: "Ас тұзы натрий мен хлор атомдарынан құралған." },
    { question: "Бөлме температурасында сұйық күйде болатын металл?", answers: ["Темір", "Сынап", "Мыс"], correct: "Сынап", explain: "Сынап қалыпты бөлме температурасында сұйық күйде болады." },
    { question: "Көмірқышқыл газының формуласы қандай?", answers: ["CO₂", "O₂", "H₂"], correct: "CO₂", explain: "Көмірқышқыл газы бір көміртек және екі оттегі атомынан тұрады." },
    { question: "Химиялық реакция кезінде не түзіледі?", answers: ["Жаңа заттар", "Тек жаңа пішін", "Тек жаңа көлем"], correct: "Жаңа заттар", explain: "Реакцияда атомдар қайта топтасып, қасиеттері басқа заттар пайда болады." },
    { question: "Асыл газдар периодтық кестенің қай тобында орналасқан?", answers: ["1-топта", "18-топта", "2-топта"], correct: "18-топта", explain: "Гелий, неон және аргон сияқты асыл газдар 18-топқа жатады." }
  ];
  const scoreLabel = document.querySelector("#score");
  const bestLabel = document.querySelector("#best-score");
  const stepLabel = document.querySelector("#quiz-step");
  const progressLabel = document.querySelector("#quiz-progress-text");
  const progressBar = document.querySelector("#quiz-progress");
  const resultLabel = document.querySelector("#quiz-result");
  const nextButton = document.querySelector("#quiz-next");
  const streakLabel = document.querySelector("#quiz-streak");
  let order = [];
  let current = 0;
  let score = 0;
  let correctCount = 0;
  let streak = 0;
  let locked = false;
  let best = Number(localStorage.getItem("chemistry-quiz-best") || 0);
  bestLabel.textContent = best;

  const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);
  const startQuiz = () => {
    order = shuffle(questions);
    current = 0;
    score = 0;
    correctCount = 0;
    streak = 0;
    scoreLabel.textContent = "0";
    streakLabel.textContent = "Қатарынан: 0";
    nextButton.hidden = true;
    resultLabel.textContent = "Дұрыс жауапқа 10 ұпай, ал қатарынан дұрыс жауаптарға бонустық ұпай беріледі.";
    renderQuestion();
  };

  const renderQuestion = () => {
    locked = false;
    const item = order[current];
    stepLabel.textContent = `Сұрақ ${current + 1}`;
    progressLabel.textContent = `${current + 1} / ${order.length}`;
    progressBar.style.width = `${(current / order.length) * 100}%`;
    quizGame.replaceChildren();

    const title = document.createElement("h2");
    title.className = "quiz-question";
    title.textContent = item.question;
    const choices = document.createElement("div");
    choices.className = "quiz-choices";
    shuffle(item.answers).forEach((answer, index) => {
      const button = document.createElement("button");
      button.className = "quiz-choice";
      button.type = "button";
      button.innerHTML = `<span class="choice-letter">${String.fromCharCode(65 + index)}</span>`;
      const text = document.createElement("span");
      text.textContent = answer;
      button.append(text);
      button.addEventListener("click", () => selectAnswer(button, answer, item));
      choices.append(button);
    });
    quizGame.append(title, choices);
    resultLabel.textContent = "Жауаптардың бірін таңда.";
    resultLabel.className = "quiz-result";
    nextButton.hidden = true;
  };

  const selectAnswer = (selected, answer, item) => {
    if (locked) return;
    locked = true;
    quizGame.querySelectorAll(".quiz-choice").forEach((button) => {
      button.disabled = true;
      if (button.lastElementChild.textContent === item.correct) button.classList.add("correct");
    });
    if (answer === item.correct) {
      streak++;
      correctCount++;
      const bonus = streak >= 3 ? 5 : 0;
      score += 10 + bonus;
      scoreLabel.textContent = score;
      streakLabel.textContent = `Қатарынан: ${streak}${bonus ? " · +5 бонус!" : ""}`;
      resultLabel.textContent = `Дұрыс! ${item.explain}`;
      resultLabel.classList.add("is-correct");
    } else {
      streak = 0;
      streakLabel.textContent = "Қатарынан: 0";
      selected.classList.add("incorrect");
      resultLabel.textContent = `Бұл жолы дұрыс болмады. ${item.explain}`;
      resultLabel.classList.add("is-incorrect");
    }
    nextButton.textContent = current === order.length - 1 ? "Нәтижені көру ✨" : "Келесі сұрақ →";
    nextButton.hidden = false;
  };

  const showResults = () => {
    progressBar.style.width = "100%";
    stepLabel.textContent = "Викторина аяқталды";
    progressLabel.textContent = `${order.length} / ${order.length}`;
    const percent = Math.round((correctCount / order.length) * 100);
    const heading = document.createElement("h2");
    heading.className = "quiz-question result-heading";
    heading.textContent = percent === 100 ? "Керемет! Нағыз химия білгірісің! 🏆" : percent >= 60 ? "Жақсы нәтиже! Тағы бір айналым? 🧪" : "Жақсы бастама! Тағы байқап көр! ⚗️";
    const summary = document.createElement("p");
    summary.className = "quiz-summary";
    summary.textContent = `${correctCount}/${order.length} дұрыс жауап · ${percent}% · ${score} ұпай`;
    const replay = document.createElement("button");
    replay.className = "btn primary";
    replay.type = "button";
    replay.textContent = "Қайта ойнау ↻";
    replay.addEventListener("click", startQuiz);
    quizGame.replaceChildren(heading, summary, replay);
    resultLabel.textContent = "Сұрақтар араластырылды — келесі жолы жаңа ретпен келеді.";
    nextButton.hidden = true;
    if (score > best) {
      best = score;
      localStorage.setItem("chemistry-quiz-best", String(best));
      bestLabel.textContent = best;
      resultLabel.textContent = "Жаңа жеке рекорд! 🥇 " + resultLabel.textContent;
    }
  };

  nextButton.addEventListener("click", () => {
    if (current === order.length - 1) showResults();
    else { current++; renderQuestion(); }
  });
  startQuiz();
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#contact-result").textContent =
      "Бұл — демонстрациялық форма. Хабарлама серверге жіберілмейді.";
    contactForm.reset();
  });
}
