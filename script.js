


    
document.addEventListener("DOMContentLoaded", function () {

    // MOBİL MENÜ
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navMenu.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });
    }

    // MENÜ FİLTRELEME
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuCards = document.querySelectorAll(".menu-card");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const filter = button.dataset.filter;

            menuCards.forEach(function (card) {
                const category = card.dataset.category;

                if (filter === "all" || category === filter) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });

        });
    });

    // REZERVASYON TARİHİ
    const dateInput = document.getElementById("date");

    if (dateInput) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        dateInput.min = `${year}-${month}-${day}`;
    }

    // REZERVASYON FORMU
    const reservationForm = document.getElementById("reservationForm");
    const formMessage = document.getElementById("formMessage");

    if (reservationForm) {
        reservationForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const date = document.getElementById("date").value;
            const time = document.getElementById("time").value;
            const people = document.getElementById("people").value;

            if (!name || !phone || !date || !time || !people) {
                showMessage("Lütfen bütün alanları doldurun.", "error");
                return;
            }

            if (!/^[0-9+\s()-]{10,20}$/.test(phone)) {
                showMessage("Lütfen geçerli bir telefon numarası girin.", "error");
                return;
            }

            const selectedDate = new Date(date + "T00:00:00");
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                showMessage("Geçmiş bir tarih için rezervasyon yapılamaz.", "error");
                return;
            }

            showMessage(
                `Teşekkürler ${name}! ${date} tarihinde saat ${time} için ${people} kişilik rezervasyon talebiniz hazırlandı. Gerçek rezervasyon onayı için lütfen bizimle telefonla iletişime geçin.`,
                "success"
            );

            reservationForm.reset();
            dateInput.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
        });
    }

    function showMessage(message, type) {
        if (!formMessage) return;

        formMessage.textContent = message;
        formMessage.className = "form-message " + type;
    }

    // YUKARI ÇIK BUTONU
    const topButton = document.getElementById("topButton");

    if (topButton) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 350) {
                topButton.classList.add("show");
            } else {
                topButton.classList.remove("show");
            }
        });

        topButton.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

});
