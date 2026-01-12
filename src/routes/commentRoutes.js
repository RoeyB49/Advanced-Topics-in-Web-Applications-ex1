const express = require("express");
const router = express.Router();
const commentController = require("../controllers/commentController");
const { validateComment } = require("../middleware/validation");

/**
 * GET /comment - Get all comments or filter by postId
 * Query params: postId (optional)
 */
router.get("/", commentController.get.bind(commentController));

/**
 * GET /comment/:id - Get comment by ID
 */
router.get("/:id", commentController.getById.bind(commentController));

/**
 * POST /comment - Create a new comment
 * Body: { content, postId, sender }
 */
router.post("/", validateComment, commentController.post.bind(commentController));

/**
 * PUT /comment/:id - Update a comment
 * Body: { content, postId, sender }
 */
router.put("/:id", validateComment, commentController.put.bind(commentController));

/**
 * DELETE /comment/:id - Delete a comment
 */
router.delete("/:id", commentController.del.bind(commentController));

module.exports = router;
