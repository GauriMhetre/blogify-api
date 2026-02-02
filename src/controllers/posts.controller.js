// posts.controller.js

const getAllPosts = (req, res) => {
  // Access query parameters
  const { sortBy } = req.query;

  // Check for sortBy query
  if (sortBy === 'date') {
    console.log('Sorting posts by date...');
  }

  // Send response
  res.json({
    success: true,
    message: "All posts fetched",
  });
};

module.exports = {
  getAllPosts,
};
