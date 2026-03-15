import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Toast from './Toast';

const CommunityFeed = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    content: '',
    documentUrl: '',
    documentName: ''
  });
  const [commentInputs, setCommentInputs] = useState({});

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('/api/posts');
      setPosts(response.data.posts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/posts', formData);
      showToast('Post created successfully!', 'success');
      setShowCreateForm(false);
      setFormData({ content: '', documentUrl: '', documentName: '' });
      fetchPosts();
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to create post', 'error');
    }
  };

  const handleLike = async (postId) => {
    try {
      const response = await axios.post(`/api/posts/${postId}/like`);
      setPosts(posts.map(post => 
        post._id === postId ? { ...post, likes: response.data.post.likes } : post
      ));
    } catch (error) {
      showToast('Failed to like post', 'error');
    }
  };

  const handleComment = async (postId) => {
    const content = commentInputs[postId];
    if (!content || content.trim().length === 0) return;

    try {
      const response = await axios.post(`/api/posts/${postId}/comment`, { content });
      setPosts(posts.map(post => 
        post._id === postId ? response.data.post : post
      ));
      setCommentInputs({ ...commentInputs, [postId]: '' });
      showToast('Comment added!', 'success');
    } catch (error) {
      showToast('Failed to add comment', 'error');
    }
  };

  const handleDelete = async (postId) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await axios.delete(`/api/posts/${postId}`);
        showToast('Post deleted successfully', 'success');
        fetchPosts();
      } catch (error) {
        showToast('Failed to delete post', 'error');
      }
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // For demo, we'll use base64. In production, use proper file upload service
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setFormData({
          ...formData,
          documentUrl: reader.result,
          documentName: file.name
        });
      };
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading community feed...</div>;
  }

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Community Feed</h2>
          {user?.role === 'Alumni' && (
            <button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition"
            >
              {showCreateForm ? 'Cancel' : 'Share Your Thoughts'}
            </button>
          )}
        </div>

        {/* Create Post Form */}
        {showCreateForm && user?.role === 'Alumni' && (
          <form onSubmit={handleSubmit} className="mb-6 border border-primary rounded-lg p-4 bg-cream">
            <h3 className="text-lg font-bold mb-4">Create a Post</h3>
            
            <textarea
              placeholder="Share your thoughts, experiences, or advice..."
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary mb-4"
              rows="4"
              required
              maxLength={5000}
            />
            <p className="text-sm text-gray-500 mb-4">{formData.content.length}/5000 characters</p>

            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2">
                Attach Document (Optional)
              </label>
              <input
                type="file"
                onChange={handleFileUpload}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
              />
              {formData.documentName && (
                <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {formData.documentName}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition"
            >
              Post
            </button>
          </form>
        )}

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.length === 0 ? (
            <p className="text-gray-600 text-center py-8">
              No posts yet. {user?.role === 'Alumni' && 'Be the first to share!'}
            </p>
          ) : (
            posts.map((post) => (
              <div key={post._id} className="border rounded-lg p-6 hover:shadow-md transition">
                {/* Post Header */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white text-xl font-bold">
                      {post.authorName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{post.authorName}</h3>
                      <p className="text-sm text-gray-600">
                        {post.authorRole} • {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  {user?.id === post.author && (
                    <button
                      onClick={() => handleDelete(post._id)}
                      className="text-red-600 hover:underline text-sm"
                    >
                      Delete
                    </button>
                  )}
                </div>

                {/* Post Content */}
                <p className="text-gray-800 whitespace-pre-line mb-4">{post.content}</p>

                {/* Document Attachment */}
                {post.documentUrl && (
                  <div className="bg-gray-50 border rounded-lg p-3 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <a
                      href={post.documentUrl}
                      download={post.documentName}
                      className="text-primary hover:underline font-semibold"
                    >
                      {post.documentName}
                    </a>
                  </div>
                )}

                {/* Like and Comment Counts */}
                <div className="flex items-center gap-6 mb-4 text-sm text-gray-600">
                  <button
                    onClick={() => handleLike(post._id)}
                    className={`flex items-center gap-1 hover:text-primary transition ${
                      post.likes?.includes(user?.id) ? 'text-primary font-semibold' : ''
                    }`}
                  >
                    <svg className="w-5 h-5" fill={post.likes?.includes(user?.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {post.likes?.length || 0} {post.likes?.length === 1 ? 'Like' : 'Likes'}
                  </button>
                  <span className="flex items-center gap-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    {post.comments?.length || 0} {post.comments?.length === 1 ? 'Comment' : 'Comments'}
                  </span>
                </div>

                {/* Comments Section */}
                {post.comments && post.comments.length > 0 && (
                  <div className="border-t pt-4 mb-4 space-y-3">
                    {post.comments.map((comment) => (
                      <div key={comment._id} className="bg-gray-50 rounded-lg p-3">
                        <div className="flex justify-between items-start mb-1">
                          <p className="font-semibold text-sm">{comment.userName}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <p className="text-gray-700 text-sm">{comment.content}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add Comment */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    value={commentInputs[post._id] || ''}
                    onChange={(e) => setCommentInputs({ ...commentInputs, [post._id]: e.target.value })}
                    onKeyPress={(e) => e.key === 'Enter' && handleComment(post._id)}
                    className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    onClick={() => handleComment(post._id)}
                    className="bg-secondary text-text px-4 py-2 rounded-lg hover:bg-secondary-dark transition"
                  >
                    Comment
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default CommunityFeed;
