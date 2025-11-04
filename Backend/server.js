import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import simulateRoutes from "./routes/simulate.js";
import weatherRoutes from "./routes/weather.js";
import reportRoutes from "./routes/report.js";
import aiRoutes from "./routes/ai.js";
import leaderboardRoutes from "./routes/leaderboard.js";
import { errorHandler, notFound } from "./utils/errorHandler.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/simulate", simulateRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/leaderboard", leaderboardRoutes);

// ERROR HANDLERS
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 EnerSim API running on port ${PORT}`));
