const calculateWPM = (correctChars, time) => {

    if (time <= 0) return 0;

    const words = correctChars / 5;

    const minutes = time / 60;

    return Math.round(words / minutes);
};

export default calculateWPM;
