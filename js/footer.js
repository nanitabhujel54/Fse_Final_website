// Load the shared footer component on every page.
document.addEventListener("DOMContentLoaded", function () {
    const footerContainer = document.getElementById("footer-container");

    if (!footerContainer) return;

    fetch("components/footer.html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Could not load footer component.");
            }
            return response.text();
        })
        .then(footerHTML => {
            footerContainer.innerHTML = footerHTML;
        })
        .catch(error => console.error("Footer loading error:", error));
});
