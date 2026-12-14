import { movies } from "../data/Movies";
import { Link, useSearchParams } from "react-router";

export default function Movies() {

    const [searchParams, setSearchParams] = useSearchParams();
    const selectedGenre = searchParams.get("genre");
    const filteredMovies = selectedGenre
        ? movies.filter((movie) => movie.genre === selectedGenre)
        : movies;

    return (
        <div>
            <h1>All movies</h1>
            <select
                value={selectedGenre || ""}
                onChange={(event) => {
                    const genre = event.target.value;
                    setSearchParams(genre ? { genre } : {});
                }}
            >
                <option value="">All genres</option>
                <option value="sci-fi">Sci-fi</option>
                <option value="animation">Animation</option>
                <option value="drama">Drama</option>
            </select>
            
            {filteredMovies.map((movie) => (
                <p key={movie.id}><Link to={`/movies/${movie.id}`}>
                    {movie.title}
                </Link></p>
            ))}
        </div>
    )
}