// Загружаем резолверы вручную

import albumResolvers from "./album/album.resolvers.js";
import artistResolvers from "./artist/artist.resolvers.js";
import genreResolvers from "./genre/genre.resolvers.js";
import queryResolvers from "./query/query.resolvers.js";

export default [
	queryResolvers,
	genreResolvers,
	albumResolvers,
	artistResolvers,
];
