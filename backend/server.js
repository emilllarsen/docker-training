import express from "express";
import cors from "cors";
import userRoute from "./routes/userRoute.js";
import { connectDB, disconnectDB } from './config/db.config.js';
const app = express();

await connectDB();

app.use(cors());
app.use(express.json());
app.use("/api", userRoute);




const httpServer = app.listen(process.env.BACKEND_PORT);

httpServer.on("listening", () =>
  console.log("Listening on port:'", httpServer.address().port),
);

async function gracefulShutdown() {
  console.log("\nShutting down server....");
  await disconnectDB();
  httpServer.close(() => {
    console.log("Server is closed!");
    process.exit(0);
  });
}

process.on("SIGINT", gracefulShutdown);
process.on("SIGTERM", gracefulShutdown);
