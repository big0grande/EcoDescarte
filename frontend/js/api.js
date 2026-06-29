const API_BASE_URL =
    "http://localhost:3000/api/ecopoints";

async function searchEcopointsAPI(
    search = "",
    category = ""
) {

    try {

        const params =
            new URLSearchParams();

        if (search) {
            params.append(
                "search",
                search
            );
        }

        if (category) {
            params.append(
                "category",
                category
            );
        }

        const response =
            await fetch(
                `${API_BASE_URL}?${params}`
            );

        const result =
            await response.json();

        return result.data;

    } catch (error) {

        console.error(error);

        return [];
    }
}

async function getAllEcopoints() {

    try {

        const response =
            await fetch(
                API_BASE_URL
            );

        const result =
            await response.json();

        if (!result.success) {

            throw new Error(
                result.message
            );
        }

        return result.data;

    } catch (error) {

        console.error(error);

        showFeedback(
            "Erro ao carregar ecopontos.",
            "error"
        );

        return [];
    }
}

async function getEcopointById(id) {

    try {

        const response =
            await fetch(
                `${API_BASE_URL}/${id}`
            );

        const result =
            await response.json();

        if (!result.success) {

            throw new Error(
                result.message
            );
        }

        return result.data;

    } catch (error) {

        console.error(error);

        showFeedback(
            "Erro ao carregar ecoponto.",
            "error"
        );

        return null;
    }
}

async function createEcopoint(data) {

    try {

        const response =
            await fetch(
                API_BASE_URL,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            data
                        )
                }
            );

        const result =
            await response.json();

        if (!result.success) {

            throw new Error(
                result.message
            );
        }

        showFeedback(
            "Ecoponto cadastrado com sucesso.",
            "success"
        );

        return result.data;

    } catch (error) {

        console.error(error);

        showFeedback(
            "Erro ao cadastrar ecoponto.",
            "error"
        );

        return null;
    }
}

async function updateEcopoint(
    id,
    data
) {

    try {

        const response =
            await fetch(
                `${API_BASE_URL}/${id}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            data
                        )
                }
            );

        const result =
            await response.json();

        if (!result.success) {

            throw new Error(
                result.message
            );
        }

        showFeedback(
            "Ecoponto atualizado com sucesso.",
            "success"
        );

        return result.data;

    } catch (error) {

        console.error(error);

        showFeedback(
            "Erro ao atualizar ecoponto.",
            "error"
        );

        return null;
    }
}

async function deleteEcopoint(id) {

    try {

        const response =
            await fetch(
                `${API_BASE_URL}/${id}`,
                {
                    method: "DELETE"
                }
            );

        const result =
            await response.json();

        if (!result.success) {

            throw new Error(
                result.message
            );
        }

        showFeedback(
            "Ecoponto removido com sucesso.",
            "success"
        );

        return true;

    } catch (error) {

        console.error(error);

        showFeedback(
            "Erro ao remover ecoponto.",
            "error"
        );

        return false;
    }
}

