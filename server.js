import express from "express";
import categories from "./routes/categories.js";
import produits from "./routes/produits.js";
import clients from "./routes/clients.js";
import commandes from "./routes/commandes.js";
import lignesCommande from "./routes/lignesCommande.js";
import avis from "./routes/avis.js";
import { routeIntrouvable, gestionErreurs } from "./middlewares/erreurs.js";

const app = express();
app.use(express.json()); // lit le JSON des requêtes

app.get("/", (req, res) => {
  res.json({ message: "API Boutique" });
});

// Chaque ressource a son propre fichier de routes
app.use("/categories", categories);
app.use("/produits", produits);
app.use("/clients", clients);
app.use("/commandes", commandes);
app.use("/lignes-commande", lignesCommande);
app.use("/avis", avis);

// Toujours à la fin : 404, puis erreurs
app.use(routeIntrouvable);
app.use(gestionErreurs);

app.listen(3000, () => console.log("Server started on http://localhost:3000"));
