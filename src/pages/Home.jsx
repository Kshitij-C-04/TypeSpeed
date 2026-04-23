import { useState } from "react";
import TypingBox from "../components/TypingBox";
import Leaderboard from "../components/Leaderboard";

const Home = () => {

    const [difficulty, setDifficulty] = useState("medium");

    return (
        <div>

            <TypingBox
                difficulty={difficulty}
                setDifficulty={setDifficulty}   // ✅ THIS LINE IS CRITICAL
            />

            <Leaderboard difficulty={difficulty} />

        </div>
    );
};

export default Home;