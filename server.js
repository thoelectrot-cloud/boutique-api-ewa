import express from "express";
import { prisma } from "./prisma.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API is working" });
});

// get all
app.get("/categories", async (req, res) => {
  res.json(await prisma.categorie.findMany({ orderBy: { id: "asc" } }));
});

// get one
app.get("/categories/:id", async (req, res) => {
  const categorie = await prisma.categorie.findUnique({
    where: { id: Number(req.params.id) },
  });
  if (!categorie) return res.status(404).json({ error: "Category not found" });
  res.json(categorie);
});

// create
app.post("/categories", async (req, res) => {
  const nom = req.body?.nom;
  if (typeof nom !== "string" || nom.trim() === "") {
    return res.status(400).json({ error: "nom is required" });
  }
  const categorie = await prisma.categorie.create({ data: { nom: nom.trim() } });
  res.status(201).json(categorie);
});

// edit
app.patch("/categories/:id", async (req, res) => {
  const nom = req.body?.nom;
  if (typeof nom !== "string" || nom.trim() === "") {
    return res.status(400).json({ error: "nom is required" });
  }
  const categorie = await prisma.categorie.update({
    where: { id: Number(req.params.id) },
    data: { nom: nom.trim() },
  });
  res.json(categorie);
});

// delete
app.delete("/categories/:id", async (req, res) => {
  const categorie = await prisma.categorie.delete({
    where: { id: Number(req.params.id) },
  });
  res.json(categorie);
});

// unknown address
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// all errors arrive here
app.use((err, req, res, next) => {
  if (err.code === "P2025") return res.status(404).json({ error: "Not found" });
  if (err.code === "P2002") return res.status(400).json({ error: "Already exists" });
  if (err.name === "PrismaClientValidationError" || err.status === 400) {
    return res.status(400).json({ error: "Invalid data" });
  }
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

app.listen(3000, () => console.log("Server started on http://localhost:3000"));