const express = require("express");
const { body } = require("express-validator");
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/", protect, getTasks);

router.post(
  "/",
  protect,
  [body("title").notEmpty().withMessage("Title is required")],
  createTask,
);

router.put(
  "/:id",
  protect,
  [body("title").optional().notEmpty().withMessage("Title cannot be empty")],
  updateTask,
);

router.delete("/:id", protect, deleteTask);

module.exports = router;
