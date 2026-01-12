const Post = require("../models/postModel");
const BaseController = require("./baseController");

class PostController extends BaseController {
  constructor() {
    super(Post);
  }
}

module.exports = new PostController();
