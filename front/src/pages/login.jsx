import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login } from "../api/auth";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await login(email, password);
            navigate("/");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm p-6 border rounded shadow"
            >
                <h1 className="text-2xl font-bold mb-4">Iniciar sesión</h1>

                {error && <p className="text-red-600 mb-4">{error}</p>}

                <label className="block mb-1" htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full border rounded p-2 mb-4"
                />

                <label className="block mb-1" htmlFor="password">Contraseña</label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full border rounded p-2 mb-4"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-amber-700 text-white py-2 px-4 rounded disabled:opacity-50"
                >
                    {loading ? "Entrando..." : "Entrar"}
                </button>
            </form>
        </div>
    );
}

export default Login;
