import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import BlogCard from './components/BlogCard';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', description: '', image: '' });
  const [comments, setComments] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddOrUpdatePost = () => {
    if (!newPost.title || !newPost.description) return;
    if (editingId !== null) {
      setPosts((prev) =>
        prev.map((post) => (post.id === editingId ? { ...post, ...newPost } : post))
      );
    } else {
      setPosts([...posts, { ...newPost, id: Date.now() }]);
    }
    setNewPost({ title: '', description: '', image: '' });
    setEditingId(null);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
    const updatedComments = { ...comments };
    delete updatedComments[id];
    setComments(updatedComments);
  };

  const handleEdit = (post) => {
    setNewPost(post);
    setEditingId(post.id);
    setShowModal(true);
  };

  const handleCommentSubmit = (postId, content) => {
    if (!content.trim()) return;
    setComments((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] || []), { content }],
    }));
  };

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-200 to-indigo-200 text-gray-900">
      <nav className="p-4 shadow-md bg-white flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-3xl font-bold text-purple-700">✨ Rasika's Blog</h1>
        <input
          type="text"
          placeholder="Search blog..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 rounded border border-gray-300 w-64"
        />
      </nav>

      {/* 🔥 This grid will be CENTERED now */}
     
      <section className="p-6 min-h-[calc(100vh-100px)]">
  <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 max-w-6xl mx-auto">
    {filteredPosts.map((post) => (
      <BlogCard
        key={post.id}
        post={post}
        comments={comments}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onCommentSubmit={handleCommentSubmit}
      />
    ))}
  </div>
</section>

      {/* Floating Add Button */}
      <button
        onClick={() => {
          setShowModal(true);
          setNewPost({ title: '', description: '', image: '' });
          setEditingId(null);
        }}
        className="fixed bottom-6 right-6 bg-purple-600 text-white p-4 rounded-full shadow-xl hover:bg-purple-500 transition"
      >
        <FiPlus size={24} />
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-md space-y-4">
            <h2 className="text-xl font-bold text-purple-700">
              {editingId ? 'Edit Post' : 'Add New Post'}
            </h2>
            <input
              type="text"
              placeholder="Blog Title"
              value={newPost.title}
              onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <textarea
              placeholder="Blog Description"
              value={newPost.description}
              onChange={(e) => setNewPost({ ...newPost, description: e.target.value })}
              rows="3"
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="text"
              placeholder="Image URL (optional)"
              value={newPost.image}
              onChange={(e) => setNewPost({ ...newPost, image: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <div className="flex justify-between">
              <button
                onClick={handleAddOrUpdatePost}
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
              >
                {editingId ? 'Update' : 'Add'}
              </button>
              <button onClick={() => setShowModal(false)} className="text-red-500">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
