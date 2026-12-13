
const navItems = document.querySelectorAll(".nav-item");
const sections = document.querySelectorAll(".content-section");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");

function openSection(sectionId) {
  const target = document.getElementById(sectionId);

  if (!target || !target.classList.contains("content-section")) return;

  sections.forEach(section => section.classList.remove("active"));
  navItems.forEach(item => item.classList.remove("active"));

  target.classList.add("active");

  const activeButton = document.querySelector(
    `.nav-item[data-section="${sectionId}"]`
  );

  if (activeButton) activeButton.classList.add("active");

  noResults.hidden = true;
  searchInput.value = "";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

navItems.forEach(button => {
  button.addEventListener("click", () => {
    openSection(button.dataset.section);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    openSection(button.dataset.go);
  });
});

// Pesquisa de conteúdo
searchInput.addEventListener("input", () => {
  const term = searchInput.value
    .trim()
    .toLocaleLowerCase("pt-BR");

  if (!term) {
    const activeSection = document.querySelector(".content-section.active");
    if (activeSection) activeSection.classList.remove("active");

    document.getElementById("inicio").classList.add("active");
    navItems.forEach(item => item.classList.remove("active"));
    document.querySelector('[data-section="inicio"]').classList.add("active");
    noResults.hidden = true;
    return;
  }

  sections.forEach(section => section.classList.remove("active"));
  navItems.forEach(item => item.classList.remove("active"));

  let firstMatch = null;

  sections.forEach(section => {
    const content = section.innerText.toLocaleLowerCase("pt-BR");

    if (content.includes(term)) {
      section.classList.add("active");
      if (!firstMatch) firstMatch = section;
    }
  });

  if (firstMatch) {
    noResults.hidden = true;

    const button = document.querySelector(
      `[data-section="${firstMatch.id}"]`
    );

    if (button) button.classList.add("active");
  } else {
    noResults.hidden = false;
  }
});

// Gerador de referência de livro
const generateBookButton = document.getElementById("generateBook");
const bookOutput = document.getElementById("bookOutput");

generateBookButton.addEventListener("click", () => {
  const surname = document.getElementById("bookSurname").value.trim();
  const name = document.getElementById("bookName").value.trim();
  const title = document.getElementById("bookTitle").value.trim();
  const edition = document.getElementById("bookEdition").value.trim();
  const city = document.getElementById("bookCity").value.trim();
  const publisher = document.getElementById("bookPublisher").value.trim();
  const year = document.getElementById("bookYear").value.trim();

  if (!surname || !name || !title || !city || !publisher || !year) {
    bookOutput.textContent = "Preencha os campos obrigatórios para gerar a referência.";
    return;
  }

  const editionPart = edition ? `${edition} ` : "";

  const reference =
    `${surname.toLocaleUpperCase("pt-BR")}, ${name}. ` +
    `${title}. ${editionPart}${city}: ${publisher}, ${year}.`;

  bookOutput.textContent = reference;
});

// Gerador de citação
const generateCiteButton = document.getElementById("generateCite");
const citeOutput = document.getElementById("citeOutput");

generateCiteButton.addEventListener("click", () => {
  const surname = document.getElementById("citeSurname").value.trim();
  const year = document.getElementById("citeYear").value.trim();
  const page = document.getElementById("citePage").value.trim();
  const type = document.getElementById("citeType").value;

  if (!surname || !year) {
    citeOutput.textContent = "Informe pelo menos o sobrenome e o ano.";
    return;
  }

  let citation = `(${surname}, ${year}`;

  if (page) {
    citation += `, p. ${page}`;
  }

  citation += ")";

  if (type === "direta" && !page) {
    citeOutput.textContent =
      "Para uma citação direta, informe a página ou outro localizador disponível, conforme o documento.";
    return;
  }

  citeOutput.textContent = citation;
});

// Copiar textos gerados
async function copyText(elementId, button) {
  const element = document.getElementById(elementId);
  const text = element.textContent.trim();

  if (
    !text ||
    text.includes("aparecerá aqui") ||
    text.includes("Preencha os campos") ||
    text.includes("Informe pelo menos") ||
    text.includes("Para uma citação direta")
  ) {
    button.textContent = "Gere o conteúdo primeiro";
    setTimeout(() => {
      button.textContent = "Copiar";
    }, 1800);
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "Copiado!";

    setTimeout(() => {
      button.textContent = "Copiar";
    }, 1800);
  } catch (error) {
    button.textContent = "Não foi possível copiar";

    setTimeout(() => {
      button.textContent = "Copiar";
    }, 1800);
  }
}

const copyBookButton = document.getElementById("copyBook");
const copyCiteButton = document.getElementById("copyCite");

copyBookButton.addEventListener("click", () => {
  copyText("bookOutput", copyBookButton);
});

copyCiteButton.addEventListener("click", () => {
  copyText("citeOutput", copyCiteButton);
});
