import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const timelineData = [
  {
    year: '2022 - Present',
    title: 'Software Engineering Undergraduate',
    description: 'Studying at Sri Lanka Institute of Information Technology (SLIIT), focusing on software development, algorithms, and modern web technologies.',
    icon: '🎓',
  },
  {
    year: '2023 - Present',
    title: 'Full Stack Developer',
    description: 'Building responsive web applications using React, Node.js, Express, and MongoDB. Creating seamless user experiences with modern frameworks.',
    icon: '💻',
  },
  {
    year: '2023',
    title: 'Hackathon Participant',
    description: 'Participated in multiple hackathons, developing innovative solutions under time constraints and collaborating with diverse teams.',
    icon: '🏆',
  },
  {
    year: 'Ongoing',
    title: 'Open Source Contributor',
    description: 'Contributing to open source projects and building personal projects to expand knowledge and help the developer community.',
    icon: '🚀',
  },
]

const About = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.timeline-item', {
        opacity: 0,
        x: -50,
        stagger: 0.2,
        duration: 0.8,
        scrollTrigger: {
          trigger: '.timeline-container',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen py-20 md:py-32"
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">My Journey</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A passionate developer on a continuous journey of learning and creating.
            Here's a glimpse into my story.
          </p>
        </motion.div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass rounded-2xl p-6 md:p-8">
              <h3 className="text-2xl font-semibold mb-4 text-cyan-400">About Me</h3>
              <div className="space-y-4 text-white/70">
                <p>
                  Hi! I'm <span className="text-white font-medium">Sakith Liyanage</span>, 
                  a passionate Full Stack Developer and Software Engineering undergraduate 
                  at SLIIT, Sri Lanka.
                </p>
                <p>
                  I specialize in building modern, responsive web applications using 
                  technologies like React, Node.js, Express, and MongoDB. My goal is 
                  to create seamless digital experiences that make a real impact.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, 
                  participating in hackathons, or contributing to open source projects.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">
                <div className="text-center">
                  <p className="text-3xl font-bold gradient-text">10+</p>
                  <p className="text-sm text-white/50">Projects</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold gradient-text">5+</p>
                  <p className="text-sm text-white/50">Technologies</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold gradient-text">2+</p>
                  <p className="text-sm text-white/50">Years Exp</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <div className="timeline-container space-y-6">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                className="timeline-item relative pl-8 md:pl-12"
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              >
                {/* Timeline line */}
                <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-purple-500 to-transparent" />
                
                {/* Timeline dot */}
                <div className="absolute left-0 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-lg shadow-cyan-400/50" />

                {/* Content */}
                <div className="glass rounded-xl p-4 md:p-6 hover:border-cyan-400/30 transition-all duration-300 group">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <span className="text-xs font-mono text-cyan-400">{item.year}</span>
                      <h4 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-sm text-white/60 mt-1">{item.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>
    </section>
  )
}

export default About
