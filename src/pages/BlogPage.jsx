import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import api from '../utils/api'

const BlogPage = ({ setShowCanvas }) => {
  const [posts, setPosts] = useState([])
  const [tags, setTags] = useState([])
  const [selectedTag, setSelectedTag] = useState('')
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    setShowCanvas(false)
  }, [setShowCanvas])

  useEffect(() => {
    fetchPosts()
    fetchTags()
  }, [selectedTag])

  const fetchPosts = async (pageNum = 1, append = false) => {
    try {
      setLoading(true)
      const params = { page: pageNum, limit: 9 }
      if (selectedTag) params.tag = selectedTag

      const response = await api.get('/blog', { params })
      const { data, pagination } = response.data

      if (append) {
        setPosts(prev => [...prev, ...data])
      } else {
        setPosts(data)
      }
      
      setHasMore(pagination.page < pagination.pages)
      setPage(pagination.page)
    } catch (error) {
      console.error('Error fetching posts:', error)
      // Use sample data if API fails
      setPosts(samplePosts)
    } finally {
      setLoading(false)
    }
  }

  const fetchTags = async () => {
    try {
      const response = await api.get('/blog/tags')
      setTags(response.data.data)
    } catch (error) {
      setTags(['React', 'JavaScript', 'Web Development', 'Tutorial'])
    }
  }

  const loadMore = () => {
    fetchPosts(page + 1, true)
  }

  // Sample posts for demo
  const samplePosts = [
    {
      _id: '1',
      slug: 'getting-started-with-react-three-fiber',
      title: 'Getting Started with React Three Fiber',
      excerpt: 'Learn how to create stunning 3D experiences in React using React Three Fiber and Three.js.',
      coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
      tags: ['React', 'Three.js', 'Tutorial'],
      publishedAt: new Date().toISOString(),
      readTime: 8,
      author: { name: 'Sakith Liyanage' }
    },
    {
      _id: '2',
      slug: 'building-modern-web-apps-with-mern-stack',
      title: 'Building Modern Web Apps with MERN Stack',
      excerpt: 'A comprehensive guide to building full-stack applications using MongoDB, Express, React, and Node.js.',
      coverImage: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop',
      tags: ['MERN', 'Full Stack', 'Tutorial'],
      publishedAt: new Date().toISOString(),
      readTime: 12,
      author: { name: 'Sakith Liyanage' }
    },
    {
      _id: '3',
      slug: 'mastering-tailwind-css',
      title: 'Mastering Tailwind CSS for Rapid UI Development',
      excerpt: 'Discover tips and tricks for using Tailwind CSS to build beautiful, responsive interfaces quickly.',
      coverImage: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&h=400&fit=crop',
      tags: ['CSS', 'Tailwind', 'Design'],
      publishedAt: new Date().toISOString(),
      readTime: 6,
      author: { name: 'Sakith Liyanage' }
    },
    {
      _id: '4',
      slug: 'animation-techniques-with-framer-motion',
      title: 'Animation Techniques with Framer Motion',
      excerpt: 'Create smooth, professional animations in React with Framer Motion library.',
      coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=400&fit=crop',
      tags: ['React', 'Animation', 'Framer Motion'],
      publishedAt: new Date().toISOString(),
      readTime: 10,
      author: { name: 'Sakith Liyanage' }
    },
    {
      _id: '5',
      slug: 'nodejs-best-practices',
      title: 'Node.js Best Practices for Production',
      excerpt: 'Essential tips for building scalable and maintainable Node.js applications.',
      coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
      tags: ['Node.js', 'Backend', 'Best Practices'],
      publishedAt: new Date().toISOString(),
      readTime: 15,
      author: { name: 'Sakith Liyanage' }
    },
    {
      _id: '6',
      slug: 'mongodb-aggregation-pipeline',
      title: 'MongoDB Aggregation Pipeline Deep Dive',
      excerpt: 'Master MongoDB aggregation framework for complex data transformations.',
      coverImage: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop',
      tags: ['MongoDB', 'Database', 'Tutorial'],
      publishedAt: new Date().toISOString(),
      readTime: 11,
      author: { name: 'Sakith Liyanage' }
    }
  ]

  const displayPosts = posts.length > 0 ? posts : samplePosts

  return (
    <div className="min-h-screen bg-darker pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Thoughts, tutorials, and insights about web development,
            programming, and technology.
          </p>
        </motion.div>

        {/* Tags Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <button
            onClick={() => setSelectedTag('')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              !selectedTag
                ? 'bg-cyan-400/20 text-cyan-400 border border-cyan-400/50'
                : 'bg-white/5 text-white/60 border border-white/10 hover:border-white/30'
            }`}
          >
            All Posts
          </button>
          {(tags.length > 0 ? tags : ['React', 'JavaScript', 'Tutorial', 'Web Development']).map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedTag === tag
                  ? 'bg-cyan-400/20 text-cyan-400 border border-cyan-400/50'
                  : 'bg-white/5 text-white/60 border border-white/10 hover:border-white/30'
              }`}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Blog Grid */}
        {loading && posts.length === 0 ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayPosts.map((post, index) => (
                <BlogCard key={post._id} post={post} index={index} />
              ))}
            </div>

            {/* Load More */}
            {hasMore && posts.length > 0 && (
              <div className="text-center mt-12">
                <motion.button
                  onClick={loadMore}
                  className="btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={loading}
                >
                  {loading ? 'Loading...' : 'Load More Posts'}
                </motion.button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

const BlogCard = ({ post, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link to={`/blog/${post.slug}`} className="group block">
        <div className="glass rounded-2xl overflow-hidden border border-white/5 hover:border-cyan-400/30 transition-all duration-300">
          {/* Image */}
          <div className="relative h-48 overflow-hidden">
            <img
              src={post.coverImage || 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop'}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-3">
              {post.tags?.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs font-mono bg-cyan-400/10 text-cyan-400 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h2 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors mb-2 line-clamp-2">
              {post.title}
            </h2>

            <p className="text-white/60 text-sm mb-4 line-clamp-2">
              {post.excerpt}
            </p>

            {/* Meta */}
            <div className="flex items-center justify-between text-sm text-white/40">
              <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
              <span>{post.readTime} min read</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}

export default BlogPage
