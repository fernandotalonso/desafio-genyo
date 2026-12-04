import { Router } from "express";
import mongoose from "mongoose";
import type { NovoFuncionario } from "../models/funcionario.model.ts";
import { FuncionarioModel } from "../models/funcionario.model.ts";

export const routerFuncionarios = Router();

function validarCruzado(payload: Partial<NovoFuncionario>): string | null {
	if (
		payload.dataAdmissao &&
		payload.dataDemissao &&
		payload.dataDemissao < payload.dataAdmissao
	) {
		return "Data de demissão não pode ser anterior à data de admissão.";
	}
	if (
		payload.horaInicioExpediente &&
		payload.horaFimExpediente &&
		payload.horaFimExpediente <= payload.horaInicioExpediente
	) {
		return "Hora de fim do expediente não pode ser anterior à hora de início.";
	}
	return null;
}

routerFuncionarios.get("/funcionarios", async (_req, res) => {
	const funcionarios = await FuncionarioModel.find().sort({ dataAdmissao: 1 });
	res.json(funcionarios);
});

routerFuncionarios.post("/funcionarios", async (req, res) => {
	const dados = req.body as NovoFuncionario;
	const erro = validarCruzado(dados);
	if (erro) return res.status(400).json({ mensagem: erro });

	const criado = await FuncionarioModel.create(dados);
	res.status(201).json(criado); // toJSON já entrega com `id`
});

routerFuncionarios.get("/funcionarios/:id", async (req, res) => {
	const { id } = req.params;
	if (!mongoose.isValidObjectId(id)) {
		return res.status(400).json({ mensagem: "Id inválido." });
	}
	const funcionario = await FuncionarioModel.findById(id);
	if (!funcionario) {
		return res.status(404).json({ mensagem: "Funcionário não encontrado." });
	}
	res.json(funcionario);
});

routerFuncionarios.put("/funcionarios/:id", async (req, res) => {
	const { id } = req.params;
	if (!mongoose.isValidObjectId(id)) {
		return res.status(400).json({ mensagem: "Id inválido." });
	}
	const funcionario = await FuncionarioModel.findById(id);
	if (!funcionario) {
		return res.status(404).json({ mensagem: "Funcionário não encontrado." });
	}
	const candidato = { ...funcionario.toObject(), ...req.body };
	const erro = validarCruzado(candidato);
	if (erro) return res.status(400).json({ mensagem: erro });

	funcionario.set(req.body);
	const atualizado = await funcionario.save();
	res.json(atualizado);
});

routerFuncionarios.delete("/funcionarios/:id", async (req, res) => {
	const { id } = req.params;
	if (!mongoose.isValidObjectId(id)) {
		return res.status(400).json({ mensagem: "Id inválido." });
	}
	const removido = await FuncionarioModel.findByIdAndDelete(id);
	if (!removido) {
		return res.status(404).json({ mensagem: "Funcionário não encontrado." });
	}
	res.status(204).send();
});
