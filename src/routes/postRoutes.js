const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");

/**
 * GET /post - Get all posts or filter by sender
 * Query params: sender (optional)
 */
router.get("/", postController.get.bind(postController));

/**
 * GET /post/:id - Get post by ID
 */
router.get("/:id", postController.getById.bind(postController));

/**
 * POST /post - Create a new post
 * Body: { title, content, sender }
 */
router.post("/", postController.post.bind(postController));

/**
 * PUT /post/:id - Update a post
 * Body: { title, content, sender }
 */
router.put("/:id", postController.put.bind(postController));

/**
 * DELETE /post/:id - Delete a post
 */
router.delete("/:id", postController.del.bind(postController));

module.exports = router;
