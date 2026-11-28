import { Request, Response, Router } from "express";
import { generateIdeas, isIdeasEnabled } from "../Services/ideas";
import { getOverview, Period, supportedPeriods } from "../Services/overview";
import { getSessionUser } from "../Services/session";

export const overviewRouter = Router();
const activeRequests = new Set<string>();

function readOptions(req: Request, res: Response) {
    const userId = getSessionUser(req.get("Authorization"));
    if (!userId) {
        res.status(401).json({ message: "Sign in again to continue." });
        return;
    }
    const period = Number(req.query.days ?? 30) as Period;
    if (!supportedPeriods.includes(period)) {
        res.status(400).json({ message: "Choose a 30- or 90-day period." });
        return;
    }
    return { userId, period };
}

overviewRouter.get("/overview", async (req, res, next) => {
    const options = readOptions(req, res);
    if (!options) return;
    try {
        const overview = await getOverview(options.userId, options.period);
        if (!overview) {
            res.status(401).json({ message: "Sign in again to continue." });
            return;
        }
        res.set("Cache-Control", "no-store").json(overview);
    } catch (error) {
        next(error);
    }
});

overviewRouter.post("/overview/ideas", async (req, res, next) => {
    const options = readOptions(req, res);
    if (!options) return;
    if (!isIdeasEnabled()) {
        res.status(503).json({ message: "AI ideas are unavailable until Groq is configured." });
        return;
    }
    const { userId, period } = options;
    if (activeRequests.has(userId)) {
        res.status(429).json({ message: "An ideas request is already running." });
        return;
    }
    activeRequests.add(userId);
    try {
        const overview = await getOverview(userId, period);
        if (!overview) {
            res.status(401).json({ message: "Sign in again to continue." });
            return;
        }
        try {
            const ideas = await generateIdeas(overview, period);
            res.set("Cache-Control", "no-store").json({ ideas });
        } catch {
            res.status(502).json({ message: "Groq could not generate ideas. Check the API key or try again in a moment." });
        }
    } catch (error) {
        next(error);
    } finally {
        activeRequests.delete(userId);
    }
});
