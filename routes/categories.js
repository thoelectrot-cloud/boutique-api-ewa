import { Router } from "express";
import { z } from "zod";
import { prisma } from "../prisma.js";
import { valider, validerId } from "../middlewares/validation.js";

const router = Router();

// Règles de validation
const schema = z.object({
  nom: z.string().trim().min(1),
});

// Lire toute la liste
router.get("/", async (req, res) => {
  const categories = await prisma.categorie.findMany({ orderBy: { id: "asc" } });
  res.json(categories);
});

// Lire un seul élément
router.get("/:id", validerId, async (req, res) => {
  const categorie = await prisma.categorie.findUniqueOrThrow({
    where: { id: req.id },
  });
  res.json(categorie);
});

// Créer
router.post("/", valider(schema), async (req, res) => {
  const categorie = await prisma.categorie.create({ data: req.body });
  res.status(201).json(categorie);
});

// Modifier (tous les champs sont optionnels)
router.patch("/:id", validerId, valider(schema.partial()), async (req, res) => {
  const categorie = await prisma.categorie.update({
    where: { id: req.id },
    data: req.body,
  });
  res.json(categorie);
});

// Supprimer
router.delete("/:id", validerId, async (req, res) => {
  const categorie = await prisma.categorie.delete({ where: { id: req.id } });
  res.json(categorie);
});

export default router;
