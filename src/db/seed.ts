import { connectDb, disconnectDb } from "./connection.js";
import { Album, Artist, Genre, Track } from "./models.js";

async function seed(): Promise<void> {
	await connectDb();

	await Promise.all([
		Track.deleteMany({}),
		Album.deleteMany({}),
		Artist.deleteMany({}),
		Genre.deleteMany({}),
	]);

	const genres = await Genre.insertMany([
		{ name: "Rock" },
		{ name: "Pop" },
		{ name: "Jazz" },
	]);
	const rock = genres[0];
	const jazz = genres[2];

	const [beatles, queen, miles] = await Artist.insertMany([
		{ name: "The Beatles", genre: rock._id },
		{ name: "Queen", genre: rock._id },
		{ name: "Miles Davis", genre: jazz._id },
	]);

	const [abbey, opera, kindOfBlue] = await Album.insertMany([
		{ title: "Abbey Road", artist: beatles._id, year: 1969 },
		{ title: "A Night at the Opera", artist: queen._id, year: 1975 },
		{ title: "Kind of Blue", artist: miles._id, year: 1959 },
	]);

	await Track.insertMany([
		{ title: "Come Together", album: abbey._id, duration: 259 },
		{ title: "Bohemian Rhapsody", album: opera._id, duration: 354 },
		{ title: "So What", album: kindOfBlue._id, duration: 312 },
	]);

	console.log("Seed completed: genres, artists, albums, tracks.");
	await disconnectDb();
}

seed().catch((err) => {
	console.error(err);
	process.exitCode = 1;
});
