// Vérifie le corps de la requête avec un schéma Zod
export function valider(schema) {
  return (req, res, next) => {
    const resultat = schema.safeParse(req.body);

    if (!resultat.success) {
      return res.status(400).json({
        error: "Données invalides",
        details: resultat.error.issues.map((i) => ({
          champ: i.path.join("."),
          message: i.message,
        })),
      });
    }

    req.body = resultat.data; // données vérifiées
    next(); // on passe à la route
  };
}

// Vérifie que l'id dans l'adresse est un entier positif
export function validerId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    return res.status(400).json({ error: "Id invalide" });
  }
  req.id = id;
  next();
}
