// Загружаем резолверы вручную
import queryResolvers from "./query/query.resolvers";
import genreResolvers from "./genre/genre.resolvers";
import artistResolvers from "./artist/artist.resolvers";
import albumResolvers from "./album/album.resolvers";

export default [
	queryResolvers,
	genreResolvers,
	albumResolvers,
	artistResolvers,
];
