import { model, Schema } from "mongoose";

const genreSchema = new Schema({
	name: { type: String, required: true },
});

const artistSchema = new Schema({
	name: { type: String, required: true },
	genre: { type: Schema.Types.ObjectId, ref: "Genre", required: true },
});

const albumSchema = new Schema({
	title: { type: String, required: true },
	year: { type: Number },
	artist: { type: Schema.Types.ObjectId, ref: "Artist", required: true },
});

const trackSchema = new Schema({
	title: { type: String, required: true },
	duration: { type: Number },
	album: { type: Schema.Types.ObjectId, ref: "Album", required: true },
});

export const Genre = model("Genre", genreSchema);
export const Artist = model("Artist", artistSchema);
export const Album = model("Album", albumSchema);
export const Track = model("Track", trackSchema);
