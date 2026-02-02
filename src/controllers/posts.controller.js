// GET all posts
const getAllPosts = (req, res) => {
  res.send('Fetching all blog posts...');
};

// GET single post by ID
const getPostById = (req, res) => {
  const postId = req.params.postId;

  res.json({
    message: 'Fetching single blog post',
    postId: postId
  });
};

module.exports = {
  getAllPosts,
  getPostById
};
