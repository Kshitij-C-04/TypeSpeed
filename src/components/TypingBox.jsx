import { useState, useEffect, useRef, useCallback } from "react";
import { generateWords } from "../data/textSamples";
import calculateWPM from "../utils/calculateWPM";
import calculateAccuracy from "../utils/calculateAccuracy";
import { addScore } from "../services/leaderboardService";

const TypingBox = ({ setWpm, setAccuracy, addResult, user }) => {

    const [difficulty, setDifficulty] = useState("medium");
    const WORD_COUNT = 30;

    const getRandomText = () => generateWords(WORD_COUNT, difficulty);

    const [text, setText] = useState(() => getRandomText());
    const [input, setInput] = useState("");
    const [time, setTime] = useState(60);
    const [started, setStarted] = useState(false);
    const [finished, setFinished] = useState(false);

    const inputRef = useRef(null);
    const wpmRef = useRef(0);

    const restartTest = useCallback(() => {
        setText(getRandomText());
        setInput("");
        setTime(60);
        setStarted(false);
        setFinished(false);
        setWpm(0);
        setAccuracy(0);
        inputRef.current.focus();
    }, [difficulty]);

    useEffect(() => {
        restartTest();
    }, [difficulty]);

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    useEffect(() => {
        let timer;
        if (started && time > 0 && !finished) {
            timer = setInterval(() => setTime(t => t - 1), 1000);
        }
        return () => clearInterval(timer);
    }, [started, time, finished]);

    useEffect(() => {
        if (time !== 0 || !started || finished) return;

        const finalWpm = Math.round(wpmRef.current);
        const finalAccuracy = calculateAccuracy(input, text);

        addResult(finalWpm);

        addScore(user || "Guest", finalWpm, finalAccuracy , difficulty);
        setFinished(true);

    }, [time]);

    const handleChange = (e) => {
        if (finished) return;
        if (!started) setStarted(true);

        const value = e.target.value;
        if (value.length > text.length) return;

        setInput(value);

        let correct = 0;
        for (let i = 0; i < value.length; i++) {
            if (value[i] === text[i]) correct++;
        }

        const elapsed = 60 - time;
        const wpm = elapsed > 0 ? calculateWPM(correct, elapsed) : 0;

        wpmRef.current = wpm;

        setWpm(Math.round(wpm));
        setAccuracy(calculateAccuracy(value, text));

        if (value.length === text.length) setTime(0);
    };

    const renderText = () =>
        text.split("").map((char, i) => {
            let cls = "char";

            if (i < input.length) {
                cls = input[i] === char ? "correct" : "incorrect";
            }

            if (i === input.length && !finished) {
                cls += " current";
            }

            return <span key={i} className={cls}>{char}</span>;
        });

    return (
        <div className="text-container" onClick={() => inputRef.current.focus()}>

            {/* DIFFICULTY */}
            <div className="controls">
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

            <div className="timer">Time: {time}s</div>

            <div className="text-display">
                {renderText()}
            </div>
            <button className="restart" onClick={restartTest}>
                Restart
            </button>
            <textarea
                ref={inputRef}
                value={input}
                onChange={handleChange}
                style={{ opacity: 0, position: "absolute" }}
            />
        </div>
    );
};

export default TypingBox;