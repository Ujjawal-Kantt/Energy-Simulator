import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const getAIAdvice = async (req, res, next) => {
    try {
        const { solar, wind, hydro, demand } = req.body;
        if (!solar || !wind || !hydro || !demand) {
            res.status(400);
            throw new Error("Incomplete data for AI recommendation");
        }

        const prompt = `
      You're an energy optimization assistant.
      Given:
      - Solar: ${solar} MW
      - Wind: ${wind} MW
      - Hydro: ${hydro} MW
      - Demand: ${demand} MW
      Suggest the best renewable mix to meet demand with minimal fossil use.
      Respond briefly and clearly.
    `;

        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(prompt);
        const text = result.response.text();

        res.json({ advice: text });
    } catch (error) {
        next(error);
    }
};
