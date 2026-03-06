const Feed = require('../models/Feed');

// GET /feed
exports.getFeed = async (req, res) => {
  try {
    const posts = await Feed.find().sort({ createdAt: -1 });
    res.render('feed/index', { posts, errors: null, old: {} });
  } catch (err) {
    res.status(500).send('Server error');
  }
};

// POST /feed
exports.createFeed = async (req, res) => {
  const { name, message } = req.body;

  try {
    const post = new Feed({ name, message });
    await post.save();
    res.redirect('/feed');
  } catch (err) {
    if (err.name === 'ValidationError') {
      const posts = await Feed.find().sort({ createdAt: -1 });
      res.status(400).render('feed/index', {
        posts,
        errors: err.errors,
        old: { name, message }
      });
    } else {
      res.status(500).send('Server error');
    }
  }
};

// GET /feed/:id
exports.getFeedById = async (req, res) => {
  try {
    const post = await Feed.findById(req.params.id);
    if (!post) return res.status(404).send('Post not found');
    res.render('feed/show', { post });
  } catch (err) {
    res.status(500).send('Server error');
  }
};

// GET /feed/edit/:id
exports.getEditFeed = async (req, res) => {
  try {
    const post = await Feed.findById(req.params.id);
    if (!post) return res.status(404).send('Post not found');
    res.render('feed/edit', { post, errors: null });
  } catch (err) {
    res.status(500).send('Server error');
  }
};

// PUT /feed/edit/:id
exports.updateFeed = async (req, res) => {
  const { name, message } = req.body;

  try {
    const post = await Feed.findByIdAndUpdate(
      req.params.id,
      { name, message },
      { new: true, runValidators: true }
    );

    if (!post) return res.status(404).send('Post not found');

    // After edit → show one
    res.redirect(`/feed/${post._id}`);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const post = await Feed.findById(req.params.id);
      res.status(400).render('feed/edit', {
        post: { ...post.toObject(), name, message },
        errors: err.errors
      });
    } else {
      res.status(500).send('Server error');
    }
  }
};

// DELETE /feed/:id
exports.deleteFeed = async (req, res) => {
  try {
    await Feed.findByIdAndDelete(req.params.id);
    // After delete → /feed
    res.redirect('/feed');
  } catch (err) {
    res.status(500).send('Server error');
  }
};
