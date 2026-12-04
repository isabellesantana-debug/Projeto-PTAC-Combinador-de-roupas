
import cors from "cors";
import express from "express";
import roupasRoutes from "./routes/roupas.routes.js";
import { erroHandler } from "./middlewares/erro.js";
import { log } from "./middlewares/log.js";
import { env } from "../config/env.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(log);

app.get("/", (req, res) => {
    res.send("API Combinador de Roupas funcionando!");
});

app.use("/api/v1/roupas", roupasRoutes);

app.use(erroHandler);

app.listen(env.port, () => {
    console.log(`Servidor rodando em http://localhost:${env.port}`);
});
