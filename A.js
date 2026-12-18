
// Animation d'apparition des éléments
const elements = document.querySelectorAll(
    '.service, .photo'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15
});

elements.forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
});

// Message dans la console
console.log("Bienvenue chez Abdou Niang Carreleurs !");

const devisForm = document.getElementById("devisForm");

devisForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const telephone = document.getElementById("telephone").value;
    const service = document.getElementById("service").value;
    const localisation = document.getElementById("localisation").value;
    const message = document.getElementById("message").value;

    const texte = `Bonjour Abdou Niang Carreleurs !

Nom : ${nom}
Téléphone : ${telephone}
Service : ${service}
Localisation : ${localisation}

Description du projet :
${message}`;

    const lien = "https://wa.me/221771656859?text=" +
        encodeURIComponent(texte);

    window.open(lien, "_blank");
});
