import { Router } from "express";
import { z } from "zod";
import { prisma } from "../prisma.js";
import { valider, validerId } from "../middlewares/validation.js";

const router = Router();

// Règles de validation
const schema = z.object({
  nom: z.string().trim().min(1),
  email: z.email(),
});

// Lire toute la liste
router.get("/", async (req, res) => {
  const clients = await prisma.client.findMany({ orderBy: { id: "asc" } });
  res.json(clients);
});

// Lire un seul élément
router.get("/:id", validerId, async (req, res) => {
  const client = await prisma.client.findUniqueOrThrow({
    where: { id: req.id },
  });
  res.json(client);
});

// Créer
router.post("/", valider(schema), async (req, res) => {
  const client = await prisma.client.create({ data: req.body });
  res.status(201).json(client);
});

// Modifier (tous les champs sont optionnels)
router.patch("/:id", validerId, valider(schema.partial()), async (req, res) => {
  const client = await prisma.client.update({
    where: { id: req.id },
    data: req.body,
  });
  res.json(client);
});

// Supprimer
router.delete("/:id", validerId, async (req, res) => {
  const client = await prisma.client.delete({ where: { id: req.id } });
  res.json(client);
});

export default router;
