import { NavLink } from "react-router"
import { useAuth } from "../auth";

export default function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav>
            <NavLink to="/">Home</NavLink >
            {" | "}
            <NavLink to="/movies">Movies</NavLink >
            {" | "}
            {user ? (
                <>
                    <span>Hello, {user.name}</span>
                    {" | "}
                    <button onClick={logout}>Logout</button>
                </>
            ) : (
                <NavLink to="/login">Login</NavLink>
            )}
        </nav>
    )
}
