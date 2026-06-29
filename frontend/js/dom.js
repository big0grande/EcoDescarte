function createEcopointCard(ecopoint) {

    const categoriesHTML =
        ecopoint.acceptedItems
            .map(item => {
                return `
                    <span class="category-tag">
                        ${item}
                    </span>
                `;
            })
            .join("");

    return `
        <article
            class="ecopoint-card"
            data-id="${ecopoint._id}"
        >

            <div class="card-header">

                <h3 class="card-title">
                    ${ecopoint.name}
                </h3>

                <span
                    class="status-badge ${ecopoint.status === "ABERTO"
                        ? "status-open"
                        : "status-closed"}"
                >
                    ${formatStatus(ecopoint.status)}
                </span>

            </div>

            <div class="card-body">

                <p class="card-address">
                    <i class="fa-solid fa-location-dot"></i>
                    ${ecopoint.address}
                </p>

                <p class="card-hours">
                    <i class="fa-regular fa-clock"></i>
                    ${ecopoint.openingHours}
                </p>

                <div class="card-categories">
                    ${categoriesHTML}
                </div>

            </div>

            <div class="card-footer">

                <button
                    type="button"
                    class="details-button"
                    data-id="${ecopoint._id}"
                >
                    Ver Detalhes
                </button>

            </div>

        </article>
    `;
}

function renderEcopoints(ecopoints) {

    const ecopointList =
        document.querySelector(".ecopoint-list");

    if (!ecopointList) {
        return;
    }

    ecopointList.innerHTML =
        ecopoints
            .map(createEcopointCard)
            .join("");
}

function renderNoResults() {

    const ecopointList =
        document.querySelector(".ecopoint-list");

    if (!ecopointList) {
        return;
    }

    ecopointList.innerHTML = `
        <div class="no-results">

            <h3>
                Nenhum ecoponto encontrado
            </h3>

            <p>
                Tente alterar os filtros ou a pesquisa.
            </p>

        </div>
    `;
}

function updateResultCounter(total) {

    const counter =
        document.querySelector(".result-counter span");

    if (!counter) {
        return;
    }

    counter.textContent =
        `${total} resultado(s)`;
}

function openModal(ecopoint) {

    const modalOverlay =
        document.querySelector(".modal-overlay");

    const modalFooter =
    document.querySelector(".modal-footer");

    const modalBody =
        document.querySelector(".modal-body");

    if (
        !modalOverlay ||
        !modalBody
    ) {
        return;
    }

modalBody.innerHTML = `

    <div class="modal-info">

        <h3>${ecopoint.name}</h3>

        <div class="modal-item">
            <strong>
                <i class="fa-solid fa-location-dot"></i>
                Endereço
            </strong>

            <p>${ecopoint.address}</p>
        </div>

        <div class="modal-item">
            <strong>
                <i class="fa-solid fa-map"></i>
                Bairro
            </strong>

            <p>${ecopoint.district}</p>
        </div>

        <div class="modal-item">
            <strong>
                <i class="fa-solid fa-phone"></i>
                Telefone
            </strong>

            <p>${ecopoint.phone}</p>
        </div>

        <div class="modal-item">
            <strong>
                <i class="fa-regular fa-clock"></i>
                Horário
            </strong>

            <p>${ecopoint.openingHours}</p>
        </div>

        <div class="modal-item">
            <strong>
                <i class="fa-solid fa-circle-info"></i>
                Descrição
            </strong>

            <p>${ecopoint.description}</p>
        </div>

        <div class="modal-item">
            <strong>
                <i class="fa-solid fa-recycle"></i>
                Orientações
            </strong>

            <p>${ecopoint.guidelines}</p>
        </div>

        <div class="modal-item">

            <strong>
                <i class="fa-solid fa-box"></i>
                Materiais Aceitos
            </strong>

            <div class="modal-categories">

                ${ecopoint.acceptedItems
                    .map(item => `
                        <span class="category-tag">
                            ${item}
                        </span>
                    `)
                    .join("")}

            </div>

        </div>

    </div>

`;

    modalFooter.innerHTML = `
        <button
            type="button"
            class="route-button"
            data-lat="${ecopoint.latitude}"
            data-lng="${ecopoint.longitude}"
        >
            <i class="fa-solid fa-route"></i>
            Como Chegar
        </button>
    `;

    modalOverlay.classList.add("active");

}

function closeModal() {

    const modalOverlay =
        document.querySelector(".modal-overlay");

    if (!modalOverlay) {
        return;
    }

    modalOverlay.classList.remove("active");
}

function showEmptyState() {

    renderNoResults();

    updateResultCounter(0);
}