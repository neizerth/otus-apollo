import { Genre } from "../../db/models.js";
import type { HasId } from "../../model/util.js";

export default {
	Query: {
		genres: async () => {
			const rows = await Genre.find().lean();
			return rows.map((g) => ({
				id: g._id.toString(),
				name: g.name,
			}));
		},
		genre: async (_, args: HasId) => {
			const g = await Genre.findById(args.id).lean();
			if (!g) {
				return null;
			}
			return { id: g._id.toString(), name: g.name };
		},
	},
};
