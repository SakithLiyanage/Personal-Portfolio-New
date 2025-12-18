import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import api from '../../utils/api'

const ManageProjects = () => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm()

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await api.get('/projects')
      setProjects(response.data.data || [])
    } catch (error) {
      setProjects(sampleProjects)
    } finally {
      setLoading(false)
    }
  }

  const sampleProjects = [
    {
      _id: '1',
      title: 'E-Commerce Platform',
      description: 'Full-featured online shopping platform',
      technologies: ['React', 'Node.js', 'MongoDB'],
      featured: true,
      status: 'completed',
      category: 'web'
    },
    {
      _id: '2',
      title: 'Task Management App',
      description: 'Collaborative task management solution',
      technologies: ['React', 'Firebase'],
      featured: true,
      status: 'completed',
      category: 'web'
    },
    {
      _id: '3',
      title: 'Portfolio Website',
      description: '3D interactive portfolio',
      technologies: ['React', 'Three.js', 'GSAP'],
      featured: false,
      status: 'in-progress',
      category: 'web'
    }
  ]

  const openModal = (project = null) => {
    if (project) {
      setEditingProject(project)
      setValue('title', project.title)
      setValue('description', project.description)
      setValue('longDescription', project.longDescription || '')
      setValue('image', project.image || '')
      setValue('technologies', project.technologies?.join(', ') || '')
      setValue('githubUrl', project.githubUrl || '')
      setValue('liveUrl', project.liveUrl || '')
      setValue('category', project.category || 'web')
      setValue('status', project.status || 'completed')
      setValue('featured', project.featured)
    } else {
      setEditingProject(null)
      reset()
    }
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingProject(null)
    reset()
  }

  const onSubmit = async (data) => {
    try {
      const projectData = {
        ...data,
        technologies: data.technologies.split(',').map(t => t.trim()).filter(Boolean)
      }

      if (editingProject) {
        await api.put(`/projects/${editingProject._id}`, projectData)
        toast.success('Project updated successfully')
      } else {
        await api.post('/projects', projectData)
        toast.success('Project created successfully')
      }

      fetchProjects()
      closeModal()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong')
    }
  }

  const deleteProject = async (id) => {
    if (!confirm('Are you sure you want to delete this project?')) return

    try {
      await api.delete(`/projects/${id}`)
      toast.success('Project deleted successfully')
      fetchProjects()
    } catch (error) {
      toast.error('Failed to delete project')
    }
  }

  const toggleFeatured = async (project) => {
    try {
      await api.put(`/projects/${project._id}`, { featured: !project.featured })
      toast.success(project.featured ? 'Removed from featured' : 'Added to featured')
      fetchProjects()
    } catch (error) {
      toast.error('Failed to update project')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
          <p className="text-white/60">Manage your portfolio projects</p>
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
          New Project
        </motion.button>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-10 h-10 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
        </div>
      ) : projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl overflow-hidden"
            >
              {/* Image */}
              <div className="h-40 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 relative">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-4xl">💼</span>
                  </div>
                )}
                {project.featured && (
                  <span className="absolute top-2 right-2 px-2 py-1 text-xs bg-yellow-400/20 text-yellow-400 rounded-full">
                    Featured
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-semibold text-white mb-1">{project.title}</h3>
                <p className="text-white/50 text-sm mb-3 line-clamp-2">{project.description}</p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies?.slice(0, 3).map((tech) => (
                    <span key={tech} className="px-2 py-0.5 text-xs bg-white/10 text-white/70 rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    project.status === 'completed'
                      ? 'bg-green-400/20 text-green-400'
                      : project.status === 'in-progress'
                      ? 'bg-yellow-400/20 text-yellow-400'
                      : 'bg-blue-400/20 text-blue-400'
                  }`}>
                    {project.status}
                  </span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleFeatured(project)}
                      className={`p-2 rounded-lg transition-colors ${
                        project.featured
                          ? 'text-yellow-400 bg-yellow-400/10'
                          : 'text-white/40 hover:text-yellow-400'
                      }`}
                    >
                      ⭐
                    </button>
                    <button
                      onClick={() => openModal(project)}
                      className="p-2 text-white/60 hover:text-cyan-400 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => deleteProject(project._id)}
                      className="p-2 text-white/60 hover:text-red-400 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="glass rounded-2xl p-12 text-center">
          <p className="text-white/50">No projects yet</p>
          <button
            onClick={() => openModal()}
            className="mt-4 text-cyan-400 hover:underline"
          >
            Add your first project
          </button>
        </div>
      )}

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
                {editingProject ? 'Edit Project' : 'Add New Project'}
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm text-white/70 mb-2">Title</label>
                    <input
                      {...register('title', { required: 'Title is required' })}
                      className="input-field"
                      placeholder="Project title"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-white/70 mb-2">Short Description</label>
                    <textarea
                      {...register('description', { required: 'Description is required' })}
                      className="input-field resize-none"
                      rows={2}
                      placeholder="Brief description"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-white/70 mb-2">Long Description</label>
                    <textarea
                      {...register('longDescription')}
                      className="input-field resize-none"
                      rows={4}
                      placeholder="Detailed description (optional)"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-white/70 mb-2">Image URL</label>
                    <input
                      {...register('image')}
                      className="input-field"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-white/70 mb-2">Technologies (comma separated)</label>
                    <input
                      {...register('technologies')}
                      className="input-field"
                      placeholder="React, Node.js, MongoDB"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/70 mb-2">GitHub URL</label>
                    <input
                      {...register('githubUrl')}
                      className="input-field"
                      placeholder="https://github.com/..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/70 mb-2">Live Demo URL</label>
                    <input
                      {...register('liveUrl')}
                      className="input-field"
                      placeholder="https://..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/70 mb-2">Category</label>
                    <select {...register('category')} className="input-field">
                      <option value="web">Web</option>
                      <option value="mobile">Mobile</option>
                      <option value="desktop">Desktop</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-white/70 mb-2">Status</label>
                    <select {...register('status')} className="input-field">
                      <option value="completed">Completed</option>
                      <option value="in-progress">In Progress</option>
                      <option value="planned">Planned</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    {...register('featured')}
                    id="featured"
                    className="w-4 h-4 rounded"
                  />
                  <label htmlFor="featured" className="text-white/70">Featured project</label>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={closeModal} className="flex-1 px-6 py-3 border border-white/20 rounded-lg text-white/70 hover:bg-white/5">
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 btn-primary">
                    {editingProject ? 'Update' : 'Create'}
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

export default ManageProjects
