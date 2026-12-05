import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import opportunityRoutes from "./routes/opportunityRoutes.js";
import teamRoutes from "./routes/teamRoutes.js";
import teamOpportunityRoutes from "./routes/teamOpportunityRoutes.js";
import joinRequestRoutes from "./routes/joinRequestRoutes.js";


const app = express();

app.use(
  cors({
    origin:
      process.env.CLIENT_URL ||
      "http://localhost:5173",
  }),
);

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use(
  "/api/notifications",
  notificationRoutes,
);
app.use("/api/opportunities", opportunityRoutes);
app.use("/api/teams", teamRoutes);
app.use(
  "/api/team-opportunities",
  teamOpportunityRoutes,
);
app.use(
  "/api/join-requests",
  joinRequestRoutes,
);

app.get("/api/health", (request, response) => {
  response.status(200).json({
    success: true,
    message: "UniLink API is running",
  });
});

export default app;