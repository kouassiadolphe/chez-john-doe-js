// Séance 2 – Travail autonome : statistiques sans modification des données

import { plats, commandes } from "../donnees/menu.js";

export function statistiques(listeCommandes, listePlats) {
  const cartesParId = new Map(listePlats.map((plat) => [plat.id, plat]));
  const quantitesParPlat = new Map();
  const quartiersLivres = new Set();
  const depensesParClient = new Map();

  for (const commande of listeCommandes) {
    if (commande.statut !== "livree") continue;

    quartiersLivres.add(commande.adresse?.quartier);

    let depenseCommande = 0;
    for (const ligne of commande.lignes) {
      const plat = cartesParId.get(ligne.platId);
      if (!plat) continue;

      quantitesParPlat.set(
        plat.nom,
        (quantitesParPlat.get(plat.nom) ?? 0) + ligne.quantite,
      );
      depenseCommande += plat.prix * ligne.quantite;
    }

    depensesParClient.set(
      commande.client,
      (depensesParClient.get(commande.client) ?? 0) + depenseCommande,
    );
  }

  let meilleurClient = null;
  let depenseMax = -1;
  for (const [client, depense] of depensesParClient) {
    if (depense > depenseMax) {
      meilleurClient = client;
      depenseMax = depense;
    }
  }

  return {
    quantitesParPlat,
    quartiersLivres,
    meilleurClient,
  };
}

const resultat = statistiques(commandes, plats);
console.log("Quantités vendues :", Object.fromEntries(resultat.quantitesParPlat));
console.log("Quartiers livrés :", [...resultat.quartiersLivres]);
console.log("Meilleur client :", resultat.meilleurClient);
