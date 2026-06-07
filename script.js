// ======================
// RÉCUPÉRATION DES ÉLÉMENTS
// ======================

const introScreen = document.getElementById("introScreen");
const authScreen = document.getElementById("authScreen");
const loadingScreen = document.getElementById("loadingScreen");
const website = document.getElementById("website");

const passwordAnimation = document.getElementById("passwordAnimation");
const accessGranted = document.getElementById("accessGranted");

const progressBar = document.getElementById("progressBar");
const progressPercent = document.getElementById("progressPercent");
const loadingMessage = document.getElementById("loadingMessage");


// ======================
// INTRO
// ======================

authScreen.style.display = "none";
loadingScreen.style.display = "none";
website.style.display = "none";

setTimeout(() => {

    introScreen.style.display = "none";
    authScreen.style.display = "flex";

    startAuthentication();

}, 3000);


// ======================
// AUTHENTIFICATION
// ======================

function startAuthentication() {

    let count = 0;

    const authInterval = setInterval(() => {

        count++;

        // Remplace le texte à chaque fois
        passwordAnimation.textContent = "*".repeat(count);

        if (count >= 7) {

            clearInterval(authInterval);

            setTimeout(() => {

                accessGranted.innerHTML = "✓ Accès autorisé";

                setTimeout(() => {

                    authScreen.style.display = "none";
                    loadingScreen.style.display = "flex";

                    startLoading();

                }, 1500);

            }, 500);

        }

    }, 250);

}


// ======================
// CHARGEMENT
// ======================

function startLoading() {

    let progress = 0;

    const messages = [
        "Initialisation...",
        "Chargement des activités...",
        "Chargement des partenaires...",
        "Connexion au système...",
        "Bienvenue..."
    ];

    const loadingInterval = setInterval(() => {

        progress++;

        progressBar.style.width = progress + "%";
        progressPercent.textContent = progress + "%";

        if (progress === 20) {
            loadingMessage.textContent = messages[1];
        }

        if (progress === 45) {
            loadingMessage.textContent = messages[2];
        }

        if (progress === 70) {
            loadingMessage.textContent = messages[3];
        }

        if (progress === 90) {
            loadingMessage.textContent = messages[4];
        }

        if (progress >= 100) {

            clearInterval(loadingInterval);

            setTimeout(() => {

                loadingScreen.style.display = "none";
                website.style.display = "block";

                revealCards();

            }, 1000);

        }

    }, 40);

}


// ======================
// ANIMATION DES CARTES
// ======================

function revealCards() {

    const cards = document.querySelectorAll(".reveal");

    cards.forEach(card => {

        const windowHeight = window.innerHeight;
        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < windowHeight - 100) {

            card.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealCards);


// ======================
// BOUTON RETOUR EN HAUT
// ======================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});