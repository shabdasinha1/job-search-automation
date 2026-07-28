import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import notFound from "./middlewares/notFound.middleware";
import errorHandler from "./middlewares/error.middleware";

const app = express();

app.use(cors());

app.use(helmet());

app.use(compression());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// 404 Middleware
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

export default app;