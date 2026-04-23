import { databases } from "./appwrite";
import { ID, Query } from "appwrite";

// ENV
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID || "";
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID || "";

/* =====================================================
   ✅ ADD / UPDATE SCORE
===================================================== */
export const addScore = async (user, wpm, accuracy, difficulty) => {
    if (!user || !wpm || !accuracy || !difficulty) return;

    try {
        const diff = difficulty.toLowerCase(); // 🔥 normalize

        const res = await databases.listDocuments(
            DATABASE_ID,
            COLLECTION_ID,
            [
                Query.equal("user", user),
                Query.equal("difficulty", diff)
            ]
        );

        if (res.documents.length > 0) {
            const existing = res.documents[0];

            if (wpm > existing.wpm) {
                await databases.updateDocument(
                    DATABASE_ID,
                    COLLECTION_ID,
                    existing.$id,
                    { user, wpm, accuracy, difficulty: diff }
                );
                console.log("🔄 Score updated");
            }
        } else {
            await databases.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                ID.unique(),
                { user, wpm, accuracy, difficulty: diff }
            );
            console.log("✅ New score added");
        }

    } catch (err) {
        console.error("❌ Appwrite error:", err);
    }
};


/* =====================================================
   ✅ GET LEADERBOARD
===================================================== */
export const getLeaderboard = async (difficulty = "medium") => {
    try {
        const diff = difficulty.toLowerCase(); // 🔥 normalize

        console.log("🔥 Fetching difficulty:", diff);

        const res = await databases.listDocuments(
            DATABASE_ID,
            COLLECTION_ID,
            [
                Query.equal("difficulty", diff),
                Query.orderDesc("wpm"),
                Query.limit(10)
            ]
        );

        console.log("📊 Leaderboard data:", res.documents);

        return res.documents;

    } catch (err) {
        console.error("❌ Fetch error:", err);
        return [];
    }
};