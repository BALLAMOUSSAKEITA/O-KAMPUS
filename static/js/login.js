document.addEventListener('DOMContentLoaded', function() {
    // Fonctionnalité afficher/masquer mot de passe
    const togglePassword = document.querySelector('.toggle-password');
    const passwordInput = document.querySelector('input[type="password"]');
    
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
        });
    }

    // Validation du formulaire
    const loginForm = document.querySelector('.login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Ici vous ajouterez votre logique de connexion
            console.log('Formulaire soumis');
            // window.location.href = 'dashboard.html';
        });
    }

    // Animation au chargement
    gsap.from('.login-container', {
        duration: 0.8,
        y: 50,
        opacity: 0,
        ease: "power3.out"
    });
});


// Ajoutez cette partie à votre fichier JS existant

function initLoginPage() {
    // Animation spécifique à la page de login
    gsap.from(".login-container", {
        duration: 0.8,
        y: 50,
        opacity: 0,
        ease: "power3.out"
    });

    // Bouton retour tactile
    document.querySelector(".back-button").addEventListener("click", (e) => {
        e.preventDefault();
        gsap.to(".login-container", {
            duration: 0.5,
            x: 100,
            opacity: 0,
            onComplete: () => {
                window.location.href = e.target.href;
            }
        });
    });
}

// Initialisation conditionnelle
if (document.body.classList.contains("login-page")) {
    initLoginPage();
}