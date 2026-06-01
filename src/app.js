import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import restaurantRoutes from "./routes/restaurantRoutes.js";

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "RayMenu API Running"
  });
});

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/restaurants",
  restaurantRoutes
);

export default app;