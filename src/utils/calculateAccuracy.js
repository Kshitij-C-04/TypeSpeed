const calculateAccuracy = (input, text) => {

    let correct = 0;

    for (let i = 0; i < input.length; i++) {

        if (input[i] === text[i]) {
            correct++;
        }

    }

    return Math.round((correct / input.length) * 100) || 0;
};

export default calculateAccuracy;
