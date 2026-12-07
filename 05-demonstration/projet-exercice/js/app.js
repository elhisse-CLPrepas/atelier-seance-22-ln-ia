"use strict";

const bouton = document.getElementById("toggle-conseil");
const conseil = document.getElementById("conseil-texte");
const etat = document.getElementById("etat-conseil");

bouton.addEventListener("click", () => {
  const afficher = conseil.hidden;
  conseil.hidden = !afficher;
  bouton.setAttribute("aria-expanded", String(afficher));
  bouton.textContent = afficher ? "Masquer le conseil" : "Afficher un conseil";
  etat.textContent = afficher ? "Le conseil est affiché." : "Le conseil est masqué.";
});
