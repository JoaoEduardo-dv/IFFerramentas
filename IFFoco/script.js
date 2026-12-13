
const timerDisplay = document.getElementById("timer");
const timerLabel = document.getElementById("timerLabel");
const timerStatus = document.getElementById("timerStatus");

const startButton = document.getElementById("startButton");
const resetButton = document.getElementById("resetButton");
const saveSettings = document.getElementById("saveSettings");

const progressCircle = document.getElementById("progressCircle");

const cyclesDisplay = document.getElementById("cycles");
const focusTimeDisplay = document.getElementById("focusTime");

const focusInput = document.getElementById("focusDuration");
const shortInput = document.getElementById("shortDuration");
const longInput = document.getElementById("longDuration");

const modes = document.querySelectorAll(".mode");

const CIRCUMFERENCE = 2 * Math.PI * 110;

let durations = {
    focus: 25,
    short: 5,
    long: 15
};

let currentMode = "focus";
let totalSeconds = durations.focus * 60;
let remainingSeconds = totalSeconds;

let interval = null;
let running = false;

let completedCycles = 0;
let totalFocusMinutes = 0;

progressCircle.style.strokeDasharray = CIRCUMFERENCE;

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(secs).padStart(2, "0")
    );
}

function updateDisplay() {
    timerDisplay.textContent = formatTime(remainingSeconds);

    const progress = remainingSeconds / totalSeconds;
    const offset = CIRCUMFERENCE * (1 - progress);

    progressCircle.style.strokeDashoffset = offset;

    if (currentMode === "focus") {
        timerLabel.textContent = "TEMPO DE FOCO";
        progressCircle.style.stroke = "#7655d9";
    } else {
        timerLabel.textContent =
            currentMode === "short"
                ? "PAUSA CURTA"
                : "PAUSA LONGA";

        progressCircle.style.stroke = "#16a085";
    }

    document.title = formatTime(remainingSeconds) + " | IFFoco";
}

function updateStatistics() {
    cyclesDisplay.textContent = completedCycles;
    focusTimeDisplay.textContent = totalFocusMinutes + " min";
}

function stopTimer() {
    clearInterval(interval);
    interval = null;
    running = false;
}

function startTimer() {
    if (running) {
        stopTimer();
        startButton.textContent = "Continuar";
        timerStatus.textContent = "Temporizador pausado";
        return;
    }

    if (remainingSeconds <= 0) {
        remainingSeconds = totalSeconds;
    }

    running = true;
    startButton.textContent = "Pausar";
    timerStatus.textContent = "Mantenha o foco!";

    interval = setInterval(() => {
        remainingSeconds--;

        if (remainingSeconds <= 0) {
            remainingSeconds = 0;
            updateDisplay();
            finishSession();
            return;
        }

        updateDisplay();
    }, 1000);
}

function finishSession() {
    stopTimer();

    startButton.textContent = "Iniciar novamente";
    timerStatus.textContent = "Etapa concluída!";

    if (currentMode === "focus") {
        completedCycles++;
        totalFocusMinutes += durations.focus;
        updateStatistics();
    }

    const message = currentMode === "focus"
        ? "Parabéns! Seu período de foco terminou. Aproveite para descansar."
        : "Sua pausa terminou. Quando estiver pronto, volte aos estudos.";

    alert(message);
}

function selectMode(mode) {
    stopTimer();

    currentMode = mode;
    totalSeconds = durations[mode] * 60;
    remainingSeconds = totalSeconds;

    modes.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.mode === mode
        );
    });

    startButton.textContent =
        mode === "focus" ? "Iniciar foco" : "Iniciar pausa";

    timerStatus.textContent = "Pronto para começar?";

    updateDisplay();
}

function resetTimer() {
    stopTimer();

    remainingSeconds = totalSeconds;

    startButton.textContent =
        currentMode === "focus" ? "Iniciar foco" : "Iniciar pausa";

    timerStatus.textContent = "Temporizador reiniciado";

    updateDisplay();
}

function applySettings() {
    const focus = Number(focusInput.value);
    const short = Number(shortInput.value);
    const long = Number(longInput.value);

    const valid =
        Number.isInteger(focus) && focus >= 1 && focus <= 180 &&
        Number.isInteger(short) && short >= 1 && short <= 60 &&
        Number.isInteger(long) && long >= 1 && long <= 90;

    if (!valid) {
        alert("Informe tempos válidos dentro dos limites indicados.");
        return;
    }

    durations = {
        focus,
        short,
        long
    };

    selectMode(currentMode);

    alert("Configurações aplicadas com sucesso!");
}

startButton.addEventListener("click", startTimer);

resetButton.addEventListener("click", resetTimer);

saveSettings.addEventListener("click", applySettings);

modes.forEach(button => {
    button.addEventListener("click", () => {
        selectMode(button.dataset.mode);
    });
});

updateDisplay();
updateStatistics();
