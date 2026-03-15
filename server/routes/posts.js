const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Post = require('../models/Post');
const Notification = require('../models/Notification');
const User = require('../models/User');

// Get all posts (for feed)
router.get('/', authenticate, async (req, res) => {
  try {
    const posts = await Post.find({ isActive: true })
      .sort({ createdAt: -1 })
      .limit(50)
      .populate('author', 'username role');
    
    res.json({ posts });
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single post
router.get('/:id', authenticate, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username role')
      .populate('comments.user', 'username role');
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    res.json({ post });
  } catch (error) {
    console.error('Error fetching post:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new post (Alumni only)
router.post('/', authenticate, async (req, res) => {
  try {
    if (req.user.role !== 'Alumni') {
      return res.status(403).json({ message: 'Only alumni can create posts' });
    }
    
    const { content, documentUrl, documentName } = req.body;
    
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ message: 'Content is required' });
    }

    // Fetch user details since JWT only has userId and role
    const currentUser = await User.findById(req.user.id).select('username role');
    if (!currentUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const post = new Post({
      author: req.user.id,
      authorName: currentUser.username,
      authorRole: currentUser.role,
      content,
      documentUrl,
      documentName
    });
    
    await post.save();
    
    // Notify all students about new post
    const students = await User.find({ role: 'Student' });
    
    if (students.length > 0) {
      const notifications = students.map(student => ({
        userId: student._id,
        type: 'post',
        title: 'New Alumni Post',
        message: `${currentUser.username} shared a new post`
      }));
      
      await Notification.insertMany(notifications);
    }
    
    res.status(201).json({ post, message: 'Post created successfully' });
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update post (Author only)
router.put('/:id', authenticate, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to edit this post' });
    }
    
    const { content, documentUrl, documentName } = req.body;
    
    if (content) post.content = content;
    if (documentUrl !== undefined) post.documentUrl = documentUrl;
    if (documentName !== undefined) post.documentName = documentName;
    
    await post.save();
    
    res.json({ post, message: 'Post updated successfully' });
  } catch (error) {
    console.error('Error updating post:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete post (Author only)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    if (post.author.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }
    
    await Post.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Error deleting post:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Like/Unlike post
router.post('/:id/like', authenticate, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    const likeIndex = post.likes.indexOf(req.user.id);
    
    if (likeIndex > -1) {
      // Unlike
      post.likes.splice(likeIndex, 1);
    } else {
      // Like
      post.likes.push(req.user.id);
      
      // Notify post author
      if (post.author.toString() !== req.user.id) {
        const liker = await User.findById(req.user.id).select('username');
        await Notification.create({
          userId: post.author,
          type: 'like',
          title: 'New Like',
          message: `${liker ? liker.username : 'Someone'} liked your post`
        });
      }
    }
    
    await post.save();
    
    res.json({ post, likesCount: post.likes.length });
  } catch (error) {
    console.error('Error liking post:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add comment
router.post('/:id/comment', authenticate, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    const { content } = req.body;
    
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ message: 'Comment content is required' });
    }

    // Fetch user details since JWT only has userId and role
    const commenter = await User.findById(req.user.id).select('username role');
    if (!commenter) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const comment = {
      user: req.user.id,
      userName: commenter.username,
      userRole: commenter.role,
      content
    };
    
    post.comments.push(comment);
    await post.save();
    
    // Notify post author
    if (post.author.toString() !== req.user.id) {
      await Notification.create({
        userId: post.author,
        type: 'comment',
        title: 'New Comment',
        message: `${commenter.username} commented on your post`
      });
    }
    
    res.json({ post, message: 'Comment added successfully' });
  } catch (error) {
    console.error('Error adding comment:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete comment
router.delete('/:postId/comment/:commentId', authenticate, async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    const comment = post.comments.id(req.params.commentId);
    
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }
    
    if (comment.user.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }
    
    comment.remove();
    await post.save();
    
    res.json({ post, message: 'Comment deleted successfully' });
  } catch (error) {
    console.error('Error deleting comment:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
