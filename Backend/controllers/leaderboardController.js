let scores = [];

export const getLeaderboard = (req, res, next) => {
    try {
        res.json(scores.sort((a, b) => b.score - a.score));
    } catch (error) {
        next(error);
    }
};

export const postScore = (req, res, next) => {
    try {
        const { username, score } = req.body;
        if (!username || score === undefined) {
            res.status(400);
            throw new Error("Missing username or score");
        }
        scores.push({ username, score, date: new Date() });
        res.json({ message: "Score added successfully" });
    } catch (error) {
        next(error);
    }
};
