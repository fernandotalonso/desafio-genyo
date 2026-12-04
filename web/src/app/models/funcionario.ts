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
  dataAdmissao: string;
  dataDemissao: string;
  horaInicioExpediente: string;
  horaFimExpediente: string;
  periodicidade: Periodicidade;
}

export type NovoFuncionario = Omit<Funcionario, "id">;
