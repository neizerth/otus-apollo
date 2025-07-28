import albums from "../../data/albums.js";
import { Artist } from "./artist.type.js";

export default {
	Artist: {
		// parent: artist
		albums: (artist: Artist) =>
			albums.filter((album) => album.artistId === artist.id),
	},
};
