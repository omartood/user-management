import express from "express";
import helmet from "helmet";
import cors from "cors";
import { config } from "./config";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import { errorHandler, requestLogger } from "./middleware";
import { authRateLimiter, apiRateLimiter } from "./middleware";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: config.corsOrigin,
    credentials: true,
  })
);
app.use(express.json({ limit: "10kb" }));
app.use(requestLogger);

app.use("/api/auth", authRateLimiter, authRoutes);
app.use("/api/users", apiRateLimiter, userRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use(errorHandler);

export default app;
