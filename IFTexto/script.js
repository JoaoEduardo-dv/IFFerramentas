
const textInput = document.getElementById("textInput");
const result = document.getElementById("result");

const wordsDisplay = document.getElementById("words");
const charactersDisplay = document.getElementById("characters");
const noSpacesDisplay = document.getElementById("noSpaces");
const paragraphsDisplay = document.getElementById("paragraphs");
const linesDisplay = document.getElementById("lines");
const readingTimeDisplay = document.getElementById("readingTime");

const status = document.getElementById("status");

function analyzeText() {
    const text = textInput.value;

    const words = text.trim()
        ? text.trim().split(/\s+/).length
        : 0;

    const paragraphs = text.trim()
        ? text.trim().split(/\n\s*\n/).length
        : 0;

    const lines = text.length
        ? text.split("\n").length
        : 0;

    const readingMinutes = Math.ceil(words / 200);

    wordsDisplay.textContent = words;
    charactersDisplay.textContent = text.length;
    noSpacesDisplay.textContent = text.replace(/\s/g, "").length;
    paragraphsDisplay.textContent = paragraphs;
    linesDisplay.textContent = lines;

    readingTimeDisplay.textContent =
        words === 0 ? "0 min" : readingMinutes + " min";

    status.textContent = words + " palavras identificadas";
}

function transform(action) {
    let text = textInput.value;

    if (!text.trim()) {
        alert("Digite um texto antes de utilizar as ferramentas.");
        textInput.focus();
        return;
    }

    switch (action) {
        case "upper":
            text = text.toLocaleUpperCase("pt-BR");
            break;

        case "lower":
            text = text.toLocaleLowerCase("pt-BR");
            break;

        case "capitalize":
            text = text.replace(
                /(^\s*\p{L}|[.!?]\s+\p{L})/gu,
                letter => letter.toLocaleUpperCase("pt-BR")
            );
            break;

        case "clean":
            text = text
                .replace(/[ \t]+/g, " ")
                .replace(/\n{3,}/g, "\n\n")
                .trim();
            break;

        case "lines":
            text = text.split("\n")
                .map(line => line.trim())
                .filter(Boolean)
                .join("\n");
            break;

        case "reverse":
            text = text.split("\n").reverse().join("\n");
            break;
    }

    result.value = text;
}

async function copyText(text) {
    if (!text) {
        alert("Não há conteúdo para copiar.");
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        alert("Texto copiado com sucesso!");
    } catch {
        alert("Não foi possível copiar. Selecione o texto e copie manualmente.");
    }
}

textInput.addEventListener("input", analyzeText);

document.querySelectorAll("[data-action]").forEach(button => {
    button.addEventListener("click", () => {
        transform(button.dataset.action);
    });
});

document.getElementById("copyButton").addEventListener("click", () => {
    copyText(textInput.value);
});

document.getElementById("copyResult").addEventListener("click", () => {
    copyText(result.value);
});

document.getElementById("clearButton").addEventListener("click", () => {
    textInput.value = "";
    result.value = "";
    analyzeText();
});

analyzeText();
