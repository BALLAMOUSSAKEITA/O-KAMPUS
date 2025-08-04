document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // Search tabs functionality
    const tabs = document.querySelectorAll('.tab');
    const searchInput = document.querySelector('.search-input input');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const placeholderMap = {
                'university': 'Rechercher une université...',
                'field': 'Rechercher une filière...',
                'city': 'Rechercher une ville...'
            };
            
            searchInput.placeholder = placeholderMap[this.dataset.tab];
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Initialize animations
    if (typeof WOW !== 'undefined') {
        new WOW().init();
    }
});

// Fonctions pour la page d'inscription
function initRegisterPage() {
    // Animation
    gsap.from(".register-container", {
        duration: 0.8,
        y: 50,
        opacity: 0,
        ease: "power3.out"
    });

    // Gestion mot de passe
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.toggle-password');
    
    if (toggleBtn && passwordInput) {
        toggleBtn.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
        });
    }

    // Force du mot de passe
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            updatePasswordStrength(this.value);
        });
    }

    // Validation formulaire
    const registerForm = document.querySelector('.register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Ici ajouter la logique d'inscription
            alert('Inscription réussie !');
            // window.location.href = 'profil.html';
        });
    }
}

function updatePasswordStrength(password) {
    const bars = document.querySelectorAll('.strength-bar');
    const text = document.querySelector('.strength-text');
    if (!bars || !text) return;

    // Réinitialiser
    bars.forEach(bar => bar.style.background = '#ddd');
    text.textContent = 'Faible';
    text.style.color = '#666';

    // Calculer la force
    const strength = calculatePasswordStrength(password);

    // Mettre à jour l'UI
    if (strength >= 80) {
        bars.forEach(bar => bar.style.background = '#009460'); // Vert
        text.textContent = 'Fort';
    } else if (strength >= 50) {
        bars.slice(0, 2).forEach(bar => bar.style.background = '#FCD116'); // Jaune
        text.textContent = 'Moyen';
    } else if (password.length > 0) {
        bars[0].style.background = '#CE1126'; // Rouge
        text.textContent = 'Faible';
    }
}

function calculatePasswordStrength(password) {
    let strength = 0;
    if (password.length > 7) strength += 30;
    if (/[A-Z]/.test(password)) strength += 20;
    if (/[0-9]/.test(password)) strength += 20;
    if (/[^A-Za-z0-9]/.test(password)) strength += 30;
    return Math.min(strength, 100);
}

// Initialisation conditionnelle
if (document.body.classList.contains('register-page')) {
    initRegisterPage();
}

// Fonctionnalité afficher/masquer mot de passe
function setupPasswordToggle() {
    const togglePassword = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('password'); // Modifié pour cibler par ID
    
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            // Changement d'icône plus fiable
            const icon = this.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-eye');
                icon.classList.toggle('fa-eye-slash');
            }
        });
    }
}

// Indicateur de force du mot de passe (version améliorée)
function setupPasswordStrength() {
    const passwordInput = document.getElementById('password');
    
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            const strengthBars = document.querySelectorAll('.strength-bar');
            const strengthText = document.querySelector('.strength-text');
            
            if (!strengthBars || !strengthText) return;
            
            // Réinitialisation
            strengthBars.forEach(bar => {
                bar.style.backgroundColor = '#ddd';
                bar.style.width = '0%';
            });
            
            // Calcul de la force
            const strength = calculatePasswordStrength(password);
            
            // Mise à jour UI
            if (password.length === 0) {
                strengthText.textContent = '';
                return;
            }
            
            if (strength < 40) {
                strengthBars[0].style.backgroundColor = '#CE1126';
                strengthBars[0].style.width = '100%';
                strengthText.textContent = 'Faible';
                strengthText.style.color = '#CE1126';
            } else if (strength < 70) {
                strengthBars[0].style.backgroundColor = '#FCD116';
                strengthBars[1].style.backgroundColor = '#FCD116';
                strengthBars[0].style.width = '100%';
                strengthBars[1].style.width = '100%';
                strengthText.textContent = 'Moyen';
                strengthText.style.color = '#FCD116';
            } else {
                strengthBars.forEach(bar => {
                    bar.style.backgroundColor = '#009460';
                    bar.style.width = '100%';
                });
                strengthText.textContent = 'Fort';
                strengthText.style.color = '#009460';
            }
        });
    }
}

// Nouveau calcul plus précis
function calculatePasswordStrength(password) {
    let strength = 0;
    
    // Longueur
    strength += Math.min(password.length * 5, 30);
    
    // Diversité des caractères
    if (/[A-Z]/.test(password)) strength += 15;
    if (/[0-9]/.test(password)) strength += 15;
    if (/[^A-Za-z0-9]/.test(password)) strength += 20;
    
    // Motifs courants pénalisés
    if (/(.)\1/.test(password)) strength -= 10;
    if (/123|abc|qwerty/i.test(password)) strength -= 15;
    
    return Math.max(0, Math.min(strength, 100));
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    setupPasswordToggle();
    setupPasswordStrength();
    
    // Pour la page register spécifiquement
    if (document.body.classList.contains('register-page')) {
        // Vos autres initialisations...
    }
});