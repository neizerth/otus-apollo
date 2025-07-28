import tracks from "../../data/tracks.js";
import { Album } from "./album.type.js";

export default {
	Album: {
		// parent: album
		tracks: (album: Album) =>
			tracks.filter((track) => track.albumId === album.id),
	},
};
