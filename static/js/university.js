// Changement de faculté
document.addEventListener('DOMContentLoaded', function() {
    // Navigation entre facultés
    const facultyItems = document.querySelectorAll('.faculty-list li');
    
    facultyItems.forEach(item => {
        item.addEventListener('click', function() {
            // Retirer active de tous
            facultyItems.forEach(i => i.classList.remove('active'));
            
            // Ajouter active au cliqué
            this.classList.add('active');
            
            // Masquer toutes les sections
            document.querySelectorAll('.faculty-section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Afficher la section correspondante
            const facultyId = this.getAttribute('data-faculty');
            document.getElementById(facultyId).classList.add('active');
        });
    });

    // Gestion likes/dislikes
    document.querySelectorAll('.like-btn, .dislike-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const isLike = this.classList.contains('like-btn');
            const card = this.closest('.program-card');
            
            if (isLike) {
                card.querySelector('.dislike-btn').classList.remove('active');
            } else {
                card.querySelector('.like-btn').classList.remove('active');
            }
            
            this.classList.toggle('active');
            
            // Ici vous enverriez la donnée au serveur
        });
    });
});