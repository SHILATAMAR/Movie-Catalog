import { useParams, useNavigate } from "react-router";
import { movies } from "../data/Movies";

export default function MovieDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const movie = movies.find((movie) => movie.id === Number(id));
    
    if (!movie) {
        return <> <h1>The movie was not found</h1>
            <button onClick={() => navigate("/movies")}>
                Back
            </button>
        </>
    }

    return (
        <div>
            <h1>{movies.title}</h1>
            <p>Year: {movie.year}</p>
            <p>Genre: {movie.genre}</p>

            <button onClick={() => navigate("/movies")}>
                Back
            </button>
        </div>
    )
}