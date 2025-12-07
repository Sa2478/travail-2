document.addEventListener("DOMContentLoaded", () => {
  const zone = document.getElementById("zone-personnalisation");

  //  des choix → nom du fichier image
  const images = {
    base: {
      vanille: "../image/base_vanille.png",
      chocolat: "../image/base_chocolat.png"
    },
    glacage: {
      vanille: "../image/base_chocolat_glacage_vanille.png",
      chocolat: "../image/base_chocolat_glacage_chocolat.png",
      fraise: "../image/base_chocolat_glacage_fraise.png"
    },
    glacage: {
      vanille: "../image/base_Vanille_glacage_vanille.png",
      chocolat: "../image/base_vanille_glacage_chocolat.png",
      fraise: "../image/base_Vanille_glacage_fraise.png"
    },
    creme: "../image/creme_fouettee.png",
    cerise: "../image/cerise.png"
  };

  // Fonction générique pour ajouter/supprimer une couche
  function  updateLayer(type, value) {
    // Supprime l'ancienne image de ce type s'il y en a une
    const oldImg = document.getElementById(`img-${type}`);
     if (oldImg) oldImg.remove();


    if (!value) return; // rien à afficher

    const img = document.createElement("img");
    img.src = `images/${images[type][value] || images[value]}`;
    img.alt = value;
    img.id = `img-${type}`;
    img.className = `layer ${type}`;

    // Optionnel : ordre d'affichage avec z-index
   // Nouveau système de z-index
const zIndexOrder = {
    base: 1,
    glacage: 2,
    creme: 3,
    cerise: 4
};

// Appliquer le z-index automatiquement
img.style.zIndex = zIndexOrder[type] || 1;


    zone.appendChild(img);
  }

  // Événements sur les listes déroulantes
  document.getElementById("base").addEventListener("change", (e) => {
    updateLayer("base", e.target.value);
  });

  document.getElementById("glacage").addEventListener("change", (e) => {
    updateLayer("glacage", e.target.value);
  });

  // Événements sur les checkboxes
  document.getElementById("creme").addEventListener("change", (e) => {
    if (e.target.checked) {
      updateLayer("creme", "creme");
    } else {
      const img = document.getElementById("img-creme");
      if (img) img.remove();
    }
  });

  document.getElementById("cerise").addEventListener("change", (e) => {
    if (e.target.checked) {
      updateLayer("cerise", "cerise");
    } else {
      const img = document.getElementById("img-cerise");
      if (img) img.remove();
    }
  });

  // Bouton Annuler → vide la zone + reset le formulaire
  document.getElementById("annuler").addEventListener("click", () => {
    zone.innerHTML = "";
    document.getElementById("formulaire").reset();
  });

  // Bouton Commander → envoi au serveur Node.js (fetch POST)
  document.getElementById("formulaire").addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = {
      base: formData.get("base"),
      glacage: formData.get("glacage"),
      supplements: formData.getAll("supplements"), // tableau
      nom: formData.get("nom"),
      adresse: formData.get("adresse")
    };

    try {
      const response = await fetch("/commande", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (response.ok) {
        alert("Commande envoyée avec succès !");
        zone.innerHTML = "";
        e.target.reset();
      } else {
        alert("Erreur : " + (result.message || "Échec de la commande"));
      }
    } catch (err) {
      console.error(err);
      alert("Erreur de connexion au serveur");
    }
  });
});