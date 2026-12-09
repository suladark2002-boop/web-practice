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
    const filterButtons = document.querySelectorAll(".element-filter");
    let activeCategory = "all";

    const updateElementList = () => {
      const query = elementSearch.value.trim().toLocaleLowerCase("kk");
      let matches = 0;
      allElements.forEach((element) => {
        const matchesSearch = !query || [element.dataset.name, element.dataset.symbol, element.dataset.number]
          .some((value) => value.toLocaleLowerCase("kk").includes(query));
        const matchesCategory = activeCategory === "all" || element.dataset.category === activeCategory;
        const found = matchesSearch && matchesCategory;
        element.hidden = !found;
        if (found) matches++;
      });
      searchHint.textContent = query
        ? (matches ? `${matches} элемент табылды. Элементті басып, мәліметін көріңіз.` : "Сәйкес элемент табылмады. Атауын немесе таңбасын тексеріңіз.")
        : (activeCategory === "all"
          ? "118 элементтің бірін таңдап, қасиеттерін көріңіз."
          : `${matches} элемент көрсетіліп тұр: ${activeCategory}.`);
    };

    elementSearch.addEventListener("input", () => {
      updateElementList();
    });

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        activeCategory = button.dataset.category;
        filterButtons.forEach((item) => item.classList.toggle("active", item === button));
        updateElementList();
      });
    });
  }

  const addToMixerButton = document.querySelector("#mixer-add-selected");
  const mixerSymbols = document.querySelector("#mixer-symbols");
  const mixerFlask = document.querySelector("#mixer-flask");
  const mixerScene = document.querySelector("#mixer-scene");
  const mixerReset = document.querySelector("#mixer-reset");
  const mixerResultLabel = document.querySelector("#mixer-result-label");
  const mixerResultName = document.querySelector("#mixer-result-name");
  const mixerResultInfo = document.querySelector("#mixer-result-info");
  const mixerResultSymbol = document.querySelector("#mixer-result-symbol");

  if (addToMixerButton && mixerSymbols) {
    const mixerElements = [];
    const recipes = [
      { symbols: ["H","H","H","H","O","O"], formula: "2H₂ + O₂ → 2H₂O", name: "Су түзілгенде энергия бөлінеді", info: "Виртуалды көрініс: жарқыл мен бөлшектер энергия бөлінуін бейнелейді. Бұл анимация ғана, нақты тәжірибе емес.", color: "#ffb84d", effect: "explosion" },
      { symbols: ["H","H","O"], formula: "H₂O", name: "Су", info: "Сутегі мен оттегі бірігіп, суды түзеді.", color: "#55c7f3" },
      { symbols: ["H","H","H","H","C"], formula: "CH₄", name: "Метан", info: "Бір көміртек және төрт сутегі атомы метан молекуласын құрайды.", color: "#75dbc7", effect: "flame" },
      { symbols: ["H","H","Cl","Cl"], formula: "H₂Cl₂", name: "Тұз қышқылы молекулалық қоспа", info: "Сутегі мен хлор атомдары химиялық реакцияға ұшырауы мүмкін.", color: "#b4c5e8" },
      { symbols: ["H","Cl"], formula: "HCl", name: "Тұз қышқылы", info: "Сутегі мен хлордың қосылысынан тұз қышқылы түзіледі.", color: "#79d8b4" },
      { symbols: ["Na","Cl"], formula: "NaCl", name: "Ас тұзы", info: "Натрий мен хлор натрий хлоридін — ас тұзын түзеді.", color: "#cfd8ef" },
      { symbols: ["Na","H","O"], formula: "NaOH", name: "Натрий гидроксиді", info: "Натрий, сутегі және оттегі натрий гидроксидін түзеді.", color: "#70dcb9" },
      { symbols: ["C","O","O"], formula: "CO₂", name: "Көмірқышқыл газ", info: "Көміртек және оттегі көмірқышқыл газын түзеді.", color: "#bac8dc", effect: "gas" },
      { symbols: ["S","O","O"], formula: "SO₂", name: "Күкірт диоксиді", info: "Күкірт және оттегі күкірт диоксидін түзеді.", color: "#efd08a", effect: "smoke" },
      { symbols: ["Mg","O"], formula: "MgO", name: "Магний оксиді", info: "Магний оттегімен қоса отырып, ақ ұнтақ — магний оксидін түзеді.", color: "#e6edf7" },
      { symbols: ["Ca","O"], formula: "CaO", name: "Өртем тұз", info: "Кальций мен оттегі кальций оксидін түзеді.", color: "#ece4b9" },
      { symbols: ["Cu","O"], formula: "CuO", name: "Мыс(II) оксиді", info: "Мыс оттегімен реакцияға түсіп, қара мыс оксидін түзеді.", color: "#5a5e69", effect: "glow" },
      { symbols: ["Fe","Fe","O","O","O"], formula: "Fe₂O₃", name: "Темір(III) оксиді", info: "Темір мен оттегіден темір оксиді түзіледі.", color: "#ca8a64", effect: "precipitate" },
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
          chip.dataset.symbol = item.symbol;
          chip.style.setProperty("--atom-color", item.color || "#7bd7e7");
          chip.title = item.name;
          mixerSymbols.append(chip);
        });
      }

      const recipe = recipes.find((item) => recipeKey(item.symbols) === countsKey(mixerElements.map((item) => item.symbol)));
      mixerFlask.classList.toggle("active", mixerElements.length > 0);
      mixerFlask.classList.remove("react", "effect-explosion", "effect-flame", "effect-gas", "effect-smoke", "effect-glow", "effect-precipitate");
      mixerScene?.classList.remove("is-reacting", "effect-explosion", "effect-flame", "effect-gas", "effect-smoke", "effect-glow", "effect-precipitate");
      mixerFlask.closest(".reaction-mixer")?.classList.remove("has-reaction");
      void mixerFlask.offsetWidth;

      if (recipe) {
        mixerFlask.classList.add("react", "active");
        mixerScene?.classList.add("is-reacting");
        mixerFlask.closest(".reaction-mixer")?.classList.add("has-reaction");
        if (recipe.effect) {
          mixerFlask.classList.add(`effect-${recipe.effect}`);
          mixerScene?.classList.add(`effect-${recipe.effect}`);
        }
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
        name: selectedElement.dataset.name,
        color: ({ H: "#76a9ff", O: "#42d4b0", C: "#f1b94e", N: "#5dd2ed", Na: "#af91ff", Cl: "#85d77e", Mg: "#e2d18b", Fe: "#e58c64", S: "#f4d36f", K: "#de84a2", Ca: "#b8c8ea", Cu: "#e38a62" })[selectedElement.dataset.symbol] || selectedElement.dataset.color
      });
      renderMixer();
    });

    mixerReset.addEventListener("click", () => {
      mixerElements.length = 0;
      renderMixer();
    });
  }
}

const moleculeCanvas = document.querySelector("#molecule-canvas");
if (moleculeCanvas) {
  const moleculeReset = document.querySelector("#molecule-reset");
  const moleculeResult = document.querySelector("#molecule-result");
  const moleculeAtoms = [];
  const moleculeColors = { H: "#7585b8", O: "#eb7182", C: "#353b52", N: "#55a9cf", Na: "#9d78d2", Cl: "#58bda5" };

  const moleculeKey = (atoms) => {
    const counts = {};
    atoms.forEach((symbol) => counts[symbol] = (counts[symbol] || 0) + 1);
    const order = ["C", "H", "N", "O", "Na", "Cl"];
    return order
      .filter((symbol) => counts[symbol])
      .map((symbol) => `${symbol}${counts[symbol] > 1 ? counts[symbol] : ""}`)
      .join("");
  };

  const moleculeData = {
    H2O: { name: "Су", formula: "H₂O", info: "Екі сутегі және бір оттегі атомы суды құрайды." },
    CO2: { name: "Көмірқышқыл газ", formula: "CO₂", info: "Бір көміртек және екі оттегі атомы көмірқышқыл газын құрайды." },
    CH4: { name: "Метан", formula: "CH₄", info: "Бір көміртек және төрт сутегі атомы метан молекуласын құрайды." },
    NaCl: { name: "Ас тұзы", formula: "NaCl", info: "Натрий мен хлор атомдары натрий хлоридін құрайды." },
    NH3: { name: "Аммиак", formula: "NH₃", info: "Бір азот және үш сутегі атомы аммиак молекуласын құрайды." },
    O2: { name: "Оттегі молекуласы", formula: "O₂", info: "Екі оттегі атомы бір молекуланы құрайды." },
    H2: { name: "Сутегі молекуласы", formula: "H₂", info: "Екі сутегі атомы сутегі молекуласын құрайды." }
  };

  const renderMolecule = () => {
    moleculeCanvas.querySelectorAll(".canvas-atom").forEach((atom) => atom.remove());
    moleculeCanvas.querySelector(".molecule-placeholder")?.remove();

    moleculeAtoms.forEach((symbol) => {
      const atom = document.createElement("span");
      atom.className = "canvas-atom";
      atom.textContent = symbol;
      atom.style.background = moleculeColors[symbol];
      moleculeCanvas.append(atom);
    });

    if (!moleculeAtoms.length) {
      const placeholder = document.createElement("span");
      placeholder.className = "molecule-placeholder";
      placeholder.textContent = "Атомды басыңыз немесе сүйреңіз";
      moleculeCanvas.append(placeholder);
      moleculeResult.querySelector("strong").textContent = "Әлі молекула жоқ";
      moleculeResult.querySelector("p").textContent = "Атомдарды дұрыс ретпен қосып, молекула табыңыз.";
      return;
    }

    const key = moleculeKey(moleculeAtoms);
    const found = moleculeData[key];
    if (found) {
      moleculeResult.querySelector("span").textContent = "Молекула табылды";
      moleculeResult.querySelector("strong").textContent = `${found.name} · ${found.formula}`;
      moleculeResult.querySelector("p").textContent = found.info;
    } else {
      moleculeResult.querySelector("span").textContent = "Модель құрастырылды";
      moleculeResult.querySelector("strong").textContent = `${moleculeAtoms.length} атом қосылды`;
      moleculeResult.querySelector("p").textContent = "Бұл қоспа белгіленген молекулаға сәйкес келмейді. Тізімді өзгертіп көріңіз.";
    }
  };

  document.querySelectorAll(".atom-token").forEach((token) => {
    token.addEventListener("dragstart", (event) => event.dataTransfer.setData("text/plain", token.dataset.symbol));
    token.addEventListener("click", () => {
      if (moleculeAtoms.length < 12) {
        moleculeAtoms.push(token.dataset.symbol);
        renderMolecule();
      }
    });
  });
  moleculeCanvas.addEventListener("dragover", (event) => {
    event.preventDefault();
    moleculeCanvas.classList.add("drag-over");
  });
  moleculeCanvas.addEventListener("dragleave", () => moleculeCanvas.classList.remove("drag-over"));
  moleculeCanvas.addEventListener("drop", (event) => {
    event.preventDefault();
    moleculeCanvas.classList.remove("drag-over");
    const symbol = event.dataTransfer.getData("text/plain");
    if (moleculeColors[symbol] && moleculeAtoms.length < 12) {
      moleculeAtoms.push(symbol);
      renderMolecule();
    }
  });
  moleculeReset?.addEventListener("click", () => {
    moleculeAtoms.length = 0;
    renderMolecule();
  });
}

const quizGame = document.querySelector("#quiz-game");
if (quizGame) {
  const questions = [
    { difficulty: "easy", question: "Судың химиялық формуласы қандай?", answers: ["CO₂", "H₂O", "NaCl"], correct: "H₂O", explain: "Су молекуласы екі сутегі және бір оттегі атомынан тұрады." },
    { difficulty: "easy", question: "Ас тұзының формуласы қайсы?", answers: ["HCl", "NaOH", "NaCl"], correct: "NaCl", explain: "Ас тұзы натрий мен хлор атомдарынан құралған." },
    { difficulty: "easy", question: "Көмірқышқыл газының формуласы қандай?", answers: ["CO₂", "O₂", "H₂"], correct: "CO₂", explain: "Көмірқышқыл газы бір көміртек және екі оттегі атомынан тұрады." },
    { difficulty: "easy", question: "Қай газ оттегіні ауамен араластырғанда адамдар тыныс алады?", answers: ["Азот", "Оттегі", "Гелий"], correct: "Оттегі", explain: "Оттегі тыныс алу және тотығу реакциялары үшін қажет." },
    { difficulty: "easy", question: "Ас содасының химиялық формуласы қандай?", answers: ["NaHCO₃", "NaCl", "CO₂"], correct: "NaHCO₃", explain: "Ас содасы — натрий гидрокарбонаты, оның формуласы NaHCO₃." },
    { difficulty: "medium", question: "Химиялық элементтің реттік нөмірі нені көрсетеді?", answers: ["Нейтрон санын", "Протон санын", "Молекула санын"], correct: "Протон санын", explain: "Реттік нөмір атом ядросындағы протон санымен тең." },
    { difficulty: "medium", question: "Қышқыл ортада көк лакмус қандай түске өзгереді?", answers: ["Қызылға", "Жасылға", "Өзгермейді"], correct: "Қызылға", explain: "Көк лакмус қышқыл ортада қызыл түске айналады." },
    { difficulty: "medium", question: "Химиялық реакция кезінде не түзіледі?", answers: ["Жаңа заттар", "Тек жаңа пішін", "Тек жаңа көлем"], correct: "Жаңа заттар", explain: "Реакцияда атомдар қайта топтасып, қасиеттері басқа заттар пайда болады." },
    { difficulty: "medium", question: "Асыл газдар периодтық кестенің қай тобында орналасқан?", answers: ["1-топта", "18-топта", "2-топта"], correct: "18-топта", explain: "Гелий, неон және аргон сияқты асыл газдар 18-топқа жатады." },
    { difficulty: "medium", question: "pH мәні 7 болатын орта қандай?", answers: ["Қышқыл", "Бейтарап", "Сілтілі"], correct: "Бейтарап", explain: "pH 7 — бейтарап ортаның көрсеткіші; таза су осыған жуық." },
    { difficulty: "hard", question: "Бөлме температурасында сұйық күйде болатын металл?", answers: ["Темір", "Сынап", "Мыс"], correct: "Сынап", explain: "Сынап қалыпты бөлме температурасында сұйық күйде болады." },
    { difficulty: "hard", question: "Нейтралдану реакциясының негізгі өнімі қандай болады?", answers: ["Тек газ", "Тұз және су", "Тек металл"], correct: "Тұз және су", explain: "Қышқыл мен негіз реакциясында әдетте тұз және су түзіледі." },
    { difficulty: "hard", question: "Атомның сыртқы қабатындағы электрондар не деп аталады?", answers: ["Валенттік электрондар", "Жартылай өткізгіштер", "Изотоптар"], correct: "Валенттік электрондар", explain: "Валенттік электрондар химиялық байланысқа қатысуға мүмкіндік береді." },
    { difficulty: "hard", question: "Изотоптардың айырмашылығы неде?", answers: ["Протон санында", "Нейтрон санында", "Электрон зарядында"], correct: "Нейтрон санында", explain: "Изотоптар бір элементтің әртүрлі нейтрон саны бар нұсқалары." },
    { difficulty: "hard", question: "1 моль затта шамамен қанша бөлшек бар?", answers: ["6,02 × 10²³", "3,14 × 10⁸", "1,00 × 10³"], correct: "6,02 × 10²³", explain: "Авогадро тұрақтысы бойынша 1 мольде шамамен 6,02 × 10²³ бөлшек болады." }
  ];
  const scoreLabel = document.querySelector("#score");
  const bestLabel = document.querySelector("#best-score");
  const stepLabel = document.querySelector("#quiz-step");
  const progressLabel = document.querySelector("#quiz-progress-text");
  const progressBar = document.querySelector("#quiz-progress");
  const resultLabel = document.querySelector("#quiz-result");
  const nextButton = document.querySelector("#quiz-next");
  const streakLabel = document.querySelector("#quiz-streak");
  const levelNote = document.querySelector("#quiz-level-note");
  const levels = {
    easy: { title: "Оңай", points: 10, bestKey: "chemistry-quiz-best-easy" },
    medium: { title: "Орташа", points: 15, bestKey: "chemistry-quiz-best-medium" },
    hard: { title: "Қиын", points: 20, bestKey: "chemistry-quiz-best-hard" }
  };
  let order = [];
  let current = 0;
  let score = 0;
  let correctCount = 0;
  let streak = 0;
  let locked = false;
  let activeDifficulty = "easy";
  let timerEnabled = true;
  let timeLeft = 30;
  let timerInterval = null;
  let best = 0;
  const loadBest = () => {
    const stored = localStorage.getItem(levels[activeDifficulty].bestKey);
    const legacyEasyBest = activeDifficulty === "easy" ? localStorage.getItem("chemistry-quiz-best") : null;
    best = Number(stored ?? legacyEasyBest ?? 0);
    bestLabel.textContent = best;
    levelNote.textContent = `${levels[activeDifficulty].title} деңгейі: дұрыс жауапқа ${levels[activeDifficulty].points} ұпай.`;
  };
  loadBest();

  document.querySelectorAll(".difficulty-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeDifficulty = button.dataset.difficulty;
      document.querySelectorAll(".difficulty-button").forEach((item) => item.classList.toggle("active", item === button));
      loadBest();
      startQuiz();
    });
  });

  const timerLabel = document.querySelector("#quiz-timer");
  const timerToggle = document.querySelector("#quiz-timer-toggle");
  const stopTimer = () => {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
  };
  const startTimer = () => {
    stopTimer();
    if (!timerEnabled) {
      timerLabel.textContent = "Өшірулі";
      timerLabel.classList.remove("warning");
      return;
    }
    timeLeft = 30;
    timerLabel.textContent = "0:30";
    timerLabel.classList.remove("warning");
    timerInterval = setInterval(() => {
      timeLeft--;
      timerLabel.textContent = `0:${String(timeLeft).padStart(2, "0")}`;
      timerLabel.classList.toggle("warning", timeLeft <= 10);
      if (timeLeft <= 0) {
        stopTimer();
        if (!locked) {
          locked = true;
          streak = 0;
          streakLabel.textContent = "Қатарынан: 0";
          quizGame.querySelectorAll(".quiz-choice").forEach((button) => {
            button.disabled = true;
            if (button.lastElementChild.textContent === order[current].correct) button.classList.add("correct");
          });
          quizGame.closest(".quiz-card").classList.remove("answer-wrong");
          quizGame.closest(".quiz-card").classList.add("answer-wrong");
          resultLabel.textContent = `Уақыт бітті. Дұрыс жауап: ${order[current].correct}. ${order[current].explain}`;
          resultLabel.className = "quiz-result is-incorrect";
          nextButton.textContent = current === order.length - 1 ? "Нәтижені көру ✨" : "Келесі сұрақ →";
          nextButton.hidden = false;
        }
      }
    }, 1000);
  };

  timerToggle?.addEventListener("click", () => {
    timerEnabled = !timerEnabled;
    timerToggle.textContent = timerEnabled ? "Өшіру" : "Қосу";
    timerToggle.setAttribute("aria-pressed", String(timerEnabled));
    if (timerEnabled) startTimer();
    else { stopTimer(); timerLabel.textContent = "Өшірулі"; timerLabel.classList.remove("warning"); }
  });

  const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);
  const startQuiz = () => {
    order = shuffle(questions.filter((item) => item.difficulty === activeDifficulty));
    progressLabel.textContent = `${order.length} сұрақ`;
    current = 0;
    score = 0;
    correctCount = 0;
    streak = 0;
    scoreLabel.textContent = "0";
    streakLabel.textContent = "Қатарынан: 0";
    stopTimer();
    nextButton.hidden = true;
    resultLabel.textContent = `Дұрыс жауапқа ${levels[activeDifficulty].points} ұпай беріледі. Қатарынан 3 дұрыс жауаптан бастап +5 бонус қосылады.`;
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
    startTimer();
  };

  const selectAnswer = (selected, answer, item) => {
    if (locked) return;
    locked = true;
    stopTimer();
    const quizCard = quizGame.closest(".quiz-card");
    quizCard.classList.remove("answer-correct", "answer-wrong");
    void quizCard.offsetWidth;
    quizGame.querySelectorAll(".quiz-choice").forEach((button) => {
      button.disabled = true;
      if (button.lastElementChild.textContent === item.correct) button.classList.add("correct");
    });
    if (answer === item.correct) {
      streak++;
      correctCount++;
      const bonus = streak >= 3 ? 5 : 0;
      score += levels[activeDifficulty].points + bonus;
      scoreLabel.textContent = score;
      streakLabel.textContent = `Қатарынан: ${streak}${bonus ? " · +5 бонус!" : ""}`;
      resultLabel.textContent = `Дұрыс! +${levels[activeDifficulty].points} ұпай${bonus ? " және +5 бонус" : ""}. ${item.explain}`;
      resultLabel.classList.add("is-correct");
      quizCard.classList.add("answer-correct");
    } else {
      streak = 0;
      streakLabel.textContent = "Қатарынан: 0";
      selected.classList.add("incorrect");
      resultLabel.textContent = `Бұл жолы дұрыс болмады. Дұрыс жауап: ${item.correct}. ${item.explain}`;
      resultLabel.classList.add("is-incorrect");
      quizCard.classList.add("answer-wrong");
    }
    nextButton.textContent = current === order.length - 1 ? "Нәтижені көру ✨" : "Келесі сұрақ →";
    nextButton.hidden = false;
  };

  const showResults = () => {
    stopTimer();
    progressBar.style.width = "100%";
    stepLabel.textContent = "Викторина аяқталды";
    progressLabel.textContent = `${order.length} / ${order.length}`;
    const percent = Math.round((correctCount / order.length) * 100);
    const heading = document.createElement("h2");
    heading.className = "quiz-question result-heading";
    heading.textContent = percent === 100 ? "Керемет! Нағыз химия білгірісің! 🏆" : percent >= 60 ? "Жақсы нәтиже! Тағы бір айналым? 🧪" : "Жақсы бастама! Тағы байқап көр! ⚗️";
    const summary = document.createElement("p");
    summary.className = "quiz-summary";
    summary.textContent = `${levels[activeDifficulty].title} деңгейі · ${correctCount}/${order.length} дұрыс жауап · ${percent}% · ${score} ұпай`;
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
      localStorage.setItem(levels[activeDifficulty].bestKey, String(best));
      if (activeDifficulty === "easy") localStorage.setItem("chemistry-quiz-best", String(best));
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

const balanceTrainer = document.querySelector("#balance-trainer");
if (balanceTrainer) {
  const tasks = [
    { left: ["H2", "O2"], right: ["H2O"], hints: ["Өнім жағында бір H₂O молекуласында бір O атомы бар.", "Алдымен O₂ мен H₂O алдындағы сандарды, содан кейін H₂ санын теңестір."] },
    { left: ["N2", "H2"], right: ["NH3"], hints: ["N₂ сол жақта екі азот атомын береді.", "NH₃ алдындағы коэффициентті 2 етіп көріп, сутекті содан кейін теңестір."] },
    { left: ["Fe", "O2"], right: ["Fe2O3"], hints: ["Fe₂O₃ формуласында 2 Fe және 3 O атомы бар.", "Оттек атомдарын 6-ға келтіріп, қалған коэффициенттерді тап."] },
    { left: ["Al", "O2"], right: ["Al2O3"], hints: ["Al₂O₃ құрамындағы оттек санын жұп қыл.", "Екі Al₂O₃ үшін 6 O атомы керек; сол жақтағы O₂ санын есепте."] },
    { left: ["HCl", "NaOH"], right: ["NaCl", "H2O"], hints: ["Әр жақтағы Na мен Cl атомдарынан баста.", "Бұл теңдеуде барлық заттың алдындағы ең кіші коэффициент 1 болады."] },
    { left: ["Na", "Cl2"], right: ["NaCl"], hints: ["Cl₂ молекуласында екі хлор атомы бар.", "NaCl алдына 2 қойып, натрий атомдарын теңестір."] }
  ];
  const equation = document.querySelector("#balance-equation");
  const progress = document.querySelector("#balance-progress");
  const feedback = document.querySelector("#balance-feedback");
  const hint = document.querySelector("#balance-hint");
  const checkButton = document.querySelector("#balance-check");
  const hintButton = document.querySelector("#balance-hint-button");
  const nextButton = document.querySelector("#balance-next");
  let taskIndex = 0;
  let hintIndex = 0;

  const buildSide = (formulas, startIndex) => {
    const side = document.createElement("div");
    side.className = "balance-side";
    formulas.forEach((formula, index) => {
      if (index) {
        const plus = document.createElement("span");
        plus.className = "balance-plus";
        plus.textContent = "+";
        side.append(plus);
      }
      const term = document.createElement("label");
      term.className = "balance-term";
      const coefficient = document.createElement("input");
      coefficient.className = "balance-coefficient";
      coefficient.type = "number";
      coefficient.inputMode = "numeric";
      coefficient.min = "1";
      coefficient.max = "10";
      coefficient.step = "1";
      coefficient.value = "1";
      coefficient.dataset.termIndex = String(startIndex + index);
      coefficient.setAttribute("aria-label", `${formula} алдындағы коэффициент`);
      const formulaLabel = document.createElement("span");
      formulaLabel.className = "balance-formula";
      formulaLabel.innerHTML = formula.replace(/(\d+)/g, "<sub>$1</sub>");
      term.append(coefficient, formulaLabel);
      side.append(term);
    });
    return side;
  };

  const renderTask = () => {
    const task = tasks[taskIndex];
    const arrow = document.createElement("span");
    arrow.className = "balance-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    equation.replaceChildren(buildSide(task.left, 0), arrow, buildSide(task.right, task.left.length));
    equation.setAttribute("aria-label", `${task.left.join(" плюс ")} өнімдері ${task.right.join(" және ")}`);
    progress.textContent = `${taskIndex + 1} / ${tasks.length}`;
    feedback.textContent = "Коэффициенттерді енгізіп, жауабыңды тексер.";
    feedback.className = "balance-feedback";
    hint.textContent = "";
    hint.hidden = true;
    hintIndex = 0;
    nextButton.hidden = true;
    nextButton.textContent = taskIndex === tasks.length - 1 ? "Қайта бастау ↻" : "Келесі теңдеу →";
  };

  const showHint = () => {
    const hints = tasks[taskIndex].hints;
    hint.textContent = hintIndex < hints.length ? `Ишара: ${hints[hintIndex++]}` : "Ишараның бәрі көрсетілді. Әр элементтің атомын екі жақтан қайта сана.";
    hint.hidden = false;
  };

  const readAtomCounts = (formulas, coefficients) => {
    const counts = Object.create(null);
    formulas.forEach((formula, index) => {
      for (const match of formula.matchAll(/([A-Z][a-z]?)(\d*)/g)) {
        const symbol = match[1];
        const quantity = Number(match[2] || 1) * coefficients[index];
        counts[symbol] = (counts[symbol] || 0) + quantity;
      }
    });
    return counts;
  };

  const gcd = (first, second) => {
    while (second) [first, second] = [second, first % second];
    return first;
  };

  checkButton.addEventListener("click", () => {
    const task = tasks[taskIndex];
    const inputs = [...equation.querySelectorAll(".balance-coefficient")];
    const coefficients = inputs.map((input) => input.valueAsNumber);
    if (coefficients.some((value) => !Number.isInteger(value) || value < 1 || value > 10)) {
      feedback.textContent = "Әр коэффициентті 1 мен 10 аралығындағы бүтін сан етіп енгіз.";
      feedback.className = "balance-feedback is-incorrect";
      return;
    }

    const leftCounts = readAtomCounts(task.left, coefficients.slice(0, task.left.length));
    const rightCounts = readAtomCounts(task.right, coefficients.slice(task.left.length));
    const atoms = new Set([...Object.keys(leftCounts), ...Object.keys(rightCounts)]);
    const balanced = [...atoms].every((atom) => leftCounts[atom] === rightCounts[atom]);
    if (!balanced) {
      feedback.textContent = "Әзірше тең емес. Әр заттағы атомдарды екі жақтан салыстыр.";
      feedback.className = "balance-feedback is-incorrect";
      showHint();
      return;
    }

    const commonFactor = coefficients.reduce((factor, value) => gcd(factor, value));
    if (commonFactor > 1) {
      feedback.textContent = `Атом саны тең, бірақ коэффициенттерді ең кіші сандарға келтір. Барлығын ${commonFactor}-ге бөл.`;
      feedback.className = "balance-feedback is-incorrect";
      return;
    }

    inputs.forEach((input) => { input.disabled = true; });
    feedback.textContent = "Дұрыс! Әр элемент атомының саны теңдеудің екі жағында да бірдей.";
    feedback.className = "balance-feedback is-correct";
    nextButton.hidden = false;
  });

  hintButton.addEventListener("click", showHint);
  nextButton.addEventListener("click", () => {
    taskIndex = taskIndex === tasks.length - 1 ? 0 : taskIndex + 1;
    renderTask();
  });
  renderTask();
}

const simulatorRun = document.querySelector("#simulator-run");
if (simulatorRun) {
  const substanceA = document.querySelector("#reaction-substance-a");
  const substanceB = document.querySelector("#reaction-substance-b");
  const indicator = document.querySelector("#reaction-indicator");
  const stage = document.querySelector("#reaction-stage");
  const beakerASymbol = document.querySelector("#beaker-a-symbol");
  const beakerBSymbol = document.querySelector("#beaker-b-symbol");
  const resultSymbol = document.querySelector("#reaction-result-symbol");
  const outputLabel = document.querySelector("#reaction-output-label");
  const outputName = document.querySelector("#reaction-output-name");
  const outputInfo = document.querySelector("#reaction-output-info");
  const resetButton = document.querySelector("#simulator-reset");

  const substances = {
    HCl: "HCl", NaOH: "NaOH", NaHCO3: "NaHCO₃", CH3COOH: "CH₃COOH",
    H2: "H₂", O2: "O₂", CuSO4: "CuSO₄", Fe: "Fe"
  };
  const reactions = [
    { pair: ["HCl", "NaOH"], name: "Нейтралдану реакциясы", equation: "HCl + NaOH → NaCl + H₂O", result: "NaCl + H₂O", info: "Қышқыл мен негіз әрекеттесіп, ас тұзы мен су түзіледі.", color: "#79d8c4" },
    { pair: ["NaHCO3", "CH3COOH"], name: "Көмірқышқыл газ бөлінуі", equation: "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑", result: "CO₂↑", info: "Сода мен сірке қышқылы әрекеттесіп, көпіршік шығарады.", color: "#dce6f7" },
    { pair: ["H2", "O2"], name: "Сутектің жануы", equation: "2H₂ + O₂ → 2H₂O", result: "H₂O", info: "Сутегі мен оттегі реакциясында су түзіледі.", color: "#63c8ef" },
    { pair: ["CuSO4", "Fe"], name: "Қорытпалы алмасу реакциясы", equation: "Fe + CuSO₄ → FeSO₄ + Cu↓", result: "Cu↓", info: "Темір мыстан белсенді әрі мыс сульфат ерітіндісінен мыс ығыстырады.", color: "#c9895c" },
    { pair: ["HCl", "NaHCO3"], name: "Тұз мен газ түзілу реакциясы", equation: "NaHCO₃ + HCl → NaCl + H₂O + CO₂↑", result: "CO₂↑", info: "Ас содасы мен қышқыл әрекеттесіп, көмірқышқыл газын бөледі.", color: "#c5d9eb" }
  ];
  const pairKey = (a, b) => [a, b].sort().join("|");

  const resetSimulator = () => {
    stage.classList.remove("react");
    beakerASymbol.textContent = "A";
    beakerBSymbol.textContent = "B";
    resultSymbol.textContent = "?";
    outputLabel.textContent = "Қоспа таңдаңыз";
    outputName.textContent = "Реакция әлі басталмаған";
    outputInfo.textContent = "Екі затты таңдап, реакцияны бастаңыз.";
  };

  simulatorRun.addEventListener("click", () => {
    const a = substanceA.value;
    const b = substanceB.value;
    if (!a || !b) {
      outputLabel.textContent = "Таңдау қажет";
      outputName.textContent = "Екі затты да таңдаңыз";
      outputInfo.textContent = "Реакцияны көру үшін бірінші және екінші заттарды таңдаңыз.";
      return;
    }
    if (a === b) {
      beakerASymbol.textContent = substances[a];
      beakerBSymbol.textContent = substances[b];
      resultSymbol.textContent = substances[a];
      outputLabel.textContent = "Реакция байқалмады";
      outputName.textContent = "Бірдей заттар";
      outputInfo.textContent = "Екі бірдей заттың араласуы жаңа затты міндетті түрде тудырмайды.";
      stage.classList.remove("react");
      void stage.offsetWidth;
      stage.classList.add("react");
      return;
    }

    beakerASymbol.textContent = substances[a];
    beakerBSymbol.textContent = substances[b];
    const reaction = reactions.find((item) => pairKey(item.pair[0], item.pair[1]) === pairKey(a, b));
    stage.classList.remove("react");
    void stage.offsetWidth;
    stage.classList.add("react");

    if (reaction) {
      resultSymbol.textContent = reaction.result;
      outputLabel.textContent = "Реакция орын алды";
      outputName.textContent = `${reaction.name} · ${reaction.equation}`;
      const acidBase = pairKey(a, b) === pairKey("HCl", "NaOH") ? "neutral"
        : [a, b].some((value) => ["HCl", "CH3COOH", "CuSO4"].includes(value)) ? "acid"
        : [a, b].some((value) => ["NaOH", "NaHCO3"].includes(value)) ? "base"
        : "neutral";
      const indicatorColors = {
        cabbage: { acid: "#ef8e9c", base: "#69b9a5", neutral: "#9d78d2" },
        blue: { acid: "#ef7182", base: "#55a9cf", neutral: "#55a9cf" },
        red: { acid: "#ef7182", base: "#55a9cf", neutral: "#ef7182" }
      };
      const indicatorName = indicator?.value || "cabbage";
      const color = indicatorColors[indicatorName][acidBase];
      const indicatorText = indicatorName === "cabbage"
        ? (acidBase === "acid" ? "қызғылт-күлгін" : acidBase === "base" ? "көкшіл-жасыл" : "күлгін")
        : (acidBase === "acid" ? "қызыл" : acidBase === "base" ? "көк" : "лакмусқа қарай тұрақты");
      document.querySelector("#reaction-result-orb").style.background =
        `radial-gradient(circle at 35% 28%, rgba(255,255,255,.28), ${color} 70%, rgba(30,45,74,.2))`;
      outputInfo.textContent = `${reaction.info} Индикатор түсі: ${indicatorText}.`;
      stage.style.setProperty("--reaction-color", reaction.color);
    } else {
      resultSymbol.textContent = "—";
      outputLabel.textContent = "Әсер жоқ";
      outputName.textContent = "Белгіленген реакция табылмады";
      outputInfo.textContent = "Бұл виртуалды симуляторда бұл қосылыстың реакциясы қарастырылмаған.";
    }
  });

  resetButton?.addEventListener("click", () => {
    substanceA.value = "";
    substanceB.value = "";
    resetSimulator();
  });
  substanceA.addEventListener("change", () => { beakerASymbol.textContent = substanceA.value ? substances[substanceA.value] : "A"; });
  substanceB.addEventListener("change", () => { beakerBSymbol.textContent = substanceB.value ? substances[substanceB.value] : "B"; });
}

const safetyCheckButton = document.querySelector("#safety-check-button");
if (safetyCheckButton) {
  const safetyRules = document.querySelectorAll(".safety-rule");
  const safetyResult = document.querySelector("#safety-check-result");
  const mistakeAction = document.querySelector("#mistake-action");
  const mistakeCheckButton = document.querySelector("#mistake-check-button");
  const mistakeResult = document.querySelector("#mistake-result");

  safetyCheckButton.addEventListener("click", () => {
    const checkedCount = [...safetyRules].filter((rule) => rule.checked).length;
    safetyResult.className = "safety-check-result";
    if (checkedCount === safetyRules.length) {
      safetyResult.textContent = "Тәжірибеге дайынсыз! Барлық негізгі қауіпсіздік ережелері белгіленді.";
      safetyResult.classList.add("safe");
    } else {
      safetyResult.textContent = `Әлі ${safetyRules.length - checkedCount} ереже тексерілмеген. Тәжірибені бастамас бұрын бәрін орындаңыз.`;
      safetyResult.classList.add("warning");
    }
  });

  const mistakeAdvice = {
    taste: "Тыйым салынады: химикаттарды татып көруге болмайды. Заттың әсері үшін мұғалімге немесе ересек адамға хабарласыңыз.",
    smell: "Тікелей иіскемеңіз. Қажет болса, қолыңызбен сыртқа жағынан жеңіл ауа үрлеу әдісін пайдаланыңыз.",
    mix: "Белгісіз заттарды араластырмаңыз. Ересек адамның рұқсаты мен нұсқауысыз реакция бастамаңыз.",
    closed: "Қатты газ түзетін реакцияларды жабық ыдысқа салуға болмайды — ыдыс жарылуы мүмкін.",
    glasses: "Көзді химикаттан қорғау үшін арнайы көзілдірік киіңіз.",
    safe: "Дұрыс әрекет: зертхана ережелері сақталса, тәжірибе қауіпсіз әрі бақыланатын болады."
  };

  mistakeCheckButton.addEventListener("click", () => {
    const action = mistakeAction.value;
    mistakeResult.className = "mistake-result";
    if (!action) {
      mistakeResult.textContent = "Алдымен тексергіңіз келетін әрекетті таңдаңыз.";
      return;
    }
    mistakeResult.textContent = mistakeAdvice[action];
    mistakeResult.classList.add(action === "safe" ? "safe" : "danger");
  });
}

const virtualNext = document.querySelector("#virtual-next");
if (virtualNext) {
  const virtualSteps = [
    { title: "Әзірлік", text: "Ашық мөлдір стақанды, ас содасы және ас сірке суын дайындаңыз.", className: "", label: "Ыдыс" },
    { title: "Соданы салыңыз", text: "Стақанға жарты шай қасық ас содасын салыңыз.", className: "soda", label: "NaHCO₃" },
    { title: "Сірке суын қосыңыз", text: "Ересек адамның бақылауымен ас сірке суын аз-аздан құйыңыз.", className: "vinegar", label: "CH₃COOH" },
    { title: "Көпіршіктерді бақылаңыз", text: "Сірке суы мен соданың әрекеттесуін бақылаңыз. Көпіршіктер көмірқышқыл газын көрсетеді.", className: "bubbles", label: "CO₂↑" },
    { title: "Қорытынды", text: "Көмірқышқыл газының бөлінуі байқалды. Қоспаны ішпеңіз және жабық ыдысқа құймаңыз.", className: "bubbles", label: "Реакция" }
  ];
  let virtualStep = 0;
  const virtualBack = document.querySelector("#virtual-back");
  const virtualIllustration = document.querySelector("#virtual-illustration");
  const virtualBeakerLabel = document.querySelector("#virtual-beaker-label");
  const virtualStepNumber = document.querySelector("#virtual-step-number");
  const virtualStepTitle = document.querySelector("#virtual-step-title");
  const virtualStepText = document.querySelector("#virtual-step-text");
  const virtualProgress = document.querySelector("#virtual-progress");
  const virtualProgressBar = document.querySelector("#virtual-progress-bar");

  const renderVirtualStep = () => {
    const step = virtualSteps[virtualStep];
    virtualStepNumber.textContent = `${virtualStep + 1}-қадам`;
    virtualStepTitle.textContent = step.title;
    virtualStepText.textContent = step.text;
    virtualBeakerLabel.textContent = step.label;
    virtualIllustration.className = "virtual-illustration";
    if (step.className) virtualIllustration.classList.add(step.className);
    virtualProgress.textContent = `${virtualStep + 1} / ${virtualSteps.length}`;
    virtualProgressBar.style.width = `${((virtualStep + 1) / virtualSteps.length) * 100}%`;
    virtualBack.disabled = virtualStep === 0;
    virtualNext.innerHTML = virtualStep === virtualSteps.length - 1
      ? "Қайта бастау ↻"
      : 'Келесі қадам <span>→</span>';
  };

  virtualNext.addEventListener("click", () => {
    if (virtualStep === virtualSteps.length - 1) virtualStep = 0;
    else virtualStep++;
    renderVirtualStep();
  });
  virtualBack.addEventListener("click", () => {
    if (virtualStep > 0) {
      virtualStep--;
      renderVirtualStep();
    }
  });
  renderVirtualStep();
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

const phSlider = document.querySelector("#ph-slider");
if (phSlider) {
  const phCard = document.querySelector(".ph-card");
  const phValue = document.querySelector("#ph-value");
  const phStatus = document.querySelector("#ph-status");
  const phVialLabel = document.querySelector("#ph-vial-label");
  const phStops = [[0, 0], [2, 22], [4, 50], [6, 96], [7, 132], [8, 164], [10, 205], [12, 238], [14, 270]];

  const hueForPH = (value) => {
    const upperIndex = phStops.findIndex(([point]) => point >= value);
    if (upperIndex <= 0) return phStops[0][1];
    const [lowerValue, lowerHue] = phStops[upperIndex - 1];
    const [upperValue, upperHue] = phStops[upperIndex];
    const amount = (value - lowerValue) / (upperValue - lowerValue);
    return Math.round(lowerHue + (upperHue - lowerHue) * amount);
  };

  const updatePH = () => {
    const value = Number(phSlider.value);
    const color = `hsl(${hueForPH(value)} 68% 48%)`;
    const label = value < 7 ? "Қышқыл орта" : value > 7 ? "Сілтілі орта" : "Бейтарап орта";
    phCard.style.setProperty("--ph-color", color);
    phValue.textContent = `pH ${value}`;
    phVialLabel.textContent = `pH ${value}`;
    phStatus.textContent = `${label} · pH ${value}`;
  };

  phSlider.addEventListener("input", updatePH);
  updatePH();
}

const chemistryVideo = document.querySelector("#chemistry-ai-video");
if (chemistryVideo) {
  const videoFrame = chemistryVideo.closest(".video-frame");
  const posterFallback = document.querySelector("#video-poster-fallback");
  const videoReplayButton = document.querySelector("#video-replay-button");
  let videoAnimationTimer;

  const showVideoFallback = () => {
    videoFrame.classList.add("is-fallback");
    posterFallback.hidden = false;
    videoReplayButton.hidden = false;
  };

  chemistryVideo.addEventListener("error", showVideoFallback);
  if (chemistryVideo.error || chemistryVideo.networkState === 3) showVideoFallback();
  chemistryVideo.addEventListener("loadedmetadata", () => {
    videoFrame.classList.remove("is-fallback");
    posterFallback.hidden = true;
    videoReplayButton.hidden = true;
  });
  videoReplayButton.addEventListener("click", () => {
    window.clearTimeout(videoAnimationTimer);
    videoFrame.classList.remove("is-playing");
    void videoFrame.offsetWidth;
    videoFrame.classList.add("is-playing");
    videoReplayButton.textContent = "Қайта ойнату";
    videoAnimationTimer = window.setTimeout(() => {
      videoFrame.classList.remove("is-playing");
      videoReplayButton.textContent = "Анимацияны бастау";
    }, 5000);
  });
}

const revealTargets = document.querySelectorAll(".hero-copy, .hero-visual, .element-of-day, .feature-card, .ph-card, .video-card, .stats > div");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal-on-scroll");
    element.style.setProperty("--reveal-delay", `${(index % 3) * 90}ms`);
    revealObserver.observe(element);
  });
}
