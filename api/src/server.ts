import "dotenv/config";
import mongoose from "mongoose";
import { app } from "./app.ts";
import { conectarDatabase } from "./database.ts";

const API_PORT = Number(process.env.API_PORT ?? 3000);
const MONGO_URI =
	process.env.MONGO_URI ?? "mongodb://localhost:27017/desafio-genyo";

console.log(MONGO_URI);

await conectarDatabase(MONGO_URI);

app.listen(API_PORT, () => console.log(`API rodando na porta ${API_PORT}`));

for (const sinal of ["SIGINT", "SIGTERM"] as const) {
	process.on(sinal, async () => {
		await mongoose.connection.close();
		process.exit(0);
	});
}
