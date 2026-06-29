let map = null;

let markersLayer = [];

function initializeMap() {

    const mapElement =
        document.getElementById("map");

    if (!mapElement) {
        return;
    }

    map = L.map("map").setView(
        [-10.8778, -61.9322],
        13
    );

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution:
                "&copy; OpenStreetMap contributors"
        }
    ).addTo(map);
}

function clearMarkers() {

    markersLayer.forEach(marker => {
        map.removeLayer(marker);
    });

    markersLayer = [];
}

function createPopupContent(ecopoint) {

    return `
        <div>

            <strong>
                ${ecopoint.name}
            </strong>

            <br>

            ${ecopoint.address}

            <br><br>

            <button
                class="popup-details-button"
                data-id="${ecopoint._id}"
            >
                Ver Detalhes
            </button>

        </div>
    `;
}

function createMarker(ecopoint) {

    const marker = L.marker([
        ecopoint.latitude,
        ecopoint.longitude
    ]);

    marker.bindPopup(
        createPopupContent(ecopoint)
    );

    marker.addTo(map);

    return marker;
}

function renderMarkers(ecopoints) {

    clearMarkers();

    if (
        !ecopoints ||
        ecopoints.length === 0
    ) {

        updateMapLegend(0);

        return;
    }

    const bounds = [];

    ecopoints.forEach(ecopoint => {

        const marker =
            createMarker(ecopoint);

        markersLayer.push(marker);

        bounds.push([
            ecopoint.latitude,
            ecopoint.longitude
        ]);
    });

    if (bounds.length === 1) {

        map.setView(
            bounds[0],
            16
        );

    } else {

        map.fitBounds(
            bounds,
            {
                padding: [50, 50]
            }
        );
    }

    updateMapLegend(
        ecopoints.length
    );
}

function focusPoint(ecopointId) {

    const ecopoint =
        getEcopointById(
            ecopointId
        );

    if (!ecopoint) {
        return;
    }

    map.setView(
        [
            ecopoint.latitude,
            ecopoint.longitude
        ],
        17,
        {
            animate: true
        }
    );

    const marker =
        getMarkerById(
            ecopointId
        );

    if (marker) {

        marker.openPopup();
    }
}

function highlightPoint(ecopointId) {

    focusPoint(
        ecopointId
    );
}

function getMarkerById(ecopointId) {

    const ecopoint =
        getEcopointById(
            ecopointId
        );

    if (!ecopoint) {
        return null;
    }

    return markersLayer.find(
        marker => {

            const position =
                marker.getLatLng();

            return (
                position.lat ===
                    ecopoint.latitude &&
                position.lng ===
                    ecopoint.longitude
            );
        }
    );
}

function updateMapLegend(total) {

    const legend =
        document.querySelector(
            ".map-legend"
        );

    if (!legend) {
        return;
    }

    legend.innerHTML = `
        <p>
            Ecopontos exibidos:
            ${total}
        </p>
    `;
}

function openRoute(
    latitude,
    longitude
) {

    openGoogleMaps(
        latitude,
        longitude
    );
}