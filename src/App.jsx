import { useEffect, useState, useRef } from "react";
import TypingBox from "./components/TypingBox";
import Graph from "./components/Graph";
import Leaderboard from "./components/Leaderboard";
import Login from "./components/Login";

import { getCurrentUser, logout } from "./services/authService";

function App() {
    const [wpm, setWpm] = useState(0);
    const [accuracy, setAccuracy] = useState(0);
    const [history, setHistory] = useState([]);
    const [theme, setTheme] = useState("dark");
    const [user, setUser] = useState(null);
    const [themeOpen, setThemeOpen] = useState(false);

    const themeRef = useRef(null); // 🔥 for outside click

    const addResult = (score) => {
        setHistory(prev => [...prev, score]);
    };

    // ✅ Check login
    useEffect(() => {
        const checkUser = async () => {
            const current = await getCurrentUser();
            setUser(current);
        };
        checkUser();
    }, []);

    // ✅ Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (themeRef.current && !themeRef.current.contains(e.target)) {
                setThemeOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className={`app ${theme}`}>

            {/* 🔥 NAVBAR */}
            <div className="navbar">
                <div className="logo">TypeSpeed</div>

                {user && (
                    <div className="right-section">
                        <span>Welcome {user.name} !!</span>
                        {/* THEME DROPDOWN */}
                        <div className="theme-menu" ref={themeRef}>
                            <button
                                className="theme-btn"
                                onClick={() => setThemeOpen(prev => !prev)}
                            >
                                Themes
                            </button>

                            {themeOpen && (
                                <div className="dropdown">
                                    <button
                                        className={theme === "dark" ? "active" : ""}
                                        onClick={() => {
                                            setTheme("dark");
                                            setThemeOpen(false);
                                        }}
                                    >
                                        Dark
                                    </button>

                                    <button
                                        className={theme === "light" ? "active" : ""}
                                        onClick={() => {
                                            setTheme("light");
                                            setThemeOpen(false);
                                        }}
                                    >
                                        Light
                                    </button>

                                    <button
                                        className={theme === "neon" ? "active" : ""}
                                        onClick={() => {
                                            setTheme("neon");
                                            setThemeOpen(false);
                                        }}
                                    >
                                        Neon
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* USER + LOGOUT */}
                        <div className="user-bar">

                            <button
                                onClick={async () => {
                                    await logout();
                                    setUser(null);
                                }}
                            >
                                Logout
                            </button>
                        </div>

                    </div>
                )}
            </div>

            {/* MAIN CONTENT */}
            <div className="container">

                {!user ? (
                    <Login setUser={setUser} />
                ) : (
                    <>
                        {/* STATS */}
                        <div className="stats">
                            <div>
                                <h2>WPM</h2>
                                <p>{wpm}</p>
                            </div>

                            <div>
                                <h2>Accuracy</h2>
                                <p>{accuracy}%</p>
                            </div>
                        </div>

                        <TypingBox
                            setWpm={setWpm}
                            setAccuracy={setAccuracy}
                            addResult={addResult}
                            user={user?.name}
                        />

                        <Graph history={history} />
                        <Leaderboard />
                    </>
                )}
            </div>
        </div>
    );
}

export default App;