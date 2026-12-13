
// ==========================================
// IFMÉTRICA - CALCULADORA DE NOTAS
// ==========================================

const PASSING_GRADE = 60;

// ELEMENTOS
const typeCards = document.querySelectorAll(".type-card");

const semestralSection = document.getElementById("semestralSection");
const anualSection = document.getElementById("anualSection");

const sem2Group = document.getElementById("sem2Group");
const annual4Group = document.getElementById("annual4Group");

const resultSection = document.getElementById("resultSection");
const resultContent = document.getElementById("resultContent");

// ==========================================
// ALTERNAR DISCIPLINA
// ==========================================

let currentType = "semestral";

typeCards.forEach(card => {
    card.addEventListener("click", () => {
        currentType = card.dataset.type;

        typeCards.forEach(item => item.classList.remove("active"));
        card.classList.add("active");

        semestralSection.classList.toggle(
            "hidden",
            currentType !== "semestral"
        );

        anualSection.classList.toggle(
            "hidden",
            currentType !== "anual"
        );

        hideResult();
    });
});

// ==========================================
// ALTERNAR MODO SEMESTRAL
// ==========================================

document.querySelectorAll('input[name="semMode"]').forEach(radio => {
    radio.addEventListener("change", () => {
        const hasTwoGrades = radio.value === "two" && radio.checked;

        sem2Group.classList.toggle("hidden", !hasTwoGrades);

        document.getElementById("sem2").value = "";

        hideResult();
    });
});

// ==========================================
// ALTERNAR MODO ANUAL
// ==========================================

document.querySelectorAll('input[name="annualMode"]').forEach(radio => {
    radio.addEventListener("change", () => {
        const hasFourGrades = radio.value === "four" && radio.checked;

        annual4Group.classList.toggle("hidden", !hasFourGrades);

        document.getElementById("annual4").value = "";

        hideResult();
    });
});

// ==========================================
// VALIDAR NOTAS
// ==========================================

function getGrade(id) {
    const input = document.getElementById(id);
    const value = input.value.trim();

    if (value === "") {
        alert("Por favor, preencha todas as notas solicitadas.");
        input.focus();
        return null;
    }

    const grade = Number(value);

    if (
        !Number.isInteger(grade) ||
        grade < 0 ||
        grade > 100
    ) {
        alert("As notas devem ser números inteiros entre 0 e 100.");
        input.focus();
        return null;
    }

    return grade;
}

// ==========================================
// FORMATAR NÚMEROS
// ==========================================

function formatNumber(value) {
    return Number(value).toLocaleString("pt-BR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}

// Arredondamento para cima da nota necessária.
// Exemplo: 60,34 exige nota 61.

function requiredGrade(value) {
    return Math.ceil(value);
}

// ==========================================
// EXIBIR RESULTADO
// ==========================================

function showResult(html) {
    resultContent.innerHTML = html;

    resultSection.classList.remove("hidden");

    setTimeout(() => {
        resultSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 100);
}

function hideResult() {
    resultSection.classList.add("hidden");
    resultContent.innerHTML = "";
}

// ==========================================
// RESULTADO DE MÉDIA CONCLUÍDA
// ==========================================

function completedResult(average, type) {
    const approved = average >= PASSING_GRADE;

    const status = approved ? "success" : "danger";

    const title = approved
        ? "Você está aprovado!"
        : "Você está em prova final!";

    const message = approved
        ? "Parabéns! Sua média alcançou o mínimo necessário para aprovação."
        : `Sua média ficou abaixo de 60. Faltaram ${formatNumber(PASSING_GRADE - average)} pontos para alcançar a média mínima. Você está em prova final.`;

    showResult(`
        <div class="result-box ${status}">

            <div class="result-status">${title}</div>

            <div class="result-average">
                ${formatNumber(average)}
            </div>

            <div class="result-caption">
                Sua média ${type}
            </div>

            <p class="result-message">
                ${message}
            </p>

            <div class="result-details">
                <div class="detail-item">
                    <small>Média mínima</small>
                    <strong>60</strong>
                </div>

                <div class="detail-item">
                    <small>Sua situação</small>
                    <strong>${approved ? "Aprovado" : "Prova final"}</strong>
                </div>
            </div>

            ${!approved ? `
                <p class="result-note">
                    O cálculo da nota necessária na prova final depende
                    da fórmula de recuperação adotada pela instituição.
                </p>
            ` : ""}

        </div>
    `);
}

// ==========================================
// RESULTADO DE NOTA NECESSÁRIA
// ==========================================

function nextGradeResult(required, currentPoints, type) {

    if (required > 100) {
        showResult(`
            <div class="result-box danger">

                <div class="result-status">
                    Atenção!
                </div>

                <div class="result-average">
                    Acima de 100
                </div>

                <p class="result-message">
                    Mesmo tirando 100 no próximo bimestre,
                    você não conseguirá alcançar média 60.
                    Sua situação será de prova final.
                </p>

                <div class="result-details">
                    <div class="detail-item">
                        <small>Pontos acumulados ponderados</small>
                        <strong>${formatNumber(currentPoints)}</strong>
                    </div>

                    <div class="detail-item">
                        <small>Nota máxima possível</small>
                        <strong>100</strong>
                    </div>
                </div>

            </div>
        `);

        return;
    }

    if (required <= 0) {
        showResult(`
            <div class="result-box success">

                <div class="result-status">
                    Você já garantiu a média!
                </div>

                <div class="result-average">
                    60+
                </div>

                <p class="result-message">
                    Mesmo que sua nota no próximo bimestre seja zero,
                    você ainda alcançará média igual ou superior a 60.
                </p>

                <div class="result-details">
                    <div class="detail-item">
                        <small>Nota necessária</small>
                        <strong>0</strong>
                    </div>

                    <div class="detail-item">
                        <small>Situação</small>
                        <strong>Meta garantida</strong>
                    </div>
                </div>

            </div>
        `);

        return;
    }

    showResult(`
        <div class="result-box warning">

            <div class="result-status">
                Nota necessária no próximo bimestre
            </div>

            <div class="result-average">
                ${required}
            </div>

            <div class="result-caption">
                Pontos necessários para alcançar média 60
            </div>

            <p class="result-message">
                Você precisa tirar pelo menos <strong>${required} pontos</strong>
                no próximo bimestre para alcançar a média mínima de aprovação.
            </p>

            <div class="result-details">
                <div class="detail-item">
                    <small>Sua situação</small>
                    <strong>Em andamento</strong>
                </div>

                <div class="detail-item">
                    <small>Meta de média</small>
                    <strong>60 pontos</strong>
                </div>
            </div>

            <p class="result-note">
                O cálculo considera os pesos dos bimestres de uma
                disciplina ${type}.
            </p>

        </div>
    `);
}

// ==========================================
// CÁLCULO SEMESTRAL
// ==========================================

document.getElementById("calculateSem").addEventListener("click", () => {

    const mode = document.querySelector(
        'input[name="semMode"]:checked'
    ).value;

    const grade1 = getGrade("sem1");

    if (grade1 === null) return;

    // Somente a primeira nota
    if (mode === "one") {

        /*
            Fórmula:
            (N1 × 2 + N2 × 3) / 5 = 60

            N2 = (300 - N1 × 2) / 3
        */

        const points = grade1 * 2;

        const needed = requiredGrade(
            (PASSING_GRADE * 5 - points) / 3
        );

        nextGradeResult(
            needed,
            points,
            "semestral"
        );

        return;
    }

    // Duas notas concluídas
    const grade2 = getGrade("sem2");

    if (grade2 === null) return;

    const average = (
        (grade1 * 2) +
        (grade2 * 3)
    ) / 5;

    completedResult(average, "semestral");
});

// ==========================================
// CÁLCULO ANUAL
// ==========================================

document.getElementById("calculateAnnual").addEventListener("click", () => {

    const mode = document.querySelector(
        'input[name="annualMode"]:checked'
    ).value;

    const grade1 = getGrade("annual1");
    if (grade1 === null) return;

    const grade2 = getGrade("annual2");
    if (grade2 === null) return;

    const grade3 = getGrade("annual3");
    if (grade3 === null) return;

    const points =
        (grade1 * 2) +
        (grade2 * 2) +
        (grade3 * 3);

    // Apenas três bimestres
    if (mode === "three") {

        /*
            Fórmula:
            (N1 × 2 + N2 × 2 + N3 × 3 + N4 × 3) / 10 = 60

            N4 = (600 - pontos acumulados) / 3
        */

        const needed = requiredGrade(
            (PASSING_GRADE * 10 - points) / 3
        );

        nextGradeResult(
            needed,
            points,
            "anual"
        );

        return;
    }

    // Quatro bimestres concluídos
    const grade4 = getGrade("annual4");

    if (grade4 === null) return;

    const average = (
        points +
        (grade4 * 3)
    ) / 10;

    completedResult(average, "anual");
});

// ==========================================
// NOVO CÁLCULO
// ==========================================

document.getElementById("resetButton").addEventListener("click", () => {

    document.querySelectorAll('input[type="number"]').forEach(input => {
        input.value = "";
    });

    document.querySelector('input[name="semMode"][value="one"]').checked = true;
    document.querySelector('input[name="annualMode"][value="three"]').checked = true;

    sem2Group.classList.add("hidden");
    annual4Group.classList.add("hidden");

    hideResult();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ==========================================
// FECHAR RESULTADO
// ==========================================

document.getElementById("closeResult").addEventListener("click", hideResult);
