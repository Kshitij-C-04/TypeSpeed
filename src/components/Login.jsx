import { useState } from "react";
import { login, signup } from "../services/authService";
import "../styles/login.css";

const Login = ({ setUser }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [isSignup, setIsSignup] = useState(false);

    const handleSubmit = async () => {
        try {
            if (isSignup) {
                await signup(email, password, name);
            }

            const session = await login(email, password);

            // fetch user after login
            setUser(await import("../services/authService")
                .then(m => m.getCurrentUser()));

        } catch (err) {
            console.error(err);
            alert("Auth failed");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">

                <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>

                {isSignup && (
                    <input
                        type="text"
                        placeholder="Username"
                        onChange={(e) => setName(e.target.value)}
                    />
                )}

                <input
                    type="email"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={handleSubmit}>
                    {isSignup ? "Sign Up" : "Login"}
                </button>

                <p onClick={() => setIsSignup(!isSignup)}>
                    {isSignup
                        ? "Already have an account? Login"
                        : "New here? Create account"}
                </p>

            </div>
        </div>
    );
};

export default Login;