import { RequestHandler, Router } from "express";
import { Types } from "mongoose";
import { UserModel } from "../Collections/User";
import { reportDateRange } from "../Services/reportDates";
import { getSessionUser } from "../Services/session";

export const incomeRouter = Router();

const saveIncome: RequestHandler = async (req, res, next) => {
    const userId = getSessionUser(req.get("Authorization"));
    if (!userId) {
        res.status(401).json({ message: "Sign in again to continue." });
        return;
    }

    const { id } = req.params;
    const { name, amount, date, revision } = req.body ?? {};
    const range = typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)
        ? reportDateRange(date, date) : null;
    const amountInPaise = typeof amount === "number" ? Math.round(amount * 100) : NaN;
    if (typeof name !== "string" || !name.trim() || name.trim().length > 100 ||
        !Number.isSafeInteger(amountInPaise) || amountInPaise <= 0 ||
        Math.abs(amount - amountInPaise / 100) > 1e-9 || !range ||
        (id && (!Types.ObjectId.isValid(id) || !Number.isSafeInteger(revision) || revision < 0))) {
        res.status(400).json({ message: "Enter a name, a valid date, and a positive amount with up to two decimals." });
        return;
    }

    const entry = { name: name.trim(), amount: amountInPaise / 100, date: range.start };
    try {
        if (!id) {
            const saved = await UserModel.updateOne({ _id: userId }, {
                $push: { incomeEntries: { ...entry, revision: 0 } },
                $inc: { balance: entry.amount, totalIncome: entry.amount },
            });
            res.sendStatus(saved.matchedCount ? 201 : 401);
            return;
        }

        const entryId = new Types.ObjectId(id);
        const user = await UserModel.findOne({ _id: userId, "incomeEntries._id": entryId }, {
            incomeEntries: { $elemMatch: { _id: entryId } },
        }).lean();
        const previous = user?.incomeEntries?.[0];
        if (!previous) {
            res.status(404).json({ message: "Income entry was not found." });
            return;
        }
        const difference = (amountInPaise - Math.round(previous.amount * 100)) / 100;
        const saved = await UserModel.updateOne({
            _id: userId,
            incomeEntries: { $elemMatch: { _id: entryId, revision } },
            ...(difference < 0 ? { balance: { $gte: -difference } } : {}),
        }, {
            $set: {
                "incomeEntries.$.name": entry.name,
                "incomeEntries.$.amount": entry.amount,
                "incomeEntries.$.date": entry.date,
            },
            $inc: { "incomeEntries.$.revision": 1, balance: difference, totalIncome: difference },
        });
        if (!saved.matchedCount) {
            res.status(409).json({ message: "This entry changed or the reduction exceeds your available balance. Refresh and try again." });
            return;
        }
        res.sendStatus(204);
    } catch (error) {
        next(error);
    }
};

incomeRouter.post("/income", saveIncome);
incomeRouter.put("/income/:id", saveIncome);
