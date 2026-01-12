// Validation middleware for request data

const validatePost = (req, res, next) => {
  const { title, content, sender } = req.body;
  
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }
  
  if (!content || content.trim() === '') {
    return res.status(400).json({ error: 'Content is required' });
  }
  
  if (!sender || sender.trim() === '') {
    return res.status(400).json({ error: 'Sender is required' });
  }
  
  next();
};

const validateComment = (req, res, next) => {
  const { content, postId, sender } = req.body;
  
  if (!content || content.trim() === '') {
    return res.status(400).json({ error: 'Content is required' });
  }
  
  if (!postId || postId.trim() === '') {
    return res.status(400).json({ error: 'PostId is required' });
  }
  
  if (!sender || sender.trim() === '') {
    return res.status(400).json({ error: 'Sender is required' });
  }
  
  next();
};

module.exports = {
  validatePost,
  validateComment
};
