import { Router } from "express";
import { z } from "zod";
import { prisma } from "../prisma.js";
import { valider, validerId } from "../middlewares/validation.js";

const router = Router();

// Règles de validation
const schema = z.object({
  clientId: z.int().positive(),
  statut: z
    .enum(["en_attente", "payee", "expediee", "livree", "annulee"])
    .optional(),
});

// Lire toute la liste
router.get("/", async (req, res) => {
  const commandes = await prisma.commande.findMany({ orderBy: { id: "asc" } });
  res.json(commandes);
});

// Lire un seul élément
router.get("/:id", validerId, async (req, res) => {
  const commande = await prisma.commande.findUniqueOrThrow({
    where: { id: req.id },
    include: { client: true, lignes: { include: { produit: true } } },
  });
  res.json(commande);
});

// Créer
router.post("/", valider(schema), async (req, res) => {
  const commande = await prisma.commande.create({ data: req.body });
  res.status(201).json(commande);
});

// Modifier (tous les champs sont optionnels)
router.patch("/:id", validerId, valider(schema.partial()), async (req, res) => {
  const commande = await prisma.commande.update({
    where: { id: req.id },
    data: req.body,
  });
  res.json(commande);
});

// Supprimer
router.delete("/:id", validerId, async (req, res) => {
  const commande = await prisma.commande.delete({ where: { id: req.id } });
  res.json(commande);
});

export default router;
