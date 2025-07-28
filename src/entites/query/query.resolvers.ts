import genres from "../../data/genres.js";
import { HasId } from "../../model/util.js";

export default {
	Query: {
		genres: () => genres,
		genre: (_, args: HasId) => genres.find((g) => g.id === args.id),
	},
};
