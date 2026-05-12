import { Album } from "../../db/models.js";
import type { Artist } from "./artist.type.js";

export default {
	Artist: {
		albums: async (artist: Artist) => {
			const rows = await Album.find({ artist: artist.id }).lean();
			return rows.map((a) => ({
				id: a._id.toString(),
				title: a.title,
				year: a.year,
			}));
		},
	},
};
