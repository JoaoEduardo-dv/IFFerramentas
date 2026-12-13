
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("searchInput");
    const toolsGrid = document.getElementById("toolsGrid");
    const toolsCount = document.getElementById("toolsCount");
    const emptyState = document.getElementById("emptyState");
    const currentYear = document.getElementById("currentYear");

    const toolCards = Array.from(
        toolsGrid.querySelectorAll(".tool-card")
    );

    function searchTools() {
        const searchTerm = searchInput.value
            .trim()
            .toLocaleLowerCase("pt-BR");

        let visibleTools = 0;

        toolCards.forEach(card => {
            const searchableText = (
                card.dataset.name + " " + card.innerText
            ).toLocaleLowerCase("pt-BR");

            const matches = searchableText.includes(searchTerm);

            card.hidden = !matches;

            if (matches) {
                visibleTools++;
            }
        });

        toolsCount.textContent = visibleTools;
        emptyState.hidden = visibleTools !== 0;
        toolsGrid.hidden = visibleTools === 0;
    }

    searchInput.addEventListener("input", searchTools);

    // Atalho para abrir a pesquisa.
    document.addEventListener("keydown", event => {
        const isSearchShortcut =
            (event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === "k";

        if (isSearchShortcut) {
            event.preventDefault();
            searchInput.focus();
        }

        if (event.key === "Escape") {
            searchInput.value = "";
            searchTools();
            searchInput.blur();
        }
    });

    // Atualiza o ano automaticamente.
    currentYear.textContent = new Date().getFullYear();

    // Inicialização da quantidade de ferramentas.
    toolsCount.textContent = toolCards.length;
});
