import { model, Schema } from "mongoose";

export const PERIODICIDADES = [
	"Mensal",
	"Bimestral",
	"Trimestral",
	"Semestral",
	"Anual",
] as const;

export type Periodicidade = (typeof PERIODICIDADES)[number];

export interface Funcionario {
	id: string;
	nome: string;
	dataAdmissao: string; // "YYYY-MM-DD"
	dataDemissao?: string; // opcional = funcionário ativo
	horaInicioExpediente: string; // "HH:mm"
	horaFimExpediente: string; // "HH:mm"
	periodicidade: Periodicidade;
}

export type NovoFuncionario = Omit<Funcionario, "id">;

const funcionarioSchema = new Schema(
	{
		nome: {
			type: String,
			required: [true, "Nome é obrigatório"],
			validate: {
				validator: (v: string) => !/\d/.test(v),
				message: "Nome não pode conter números",
			},
		},
		dataAdmissao: {
			type: String,
			required: true,
			match: /^\d{4}-\d{2}-\d{2}$/,
		},
		dataDemissao: { type: String, match: /^\d{4}-\d{2}-\d{2}$/ },
		horaInicioExpediente: {
			type: String,
			required: true,
			match: /^\d{2}:\d{2}$/,
		},
		horaFimExpediente: { type: String, required: true, match: /^\d{2}:\d{2}$/ },
		periodicidade: {
			type: String,
			required: true,
			enum: ["Mensal", "Bimestral", "Trimestral", "Semestral", "Anual"],
		},
	},
	{
		timestamps: true,
		versionKey: false, // some o __v
		toJSON: {
			transform(_, ret) {
				ret.id = ret._id.toString();
				delete ret._id;
				return ret;
			},
		},
	},
);

export const FuncionarioModel = model("Funcionario", funcionarioSchema);
