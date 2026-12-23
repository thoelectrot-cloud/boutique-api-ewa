// Aucune route ne correspond à l'adresse demandée
export function routeIntrouvable(req, res) {
  res.status(404).json({ error: "Route introuvable" });
}

// Toutes les erreurs arrivent ici (4 paramètres = middleware d'erreur)
export function gestionErreurs(err, req, res, next) {
  // Codes d'erreur de Prisma
  if (err.code === "P2025") {
    return res.status(404).json({ error: "Ressource introuvable" });
  }
  if (err.code === "P2002") {
    return res.status(400).json({ error: "Cette valeur existe déjà" });
  }
  if (err.code === "P2003") {
    return res.status(400).json({
      error: "Relation invalide : l'élément lié n'existe pas ou est encore utilisé",
    });
  }
  // JSON mal écrit dans la requête
  if (err.status === 400) {
    return res.status(400).json({ error: "JSON invalide" });
  }

  console.error(err);
  res.status(500).json({ error: "Erreur serveur" });
}
