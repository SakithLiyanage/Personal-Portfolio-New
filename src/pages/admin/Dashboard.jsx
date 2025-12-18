import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import api from '../../utils/api'

const Dashboard = () => {
  const [stats, setStats] = useState({
    blogs: 0,
    projects: 0,
    contacts: 0,
    unreadContacts: 0
  })
  const [recentContacts, setRecentContacts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [blogsRes, projectsRes, contactsRes] = await Promise.all([
        api.get('/blog/all').catch(() => ({ data: { count: 0 } })),
        api.get('/projects').catch(() => ({ data: { count: 0 } })),
        api.get('/contact').catch(() => ({ data: { data: [], unreadCount: 0 } }))
      ])

      setStats({
        blogs: blogsRes.data?.count || blogsRes.data?.data?.length || 0,
        projects: projectsRes.data?.count || projectsRes.data?.data?.length || 0,
        contacts: contactsRes.data?.pagination?.total || contactsRes.data?.data?.length || 0,
        unreadContacts: contactsRes.data?.unreadCount || 0
      })

      setRecentContacts(contactsRes.data?.data?.slice(0, 5) || [])
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    { label: 'Blog Posts', value: stats.blogs, icon: '📝', color: 'cyan', link: '/admin/blog' },
    { label: 'Projects', value: stats.projects, icon: '💼', color: 'purple', link: '/admin/projects' },
    { label: 'Total Messages', value: stats.contacts, icon: '✉️', color: 'blue', link: '/admin/contacts' },
    { label: 'Unread Messages', value: stats.unreadContacts, icon: '🔔', color: 'orange', link: '/admin/contacts' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-white/60">Welcome back! Here's an overview of your portfolio.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link to={stat.link} className="block">
              <div className="glass rounded-2xl p-6 hover:border-cyan-400/30 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl">{stat.icon}</span>
                  <span className={`text-3xl font-bold ${
                    stat.color === 'cyan' ? 'text-cyan-400' :
                    stat.color === 'purple' ? 'text-purple-400' :
                    stat.color === 'blue' ? 'text-blue-400' :
                    'text-orange-400'
                  }`}>
                    {loading ? '...' : stat.value}
                  </span>
                </div>
                <p className="text-white/70 font-medium">{stat.label}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Recent Messages */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Recent Messages</h2>
          <Link to="/admin/contacts" className="text-cyan-400 text-sm hover:underline">
            View All
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-8">
            <div className="w-8 h-8 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
          </div>
        ) : recentContacts.length > 0 ? (
          <div className="space-y-4">
            {recentContacts.map((contact) => (
              <div
                key={contact._id}
                className={`p-4 rounded-xl border ${
                  contact.isRead
                    ? 'bg-white/5 border-white/5'
                    : 'bg-cyan-400/5 border-cyan-400/20'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-white">{contact.name}</p>
                      {!contact.isRead && (
                        <span className="px-2 py-0.5 text-xs bg-cyan-400/20 text-cyan-400 rounded-full">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-white/50 text-sm">{contact.email}</p>
                    <p className="text-white/70 text-sm mt-1 line-clamp-1">
                      {contact.subject || 'No Subject'}: {contact.message}
                    </p>
                  </div>
                  <span className="text-white/40 text-xs">
                    {new Date(contact.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-white/50 py-8">No messages yet</p>
        )}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <Link
          to="/admin/blog"
          className="glass rounded-2xl p-6 hover:border-cyan-400/30 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-xl bg-cyan-400/10 text-cyan-400 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <p className="font-medium text-white">New Blog Post</p>
              <p className="text-white/50 text-sm">Create a new article</p>
            </div>
          </div>
        </Link>

        <Link
          to="/admin/projects"
          className="glass rounded-2xl p-6 hover:border-purple-400/30 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-xl bg-purple-400/10 text-purple-400 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <p className="font-medium text-white">New Project</p>
              <p className="text-white/50 text-sm">Add a new project</p>
            </div>
          </div>
        </Link>

        <Link
          to="/"
          className="glass rounded-2xl p-6 hover:border-blue-400/30 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-xl bg-blue-400/10 text-blue-400 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <div>
              <p className="font-medium text-white">View Site</p>
              <p className="text-white/50 text-sm">Open your portfolio</p>
            </div>
          </div>
        </Link>
      </motion.div>
    </div>
  )
}

export default Dashboard
