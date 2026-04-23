import { useState, useEffect, useRef } from "react";
import { generateWords } from "../data/textSamples";
import calculateWPM from "../utils/calculateWPM";
import calculateAccuracy from "../utils/calculateAccuracy";
import { addScore } from "../services/leaderboardService";

const TypingBox = ({
                       difficulty = "medium",
                       setDifficulty = () => {},
                       setWpm = () => {},
                       setAccuracy = () => {},
                       addResult = () => {},
                       user
                   }) => {

    const WORD_COUNT = 30;

    const [text, setText] = useState("");
    const [input, setInput] = useState("");
    const [time, setTime] = useState(60);
    const [started, setStarted] = useState(false);
    const [finished, setFinished] = useState(false);

    const inputRef = useRef(null);
    const wpmRef = useRef(0);

    // 🔥 CENTRAL RESTART FUNCTION
    const restartTest = () => {
        const newText = generateWords(WORD_COUNT, difficulty);

        setText(newText);
        setInput("");
        setTime(60);
        setStarted(false);
        setFinished(false);

        setWpm(0);
        setAccuracy(0);

        inputRef.current?.focus();
    };

    // ✅ INITIAL + DIFFICULTY CHANGE
    useEffect(() => {
        restartTest();
    }, [difficulty]);

    // ⏱ TIMER
    useEffect(() => {
        let timer;
        if (started && time > 0 && !finished) {
            timer = setInterval(() => setTime(t => t - 1), 1000);
        }
        return () => clearInterval(timer);
    }, [started, time, finished]);

    // 🏁 FINISH
    useEffect(() => {
        if (time !== 0 || !started || finished) return;

        const finalWpm = Math.round(wpmRef.current);
        const finalAccuracy = calculateAccuracy(input, text);

        addResult(finalWpm);
        addScore(user || "Guest", finalWpm, finalAccuracy, difficulty);

        setFinished(true);
    }, [time]);

    // 🔥 TAB + ENTER SHORTCUT (FIXED)
    useEffect(() => {
        let tabPressed = false;
        let comboTriggered = false;

        const handleKeyDown = (e) => {

            // 🔒 prevent repeat spam
            if (e.repeat) return;

            if (e.key === "Tab") {
                e.preventDefault();
                tabPressed = true;
                comboTriggered = false;
            }

            if (tabPressed && e.key === "Enter" && !comboTriggered) {
                e.preventDefault();
                restartTest();
                comboTriggered = true;
            }
        };

        const handleKeyUp = (e) => {
            if (e.key === "Tab") {
                tabPressed = false;
                comboTriggered = false;
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
        };
    }, [difficulty]);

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
        <div className="text-container" onClick={() => inputRef.current?.focus()}>

            {/* 🎯 DIFFICULTY */}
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

            <div className="text-display">{renderText()}</div>

            {/* 🔁 BUTTON */}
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