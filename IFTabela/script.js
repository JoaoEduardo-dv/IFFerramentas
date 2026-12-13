
const elements = [
    // Número, símbolo, nome, massa, grupo, período, categoria

    [1,"H","Hidrogênio","1,008",1,1,"nonmetal"],
    [2,"He","Hélio","4,0026",18,1,"noble"],
    [3,"Li","Lítio","6,94",1,2,"alkali"],
    [4,"Be","Berílio","9,0122",2,2,"alkaline"],
    [5,"B","Boro","10,81",13,2,"metalloid"],
    [6,"C","Carbono","12,011",14,2,"nonmetal"],
    [7,"N","Nitrogênio","14,007",15,2,"nonmetal"],
    [8,"O","Oxigênio","15,999",16,2,"nonmetal"],
    [9,"F","Flúor","18,998",17,2,"halogen"],
    [10,"Ne","Neônio","20,180",18,2,"noble"],

    [11,"Na","Sódio","22,990",1,3,"alkali"],
    [12,"Mg","Magnésio","24,305",2,3,"alkaline"],
    [13,"Al","Alumínio","26,982",13,3,"post-transition"],
    [14,"Si","Silício","28,085",14,3,"metalloid"],
    [15,"P","Fósforo","30,974",15,3,"nonmetal"],
    [16,"S","Enxofre","32,06",16,3,"nonmetal"],
    [17,"Cl","Cloro","35,45",17,3,"halogen"],
    [18,"Ar","Argônio","39,948",18,3,"noble"],

    [19,"K","Potássio","39,098",1,4,"alkali"],
    [20,"Ca","Cálcio","40,078",2,4,"alkaline"],
    [21,"Sc","Escândio","44,956",3,4,"transition"],
    [22,"Ti","Titânio","47,867",4,4,"transition"],
    [23,"V","Vanádio","50,942",5,4,"transition"],
    [24,"Cr","Crômio","51,996",6,4,"transition"],
    [25,"Mn","Manganês","54,938",7,4,"transition"],
    [26,"Fe","Ferro","55,845",8,4,"transition"],
    [27,"Co","Cobalto","58,933",9,4,"transition"],
    [28,"Ni","Níquel","58,693",10,4,"transition"],
    [29,"Cu","Cobre","63,546",11,4,"transition"],
    [30,"Zn","Zinco","65,38",12,4,"transition"],
    [31,"Ga","Gálio","69,723",13,4,"post-transition"],
    [32,"Ge","Germânio","72,630",14,4,"metalloid"],
    [33,"As","Arsênio","74,922",15,4,"metalloid"],
    [34,"Se","Selênio","78,971",16,4,"nonmetal"],
    [35,"Br","Bromo","79,904",17,4,"halogen"],
    [36,"Kr","Criptônio","83,798",18,4,"noble"],

    [37,"Rb","Rubídio","85,468",1,5,"alkali"],
    [38,"Sr","Estrôncio","87,62",2,5,"alkaline"],
    [39,"Y","Ítrio","88,906",3,5,"transition"],
    [40,"Zr","Zircônio","91,224",4,5,"transition"],
    [41,"Nb","Nióbio","92,906",5,5,"transition"],
    [42,"Mo","Molibdênio","95,95",6,5,"transition"],
    [43,"Tc","Tecnécio","[98]",7,5,"transition"],
    [44,"Ru","Rutênio","101,07",8,5,"transition"],
    [45,"Rh","Ródio","102,91",9,5,"transition"],
    [46,"Pd","Paládio","106,42",10,5,"transition"],
    [47,"Ag","Prata","107,87",11,5,"transition"],
    [48,"Cd","Cádmio","112,41",12,5,"transition"],
    [49,"In","Índio","114,82",13,5,"post-transition"],
    [50,"Sn","Estanho","118,71",14,5,"post-transition"],
    [51,"Sb","Antimônio","121,76",15,5,"metalloid"],
    [52,"Te","Telúrio","127,60",16,5,"metalloid"],
    [53,"I","Iodo","126,90",17,5,"halogen"],
    [54,"Xe","Xenônio","131,29",18,5,"noble"],

    [55,"Cs","Césio","132,91",1,6,"alkali"],
    [56,"Ba","Bário","137,33",2,6,"alkaline"],
    [57,"La","Lantânio","138,91",null,6,"lanthanide"],
    [58,"Ce","Cério","140,12",null,6,"lanthanide"],
    [59,"Pr","Praseodímio","140,91",null,6,"lanthanide"],
    [60,"Nd","Neodímio","144,24",null,6,"lanthanide"],
    [61,"Pm","Promécio","[145]",null,6,"lanthanide"],
    [62,"Sm","Samário","150,36",null,6,"lanthanide"],
    [63,"Eu","Európio","151,96",null,6,"lanthanide"],
    [64,"Gd","Gadolínio","157,25",null,6,"lanthanide"],
    [65,"Tb","Térbio","158,93",null,6,"lanthanide"],
    [66,"Dy","Disprósio","162,50",null,6,"lanthanide"],
    [67,"Ho","Hólmio","164,93",null,6,"lanthanide"],
    [68,"Er","Érbio","167,26",null,6,"lanthanide"],
    [69,"Tm","Túlio","168,93",null,6,"lanthanide"],
    [70,"Yb","Itérbio","173,05",null,6,"lanthanide"],
    [71,"Lu","Lutécio","174,97",null,6,"lanthanide"],

    [72,"Hf","Háfnio","178,49",4,6,"transition"],
    [73,"Ta","Tântalo","180,95",5,6,"transition"],
    [74,"W","Tungstênio","183,84",6,6,"transition"],
    [75,"Re","Rênio","186,21",7,6,"transition"],
    [76,"Os","Ósmio","190,23",8,6,"transition"],
    [77,"Ir","Irídio","192,22",9,6,"transition"],
    [78,"Pt","Platina","195,08",10,6,"transition"],
    [79,"Au","Ouro","196,97",11,6,"transition"],
    [80,"Hg","Mercúrio","200,59",12,6,"transition"],
    [81,"Tl","Tálio","204,38",13,6,"post-transition"],
    [82,"Pb","Chumbo","207,2",14,6,"post-transition"],
    [83,"Bi","Bismuto","208,98",15,6,"post-transition"],
    [84,"Po","Polônio","[209]",16,6,"post-transition"],
    [85,"At","Astato","[210]",17,6,"halogen"],
    [86,"Rn","Radônio","[222]",18,6,"noble"],

    [87,"Fr","Frâncio","[223]",1,7,"alkali"],
    [88,"Ra","Rádio","[226]",2,7,"alkaline"],
    [89,"Ac","Actínio","[227]",null,7,"actinide"],
    [90,"Th","Tório","232,04",null,7,"actinide"],
    [91,"Pa","Protactínio","231,04",null,7,"actinide"],
    [92,"U","Urânio","238,03",null,7,"actinide"],
    [93,"Np","Netúnio","[237]",null,7,"actinide"],
    [94,"Pu","Plutônio","[244]",null,7,"actinide"],
    [95,"Am","Amerício","[243]",null,7,"actinide"],
    [96,"Cm","Cúrio","[247]",null,7,"actinide"],
    [97,"Bk","Berquélio","[247]",null,7,"actinide"],
    [98,"Cf","Califórnio","[251]",null,7,"actinide"],
    [99,"Es","Einstênio","[252]",null,7,"actinide"],
    [100,"Fm","Férmio","[257]",null,7,"actinide"],
    [101,"Md","Mendelévio","[258]",null,7,"actinide"],
    [102,"No","Nobélio","[259]",null,7,"actinide"],
    [103,"Lr","Laurêncio","[266]",null,7,"actinide"],

    [104,"Rf","Rutherfórdio","[267]",4,7,"transition"],
    [105,"Db","Dúbnio","[268]",5,7,"transition"],
    [106,"Sg","Seabórgio","[269]",6,7,"transition"],
    [107,"Bh","Bóhrio","[270]",7,7,"transition"],
    [108,"Hs","Hássio","[277]",8,7,"transition"],
    [109,"Mt","Meitnério","[278]",9,7,"unknown"],
    [110,"Ds","Darmstádtio","[281]",10,7,"unknown"],
    [111,"Rg","Roentgênio","[282]",11,7,"unknown"],
    [112,"Cn","Copernício","[285]",12,7,"unknown"],
    [113,"Nh","Nihônio","[286]",13,7,"unknown"],
    [114,"Fl","Fleróvio","[289]",14,7,"unknown"],
    [115,"Mc","Moscóvio","[290]",15,7,"unknown"],
    [116,"Lv","Livermório","[293]",16,7,"unknown"],
    [117,"Ts","Tenessino","[294]",17,7,"unknown"],
    [118,"Og","Oganessônio","[294]",18,7,"unknown"]
];

// --------------------------------------------------
// REFERÊNCIAS E ELEMENTOS DA PÁGINA
// --------------------------------------------------

const periodicTable = document.getElementById("periodicTable");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const clearSearch = document.getElementById("clearSearch");
const elementCount = document.getElementById("elementCount");

const detailsEmpty = document.getElementById("detailsEmpty");
const elementDetails = document.getElementById("elementDetails");

let selectedElement = null;

// Nomes das categorias
const categories = {
    alkali: "Metal alcalino",
    alkaline: "Metal alcalino-terroso",
    transition: "Metal de transição",
    "post-transition": "Metal pós-transição",
    metalloid: "Semimetal",
    nonmetal: "Ametal",
    halogen: "Halogênio",
    noble: "Gás nobre",
    lanthanide: "Lantanídeo",
    actinide: "Actinídeo",
    unknown: "Propriedades desconhecidas"
};

// --------------------------------------------------
// CRIAÇÃO DOS ELEMENTOS
// --------------------------------------------------

function createElementCard(element) {
    const [number, symbol, name, mass, group, period, category] = element;

    const card = document.createElement("button");
    card.type = "button";
    card.className = `element ${category}`;
    card.dataset.number = number;
    card.dataset.category = category;
    card.setAttribute("aria-label", `${name}, número atômico ${number}`);

    card.innerHTML = `
        <span class="atomic-number">${number}</span>
        <strong class="symbol">${symbol}</strong>
        <span class="element-name">${name}</span>
    `;

    if (category === "lanthanide") {
        card.style.gridRow = "8";
        card.style.gridColumn = String(number - 53);
    } else if (category === "actinide") {
        card.style.gridRow = "9";
        card.style.gridColumn = String(number - 85);
    } else {
        card.style.gridRow = String(period);
        card.style.gridColumn = String(group);
    }

    card.addEventListener("click", () => {
        selectElement(number);
    });

    return card;
}

// --------------------------------------------------
// ESPAÇOS INDICATIVOS DAS SÉRIES
// --------------------------------------------------

function createPlaceholder(symbol, name, row, column) {
    const card = document.createElement("div");

    card.className = "element placeholder";
    card.style.gridRow = String(row);
    card.style.gridColumn = String(column);

    card.innerHTML = `
        <strong class="symbol">${symbol}</strong>
        <span class="element-name">${name}</span>
    `;

    return card;
}

// --------------------------------------------------
// MONTAGEM DA TABELA
// --------------------------------------------------

function renderTable() {
    periodicTable.innerHTML = "";

    const normalElements = elements.filter(element =>
        element[6] !== "lanthanide" &&
        element[6] !== "actinide"
    );

    normalElements.forEach(element => {
        periodicTable.appendChild(createElementCard(element));
    });

    // Espaços reservados para as duas séries inferiores
    periodicTable.appendChild(
        createPlaceholder("*", "57–71", 6, 3)
    );

    periodicTable.appendChild(
        createPlaceholder("**", "89–103", 7, 3)
    );

    // Linhas de lantanídeos e actinídeos
    elements
        .filter(element =>
            element[6] === "lanthanide" ||
            element[6] === "actinide"
        )
        .forEach(element => {
            periodicTable.appendChild(createElementCard(element));
        });

    applyFilters();
}

// --------------------------------------------------
// SELEÇÃO DE ELEMENTOS
// --------------------------------------------------

function selectElement(number) {
    const element = elements.find(item => item[0] === number);

    if (!element) return;

    selectedElement = number;

    const [
        atomicNumber,
        symbol,
        name,
        mass,
        group,
        period,
        category
    ] = element;

    const categoryName = categories[category];

    detailsEmpty.hidden = true;
    elementDetails.hidden = false;

    document.getElementById("detailNumber").textContent = atomicNumber;
    document.getElementById("detailSymbol").textContent = symbol;
    document.getElementById("detailName").textContent = name;

    document.getElementById("detailTitle").textContent = name;
    document.getElementById("detailCategory").textContent = categoryName;

    document.getElementById("detailAtomic").textContent = atomicNumber;
    document.getElementById("detailMass").textContent = mass;
    document.getElementById("detailGroup").textContent =
        group === null ? "Série f" : group;

    document.getElementById("detailPeriod").textContent = period;
    document.getElementById("detailBlock").textContent = getBlock(element);
    document.getElementById("detailType").textContent = getElementType(category);

    const bigElement = document.getElementById("detailElement");
    bigElement.className = `big-element ${category}`;

    document.querySelectorAll(".element.selected").forEach(card => {
        card.classList.remove("selected");
    });

    const selectedCard = document.querySelector(
        `.element[data-number="${number}"]`
    );

    if (selectedCard) {
        selectedCard.classList.add("selected");
    }

    if (window.innerWidth < 800) {
        document.getElementById("detailsSection").scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    }
}

// --------------------------------------------------
// CLASSIFICAÇÃO E BLOCO
// --------------------------------------------------

function getBlock(element) {
    const category = element[6];
    const group = element[4];

    if (category === "lanthanide" || category === "actinide") {
        return "f";
    }

    if (group === 1 || group === 2) {
        return "s";
    }

    if (group >= 13 && group <= 18) {
        return "p";
    }

    return "d";
}

function getElementType(category) {
    if (category === "alkali" ||
        category === "alkaline" ||
        category === "transition" ||
        category === "post-transition" ||
        category === "lanthanide" ||
        category === "actinide") {
        return "Metal";
    }

    if (category === "metalloid") {
        return "Semimetal";
    }

    if (category === "unknown") {
        return "Não definido";
    }

    return "Ametal";
}

// --------------------------------------------------
// PESQUISA E FILTROS
// --------------------------------------------------

function normalizeText(text) {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function applyFilters() {
    const query = normalizeText(searchInput.value);
    const category = categoryFilter.value;

    let visibleCount = 0;

    document.querySelectorAll(".element:not(.placeholder)").forEach(card => {
        const number = Number(card.dataset.number);
        const element = elements.find(item => item[0] === number);

        const [, symbol, name] = element;

        const matchesSearch =
            !query ||
            normalizeText(name).includes(query) ||
            normalizeText(symbol).includes(query) ||
            String(number).includes(query);

        const matchesCategory =
            category === "all" ||
            element[6] === category;

        const visible = matchesSearch && matchesCategory;

        card.classList.toggle("filtered-out", !visible);

        if (visible) {
            visibleCount++;
        }
    });

    elementCount.textContent =
        `${visibleCount} ${visibleCount === 1 ? "elemento" : "elementos"}`;

    clearSearch.classList.toggle("visible", searchInput.value.length > 0);

    if (selectedElement !== null) {
        const selectedCard = document.querySelector(
            `.element[data-number="${selectedElement}"]`
        );

        if (selectedCard && selectedCard.classList.contains("filtered-out")) {
            selectedCard.classList.remove("selected");
        } else if (selectedCard) {
            selectedCard.classList.add("selected");
        }
    }
}

// --------------------------------------------------
// EVENTOS
// --------------------------------------------------

searchInput.addEventListener("input", applyFilters);

categoryFilter.addEventListener("change", applyFilters);

clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    searchInput.focus();
    applyFilters();
});

// --------------------------------------------------
// INICIALIZAÇÃO
// --------------------------------------------------

renderTable();
