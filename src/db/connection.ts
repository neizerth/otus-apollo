import "dotenv/config";
import mongoose from "mongoose";

export function getMongoUri(): string {
	const uri = process.env.MONGODB_URI?.trim();
	if (!uri) {
		throw new Error(
			"MONGODB_URI is not set. Copy .env.example to .env and define MONGODB_URI.",
		);
	}
	return uri;
}

export async function connectDb(uri = getMongoUri()): Promise<void> {
	await mongoose.connect(uri, {
		serverSelectionTimeoutMS: 10_000,
	});
}

export async function disconnectDb(): Promise<void> {
	await mongoose.disconnect();
}
