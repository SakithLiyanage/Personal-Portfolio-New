import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import api from '../../utils/api'

const ManageContacts = () => {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedContact, setSelectedContact] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchContacts()
  }, [filter])

  const fetchContacts = async () => {
    try {
      const params = filter === 'unread' ? { unread: 'true' } : {}
      const response = await api.get('/contact', { params })
      setContacts(response.data.data || [])
    } catch (error) {
      setContacts(sampleContacts)
    } finally {
      setLoading(false)
    }
  }

  const sampleContacts = [
    {
      _id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Project Inquiry',
      message: 'Hi Sakith, I am interested in working with you on a web development project. Please let me know your availability.',
      isRead: false,
      createdAt: new Date().toISOString()
    },
    {
      _id: '2',
      name: 'Jane Smith',
      email: 'jane@company.com',
      subject: 'Job Opportunity',
      message: 'We have an exciting opportunity for a Full Stack Developer position. Would you be interested in discussing?',
      isRead: false,
      createdAt: new Date(Date.now() - 86400000).toISOString()
    },
    {
      _id: '3',
      name: 'Mike Johnson',
      email: 'mike@startup.io',
      subject: 'Collaboration Request',
      message: 'I loved your portfolio! Would you be open to collaborating on an open source project?',
      isRead: true,
      createdAt: new Date(Date.now() - 172800000).toISOString()
    }
  ]

  const markAsRead = async (contact) => {
    try {
      await api.put(`/contact/${contact._id}/read`)
      fetchContacts()
    } catch (error) {
      // Update locally for demo
      setContacts(prev => prev.map(c => 
        c._id === contact._id ? { ...c, isRead: true } : c
      ))
    }
  }

  const deleteContact = async (id) => {
    if (!confirm('Are you sure you want to delete this message?')) return

    try {
      await api.delete(`/contact/${id}`)
      toast.success('Message deleted')
      fetchContacts()
      if (selectedContact?._id === id) {
        setSelectedContact(null)
      }
    } catch (error) {
      toast.error('Failed to delete message')
    }
  }

  const openContact = (contact) => {
    setSelectedContact(contact)
    if (!contact.isRead) {
      markAsRead(contact)
    }
  }

  const unreadCount = contacts.filter(c => !c.isRead).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Messages</h1>
          <p className="text-white/60">
            {unreadCount > 0 ? `${unreadCount} unread message${unreadCount > 1 ? 's' : ''}` : 'All messages read'}
          </p>
        </div>

        {/* Filter */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === 'all'
                ? 'bg-cyan-400/20 text-cyan-400 border border-cyan-400/30'
                : 'bg-white/5 text-white/60 hover:bg-white/10'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === 'unread'
                ? 'bg-cyan-400/20 text-cyan-400 border border-cyan-400/30'
                : 'bg-white/5 text-white/60 hover:bg-white/10'
            }`}
          >
            Unread
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-1 glass rounded-2xl p-4 max-h-[600px] overflow-auto">
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="w-8 h-8 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
            </div>
          ) : contacts.length > 0 ? (
            <div className="space-y-2">
              {contacts.map((contact) => (
                <motion.button
                  key={contact._id}
                  onClick={() => openContact(contact)}
                  className={`w-full text-left p-4 rounded-xl transition-all ${
                    selectedContact?._id === contact._id
                      ? 'bg-cyan-400/10 border border-cyan-400/30'
                      : contact.isRead
                      ? 'bg-white/5 hover:bg-white/10 border border-transparent'
                      : 'bg-cyan-400/5 hover:bg-cyan-400/10 border border-cyan-400/20'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex items-center gap-2">
                      {!contact.isRead && (
                        <span className="w-2 h-2 rounded-full bg-cyan-400" />
                      )}
                      <span className="font-medium text-white">{contact.name}</span>
                    </div>
                    <span className="text-xs text-white/40">
                      {new Date(contact.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-white/70 text-sm line-clamp-1">
                    {contact.subject || 'No Subject'}
                  </p>
                  <p className="text-white/40 text-xs mt-1 line-clamp-1">
                    {contact.message}
                  </p>
                </motion.button>
              ))}
            </div>
          ) : (
            <p className="text-center text-white/50 py-8">No messages</p>
          )}
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {selectedContact ? (
              <motion.div
                key={selectedContact._id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass rounded-2xl p-6 h-full"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-semibold text-white mb-1">
                      {selectedContact.subject || 'No Subject'}
                    </h2>
                    <div className="flex items-center gap-4 text-white/60 text-sm">
                      <span>From: <strong className="text-white">{selectedContact.name}</strong></span>
                      <span>•</span>
                      <a
                        href={`mailto:${selectedContact.email}`}
                        className="text-cyan-400 hover:underline"
                      >
                        {selectedContact.email}
                      </a>
                    </div>
                    <p className="text-white/40 text-sm mt-1">
                      {new Date(selectedContact.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <button
                    onClick={() => deleteContact(selectedContact._id)}
                    className="p-2 text-white/60 hover:text-red-400 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                {/* Message Content */}
                <div className="p-4 bg-white/5 rounded-xl mb-6">
                  <p className="text-white/80 whitespace-pre-wrap leading-relaxed">
                    {selectedContact.message}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <a
                    href={`mailto:${selectedContact.email}?subject=Re: ${selectedContact.subject || 'Your Message'}`}
                    className="btn-primary flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Reply via Email
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass rounded-2xl p-12 h-full flex items-center justify-center"
              >
                <div className="text-center">
                  <span className="text-6xl mb-4 block">📬</span>
                  <p className="text-white/50">Select a message to view</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default ManageContacts
