import express from "express";

import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

import {
  createRestaurant,
  getRestaurants,
  getRestaurant,
  updateRestaurant,
  deleteRestaurant,
} from "../controllers/restaurantController.js";

const router = express.Router();

router.route("/")
  .post(
    protect,
    authorize("superadmin"),
    createRestaurant
  )
  .get(
    protect,
    authorize("superadmin"),
    getRestaurants
  );

router.route("/:id")
  .get(
    protect,
    authorize("superadmin"),
    getRestaurant
  )
  .put(
    protect,
    authorize("superadmin"),
    updateRestaurant
  )
  .delete(
    protect,
    authorize("superadmin"),
    deleteRestaurant
  );

export default router;