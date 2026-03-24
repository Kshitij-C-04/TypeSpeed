import { useEffect, useState } from "react";
import { getLeaderboard } from "../services/leaderboardService";

const Leaderboard = () => {

    const [scores, setScores] = useState([]);
    const [difficulty, setDifficulty] = useState("medium");

    // 🔥 Fetch based on difficulty
    useEffect(() => {

        const fetchScores = async () => {
            const data = await getLeaderboard(difficulty);

            // ✅ Clean invalid entries
            const clean = data.filter(
                item => item.user && item.wpm && item.accuracy
            );

            setScores(clean);
        };

        fetchScores();

    }, [difficulty]);

    return (

        <div className="leaderboard">

            <h2>Leaderboard</h2>

            {/* 🔥 DIFFICULTY FILTER */}
            <div className="leaderboard-controls">

                <button
                    className={difficulty === "easy" ? "active" : ""}
                    onClick={() => setDifficulty("easy")}
                >
                    Easy
                </button>

                <button
                    className={difficulty === "medium" ? "active" : ""}
                    onClick={() => setDifficulty("medium")}
                >
                    Medium
                </button>

                <button
                    className={difficulty === "hard" ? "active" : ""}
                    onClick={() => setDifficulty("hard")}
                >
                    Hard
                </button>

            </div>

            {scores.length === 0 ? (
                <p>No scores yet</p>
            ) : (

                <table>

                    <thead>
                    <tr>
                        <th>Rank</th>
                        <th>User</th>
                        <th>WPM</th>
                        <th>Accuracy</th>
                    </tr>
                    </thead>

                    <tbody>

                    {scores.map((item, index) => (
                        <tr key={item.$id}>
                            <td>{index + 1}</td>
                            <td>{item.user}</td>
                            <td>{item.wpm}</td>
                            <td>{item.accuracy}%</td>
                        </tr>
                    ))}

                    </tbody>

                </table>

            )}

        </div>
    );
};

export default Leaderboard;