function searchEcopoints(ecopoints, searchTerm) {

    if (!searchTerm || searchTerm.trim() === "") {
        return ecopoints;
    }

    return ecopoints.filter(ecopoint => {

        return (
            containsText(
                ecopoint.name,
                searchTerm
            ) ||

            containsText(
                ecopoint.district,
                searchTerm
            ) ||

            containsText(
                ecopoint.address,
                searchTerm
            )
        );
    });
}

function filterByCategory(
    ecopoints,
    category
) {

    if (
        !category ||
        category.trim() === ""
    ) {
        return ecopoints;
    }

    return ecopoints.filter(ecopoint => {

        return ecopoint.acceptedItems.some(
            item =>
                normalizeText(item) ===
                normalizeText(category)
        );
    });
}

function applyFilters(
    ecopoints,
    searchTerm,
    category
) {

    let filteredEcopoints =
        [...ecopoints];

    filteredEcopoints =
        searchEcopoints(
            filteredEcopoints,
            searchTerm
        );

    filteredEcopoints =
        filterByCategory(
            filteredEcopoints,
            category
        );

    return filteredEcopoints;
}

function countResults(ecopoints) {
    return ecopoints.length;
}

function hasResults(ecopoints) {
    return ecopoints.length > 0;
}