
const expressionInput = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const angleButton = document.getElementById("angleMode");

let angleMode = "DEG";
let lastAnswer = 0;

// --------------------------------------------------
// INSERÇÃO DE VALORES
// --------------------------------------------------

function insertValue(value) {
    const start = expressionInput.selectionStart;
    const end = expressionInput.selectionEnd;
    const current = expressionInput.value;

    expressionInput.value =
        current.substring(0, start) +
        value +
        current.substring(end);

    const newPosition = start + value.length;

    expressionInput.focus();
    expressionInput.setSelectionRange(newPosition, newPosition);
}

function clearCalculator() {
    expressionInput.value = "";
    resultDisplay.textContent = "0";
    expressionInput.focus();
}

function backspace() {
    const start = expressionInput.selectionStart;
    const end = expressionInput.selectionEnd;
    const current = expressionInput.value;

    if (start !== end) {
        expressionInput.value =
            current.substring(0, start) +
            current.substring(end);

        expressionInput.setSelectionRange(start, start);
    } else if (start > 0) {
        expressionInput.value =
            current.substring(0, start - 1) +
            current.substring(end);

        expressionInput.setSelectionRange(start - 1, start - 1);
    }

    expressionInput.focus();
}

function toggleSign() {
    const value = expressionInput.value.trim();

    if (!value) {
        insertValue("-");
        return;
    }

    expressionInput.value = `-(${value})`;
    expressionInput.focus();
}

// --------------------------------------------------
// INTERPRETADOR MATEMÁTICO
// --------------------------------------------------

function calculateExpression(source) {
    const text = source
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/π/g, "pi")
        .replace(/,/g, ".");

    let position = 0;

    function skipSpaces() {
        while (/\s/.test(text[position] || "")) {
            position++;
        }
    }

    function match(char) {
        skipSpaces();

        if (text[position] === char) {
            position++;
            return true;
        }

        return false;
    }

    function readNumber() {
        skipSpaces();

        const remaining = text.slice(position);
        const found = remaining.match(
            /^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i
        );

        if (!found) {
            throw new Error("Número inválido.");
        }

        position += found[0].length;
        return Number(found[0]);
    }

    function readIdentifier() {
        skipSpaces();

        const found = text.slice(position).match(/^[a-zA-Z]+/);

        if (!found) {
            return null;
        }

        position += found[0].length;
        return found[0].toLowerCase();
    }

    function factorial(number) {
        if (!Number.isInteger(number) || number < 0) {
            throw new Error("O fatorial exige um inteiro não negativo.");
        }

        if (number > 170) {
            throw new Error("Número muito grande para calcular o fatorial.");
        }

        let result = 1;

        for (let i = 2; i <= number; i++) {
            result *= i;
        }

        return result;
    }

    function applyFunction(name, value) {
        const toRadians = angleMode === "DEG"
            ? value * Math.PI / 180
            : value;

        const toDegrees = value => angleMode === "DEG"
            ? value * 180 / Math.PI
            : value;

        switch (name) {
            case "sqrt":
                if (value < 0) {
                    throw new Error("Não existe raiz real de número negativo.");
                }
                return Math.sqrt(value);

            case "log":
                if (value <= 0) {
                    throw new Error("O logaritmo exige um número positivo.");
                }
                return Math.log10(value);

            case "ln":
                if (value <= 0) {
                    throw new Error("O logaritmo exige um número positivo.");
                }
                return Math.log(value);

            case "sin":
                return Math.sin(toRadians);

            case "cos":
                return Math.cos(toRadians);

            case "tan":
                if (Math.abs(Math.cos(toRadians)) < 1e-12) {
                    throw new Error("Tangente indefinida nesse ângulo.");
                }
                return Math.tan(toRadians);

            case "asin":
                if (value < -1 || value > 1) {
                    throw new Error("O valor do arco-seno deve estar entre -1 e 1.");
                }
                return toDegrees(Math.asin(value));

            case "acos":
                if (value < -1 || value > 1) {
                    throw new Error("O valor do arco-cosseno deve estar entre -1 e 1.");
                }
                return toDegrees(Math.acos(value));

            case "atan":
                return toDegrees(Math.atan(value));

            default:
                throw new Error("Função desconhecida.");
        }
    }

    // Soma e subtração
    function parseExpression() {
        let value = parseTerm();

        while (true) {
            if (match("+")) {
                value += parseTerm();
            } else if (match("-")) {
                value -= parseTerm();
            } else {
                break;
            }
        }

        return value;
    }

    // Multiplicação e divisão
    function parseTerm() {
        let value = parseUnary();

        while (true) {
            if (match("*")) {
                value *= parseUnary();
            } else if (match("/")) {
                const divisor = parseUnary();

                if (divisor === 0) {
                    throw new Error("Não é possível dividir por zero.");
                }

                value /= divisor;
            } else {
                break;
            }
        }

        return value;
    }

    // Sinais positivos e negativos
    function parseUnary() {
        if (match("+")) {
            return parseUnary();
        }

        if (match("-")) {
            return -parseUnary();
        }

        return parsePower();
    }

    // Potenciação
    function parsePower() {
        let value = parsePostfix();

        if (match("^")) {
            value = Math.pow(value, parseUnary());
        }

        return value;
    }

    // Fatorial e porcentagem
    function parsePostfix() {
        let value = parsePrimary();

        while (true) {
            if (match("!")) {
                value = factorial(value);
            } else if (match("%")) {
                value /= 100;
            } else {
                break;
            }
        }

        return value;
    }

    // Números, constantes, funções e parênteses
    function parsePrimary() {
        skipSpaces();

        if (match("(")) {
            const value = parseExpression();

            if (!match(")")) {
                throw new Error("Parênteses não foram fechados.");
            }

            return value;
        }

        const current = text[position];

        if (current === undefined) {
            throw new Error("Expressão incompleta.");
        }

        if (/[0-9.]/.test(current)) {
            return readNumber();
        }

        const identifier = readIdentifier();

        if (identifier) {
            if (identifier === "pi") {
                return Math.PI;
            }

            if (identifier === "e") {
                return Math.E;
            }

            if (identifier === "ans") {
                return lastAnswer;
            }

            const allowedFunctions = [
                "sqrt", "log", "ln",
                "sin", "cos", "tan",
                "asin", "acos", "atan"
            ];

            if (!allowedFunctions.includes(identifier)) {
                throw new Error("Operação ou constante desconhecida.");
            }

            if (!match("(")) {
                throw new Error("Utilize parênteses após a função.");
            }

            const argument = parseExpression();

            if (!match(")")) {
                throw new Error("Parênteses não foram fechados.");
            }

            return applyFunction(identifier, argument);
        }

        throw new Error("Expressão inválida.");
    }

    const result = parseExpression();

    skipSpaces();

    if (position < text.length) {
        throw new Error("Verifique a expressão digitada.");
    }

    if (!Number.isFinite(result)) {
        throw new Error("Resultado fora do intervalo permitido.");
    }

    return result;
}

// --------------------------------------------------
// FORMATAÇÃO E RESULTADOS
// --------------------------------------------------

function formatResult(number) {
    if (Math.abs(number) < 1e-12) {
        number = 0;
    }

    return Number(number.toPrecision(12)).toLocaleString("pt-BR", {
        maximumFractionDigits: 10,
        useGrouping: false
    });
}

function calculate() {
    const expression = expressionInput.value.trim();

    if (!expression) {
        resultDisplay.textContent = "0";
        return;
    }

    try {
        const result = calculateExpression(expression);

        lastAnswer = result;
        resultDisplay.textContent = formatResult(result);

    } catch (error) {
        resultDisplay.textContent = "Expressão inválida";
    }
}

// --------------------------------------------------
// EVENTOS DOS BOTÕES
// --------------------------------------------------

document.querySelectorAll("[data-insert]").forEach(button => {
    button.addEventListener("click", () => {
        insertValue(button.dataset.insert);
    });
});

document.querySelectorAll("[data-action]").forEach(button => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;

        if (action === "clear") {
            clearCalculator();
        }

        if (action === "backspace") {
            backspace();
        }

        if (action === "calculate") {
            calculate();
        }
    });
});

// Botão de sinal positivo/negativo
document.querySelector('[data-insert="±"]')
    .addEventListener("click", toggleSign);

// Alternância entre graus e radianos
angleButton.addEventListener("click", () => {
    angleMode = angleMode === "DEG" ? "RAD" : "DEG";
    angleButton.textContent = angleMode;
});

// Exemplos prontos
document.querySelectorAll("[data-example]").forEach(button => {
    button.addEventListener("click", () => {
        expressionInput.value = button.dataset.example;
        expressionInput.focus();
        calculate();
    });
});

// --------------------------------------------------
// TECLADO FÍSICO
// --------------------------------------------------

expressionInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
        calculate();
    }

    if (event.key === "Escape") {
        clearCalculator();
    }
});
