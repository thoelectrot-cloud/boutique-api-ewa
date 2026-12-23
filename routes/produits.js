import { Router } from "express";
import { z } from "zod";
import { prisma } from "../prisma.js";
import { valider, validerId } from "../middlewares/validation.js";

const router = Router();

// Règles de validation
const schema = z.object({
  nom: z.string().trim().min(1),
  prix: z.number().positive().max(99999999),
  stock: z.int().min(0).max(1000000).optional(),
  categorieId: z.int().positive(),
});

// Paramètres acceptés dans l'adresse : /produits?categorieId=1&tri=prix&ordre=desc&page=1
const schemaListe = z.object({
  categorieId: z.coerce.number().int().positive().optional(),
  recherche: z.string().optional(),
  tri: z.enum(["id", "nom", "prix", "stock"]).default("id"),
  ordre: z.enum(["asc", "desc"]).default("asc"),
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limite: z.coerce.number().int().min(1).max(100).default(20),
});

// Lire toute la liste
router.get("/", async (req, res) => {
  const resultat = schemaListe.safeParse(req.query);
  if (!resultat.success) {
    return res.status(400).json({ error: "Paramètres de liste invalides" });
  }
  const { categorieId, recherche, tri, ordre, page, limite } = resultat.data;

  const produits = await prisma.produit.findMany({
    where: {
      categorieId, // ignoré par Prisma s'il est undefined
      nom: recherche ? { contains: recherche, mode: "insensitive" } : undefined,
    },
    orderBy: { [tri]: ordre },
    skip: (page - 1) * limite, // éléments des pages précédentes
    take: limite,
  });
  res.json(produits);
});

// Lire un seul élément
router.get("/:id", validerId, async (req, res) => {
  const produit = await prisma.produit.findUniqueOrThrow({
    where: { id: req.id },
    include: { categorie: true },
  });
  res.json(produit);
});

// Créer
router.post("/", valider(schema), async (req, res) => {
  const produit = await prisma.produit.create({ data: req.body });
  res.status(201).json(produit);
});

// Modifier (tous les champs sont optionnels)
router.patch("/:id", validerId, valider(schema.partial()), async (req, res) => {
  const produit = await prisma.produit.update({
    where: { id: req.id },
    data: req.body,
  });
  res.json(produit);
});

// Supprimer
router.delete("/:id", validerId, async (req, res) => {
  const produit = await prisma.produit.delete({ where: { id: req.id } });
  res.json(produit);
});

export default router;
