import React from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { motion } from 'framer-motion';

const BlogCard = ({ post, comments, onEdit, onDelete, onCommentSubmit }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-xl shadow-md p-4 relative transition-transform"
    >
      <img
        src={post.image || 'https://via.placeholder.com/300x150?text=Blog+Image'}
        alt="Blog"
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="text-xl font-bold mt-2 text-purple-700">{post.title}</h2>
      <p className="text-gray-700 mb-2">{post.description}</p>

      <div className="absolute top-2 right-2 flex gap-2 text-purple-600">
        <FiEdit2 onClick={() => onEdit(post)} className="cursor-pointer hover:text-purple-800" />
        <FiTrash2 onClick={() => onDelete(post.id)} className="cursor-pointer hover:text-red-600" />
      </div>

      <div className="mt-3 pt-2 border-t border-purple-200">
        <h3 className="font-semibold text-sm text-purple-600 mb-1">💬 Comments</h3>
        {(comments[post.id] || []).map((c, i) => (
          <p key={i} className="text-sm text-gray-800">• {c.content}</p>
        ))}
        <input
          type="text"
          placeholder="Write a comment..."
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              onCommentSubmit(post.id, e.target.value);
              e.target.value = '';
            }
          }}
          className="mt-2 p-1 w-full rounded border border-purple-300"
        />
      </div>
    </motion.div>
  );
};

export default BlogCard;
