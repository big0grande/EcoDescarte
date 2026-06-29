let currentCategory = "";
let currentSearch = "";

async function loadEcopoints() {

    const allEcopoints =
    await searchEcopointsAPI(
        currentSearch,
        currentCategory
    );

    const filteredEcopoints =
        applyFilters(
            allEcopoints,
            currentSearch,
            currentCategory
        );

    if (hasResults(filteredEcopoints)) {

        renderEcopoints(
            filteredEcopoints
        );

        updateResultCounter(
            countResults(
                filteredEcopoints
            )
        );

    } else {

        showEmptyState();
    }

    renderMarkers(
        filteredEcopoints
    );
}

function handleSearch() {

    const searchInput =
        document.querySelector(
            ".search-input"
        );

    if (!searchInput) {
        return;
    }

    currentSearch =
        searchInput.value;

    loadEcopoints();
}

function handleCategoryFilter(
    category
) {

    currentCategory = category;

    document
        .querySelectorAll(".filter-chip")
        .forEach(chip => {

            chip.classList.remove(
                "active"
            );

            if (
                chip.dataset.category ===
                category
            ) {
                chip.classList.add(
                    "active"
                );
            }
        });

    loadEcopoints();
}

function setupSearchEvents() {

    const searchButton =
        document.querySelector(
            ".search-button"
        );

    const searchInput =
        document.querySelector(
            ".search-input"
        );

    if (searchButton) {

        searchButton.addEventListener(
            "click",
            handleSearch
        );
    }

    if (searchInput) {

        searchInput.addEventListener(
            "keyup",
            event => {

                if (
                    event.key === "Enter"
                ) {
                    handleSearch();
                }
            }
        );
    }
}

function setupFilterEvents() {

    const filterChips =
        document.querySelectorAll(
            ".filter-chip"
        );

    filterChips.forEach(chip => {

        chip.addEventListener(
            "click",
            () => {

                const category =
                    chip.dataset.category;

                handleCategoryFilter(
                    category
                );
            }
        );
    });
}

function setupCardEvents() {

    document.addEventListener(
        "click",
        async event => {

            const detailsButton =
                event.target.closest(
                    ".details-button"
                );

            if (detailsButton) {

                const ecopoint =
                    await getEcopointById(
                        detailsButton.dataset.id
                    );

                if (ecopoint) {

                    openModal(
                        ecopoint
                    );

                    focusPoint(
                        ecopoint._id
                    );
                }
            }

            const popupButton =
                event.target.closest(
                    ".popup-details-button"
                );

            if (popupButton) {

                const ecopoint =
                    await getEcopointById(
                        popupButton.dataset.id
                    );

                if (ecopoint) {

                    openModal(
                        ecopoint
                    );
                }
            }

            const routeButton =
                event.target.closest(
                    ".route-button"
                );

            if (routeButton) {

                const latitude =
                    Number(
                        routeButton.dataset.lat
                    );

                const longitude =
                    Number(
                        routeButton.dataset.lng
                    );

                openRoute(
                    latitude,
                    longitude
                );
            }
        }
    );
}

function setupModalEvents() {

    const modalOverlay =
        document.querySelector(
            ".modal-overlay"
        );

    if (!modalOverlay) {
        return;
    }

    modalOverlay.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                modalOverlay
            ) {
                closeModal();
            }
        }
    );

    const closeButton =
        document.querySelector(".modal-close");

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            closeModal
        );
    }

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {
                closeModal();
            }
        }
    );
}

function initializeApplication() {

    initializeMap();

    loadEcopoints();

    setupSearchEvents();

    setupFilterEvents();

    setupCardEvents();

    setupModalEvents();

    showFeedback(
        "EcoDescarte carregado com sucesso."
    );
}

document.addEventListener(
    "DOMContentLoaded",
    initializeApplication
);


