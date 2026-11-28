import { RequestHandler } from "express";
import { UserModel } from "../Collections/User";
import { getSessionUser } from "./session";

export const requireAccount: RequestHandler = async (req, res, next) => {
    const userId = getSessionUser(req.get("Authorization"));
    if (!userId) {
        res.status(401).json({ message: "Sign in again to continue." });
        return;
    }

    try {
        const account = await UserModel.findOne({ name: req.params.username }).select("_id").lean();
        if (String(account?._id) !== userId) {
            res.status(403).json({ message: "This account is unavailable." });
            return;
        }
        next();
    } catch (error) {
        next(error);
    }
};
