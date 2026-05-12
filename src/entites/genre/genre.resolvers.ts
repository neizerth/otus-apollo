import { Artist } from "../../db/models.js";
import type { Genre } from "./genre.type.js";

export default {
	Genre: {
		artists: async (genre: Genre) => {
			const rows = await Artist.find({ genre: genre.id }).lean();
			return rows.map((a) => ({
				id: a._id.toString(),
				name: a.name,
			}));
		},
	},
};
