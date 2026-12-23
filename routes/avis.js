import { Router } from "express";
import { z } from "zod";
import { prisma } from "../prisma.js";
import { valider, validerId } from "../middlewares/validation.js";

const router = Router();

// Règles de validation
const schema = z.object({
  note: z.int().min(1).max(5),
  commentaire: z.string().trim().optional(),
  clientId: z.int().positive(),
  produitId: z.int().positive(),
});

// Lire toute la liste
router.get("/", async (req, res) => {
  const avis = await prisma.avis.findMany({ orderBy: { id: "asc" } });
  res.json(avis);
});

// Lire un seul élément
router.get("/:id", validerId, async (req, res) => {
  const avis = await prisma.avis.findUniqueOrThrow({
    where: { id: req.id },
  });
  res.json(avis);
});

// Créer
router.post("/", valider(schema), async (req, res) => {
  const avis = await prisma.avis.create({ data: req.body });
  res.status(201).json(avis);
});

// Modifier (tous les champs sont optionnels)
router.patch("/:id", validerId, valider(schema.partial()), async (req, res) => {
  const avis = await prisma.avis.update({
    where: { id: req.id },
    data: req.body,
  });
  res.json(avis);
});

// Supprimer
router.delete("/:id", validerId, async (req, res) => {
  const avis = await prisma.avis.delete({ where: { id: req.id } });
  res.json(avis);
});

export default router;
