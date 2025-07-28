import artists from "../../data/artists.js";
import { Genre } from "./genre.type.js";

export default {
	Genre: {
		// parent: genre
		artists: (genre: Genre) =>
			artists.filter((artist) => artist.genreId === genre.id),
	},
};
