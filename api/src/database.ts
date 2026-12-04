import mongoose from "mongoose";

export async function conectarDatabase(uri: string): Promise<void> {
	try {
		await mongoose.connect(uri);
		console.log("MongoDb conectado");
	} catch (error) {
		console.error("Falha ao conectar ao MongoDB:", (error as Error).message);
		process.exit(1);
	}
}
