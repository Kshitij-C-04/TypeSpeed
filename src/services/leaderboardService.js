import { databases } from "./appwrite";
import { ID, Query } from "appwrite";

// ENV
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID || "";
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID || "";

/* =====================================================
   ✅ ADD / UPDATE SCORE (PER USER + DIFFICULTY)
===================================================== */
export const addScore = async (user, wpm, accuracy, difficulty) => {
    if (!user || !wpm || !accuracy || !difficulty) return;

    try {
        // 🔍 Check if user already has score for THIS difficulty
        const res = await databases.listDocuments(
            DATABASE_ID,
            COLLECTION_ID,
            [
                Query.equal("user", user),
                Query.equal("difficulty", difficulty) // 🔥 key change
            ]
        );

        if (res.documents.length > 0) {
            const existing = res.documents[0];

            // ✅ Update only if better WPM
            if (wpm > existing.wpm) {
                await databases.updateDocument(
                    DATABASE_ID,
                    COLLECTION_ID,
                    existing.$id,
                    { user, wpm, accuracy, difficulty }
                );
                console.log("🔄 Score updated");
            } else {
                console.log("⏭️ Lower score ignored");
            }

        } else {
            // ✅ Create new entry
            await databases.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                ID.unique(),
                { user, wpm, accuracy, difficulty } // 🔥 include difficulty
            );
            console.log("✅ New score added");
        }

    } catch (err) {
        console.error("❌ Appwrite error:", err);
    }
};


/* =====================================================
   ✅ GET LEADERBOARD (FILTER BY DIFFICULTY)
===================================================== */
export const getLeaderboard = async (difficulty = "medium") => {
    try {
        const res = await databases.listDocuments(
            DATABASE_ID,
            COLLECTION_ID,
            [
                Query.equal("difficulty", difficulty), // 🔥 filter
                Query.orderDesc("wpm"),
                Query.orderDesc("accuracy"),
                Query.limit(10)
            ]
        );

        return res.documents;

    } catch (err) {
        console.error("❌ Fetch error:", err);
        return [];
    }
};