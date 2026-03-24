// 🔥 WORD BANK BY DIFFICULTY

const realWords = [
    "the","be","to","of","and","a","in","that","have","it",
    "for","not","on","with","as","you","do","at","this","but",
    "his","by","from","they","we","say","her","she","or","an",
    "will","my","one","all","would","there","their","what",
    "so","up","out","if","about","who","get","which","go"
];

const easyWords = [
    "cat","dog","sun","pen","book","tree","milk","home","car","food",
    "hat","ball","fish","bird","cup","desk","chair","road","map","key",
    "door","phone","shoe","bag","lamp","rain","snow","star","leaf","wind",
    "sand","rock","toy","bed","wall","clock","box","paper","light","hand"
];

const mediumWords = [
    "react","typing","keyboard","screen","window","system","design",
    "object","array","function","state","props","event","input",
    "output","random","generate","practice","improve","focus",
    "coding","debug","server","client","browser","network",
    "button","layout","component","update","render","logic",
    "variable","constant","process","storage","memory","result"

];

const hardWords = [
    "javascript","architecture","performance","optimization",
    "asynchronous","synchronization","configuration",
    "implementation","abstraction","development",
    "compatibility","responsiveness","functionality",
    "initialization","serialization","computation",
    "authentication","authorization","integration",
    "transformation","visualization","manipulation",
    "infrastructure","multithreading","recursion",
    "encapsulation","polymorphism","inheritance"
];



// 🔥 COMBINED GENERATOR
export const generateWords = (count = 50, difficulty = "medium") => {

    let pool = [...realWords];

    if (difficulty === "easy") {
        pool = [...pool, ...easyWords];
    }

    if (difficulty === "medium") {
        pool = [...pool, ...mediumWords];
    }

    if (difficulty === "hard") {
        pool = [...pool, ...hardWords];
    }

    let result = [];
    let lastWord = "";

    for (let i = 0; i < count; i++) {
        let word;

        do {
            word = pool[Math.floor(Math.random() * pool.length)];
        } while (word === lastWord); // avoid repeat

        result.push(word);
        lastWord = word;
    }

    return result.join(" ");
};

