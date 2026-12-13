
const units = {
    length: {
        label: "Comprimento",
        defaultFrom: "km",
        defaultTo: "m",
        items: [
            { id: "km", name: "Quilômetro (km)", factor: 1000 },
            { id: "m", name: "Metro (m)", factor: 1 },
            { id: "dm", name: "Decímetro (dm)", factor: 0.1 },
            { id: "cm", name: "Centímetro (cm)", factor: 0.01 },
            { id: "mm", name: "Milímetro (mm)", factor: 0.001 },
            { id: "mi", name: "Milha (mi)", factor: 1609.344 },
            { id: "yd", name: "Jarda (yd)", factor: 0.9144 },
            { id: "ft", name: "Pé (ft)", factor: 0.3048 },
            { id: "in", name: "Polegada (in)", factor: 0.0254 }
        ]
    },

    mass: {
        label: "Massa",
        defaultFrom: "kg",
        defaultTo: "g",
        items: [
            { id: "t", name: "Tonelada (t)", factor: 1000000 },
            { id: "kg", name: "Quilograma (kg)", factor: 1000 },
            { id: "g", name: "Grama (g)", factor: 1 },
            { id: "mg", name: "Miligrama (mg)", factor: 0.001 },
            { id: "lb", name: "Libra (lb)", factor: 453.59237 },
            { id: "oz", name: "Onça (oz)", factor: 28.349523125 }
        ]
    },

    temperature: {
        label: "Temperatura",
        defaultFrom: "C",
        defaultTo: "F",
        items: [
            { id: "C", name: "Celsius (°C)" },
            { id: "F", name: "Fahrenheit (°F)" },
            { id: "K", name: "Kelvin (K)" }
        ]
    },

    volume: {
        label: "Volume",
        defaultFrom: "L",
        defaultTo: "mL",
        items: [
            { id: "m3", name: "Metro cúbico (m³)", factor: 1000 },
            { id: "L", name: "Litro (L)", factor: 1 },
            { id: "mL", name: "Mililitro (mL)", factor: 0.001 },
            { id: "cm3", name: "Centímetro cúbico (cm³)", factor: 0.001 },
            { id: "gal", name: "Galão americano (gal)", factor: 3.785411784 },
            { id: "cup", name: "Xícara americana (cup)", factor: 0.2365882365 },
            { id: "floz", name: "Onça fluida americana (fl oz)", factor: 0.0295735296 }
        ]
    },

    area: {
        label: "Área",
        defaultFrom: "m2",
        defaultTo: "cm2",
        items: [
            { id: "km2", name: "Quilômetro quadrado (km²)", factor: 1000000 },
            { id: "ha", name: "Hectare (ha)", factor: 10000 },
            { id: "m2", name: "Metro quadrado (m²)", factor: 1 },
            { id: "dm2", name: "Decímetro quadrado (dm²)", factor: 0.01 },
            { id: "cm2", name: "Centímetro quadrado (cm²)", factor: 0.0001 },
            { id: "mm2", name: "Milímetro quadrado (mm²)", factor: 0.000001 }
        ]
    },

    time: {
        label: "Tempo",
        defaultFrom: "h",
        defaultTo: "min",
        items: [
            { id: "day", name: "Dia", factor: 86400 },
            { id: "h", name: "Hora (h)", factor: 3600 },
            { id: "min", name: "Minuto (min)", factor: 60 },
            { id: "s", name: "Segundo (s)", factor: 1 },
            { id: "ms", name: "Milissegundo (ms)", factor: 0.001 }
        ]
    },

    speed: {
        label: "Velocidade",
        defaultFrom: "kmh",
        defaultTo: "ms",
        items: [
            { id: "kmh", name: "Quilômetro por hora (km/h)", factor: 1 / 3.6 },
            { id: "ms", name: "Metro por segundo (m/s)", factor: 1 },
            { id: "mph", name: "Milha por hora (mph)", factor: 0.44704 },
            { id: "knot", name: "Nó (kn)", factor: 0.5144444444 }
        ]
    },

    data: {
        label: "Dados digitais",
        defaultFrom: "GB",
        defaultTo: "MB",
        items: [
            { id: "bit", name: "Bit (bit)", factor: 1 },
            { id: "byte", name: "Byte (B)", factor: 8 },
            { id: "KB", name: "Kilobyte (KB)", factor: 8000 },
            { id: "MB", name: "Megabyte (MB)", factor: 8000000 },
            { id: "GB", name: "Gigabyte (GB)", factor: 8000000000 },
            { id: "TB", name: "Terabyte (TB)", factor: 8000000000000 },
            { id: "KiB", name: "Kibibyte (KiB)", factor: 8192 },
            { id: "MiB", name: "Mebibyte (MiB)", factor: 8388608 },
            { id: "GiB", name: "Gibibyte (GiB)", factor: 8589934592 },
            { id: "TiB", name: "Tebibyte (TiB)", factor: 8796093022208 }
        ]
    }
};

// --------------------------------------------------
// ELEMENTOS DA PÁGINA
// --------------------------------------------------

const categorySelect = document.getElementById("categorySelect");
const fromValue = document.getElementById("fromValue");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const toValue = document.getElementById("toValue");

const swapButton = document.getElementById("swapButton");
const convertButton = document.getElementById("convertButton");
const clearButton = document.getElementById("clearButton");
const copyButton = document.getElementById("copyButton");

const resultDescription = document.getElementById("resultDescription");
const copyFeedback = document.getElementById("copyFeedback");

let currentResult = null;
let currentCategory = "length";

// --------------------------------------------------
// FORMATAÇÃO
// --------------------------------------------------

function formatNumber(number) {
    if (Object.is(number, -0) || Math.abs(number) < 1e-14) {
        number = 0;
    }

    return new Intl.NumberFormat("pt-BR", {
        maximumSignificantDigits: 12
    }).format(number);
}

function parseInput(value) {
    const normalized = value.trim().replace(",", ".");

    if (!normalized) {
        throw new Error("Digite um valor para realizar a conversão.");
    }

    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(normalized)) {
        throw new Error("Digite um número válido.");
    }

    const number = Number(normalized);

    if (!Number.isFinite(number)) {
        throw new Error("O valor informado é inválido.");
    }

    return number;
}

// --------------------------------------------------
// CARREGAMENTO DAS UNIDADES
// --------------------------------------------------

function populateUnits(category) {
    const data = units[category];

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    data.items.forEach(unit => {
        const optionFrom = document.createElement("option");
        optionFrom.value = unit.id;
        optionFrom.textContent = unit.name;

        const optionTo = document.createElement("option");
        optionTo.value = unit.id;
        optionTo.textContent = unit.name;

        fromUnit.appendChild(optionFrom);
        toUnit.appendChild(optionTo);
    });

    fromUnit.value = data.defaultFrom;
    toUnit.value = data.defaultTo;

    updateConversion();
}

// --------------------------------------------------
// CONVERSÃO DE TEMPERATURA
// --------------------------------------------------

function convertTemperature(value, from, to) {
    let celsius;

    // Primeiro transforma o valor em Celsius
    if (from === "C") {
        celsius = value;
    } else if (from === "F") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    // Depois transforma Celsius na unidade desejada
    if (to === "C") {
        return celsius;
    }

    if (to === "F") {
        return (celsius * 9 / 5) + 32;
    }

    return celsius + 273.15;
}

// --------------------------------------------------
// CONVERSÃO GERAL
// --------------------------------------------------

function convertUnits(value, category, from, to) {
    if (category === "temperature") {
        return convertTemperature(value, from, to);
    }

    const data = units[category];

    const origin = data.items.find(unit => unit.id === from);
    const destination = data.items.find(unit => unit.id === to);

    if (!origin || !destination) {
        throw new Error("Unidade não encontrada.");
    }

    // Todas as unidades da categoria utilizam uma
    // mesma unidade de referência como base.
    return value * origin.factor / destination.factor;
}

// --------------------------------------------------
// DESCRIÇÃO DAS UNIDADES
// --------------------------------------------------

function getUnitName(category, id) {
    const unit = units[category].items.find(item => item.id === id);

    return unit ? unit.name : id;
}

function updateDescription(value, result, category, from, to) {
    const originName = getUnitName(category, from);
    const destinationName = getUnitName(category, to);

    if (from === to) {
        resultDescription.textContent =
            `${formatNumber(value)} ${originName} equivale a ${formatNumber(result)} ${destinationName}.`;
        return;
    }

    resultDescription.textContent =
        `${formatNumber(value)} ${originName} equivale a ${formatNumber(result)} ${destinationName}.`;
}

// --------------------------------------------------
// EXECUÇÃO DA CONVERSÃO
// --------------------------------------------------

function updateConversion() {
    copyFeedback.textContent = "";
    currentResult = null;

    try {
        const value = parseInput(fromValue.value);

        const result = convertUnits(
            value,
            categorySelect.value,
            fromUnit.value,
            toUnit.value
        );

        if (!Number.isFinite(result)) {
            throw new Error("Não foi possível realizar essa conversão.");
        }

        currentResult = result;

        toValue.textContent = formatNumber(result);

        updateDescription(
            value,
            result,
            categorySelect.value,
            fromUnit.value,
            toUnit.value
        );

    } catch (error) {
        toValue.textContent = "—";
        resultDescription.textContent = error.message;
        currentResult = null;
    }
}

// --------------------------------------------------
// TROCA DAS UNIDADES
// --------------------------------------------------

function swapUnits() {
    const previousFrom = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = previousFrom;

    updateConversion();
}

// --------------------------------------------------
// LIMPAR CAMPOS
// --------------------------------------------------

function clearFields() {
    fromValue.value = "";
    toValue.textContent = "—";
    resultDescription.textContent = "Digite um valor para começar.";
    copyFeedback.textContent = "";
    currentResult = null;

    fromValue.focus();
}

// --------------------------------------------------
// COPIAR RESULTADO
// --------------------------------------------------

async function copyResult() {
    if (currentResult === null) {
        copyFeedback.textContent = "Realize uma conversão primeiro.";
        return;
    }

    const text = String(currentResult).replace(".", ",");

    try {
        await navigator.clipboard.writeText(text);
        copyFeedback.textContent = "Resultado copiado!";
    } catch {
        copyFeedback.textContent = "Não foi possível copiar automaticamente.";
    }
}

// --------------------------------------------------
// CATEGORIAS
// --------------------------------------------------

function selectCategory(category) {
    if (!units[category]) return;

    currentCategory = category;
    categorySelect.value = category;

    document.querySelectorAll(".category-card").forEach(card => {
        card.classList.toggle(
            "active",
            card.dataset.category === category
        );
    });

    populateUnits(category);
}

// --------------------------------------------------
// EVENTOS
// --------------------------------------------------

categorySelect.addEventListener("change", () => {
    selectCategory(categorySelect.value);
});

fromUnit.addEventListener("change", updateConversion);
toUnit.addEventListener("change", updateConversion);

fromValue.addEventListener("input", updateConversion);

convertButton.addEventListener("click", updateConversion);

swapButton.addEventListener("click", swapUnits);

clearButton.addEventListener("click", clearFields);

copyButton.addEventListener("click", copyResult);

// Cartões de categorias
document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
        selectCategory(card.dataset.category);

        document.querySelector(".converter-section").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
});

// Exemplos prontos
document.querySelectorAll(".example-card").forEach(card => {
    card.addEventListener("click", () => {
        const category = card.dataset.category;

        selectCategory(category);

        fromValue.value = card.dataset.value;
        fromUnit.value = card.dataset.from;
        toUnit.value = card.dataset.to;

        updateConversion();

        document.querySelector(".converter-section").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
});

// Inicialização
selectCategory("length");
