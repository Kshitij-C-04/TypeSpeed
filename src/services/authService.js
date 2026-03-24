import { account } from "./appwrite";
import { ID } from "appwrite";

// ✅ Register
export const signup = async (email, password, name) => {
    return await account.create(ID.unique(), email, password, name);
};

// ✅ Login
export const login = async (email, password) => {
    return await account.createEmailPasswordSession(email, password);
};

// ✅ Logout
export const logout = async () => {
    return await account.deleteSession("current");
};

// ✅ Get current user
export const getCurrentUser = async () => {
    try {
        return await account.get();
    } catch {
        return null;
    }
};