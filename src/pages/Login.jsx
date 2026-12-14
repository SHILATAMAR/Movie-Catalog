import { useState } from "react";
import { useAuth } from "../auth";
import { useNavigate, useLocation } from "react-router";
import "../index.css";

export default function Login() {
    const [name, setName] = useState("")
    const { login } = useAuth()
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/movies";

    function handleSubmit(event) {
        event.preventDefault();

        login(name)

        navigate(from, { replace: true })
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <h1>Login</h1>
                <p className="login-subtitle">Enter your name to continue</p>

                <form className="login-form" onSubmit={handleSubmit}>
                    <input
                        className="login-input"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Your name"
                        required
                    />

                    <button className="login-button" type="submit">Login</button>
                </form>
            </div>
        </div>
    )
}
