const express = require("express");
const { body } = require("express-validator");
const {
  getProfile,
  updateProfile,
  removeProfilePic,
} = require("../controllers/userController");
const { protect } = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

router.get("/profile", protect, getProfile);

router.put(
  "/profile",
  protect,
  upload.single("profilePic"),
  [
    body("name").optional().notEmpty().withMessage("Name cannot be empty"),
    body("email").optional().isEmail().withMessage("Valid email is required"),
    body("password")
      .optional()
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
  ],
  updateProfile,
);

router.delete("/profile/pic", protect, removeProfilePic);

module.exports = router;
