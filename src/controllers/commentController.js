const Comment = require("../models/commentModel");
const BaseController = require("./baseController");

class CommentController extends BaseController {
  constructor() {
    super(Comment);
  }
}

module.exports = new CommentController();
