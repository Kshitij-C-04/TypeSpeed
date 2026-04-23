import { useEffect, useState } from "react";
import { getLeaderboard } from "../services/leaderboardService";

const Leaderboard = ({ difficulty }) => {

    const [scores, setScores] = useState([]);

    useEffect(() => {

        const fetchScores = async () => {
            const data = await getLeaderboard(difficulty);

            const clean = data.filter(
                item => item.user && item.wpm && item.accuracy
            );

            setScores(clean);
        };

        fetchScores();

    }, [difficulty]);

    return (

        <div className="leaderboard">

            <h2>Leaderboard ({difficulty})</h2>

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