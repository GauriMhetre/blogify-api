const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Import router
const postRouter = require('./routes/posts.routes');

// Mount router
app.use('/api/v1/posts', postRouter);

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
