// Mobile menu
        const menuBtn = document.getElementById("menuBtn");
        const navLinks = document.getElementById("navLinks");

        menuBtn.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });


        // Get all property cards
        const propertyCards = document.querySelectorAll(".propertyCard");

        const filterButtons = document.querySelectorAll(".filterBtn");

        const noResults = document.getElementById("noResults");


        // Filter properties
        function filterProperties(type = "All") {

            let visibleCount = 0;

            propertyCards.forEach(function (card) {

                if (type === "All" || card.dataset.type === type) {

                    card.style.display = "block";
                    visibleCount++;

                } else {

                    card.style.display = "none";

                }

            });

            noResults.style.display = visibleCount === 0 ? "block" : "none";

        }


        // Filter buttons
        filterButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                filterButtons.forEach(function (btn) {
                    btn.classList.remove("active");
                });

                button.classList.add("active");

                filterProperties(button.dataset.filter);

            });

        });


        // Search form
        const searchForm = document.getElementById("searchForm");

        searchForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const location = document.getElementById("location").value.toLowerCase();

            const type = document.getElementById("type").value;

            const bedrooms = document.getElementById("bedrooms").value;

            const maxPrice = document.getElementById("maxPrice").value;

            let visibleCount = 0;

            propertyCards.forEach(function (card) {

                const cardLocation = card.dataset.location.toLowerCase();

                const cardType = card.dataset.type;

                const cardBedrooms = card.dataset.bedrooms;

                const cardPrice = Number(card.dataset.price);

                let show = true;

                if (location && !cardLocation.includes(location)) {
                    show = false;
                }

                if (type && cardType !== type) {
                    show = false;
                }

                if (bedrooms && cardBedrooms !== bedrooms) {
                    show = false;
                }

                if (maxPrice && cardPrice > Number(maxPrice)) {
                    show = false;
                }

                card.style.display = show ? "block" : "none";

                if (show) {
                    visibleCount++;
                }

            });

            noResults.style.display = visibleCount === 0 ? "block" : "none";

        });


        // Sort properties
        const sort = document.getElementById("sort");

        sort.addEventListener("change", function () {

            const grid = document.getElementById("propertyGrid");

            const cards = Array.from(propertyCards);

            if (sort.value === "low") {

                cards.sort(function (a, b) {
                    return Number(a.dataset.price) - Number(b.dataset.price);
                });

            } else if (sort.value === "high") {

                cards.sort(function (a, b) {
                    return Number(b.dataset.price) - Number(a.dataset.price);
                });

            }

            cards.forEach(function (card) {
                grid.appendChild(card);
            });

        });


        // Clear search filters
        document.getElementById("clearBtn").addEventListener("click", function () {

            searchForm.reset();

            sort.value = "default";

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            filterButtons[0].classList.add("active");

            propertyCards.forEach(function (card) {
                card.style.display = "block";
            });

            noResults.style.display = "none";

        });


        // Favorite buttons
        document.querySelectorAll(".favorite").forEach(function (button) {

            button.addEventListener("click", function (event) {

                event.stopPropagation();

                if (button.textContent === "♡") {
                    button.textContent = "♥";
                } else {
                    button.textContent = "♡";
                }

            });

        });


        // Property details popup
        const propertyModal = document.getElementById("propertyModal");

        const propertyDetails = document.getElementById("propertyDetails");

        document.querySelectorAll(".detailsBtn").forEach(function (button) {

            button.addEventListener("click", function () {

                const card = button.closest(".propertyCard");

                const title = card.querySelector("h3").textContent;

                const price = card.querySelector(".price").textContent;

                const location = card.dataset.location;

                const type = card.dataset.type;

                const bedrooms = card.dataset.bedrooms;

                propertyDetails.innerHTML = `
                    <h2>${title}</h2>
                    <p class="price">${price}</p>
                    <p>Location: ${location}</p>
                    <p>Property Type: ${type}</p>
                    <p>Bedrooms: ${bedrooms}</p>
                    <p>Contact us for more information about this property.</p>
                `;

                propertyModal.style.display = "flex";

            });

        });


        // Close property popup
        document.getElementById("closeModal").addEventListener("click", function () {

            propertyModal.style.display = "none";

        });


        // Close popup when clicking outside it
        propertyModal.addEventListener("click", function (event) {

            if (event.target === propertyModal) {
                propertyModal.style.display = "none";
            }

        });


        // Contact form
        const contactForm = document.getElementById("contactForm");

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            document.getElementById("successMessage").textContent =
                "Thank you! Your message has been received.";

            contactForm.reset();

        });
