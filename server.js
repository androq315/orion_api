import express from "express";
import dotenv from "dotenv";
import openaiRoutes from "./src/routes/Openai.routes.js";
import cors from 'cors';
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();


const app = express();
const port = process.env.PORT || 3000;

// Middleware para parsear JSON (por si mandas texto también)
app.use(express.json());

app.use(cors());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/downloads/output", express.static(path.join(__dirname, "downloads/output")));
app.use("/downloads/input", express.static(path.join(__dirname, "downloads/input")));
// Rutas
app.use("/api/images", openaiRoutes);

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
