import { Router } from "express";
import { z } from "zod";
import { prisma } from "../prisma.js";
import { valider, validerId } from "../middlewares/validation.js";

const router = Router();

// Règles de validation
const schema = z.object({
  commandeId: z.int().positive(),
  produitId: z.int().positive(),
  quantite: z.int().min(1).max(1000000),
});

// On ne peut modifier que la quantité
const schemaModif = z.object({
  quantite: z.int().min(1).max(1000000),
});

// Lire toute la liste
router.get("/", async (req, res) => {
  const lignes = await prisma.ligneCommande.findMany({ orderBy: { id: "asc" } });
  res.json(lignes);
});

// Lire un seul élément
router.get("/:id", validerId, async (req, res) => {
  const ligne = await prisma.ligneCommande.findUniqueOrThrow({
    where: { id: req.id },
    include: { produit: true },
  });
  res.json(ligne);
});

// Créer
router.post("/", valider(schema), async (req, res) => {
  // On copie le prix actuel du produit : la commande garde ce prix
  // même si le produit change de prix plus tard
  const produit = await prisma.produit.findUnique({
    where: { id: req.body.produitId },
  });
  if (!produit) {
    return res.status(400).json({ error: "Ce produit n'existe pas" });
  }

  const ligne = await prisma.ligneCommande.create({
    data: { ...req.body, prixUnitaire: produit.prix },
  });
  res.status(201).json(ligne);
});

// Modifier la quantité
router.patch("/:id", validerId, valider(schemaModif), async (req, res) => {
  const ligne = await prisma.ligneCommande.update({
    where: { id: req.id },
    data: req.body,
  });
  res.json(ligne);
});

// Supprimer
router.delete("/:id", validerId, async (req, res) => {
  const ligne = await prisma.ligneCommande.delete({ where: { id: req.id } });
  res.json(ligne);
});

export default router;
