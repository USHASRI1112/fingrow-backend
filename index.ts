import "./Backend/Config/environment";
import { connectToDatabase } from "./Backend/Config/Config";
import {router} from "./Backend/Routes/router"
import express, { ErrorRequestHandler } from 'express'
import cors from 'cors'

export const app = express();
app.use(express.json());
app.use(cors(
  {
    origin: (process.env.FRONTEND_ORIGINS || 'http://localhost:3000,http://localhost:3001').split(',').map(origin => origin.trim()),
    methods: 'GET,POST,PUT,DELETE',
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization']
  }
))
app.use('/', router);

const handleError: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }
  if (error.status === 400) {
    res.status(400).json({ message: "Invalid request body." });
    return;
  }
  console.error("Request failed:", error instanceof Error ? error.message : error);
  res.status(500).json({ message: "Something went wrong. Please try again." });
};
app.use(handleError);

const PORT = 5050;

async function startServer(): Promise<void> {
  await connectToDatabase();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

if (require.main === module) {
  startServer().catch((error: unknown) => {
    console.error("Could not start the server:", error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
