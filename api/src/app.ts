import cors from "cors";
import type { NextFunction, Request, Response } from "express";
import express from "express";
import mongoose from "mongoose";
import { routerFuncionarios } from "./routes/funcionarios.routes.ts";

export const app = express();

app.use((erro: unknown, _req: Request, res: Response, _next: NextFunction) => {
	if (erro instanceof mongoose.Error.ValidationError) {
		const mensagens = Object.values(erro.errors).map((e) => e.message);
		return res.status(400).json({ mensagem: mensagens.join(" ") });
	}
	console.error(erro);
	return res.status(500).json({ mensagem: "Erro interno do servidor." });
});

app.use(cors());
app.use(express.json());

app.use("/api", routerFuncionarios);
