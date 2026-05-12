import { Track } from "../../db/models.js";
import type { Album } from "./album.type.js";

export default {
	Album: {
		tracks: async (album: Album) => {
			const rows = await Track.find({ album: album.id }).lean();
			return rows.map((t) => ({
				id: t._id.toString(),
				title: t.title,
				duration: t.duration,
			}));
		},
	},
};
