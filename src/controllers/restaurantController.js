import Restaurant from "../models/Restaurant.js";
import User from "../models/User.js";
import slugify from "slugify";

export const createRestaurant =
  async (req, res) => {
    try {
      const {
        restaurantName,
        ownerName,
        ownerEmail,
        ownerPassword,
      } = req.body;

      const existingEmail =
        await User.findOne({
          email: ownerEmail,
        });

      if (existingEmail) {
        return res.status(400).json({
          success: false,
          message:
            "Owner email already exists",
        });
      }

      const slug = slugify(
        restaurantName,
        {
          lower: true,
          strict: true,
        }
      );

      const restaurant =
        await Restaurant.create({
          name: restaurantName,
          slug,
        });

      const owner =
        await User.create({
          restaurantId:
            restaurant._id,
          name: ownerName,
          email: ownerEmail,
          password:
            ownerPassword,
          role: "owner",
        });

      res.status(201).json({
        success: true,
        restaurant,
        owner,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

export const getRestaurants =
  async (req, res) => {
    try {
      const restaurants =
        await Restaurant.find().sort({
          createdAt: -1,
        });

      res.json({
        success: true,
        count:
          restaurants.length,
        restaurants,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

export const getRestaurant =
  async (req, res) => {
    try {
      const restaurant =
        await Restaurant.findById(
          req.params.id
        );

      if (!restaurant) {
        return res.status(404).json({
          success: false,
          message:
            "Restaurant not found",
        });
      }

      res.json({
        success: true,
        restaurant,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

export const updateRestaurant =
  async (req, res) => {
    try {
      const restaurant =
        await Restaurant.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
          }
        );

      res.json({
        success: true,
        restaurant,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

export const deleteRestaurant =
  async (req, res) => {
    try {
      await Restaurant.findByIdAndDelete(
        req.params.id
      );

      res.json({
        success: true,
        message:
          "Restaurant deleted",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };