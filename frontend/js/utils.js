function formatStatus(status) {
    return status === "ABERTO"
        ? "Aberto"
        : "Fechado";
}

function createGoogleMapsUrl(latitude, longitude) {
    return `https://www.google.com/maps?q=${latitude},${longitude}`;
}

function showFeedback(message, type = "success") {

    const existingFeedback =
        document.querySelector(".feedback-message");

    if (existingFeedback) {
        existingFeedback.remove();
    }

    const feedback = document.createElement("div");

    feedback.classList.add("feedback-message");

    if (type === "success") {
        feedback.classList.add("feedback-success");
    } else {
        feedback.classList.add("feedback-error");
    }

    feedback.textContent = message;

    document.body.appendChild(feedback);

    feedback.style.position = "fixed";
    feedback.style.top = "100px";
    feedback.style.right = "20px";
    feedback.style.zIndex = "9999";

    setTimeout(() => {
        feedback.remove();
    }, 3000);
}

function normalizeText(text) {

    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function containsText(source, target) {

    return normalizeText(source)
        .includes(normalizeText(target));
}

function openGoogleMaps(latitude, longitude) {

    const url =
        createGoogleMapsUrl(latitude, longitude);

    window.open(url, "_blank");
}