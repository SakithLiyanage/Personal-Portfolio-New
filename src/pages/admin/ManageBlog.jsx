import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import api from '../../utils/api'

const ManageBlog = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingPost, setEditingPost] = useState(null)
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm()

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const response = await api.get('/blog/all')
      setPosts(response.data.data || [])
    } catch (error) {
      // Use sample data for demo
      setPosts(samplePosts)
    } finally {
      setLoading(false)
    }
  }

  const samplePosts = [
    {
      _id: '1',
      title: 'Getting Started with React Three Fiber',
      excerpt: 'Learn how to create stunning 3D experiences in React.',
      tags: ['React', 'Three.js'],
      isPublished: true,
      publishedAt: new Date().toISOString(),
      views: 1234
    },
    {
      _id: '2',
      title: 'Building Modern Web Apps with MERN Stack',
      excerpt: 'A comprehensive guide to full-stack development.',
      tags: ['MERN', 'Tutorial'],
      isPublished: true,
      publishedAt: new Date().toISOString(),
      views: 856
    },
    {
      _id: '3',
      title: 'Draft: Upcoming Features',
      excerpt: 'This is a draft post.',
      tags: ['Draft'],
      isPublished: false,
      views: 0
    }
  ]

  const openModal = (post = null) => {
    if (post) {
      setEditingPost(post)
      setValue('title', post.title)
      setValue('excerpt', post.excerpt)
      setValue('content', post.content || '')
      setValue('coverImage', post.coverImage || '')
      setValue('tags', post.tags?.join(', ') || '')
      setValue('isPublished', post.isPublished)
    } else {
      setEditingPost(null)
      reset()
    }
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingPost(null)
    reset()
  }

  const onSubmit = async (data) => {
    try {
      const postData = {
        ...data,
        tags: data.tags.split(',').map(tag => tag.trim()).filter(Boolean)
      }

      if (editingPost) {
        await api.put(`/blog/${editingPost._id}`, postData)
        toast.success('Post updated successfully')
      } else {
        await api.post('/blog', postData)
        toast.success('Post created successfully')
      }

      fetchPosts()
      closeModal()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong')
    }
  }

  const deletePost = async (id) => {
    if (!confirm('Are you sure you want to delete this post?')) return

    try {
      await api.delete(`/blog/${id}`)
      toast.success('Post deleted successfully')
      fetchPosts()
    } catch (error) {
      toast.error('Failed to delete post')
    }
  }

  const togglePublish = async (post) => {
    try {
      await api.put(`/blog/${post._id}`, { isPublished: !post.isPublished })
      toast.success(post.isPublished ? 'Post unpublished' : 'Post published')
      fetchPosts()
    } catch (error) {
      toast.error('Failed to update post')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Blog Posts</h1>
          <p className="text-white/60">Manage your blog articles</p>
        </div>
        <motion.button
          onClick={() => openModal()}
          className="btn-primary flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Post
        </motion.button>
      </div>

      {/* Posts Table */}
      <div className="glass rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-10 h-10 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
          </div>
        ) : posts.length > 0 ? (
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-white/70">Title</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white/70">Tags</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white/70">Status</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white/70">Views</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white/70">Date</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-white/70">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {posts.map((post) => (
                <tr key={post._id} className="hover:bg-white/5">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-white">{post.title}</p>
                      <p className="text-white/50 text-sm line-clamp-1">{post.excerpt}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {post.tags?.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-2 py-0.5 text-xs bg-white/10 text-white/70 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => togglePublish(post)}
                      className={`px-3 py-1 text-xs rounded-full ${
                        post.isPublished
                          ? 'bg-green-400/20 text-green-400'
                          : 'bg-yellow-400/20 text-yellow-400'
                      }`}
                    >
                      {post.isPublished ? 'Published' : 'Draft'}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-white/70">
                    {post.views?.toLocaleString() || 0}
                  </td>
                  <td className="px-6 py-4 text-white/50 text-sm">
                    {new Date(post.publishedAt || post.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openModal(post)}
                        className="p-2 text-white/60 hover:text-cyan-400 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => deletePost(post._id)}
                        className="p-2 text-white/60 hover:text-red-400 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-12">
            <p className="text-white/50">No blog posts yet</p>
            <button
              onClick={() => openModal()}
              className="mt-4 text-cyan-400 hover:underline"
            >
              Create your first post
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-2xl max-h-[90vh] overflow-auto glass rounded-2xl p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold text-white mb-6">
                {editingPost ? 'Edit Post' : 'Create New Post'}
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-sm text-white/70 mb-2">Title</label>
                  <input
                    {...register('title', { required: 'Title is required' })}
                    className="input-field"
                    placeholder="Post title"
                  />
                  {errors.title && (
                    <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Excerpt</label>
                  <textarea
                    {...register('excerpt', { required: 'Excerpt is required' })}
                    className="input-field resize-none"
                    rows={2}
                    placeholder="Brief description"
                  />
                  {errors.excerpt && (
                    <p className="text-red-400 text-xs mt-1">{errors.excerpt.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Content (Markdown)</label>
                  <textarea
                    {...register('content', { required: 'Content is required' })}
                    className="input-field resize-none font-mono text-sm"
                    rows={10}
                    placeholder="Write your post in Markdown..."
                  />
                  {errors.content && (
                    <p className="text-red-400 text-xs mt-1">{errors.content.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Cover Image URL</label>
                  <input
                    {...register('coverImage')}
                    className="input-field"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Tags (comma separated)</label>
                  <input
                    {...register('tags')}
                    className="input-field"
                    placeholder="React, Tutorial, Web Development"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    {...register('isPublished')}
                    id="isPublished"
                    className="w-4 h-4 rounded border-white/20 bg-white/5 text-cyan-400 focus:ring-cyan-400"
                  />
                  <label htmlFor="isPublished" className="text-white/70">
                    Publish immediately
                  </label>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={closeModal} className="flex-1 px-6 py-3 border border-white/20 rounded-lg text-white/70 hover:bg-white/5 transition-colors">
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 btn-primary">
                    {editingPost ? 'Update Post' : 'Create Post'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ManageBlog
