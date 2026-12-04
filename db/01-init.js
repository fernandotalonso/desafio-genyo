db = db.getSiblingDB("desafio-genyo");

db.createUser({
  user: "genyo",
  pwd: "desafio",
  roles: [{ role: "readWrite", db: "desafio-genyo" }],
});

db.createCollection("funcionarios");

db.funcionarios.insertMany([
  { nome: "Riccardo Patrese", dataAdmissao: "1977-01-01", dataDemissao: "1993-12-31", horaInicioExpediente: "08:00", horaFimExpediente: "17:00", periodicidade: "Mensal" },
  { nome: "Nigel Mansell", dataAdmissao: "1980-01-01", dataDemissao: "1995-12-31", horaInicioExpediente: "08:30", horaFimExpediente: "17:30", periodicidade: "Bimestral" },
  { nome: "Andrea de Cesaris", dataAdmissao: "1980-01-01", dataDemissao: "1994-12-31", horaInicioExpediente: "07:00", horaFimExpediente: "17:00", periodicidade: "Trimestral" },
  { nome: "Michele Alboreto", dataAdmissao: "1981-01-01", dataDemissao: "1996-12-31", horaInicioExpediente: "08:00", horaFimExpediente: "16:00", periodicidade: "Semestral" },
  { nome: "Ayrton Senna", dataAdmissao: "1984-01-01", dataDemissao: "1994-12-31", horaInicioExpediente: "09:00", horaFimExpediente: "18:00", periodicidade: "Mensal" },
  { nome: "Gerhard Berger", dataAdmissao: "1984-01-01", dataDemissao: "1997-12-31", horaInicioExpediente: "09:00", horaFimExpediente: "17:30", periodicidade: "Bimestral" },
  { nome: "Martin Brundle", dataAdmissao: "1984-01-01", dataDemissao: "1996-12-31", horaInicioExpediente: "08:00", horaFimExpediente: "17:00", periodicidade: "Trimestral" },
  { nome: "Pierluigi Martini", dataAdmissao: "1984-01-01", dataDemissao: "1995-12-31", horaInicioExpediente: "07:30", horaFimExpediente: "16:30", periodicidade: "Semestral" },
  { nome: "Ivan Capelli", dataAdmissao: "1985-01-01", dataDemissao: "1992-12-31", horaInicioExpediente: "08:00", horaFimExpediente: "17:00", periodicidade: "Mensal" },
  { nome: "Alessandro Nannini", dataAdmissao: "1986-01-01", dataDemissao: "1992-12-31", horaInicioExpediente: "08:30", horaFimExpediente: "17:30", periodicidade: "Bimestral" },
  { nome: "Stefano Modena", dataAdmissao: "1987-01-01", dataDemissao: "1992-12-31", horaInicioExpediente: "08:00", horaFimExpediente: "16:30", periodicidade: "Trimestral" },
  { nome: "Gabriele Tarquini", dataAdmissao: "1987-01-01", dataDemissao: "1992-12-31", horaInicioExpediente: "09:00", horaFimExpediente: "18:00", periodicidade: "Semestral" },
  { nome: "Maurício Gugelmin", dataAdmissao: "1988-01-01", dataDemissao: "1992-12-31", horaInicioExpediente: "07:30", horaFimExpediente: "17:30", periodicidade: "Mensal" },
  { nome: "Aguri Suzuki", dataAdmissao: "1988-01-01", dataDemissao: "1995-12-31", horaInicioExpediente: "08:00", horaFimExpediente: "17:00", periodicidade: "Bimestral" },
  { nome: "Jean Alesi", dataAdmissao: "1989-01-01", dataDemissao: "2001-12-31", horaInicioExpediente: "08:30", horaFimExpediente: "17:00", periodicidade: "Trimestral" },
  { nome: "Johnny Herbert", dataAdmissao: "1989-01-01", dataDemissao: "2000-12-31", horaInicioExpediente: "08:00", horaFimExpediente: "17:00", periodicidade: "Semestral" },
  { nome: "Bertrand Gachot", dataAdmissao: "1989-01-01", dataDemissao: "1992-12-31", horaInicioExpediente: "09:00", horaFimExpediente: "17:00", periodicidade: "Mensal" },
  { nome: "Olivier Grouillard", dataAdmissao: "1989-01-01", dataDemissao: "1992-12-31", horaInicioExpediente: "08:00", horaFimExpediente: "16:00", periodicidade: "Bimestral" },
  { nome: "J.J. Lehto", dataAdmissao: "1989-01-01", dataDemissao: "1994-12-31", horaInicioExpediente: "08:30", horaFimExpediente: "17:30", periodicidade: "Trimestral" },
  { nome: "Michael Schumacher", dataAdmissao: "1991-01-01", dataDemissao: "2012-12-31", horaInicioExpediente: "08:00", horaFimExpediente: "18:00", periodicidade: "Semestral" },
  { nome: "Mika Häkkinen", dataAdmissao: "1991-01-01", dataDemissao: "2001-12-31", horaInicioExpediente: "08:00", horaFimExpediente: "17:00", periodicidade: "Mensal" },
  { nome: "Eric van de Poele", dataAdmissao: "1991-01-01", dataDemissao: "1992-12-31", horaInicioExpediente: "08:30", horaFimExpediente: "17:30", periodicidade: "Bimestral" },
  { nome: "Karl Wendlinger", dataAdmissao: "1991-01-01", dataDemissao: "1995-12-31", horaInicioExpediente: "08:00", horaFimExpediente: "16:30", periodicidade: "Trimestral" },
  { nome: "Érik Comas", dataAdmissao: "1991-01-01", dataDemissao: "1994-12-31", horaInicioExpediente: "09:00", horaFimExpediente: "17:30", periodicidade: "Semestral" },
  { nome: "Ukyo Katayama", dataAdmissao: "1991-01-01", dataDemissao: "1997-12-31", horaInicioExpediente: "08:00", horaFimExpediente: "17:00", periodicidade: "Mensal" },
  { nome: "Damon Hill", dataAdmissao: "1992-01-01", dataDemissao: "1999-12-31", horaInicioExpediente: "08:30", horaFimExpediente: "17:30", periodicidade: "Bimestral" },
  { nome: "Christian Fittipaldi", dataAdmissao: "1992-01-01", dataDemissao: "1994-12-31", horaInicioExpediente: "08:00", horaFimExpediente: "17:00", periodicidade: "Trimestral" },
  { nome: "Andrea Chiesa", dataAdmissao: "1992-01-01", dataDemissao: "1992-12-31", horaInicioExpediente: "09:00", horaFimExpediente: "17:00", periodicidade: "Semestral" },
  // { nome: "Fernando Alonso", dataAdmissao: "2026-12-15", dataDemissao: "", horaInicioExpediente: "08:00", horaFimExpediente: "18:00" periodicidade: "Mensal"},
]);

db.funcionarios.createIndex({ nome: 1 });
db.funcionarios.createIndex({ dataAdmissao: 1 });
