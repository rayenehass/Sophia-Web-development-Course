
// Product filtering and favorites

const sections = document.querySelectorAll(".products section");

if (sections.length > 0) {

    const products = ["Signature Loaf", "Fresh Pastries", "Celebration Cakes"];

    let favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

    const filter = document.getElementById("categoryFilter");
    const list = document.getElementById("favoritesList");

    function filterProducts() {
        sections.forEach(function(section) {
            let category = section.querySelector("h2").textContent;

            section.hidden = filter.value !== "All" &&
                             filter.value !== category;
        });

        localStorage.setItem("category", filter.value);
    }

    function updateFavorites() {
        list.textContent = favorites.join(", ") || "No favorites yet";
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }

    function toggleFavorite(product) {
        if (favorites.includes(product)) {
            favorites.splice(favorites.indexOf(product), 1);
        } else {
            favorites.push(product);
        }

        updateFavorites();
    }

    sections.forEach(function(section, index) {
        const button = document.createElement("button");

        button.textContent = "Add/Remove Favorite";

        button.addEventListener("click", function() {
            toggleFavorite(products[index]);
        });

        section.appendChild(button);
    });

    filter.value = localStorage.getItem("category") || "All";
    filter.addEventListener("change", filterProducts);

    filterProducts();
    updateFavorites();
}


// Form validation

const form = document.querySelector("form");

if (form) {

    form.noValidate = true;

    function validateForm(event) {
        event.preventDefault();

        let valid = true;

        const fields = form.querySelectorAll("[required]");

        fields.forEach(function(field) {

            const error = document.getElementById(field.id + "Error");

            error.textContent = "";

            if (field.value.trim() === "") {
                error.textContent = "This field is required.";
                valid = false;
            } else if (field.type === "email" && field.validity.typeMismatch) {
                error.textContent = "Please enter a valid email address.";
                valid = false;
            }
        });

        if (valid) {
            document.getElementById("formStatus").textContent =
                "Form is valid. No data was sent.";
        } else {
            document.getElementById("formStatus").textContent = "";
        }
    }

    form.addEventListener("submit", validateForm);
}
