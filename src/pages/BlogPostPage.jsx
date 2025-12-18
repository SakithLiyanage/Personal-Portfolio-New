import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
import api from '../utils/api'

const BlogPostPage = ({ setShowCanvas }) => {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setShowCanvas(false)
  }, [setShowCanvas])

  useEffect(() => {
    fetchPost()
  }, [slug])

  const fetchPost = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/blog/${slug}`)
      setPost(response.data.data)
    } catch (error) {
      // Use sample post if API fails
      setPost(samplePost)
    } finally {
      setLoading(false)
    }
  }

  const samplePost = {
    title: 'Getting Started with React Three Fiber',
    excerpt: 'Learn how to create stunning 3D experiences in React using React Three Fiber and Three.js.',
    content: `
# Getting Started with React Three Fiber

React Three Fiber is a React renderer for Three.js, allowing you to build 3D scenes declaratively using React components.

## Why React Three Fiber?

- **Declarative**: Build 3D scenes using familiar React patterns
- **Performant**: Automatic disposal, re-render batching, and more
- **Ecosystem**: Works with the entire React ecosystem

## Installation

\`\`\`bash
npm install three @react-three/fiber @react-three/drei
\`\`\`

## Basic Example

\`\`\`jsx
import { Canvas } from '@react-three/fiber'

function Box() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="hotpink" />
    </mesh>
  )
}

function App() {
  return (
    <Canvas>
      <ambientLight />
      <pointLight position={[10, 10, 10]} />
      <Box />
    </Canvas>
  )
}
\`\`\`

## Key Concepts

### The Canvas Component

The \`Canvas\` component sets up the Three.js scene, camera, and renderer. It's the root of your 3D scene.

### Meshes and Geometries

A mesh is a combination of geometry (shape) and material (appearance). You can use built-in geometries or create custom ones.

### Lighting

Three.js supports various light types:
- Ambient light (uniform lighting)
- Point light (light from a point)
- Directional light (parallel light rays)
- Spot light (cone of light)

## Next Steps

Now that you understand the basics, try:
1. Adding user interaction with \`@react-three/drei\`
2. Implementing animations with \`useFrame\`
3. Loading 3D models with \`useGLTF\`

Happy coding! 🚀
    `,
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop',
    tags: ['React', 'Three.js', 'Tutorial'],
    publishedAt: new Date().toISOString(),
    readTime: 8,
    views: 1234,
    author: { name: 'Sakith Liyanage', avatar: '' }
  }

  const displayPost = post || samplePost

  if (loading) {
    return (
      <div className="min-h-screen bg-darker flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-darker pt-24 pb-16">
      <article className="max-w-4xl mx-auto px-4">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-white/60 hover:text-cyan-400 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>
        </motion.div>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {displayPost.tags?.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-sm font-mono bg-cyan-400/10 text-cyan-400 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {displayPost.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-white/60 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
                <span className="text-white font-bold">
                  {displayPost.author?.name?.charAt(0) || 'S'}
                </span>
              </div>
              <span>{displayPost.author?.name || 'Sakith Liyanage'}</span>
            </div>
            <span>•</span>
            <span>{new Date(displayPost.publishedAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</span>
            <span>•</span>
            <span>{displayPost.readTime} min read</span>
            <span>•</span>
            <span>{displayPost.views?.toLocaleString() || 0} views</span>
          </div>
        </motion.header>

        {/* Cover Image */}
        {displayPost.coverImage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12 rounded-2xl overflow-hidden"
          >
            <img
              src={displayPost.coverImage}
              alt={displayPost.title}
              className="w-full h-auto"
            />
          </motion.div>
        )}

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="prose prose-invert prose-lg max-w-none 
            prose-headings:text-white prose-headings:font-bold
            prose-p:text-white/80 prose-p:leading-relaxed
            prose-a:text-cyan-400 prose-a:no-underline hover:prose-a:underline
            prose-strong:text-white
            prose-code:text-cyan-400 prose-code:bg-white/5 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
            prose-pre:bg-transparent prose-pre:p-0
            prose-ul:text-white/80 prose-ol:text-white/80
            prose-li:marker:text-cyan-400"
        >
          <ReactMarkdown
            components={{
              code({ node, inline, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || '')
                return !inline && match ? (
                  <SyntaxHighlighter
                    style={atomDark}
                    language={match[1]}
                    PreTag="div"
                    className="rounded-xl !bg-[#1a1a2e] !p-4 my-6"
                    {...props}
                  >
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                ) : (
                  <code className={className} {...props}>
                    {children}
                  </code>
                )
              }
            }}
          >
            {displayPost.content}
          </ReactMarkdown>
        </motion.div>

        {/* Share & Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 pt-8 border-t border-white/10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-white/60 text-sm mb-2">Share this article</p>
              <div className="flex gap-3">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(displayPost.title)}&url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass rounded-lg hover:border-cyan-400/30 transition-colors"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a
                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(displayPost.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass rounded-lg hover:border-cyan-400/30 transition-colors"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>

            <Link
              to="/blog"
              className="btn-primary"
            >
              More Articles
            </Link>
          </div>
        </motion.div>
      </article>
    </div>
  )
}

export default BlogPostPage
